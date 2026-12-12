//! Normalize the CLI catalog once, then price every preflight and MSP report
//! against the same rows. Prices are USD per million tokens.

use serde::Serialize;
use serde_json::Value;
use std::collections::BTreeMap;

use super::{amount, nonempty, round_usd};

const MILLION: f64 = 1_000_000.0;
const DEFAULT_CONTEXT: f64 = 1_007_997.0;
const DEFAULT_OUTPUT: f64 = 128_000.0;

#[derive(Clone, Copy, Serialize)]
pub(super) struct Prices {
    input: f64,
    output: f64,
    cached: f64,
}

impl Prices {
    pub fn parse(prices: &Value) -> Option<Self> {
        let input = amount(&prices["input"])?;
        Some(Self {
            input,
            output: amount(&prices["output"])?,
            cached: amount(&prices["cached"]).unwrap_or(input),
        })
    }

    pub fn worst(self, context: Option<f64>, output: Option<f64>) -> f64 {
        let prompt = context.filter(|n| *n > 0.0).unwrap_or(DEFAULT_CONTEXT);
        let output = output.filter(|n| *n > 0.0).unwrap_or(DEFAULT_OUTPUT);
        let cost = (prompt * self.input.max(self.cached) + output * self.output) / MILLION;
        cost.min(f64::MAX)
    }

    pub fn cost(self, counters: &Value) -> Option<f64> {
        let prompt = super::number(&counters["promptTokens"])
            .or_else(|| super::number(&counters["inputTokens"]))?
            .max(0.0);
        let output = amount(&counters["outputTokens"]).unwrap_or(0.0);
        // Without a full breakdown, reserve the higher of cached and uncached rates.
        let inputs = match (
            amount(&counters["cacheReadTokens"]),
            amount(&counters["cacheWriteTokens"]),
        ) {
            (Some(read), Some(write)) => {
                (prompt - read - write).max(0.0) * self.input
                    + read * self.cached
                    + write * self.input
            }
            _ => prompt * self.input.max(self.cached),
        };
        let cost = (inputs + output * self.output) / MILLION;
        // Overflow must never look like a missing report or serialize as null.
        Some(cost.min(f64::MAX))
    }
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
struct Row {
    model_id: String,
    display_label: Option<String>,
    input: Option<f64>,
    output: Option<f64>,
    cached: Option<f64>,
    context_limit: Option<f64>,
    output_limit: Option<f64>,
    background_agent_model: Option<String>,
    currency: Option<String>,
}

impl Row {
    fn parse(raw: &Value) -> Option<Self> {
        let id = raw["model_id"].as_str()?.trim();
        if id.is_empty() {
            return None;
        }
        let cost = &raw["cost"];
        Some(Self {
            model_id: id.to_owned(),
            display_label: raw["display_label"].as_str().map(str::to_owned),
            input: amount(&cost["input"]),
            output: amount(&cost["output"]),
            cached: amount(&cost["cached"]),
            context_limit: amount(&raw["context_limit"]),
            output_limit: amount(&raw["output_limit"]),
            background_agent_model: nonempty(&raw["background_agent_model"]).map(str::to_owned),
            currency: cost["currency"].as_str().map(str::to_owned),
        })
    }

    fn prices(&self) -> Option<Prices> {
        Some(Prices {
            input: self.input?,
            output: self.output?,
            cached: self.cached.or(self.input)?,
        })
    }
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub(super) struct Choice {
    model_id: String,
    label: String,
    priced: bool,
    input_usd: Option<f64>,
    output_usd: Option<f64>,
    worst_usd: f64,
    is_default: bool,
}

#[derive(Default, Serialize)]
#[serde(rename_all = "camelCase")]
pub(super) struct Catalog {
    models: Vec<Row>,
    default_model_id: Option<String>,
    pub catalog_path: Option<String>,
    pub max_prices: Option<Prices>,
    max_worst_case_usd: Option<f64>,
    #[serde(skip)]
    index: BTreeMap<String, usize>,
    #[serde(skip)]
    pub choices: Vec<Choice>,
}

impl Catalog {
    pub fn parse(data: &Value) -> Self {
        let mut catalog = Self {
            catalog_path: nonempty(&data["catalogPath"]).map(str::to_owned),
            ..Self::default()
        };
        for raw in data["rows"].as_array().into_iter().flatten() {
            let Some(row) = Row::parse(raw) else { continue };
            if raw["is_default"] == true && catalog.default_model_id.is_none() {
                catalog.default_model_id = Some(row.model_id.clone());
            }
            if let Some(p) = row.prices() {
                let max = catalog.max_prices.get_or_insert(p);
                max.input = max.input.max(p.input);
                max.output = max.output.max(p.output);
                // Rows without a cached price inherit their own input rate.
                max.cached = max.cached.max(p.cached);
                let bound = p.worst(row.context_limit, row.output_limit);
                let ceiling = catalog.max_worst_case_usd.get_or_insert(0.0);
                *ceiling = ceiling.max(round_usd(bound));
            }

            // As in a JS Map, replacing a row keeps its original position.
            let slot = *catalog
                .index
                .entry(row.model_id.clone())
                .or_insert(catalog.models.len());
            if slot == catalog.models.len() {
                catalog.models.push(row);
            } else {
                catalog.models[slot] = row;
            }
        }
        catalog.choices = catalog
            .models
            .iter()
            .map(|row| {
                let prices = row.prices();
                Choice {
                    model_id: row.model_id.clone(),
                    label: row
                        .display_label
                        .clone()
                        .unwrap_or_else(|| row.model_id.clone()),
                    priced: prices.is_some(),
                    input_usd: prices.map(|p| p.input),
                    output_usd: prices.map(|p| p.output),
                    worst_usd: catalog
                        .reserve(Some(&row.model_id), None)
                        .unwrap_or_default(),
                    is_default: catalog.default_model_id.as_ref() == Some(&row.model_id),
                }
            })
            .collect();
        catalog
            .choices
            .sort_by(|a, b| a.worst_usd.total_cmp(&b.worst_usd));
        catalog
    }

    fn row(&self, id: Option<&str>) -> Option<&Row> {
        self.models.get(*self.index.get(id?)?)
    }

    pub fn price_for(&self, model: Option<&str>) -> Option<Prices> {
        self.row(model).and_then(Row::prices).or(self.max_prices)
    }

    fn bound(&self, row: Option<&Row>) -> Option<f64> {
        let prices = row.and_then(Row::prices);
        let worst = prices.or(self.max_prices)?.worst(
            row.and_then(|r| r.context_limit),
            row.and_then(|r| r.output_limit),
        );
        // A fallback model may have a smaller window than a priced catalog row.
        // In that case use at least that row's actual worst-case cost.
        Some(if prices.is_none() {
            worst.max(self.max_worst_case_usd.unwrap_or(0.0))
        } else {
            worst
        })
    }

    pub fn reserve(&self, model: Option<&str>, last: Option<&str>) -> Option<f64> {
        let row = if model.is_some() {
            self.row(model)
        } else {
            self.row(last)
                .or_else(|| self.row(self.default_model_id.as_deref()))
        };
        let mut bound = self.bound(row)?;
        if let Some(background) = row.and_then(|r| r.background_agent_model.as_deref()) {
            bound = bound.max(self.bound(self.row(Some(background)))?);
        }
        Some(round_usd(bound))
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn both_foreground_and_background_share_the_displayed_reserve() {
        let catalog = Catalog::parse(&json!({"rows":[
            {"model_id":"small","background_agent_model":"large","cost":{"input":"1","output":"2"}},
            {"model_id":"large","context_limit":2000000,"cost":{"input":"4","output":"0"}},
            {"model_id":"unknown","context_limit":1,"output_limit":1}
        ]}));
        for id in ["small", "large", "unknown", "absent"] {
            assert_eq!(catalog.reserve(Some(id), None), Some(8.0));
        }
        assert!(catalog.choices.iter().all(|choice| choice.worst_usd == 8.0));
    }

    #[test]
    fn malformed_prices_never_authorize_a_free_call() {
        for price in [json!(-1), json!("NaN"), json!("1e309"), Value::Null] {
            let catalog = Catalog::parse(&json!({"rows":[
                {"model_id":"test","cost":{"input":price,"output":0}}
            ]}));
            assert_eq!(catalog.reserve(Some("test"), None), None);
        }
    }
}
