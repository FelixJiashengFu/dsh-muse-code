# Muse Code for DeepSeek Harness

在 DeepSeek Harness 里直接使用 Meta 的 [Muse Code](https://muse.meta.ai)：输入框左侧的 **Muse** 开关打开后，右侧边栏出现 Muse Code 面板；聊天里的工具与面板共享**同一个会话**。面板控件使用 [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) 的真实组件（原样 vendoring，MIT，见 `vendor/liquid-glass/README.md`）；花费上限默认 $10，**可随时自行调整**（面板预设/滑杆/精确输入，或插件配置 `capUsd`），硬性保证不变。

## 安装

先在本机装好并登录 Muse Code CLI（见文末[依赖](#依赖)）。然后在 DeepSeek Harness 里打开 **插件 → 添加插件**，在输入框里填包名，点 **安装**，装好后点 **立即启用**：

```
dsh-muse-code
```

也可以填 GitHub 仓库地址 `https://github.com/FelixJiashengFu/dsh-muse-code`。连不上 npm 官方源时，在 **安装源** 里选中国大陆镜像源再填包名。

输入框左侧随即出现「Muse」开关。升级：在插件页卸载后，用同样的方式重新安装。

## 工作方式

```
DSH 浏览器 (src/client.tsx ──构建──> lib/client.js，Liquid Glass 组件见 vendor/liquid-glass)
  ├─ 输入框左侧开关  conversation.input.left
  └─ 右侧边栏标签  sidebar.right.pane.tab  (key/kind: muse-code)
        ▲ SSE /plugins/dsh-muse-code/events
        │
DSH Host (lib/index.js)
  └─ MuseController (lib/controller.js) ── NDJSON JSON-RPC ──> muse serve  (MSP schema v1)
        ▲
        └─ 聊天工具: muse_open / muse_prompt / muse_read / muse_status / muse_interrupt
```

`lib/client.js` 是构建产物（已提交进仓库，安装时不需要构建）：改 `src/client.tsx` 或 `vendor/` 后运行 `npm install && npm run build`（esbuild 打包 + Tailwind utilities 生成，见 `scripts/build-client.mjs`）。

- Host 侧只启动**一个** `muse serve` 子进程、一个 MSP 会话；面板、开关、聊天工具读写的都是这份状态。
- 面板使用原生右侧边栏（`ctx.sidebarRightTabs.register` 注册 tab 类型 + `sidebar.right.pane.tab` 注册内容槽），不是 iframe。
- 审批与提问只能在面板里由**用户**决定：`approval/decide`、`userInput/answer` 只有面板的 HTTP 路由会调用，聊天工具只能读取待办。
- 聊天工具把结果画进当前对话的同时，`muse_open` 还会触发 `open-panel` 事件，让面板自动出现在右侧边栏——所以从聊天里打开和从开关打开看到的是同一个视图。

## 开关

- **关闭**：`session/leave` + 结束 `muse serve` 子进程；聊天工具随后会提示先打开开关。关闭不会删除 Muse 自己的会话日志。
- **开启**：定位本机 Muse 后以 `serve --provider meta --trust-workspace` 启动，然后在工作区根目录执行 `session/start`（审批模式 `onRequest`）。
  定位方式分平台（`lib/msp.js` 的 `resolveMuseLaunch`）：Windows 读取 `%LOCALAPPDATA%\Programs\muse\.muse-version` 直启版本化二进制
  （绕过 launcher 的在线更新检查），找不到时回退 `muse.cmd`；macOS / Linux 依次探测 `$MUSE_BIN`、`$MUSE_INSTALL_DIR/muse`、
  `~/.local/bin/muse`、Homebrew 前缀，最后回退 PATH 里的裸 `muse`。
  用户开启「无沙箱模式」时，spawn 追加 `--disable-sandbox`（见下节）。
- **工作区**：优先取发起操作的 DSH 会话的项目目录（聊天工具用当前 agent 的目录；面板开关用 slot 提供的 `sessionId`，
  取不到时退回当前工作目录），并记进状态文件；重启插件后按记住的目录恢复。第一个打开 Muse 的 DSH 会话决定工作区，
  之后的会话沿用（见「已知限制」）。
- **状态文件**：`~/.dsh/muse-code.json`，内容 `{ enabled, disableSandbox, workspace }`。插件重载后按它恢复开关与无沙箱选项。

## 花费上限（默认 $10，可自行调整，硬停止）

每次 Muse 会话都受一个**本地花费护栏**（`lib/budget.js`）约束：上限默认 **$10**，达到后自动强制停止，之后不再发起任何模型调用。护栏保证的是「最坏情况」，不是账单读数。

**自己调整上限有三个入口，效果相同（都写入同一本账本/配置校验）：**

1. **面板花费卡**（锁定或未锁定都可达）：点开「调整上限」后，预设档位 `$5 / $10 / $25 / $50 / $100` 一键切换，
   或拖动玻璃滑杆（$1–$100）+ 精确输入（任意 `0.01–100000` 美元）后点「保存上限」。面板实时显示花费/剩余/预留与当前生效值。
2. **插件配置 `capUsd`**：在 `cordis.patch.yml` 的 `muse-code` 行里填写 `config: { capUsd: 25 }`。
   填写后**每次启动以它为准**（压过账本里保存的面板值，快照里 `capSource: 'config'`）；不填则以面板保存的值为准。
   可选的 `warnRatio`（0.05–0.9，默认 0.2）决定花费栏在剩余额度低于上限多少比例时变琥珀色。改配置后重载插件生效。
3. **提高上限解锁**：锁定后把上限提高（任一入口）到「已花费 + 安全预留 ≤ 新上限」即自动解锁；仍不够则保持锁定，面板显示原因。

上限永远只能由**用户**改：没有对应的聊天工具（模型不能抬高自己的花费上限），`POST /budget` 仍要求面板的那套
`content-type: application/json` + `x-muse-code: 1` 头。

- **计价来源**：Muse CLI 自带的模型价格目录（`~/.local/share/muse/model-catalog/*.json`，按 `mtimeMs` 取最新一份），每个模型有 `input` / `output` / `cached` 单价（USD / 1M tokens）、`context_limit`、`output_limit`。
- **最坏成本预留**：一次调用最多花
  `R = context_limit × input单价 / 1e6 + output_limit × output单价 / 1e6`
  （上下文窗口和输出上限是硬上限，所以单次调用不可能超过 R）。**每次调用完成后**（MSP `session/tokenUsage`）记录花费；只要 `已花费 + R > 上限` 就立即锁定，而不是等真的花满 $10。**不使用平均/历史成本**做预留。
- **未知模型**：目录里查不到、或该行没有 `cost` 时，用目录中**最贵**的价格计算本地成本与预留，宁可多留余量。
- 面板顶部的花费栏实时显示 `花费 / 上限`、`剩余`、进度条（剩余不足 20% 变琥珀色）、当前安全预留 `R`，以及锁定原因与解锁表单；`muse_status` 也会输出同样的花费行。

实测最坏单次成本（本机目录）：

| 模型 | input / output / cached（USD/1M） | context_limit / output_limit | 最坏单次 |
| --- | --- | --- | --- |
| `muse-spark-1.3-contributor`（默认） | 0.10 / 0.20 / 0.002 | 1,007,997 / 128,000 | **$0.1264** |
| `muse-spark-1.3` | 1.25 / 4.25 / 0.15 | 同上 | **$1.804** |
| `muse-wonder-1.0` | 4 / 20 / 0.2 | 同上 | **$6.592** |

### 锁定与解锁

锁定后（`locked=true` 已同步落盘）：

1. 尽力 `turn/interrupt`，再 `session/leave` 并结束 `muse serve` 子进程；
2. 面板开关自动关闭；`prompt`、打开开关、聊天工具（`muse_prompt` / `muse_open`）与插件启动时的开关恢复全部拒绝（重启 DSH 不会把会话拉起来）；
3. 面板出现「已触发花费上限」提示，输入框与发送按钮禁用。

解锁只有两条路，入口是面板花费栏（**没有对应的聊天工具，模型不能自己解锁**）：

- **提高上限**：点预设档位、拖滑杆后保存、或在精确输入里填新上限（`0 < cap ≤ 100000`）。只有 `已花费 + 当前预留 ≤ 新上限` 才会真正解锁，否则保持锁定（避免解锁后下一次调用立刻越界）。
- **重置花费记录**：清空本地账本并解锁，**保留当前上限**。面板用 Liquid Glass 的滑动确认（`GlassSlideToConfirm`）防误触（HTTP 侧仍对应 `confirm: true`）。

HTTP 侧：`GET /budget` 只读，`POST /budget` 接受 `{ action: 'set-cap', capUsd }` 或 `{ action: 'reset', confirm: true }`；成功后广播 `budget` + `snapshot`。

### 账本

`~/.dsh/muse-code-spend.json`（`version: 1`）。记录上限、锁定状态与每个 Muse 会话的花费估计：

```json
{
  "version": 1,
  "capUsd": 10,
  "capSource": "panel",
  "locked": false,
  "lockedCode": null,
  "lockedReason": null,
  "lockedAt": null,
  "spentUsdAtLock": null,
  "lastModelId": null,
  "catalogPath": null,
  "sessions": {
    "<sessionId>": { "serverUsd": 0, "localUsd": 0, "turnUsd": 0, "partial": false, "lastModelId": "muse-spark-1.3-contributor", "updatedAt": 0 }
  }
}
```

- 会话花费 = `max(serverUsd, localUsd, turnUsd)`：服务端上报的 `cumulative.cost.usd`、按模型目录重算的累计估计、逐回合累计的估计，三者取最大以避免重复计数。
- **账本损坏 → 锁定（fail-closed）**：JSON 解析失败或 `version` 不认识时，坏文件改名为 `muse-code-spend.json.corrupt-<时间戳>` 保留，插件进入锁定态（`ledger-corrupt`），绝不静默清零。
- **目录不可用 → 只拒绝、不锁定**：读不到模型目录时无法计算预留，护栏以 `catalog-missing` 拒绝新的调用（fail-closed），但保持未锁定；目录恢复后重新读取即可继续。
- 锁定原因（`lockedCode`）：`cap-reached`（已花到上限）、`safety-margin`（剩余不足以覆盖下一次最坏成本）、`ledger-corrupt`、`manual`；`catalog-missing` 只是暂停，不写锁定。

### 边界

- 护栏只管**本插件启动的** `muse serve`。你自己在终端里跑的 `muse` / `muse serve`、以及其它工具启动的 Muse 都不受这个上限约束。
- 花费是按**模型目录价格估算**的；Muse 服务端实际计费若与目录不同，估算会偏保守或偏松。服务端上报 `cost.usd` 时会一并记录（取三者最大），但不保证等于真实账单。
- 上限累计在**本机账本**里，不是 Muse 账户余额：换机器或删除账本后从零开始。

## 模型、推理档位与 API 密钥

面板「会话设置」区：

设置区每个区块（模型、审批模式、推理档位、Meta API 密钥）都是可折叠的，默认收起，标题行右侧显示当前值（当前模型、审批模式简称、当前档位、密钥状态），点标题行展开/收起。上面的花费卡同样可整卡折叠（收起后只剩花费/剩余标题行与进度条）；锁定状态下花费卡强制展开且没有折叠开关，保证解锁入口始终看得见。沙箱警告条与待审批/提问卡不折叠。

- **模型**：按钮组列出模型目录的全部模型（`budget.models`，按最坏单次成本从低到高；没价格的行也列出，标记为按最贵价格预留），并显示当前模型的最坏单次预留。
  切换走 `POST /model`（**仅用户**）：活会话用 MSP `session/setModel` 当场切换（历史保留、下一轮起生效；老主机不支持时回退重启），未启动时只存偏好。
  偏好持久化在状态文件 `modelId`；选空恢复 Muse 默认。目录之外的模型可在「自定义模型名」里手输（如 `muse-ember-1.1`——目录文件常常落后于服务端），护栏对未知模型按最贵价格预留。
  实际差别主要是钱：以本机目录计，默认的贵模型最坏单次预留可达 $6.592，而 contributor 级别只有 $0.1264——在 $10 上限下后者能跑多得多。
- **推理档位**：八档按钮（无/极简/低/中/高/超高/最大/拉满），走 `POST /effort`（**仅用户**）。活会话用 `session/setReasoningEffort` 即时改默认（运行中的回合保持原档位）；关闭时只存偏好，
  下次启动会话后自动应用。档位只影响思考深度，不改变花费护栏的最坏情况预留（上下文/输出上限不变）。
- **Meta API 密钥**：显示当前状态（环境变量 `META_API_KEY` 已设置 / `muse auth` 已存密钥 / 未保存用账号登录），密码框粘贴保存、按钮清除。
  保存走 `POST /auth`：密钥经**子进程 stdin**交给 `muse auth set --provider meta --api-key-stdin`（不走命令行、插件不落盘存储，凭据归 Muse 的 `auth.json`）；
  清除走 `muse logout`。保存对之后启动的 Muse 会话生效。

## 沙箱限制（本机实测）

`muse serve` 在本机 `initialize` 始终返回 `sandboxAvailability: "unavailable"`，因此 **Muse 的 shell 工具会直接失败**：

```
tool failed: environment failure: sandbox enforcement unavailable:
windows_elevated setup_required: windows elevated sandbox setup has not run
```

`muse sandbox windows check` 显示各项 ready，`muse exec --yolo` 能正常执行命令——故障只出现在 serve 模式，
且 `serve --disable-sandbox` 时**不会产生任何 `approval/requested`**（已实测）：
沙箱是唯一阻断层，禁用它等于完全放行、不逐条审批。

因此插件默认 fail-closed，并在面板顶部显示琥珀色告警与补救命令（Windows）：

```
muse sandbox windows check
muse sandbox windows setup
```

非 Windows 平台上这两条是 Windows 沙箱命令，`check` 会如实报告不需要 Windows；插件只原样显示输出，不做假装。

面板里还有一个**仅用户可点**的「允许无沙箱运行（危险）」入口（滑动确认后开启）：开启后 spawn 追加 `--disable-sandbox`，
面板常驻红色告警，且不会再有审批卡。该开关没有对应的聊天工具，模型无法翻转它；值持久化在状态文件里。

## 工具

| 工具 | 作用 |
| --- | --- |
| `muse_open` | 打开开关并启动/复用会话（与点击开关等价），并让面板出现在右侧边栏 |
| `muse_prompt` | 给 Muse 发任务（`steer: true` 插入当前回合） |
| `muse_read` | 读取最近对话（用户、Muse 回复、工具调用、终端输出） |
| `muse_status` | 会话、回合、上下文用量、花费与安全预留、沙箱状态、待审批/待回答 |
| `muse_interrupt` | 打断当前回合 |

工具只读或驱动执行；`approval/decide`、`userInput/answer`、无沙箱开关都不暴露成工具。

## HTTP 路由

所有路由都挂在 `/plugins/dsh-muse-code` 下，且**只接受回环地址**（`127.0.0.1` / `::1` / `::ffff:127.0.0.1`，否则 403）。

| 方法 | 路径 | 用途 |
| --- | --- | --- |
| GET | `/state` | 当前快照 `{ ok, loading, busy, snapshot }` |
| GET | `/events` | SSE 推送（见下） |
| POST | `/enable` | `{ enabled, sessionId? }` 开关 |
| POST | `/prompt` | `{ text, steer?, sessionId? }` 发送任务 |
| POST | `/interrupt` | `{}` 停止当前回合 |
| POST | `/approval` | `{ approvalId, choiceId, requirementId, feedback? }`（用户） |
| POST | `/answer` | `{ userInputId, answers }`（用户，一次回答全部问题） |
| POST | `/mode` | `{ mode }` 会话内审批模式（面板的模式选择器） |
| POST | `/model` | `{ modelId }` 选择模型（面板模型区；活会话走 `session/setModel` 不重启，空字符串恢复 Muse 默认）**仅用户** |
| POST | `/effort` | `{ effort }` 推理档位（`none/minimal/low/medium/high/xhigh/max/ultra`；活会话即时生效，关闭时只存偏好）**仅用户** |
| GET/POST | `/auth` | API 密钥状态（GET 只回存在性）与设置（POST `{action:'set',apiKey}` 经 stdin 交给 `muse auth set`）/清除（`muse logout`）**仅用户** |
| POST | `/options` | `{ disableSandbox }` **仅用户**（无工具对应） |
| GET | `/budget` | 花费护栏快照 `{ ok, budget }`（只读） |
| POST | `/budget` | `{ action: 'set-cap', capUsd }` 或 `{ action: 'reset', confirm: true }` **仅用户** |

SSE 事件（`data: {"type": ...}`）：

`snapshot` · `enabled` · `status` · `load` · `usage` · `budget` · `turn` · `item` · `delta` · `approval` · `approval-resolved` · `question` · `question-settled` · `prompt-ack` · `open-panel`

（`load` 是会话加载态 `session/statusChanged` 的转发；`item`/`delta` 是流式正文。未知事件类型会被面板忽略。）

### 安全要求

- 所有 **POST 必须同时带** `content-type: application/json`（缺失或不是 JSON → 415）和请求头 `x-muse-code: 1`（缺失 → 403）。
  面板是唯一的调用方，普通 HTML 表单或跨站 `fetch` 无法伪造这两个头。
- 请求带 `Origin` 头且不等于宿主自身 origin → 403。
- 请求带 `sec-fetch-site: cross-site` → 403。
- 请求体上限 64 KiB，超过 → 413。

## 已知限制

1. **不续接旧会话**：插件重载或 DSH 重启后，开关恢复为开时会**新建**一个 Muse 会话，而不是 `session/resume`；
   面板里的历史因此清空。Muse 自己的会话日志仍在磁盘上（`museHome`，默认 `~/.local/share/muse`），
   可以用 `muse resume` 在 DSH 之外找回。实测 `session/resume` 存在但被 `experimentalApi` 能力锁住、回放语义未验证，
   插件有意只用稳定面，不赌实验 API。
2. **一个 Muse 会话被所有 DSH 会话共享**：但工作区跟随**打开方**——在另一个 DSH 会话里开开关（或点它的「重新启动」）时，
   若 Muse 空闲且没有待办，会以该会话的项目目录重启会话；运行中或有待审批/待回答时拒绝切换并提示。
   切换会开始新会话，旧 transcript 不保留。工作区当前值显示在面板「会话设置」区。
3. **Windows 上 serve 沙箱不可用**：Muse 的 shell 工具会失败，除非用户开启无沙箱模式（等于放弃逐条审批）。
4. **无沙箱模式没有审批**：`--disable-sandbox` 下 Muse 不会发出 `approval/requested`，命令直接执行；
   插件仍把开关限制在面板里，但这是用户显式承担的风险。
5. **审批/回答只能由用户操作**：面板是唯一入口；聊天工具只能读取 `muse_status` 里的待办列表。
6. **transcript 只是本进程的内存投影**：SSE 重连或刷新页面会收到当前快照，但不会重放更早的历史；
   插件也不做 Muse 会话列表/分页浏览。
7. **关闭面板标签 ≠ 关闭 Muse**：关掉右侧标签只是收起视图，`muse serve` 仍在运行；开关才是唯一的启停入口。
8. **花费上限只管本插件**：插件只约束自己启动的 `muse serve`；用户在终端手动运行的 `muse`、其它工具启动的 Muse、
   以及 Muse 账户在别处产生的费用都不受影响。花费是按 Muse 模型目录价格估算的（服务端 `cost.usd` 也参与取最大值），
   与真实账单可能有偏差，详见「花费上限」。
9. **锁定后必须手动解锁**：`cap-reached` / `safety-margin` / `ledger-corrupt` 会持久化锁定，重启 DSH 也不会自动恢复；
   只有面板里的「提高上限」（预设/滑杆/精确输入/配置 `capUsd`）或「滑动重置花费记录」能解除，这是有意的 fail-closed 设计。
10. **macOS / Linux 的沙箱结论由 Muse 自己给**：`muse sandbox windows check` 是 Windows 命令，非 Windows 平台只会报告
    不适用；若 `serve` 在本机报告沙箱不可用，面板告警与无沙箱开关逻辑同 Windows，修复命令不同（面板只展示 `check` 输出）。

## 本地开发

克隆本仓库后，在 **添加插件** 里填本目录的绝对路径，或在 DSH 里让 agent 调用插件管理器：

```
plugin_manager install_bundle <本目录绝对路径>
```

改 host 半（`lib/index.js` / `lib/budget.js` / `lib/controller.js` / `lib/msp.js`）后需要重载插件（让 DSH 重新加载 `dsh-muse-code`；最稳妥是重启 DSH Web），改 client 半则先构建再刷新页面一次：

```bash
npm install   # 仅开发构建需要：esbuild、Tailwind v4、@ui-sdk 精确 beta 版本
npm run build # src/client.tsx + vendor/liquid-glass -> lib/client.js（已提交的构建产物）
```

客户端结构：`src/client.tsx` 是唯一可编辑的面板源码（开关、花费卡、审批/提问卡、沙箱条、模式选择器、输入区）；`vendor/liquid-glass/` 是**原样拷贝、禁止手改**的上游组件（升级时整体重拷贝并重建，见该目录 README）。`lib/client.js` 是 esbuild 产物：`react` / `react-dom` / `react/jsx-runtime` 保持 external，由 DSH 模块表提供；Tailwind 只生成 utilities 层（无 preflight）并内嵌进 bundle。

## 自检

`npm test` 一键跑下面全部（都不需要联网、不会启动 Muse）：

| 脚本 | 覆盖 | 断言数 |
| --- | --- | --- |
| `test/verify-client.mjs` | 用 stub 的 `window.__ModuleLoader__` 与假 Client ctx 加载构建后的 `lib/client.js`：注册 id、输入框开关、右侧栏 tab 注册与 tab 类型 `{ id: 'muse-code', kind: 'muse-code' }`、开关点击确实发出带 `content-type: application/json` + `x-muse-code: 1` 的 POST、Liquid Glass 标记、面板花费面、Host 接入 `SpendGuard`／账本／`/budget`／`/model`／`/effort`／`/auth`／`Config` | 26 |
| `test/panel-render.test.mjs` | 用 mini hook runtime 真实渲染构建 bundle 里的 `Panel`／`Toggle`／`ApprovalCard`／`QuestionCard`／`BudgetBar`／`SandboxNotice` 与其 Liquid Glass 控件：注册、沙箱三段状态、锁定花费卡（预设档位与滑杆调上限、滑动重置在场、配置固定的提示）、审批备注只在 `acceptsFeedback` 时提交、多问题一次性 `/answer`、各类 item 渲染与 `reminderChild` 过滤、开关徽标数含提问、审批模式/模型/自定义模型/推理档位/API 密钥区、面板可折叠收起（花费卡与各设置区默认收起、展开/再收起、锁定不可折叠） | 18 |
| `test/budget.test.mjs` + `test/enforcement.test.mjs` + `test/msp-launch.test.mjs` | `SpendGuard` 计价与预留、配置上限压过账本且抬高即解锁（`forceCapUsd`/`capSource`/`nearRatio`/`models`）、锁定／解锁、超限后拒绝发起调用、活会话换模型（`session/setModel` 与重启回退）、推理档位应用、换工作区重启与拒绝条件、空闲打断、Windows/macOS/Linux 启动解析 | node:test |

```bash
npm test
# 或逐个跑（DSH 自带 Node 或本机 node 22+ 均可）：
node test/verify-client.mjs
node test/panel-render.test.mjs
node --test test/budget.test.mjs test/enforcement.test.mjs test/msp-launch.test.mjs
```

另外还有一个**需要 DSH 正在运行**的端到端脚本（走面板自己的 GET `/state`、SSE `/events`、POST `/prompt` 三条通道，
发出一个真实回合并核对流式增量与最终文本）：`test/panel-transport.mjs`。它会真实调用 Muse（产生费用），只应在验收时手动跑。

```powershell
& $node test\panel-transport.mjs
```

## 依赖

- 运行时：`@deepseek-ai/schemastery`（`Config` schema，安装插件时自动装）。
- 仅构建客户端时：`esbuild` + Tailwind CSS v4 + `@ui-sdk/core` / `@ui-sdk/react`（Liquid Glass 组件的精确 beta `0.1.0-beta.13`，打进 `lib/client.js`）。
- 本机已安装 Muse Code CLI（`muse --version` 可用）且已登录。
- Muse Code 1.4.11 及以上（MSP **schema v1**）。插件只依赖 schema v1 的方法名与字段（`initialize` / `session/start` /
  `turn/start` / `approval/decide` / `userInput/answer` / 视图通知），**不校验**二进制或 schema 的 fingerprint；
  Muse 升级只要仍提供 schema v1，插件无需跟着改。
- Muse 自带的模型价格目录 `~/.local/share/muse/model-catalog/*.json`（Muse CLI 安装后即有）。目录缺失时插件仍可运行，
  但花费护栏会以 `catalog-missing` 拒绝发起新调用（fail-closed）；提供目录并重载插件后恢复。
- 花费账本 `~/.dsh/muse-code-spend.json` 由插件自动创建；损坏时会被改名为 `*.corrupt-<时间戳>` 并进入锁定态，
  需要用户在面板里重置。
