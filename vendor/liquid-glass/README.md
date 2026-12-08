# Vendored Liquid Glass components

The `.ts`/`.tsx` files in this directory are copied **byte-for-byte, unmodified**
from [`bilalgursen/liquid-glass`](https://github.com/bilalgursen/liquid-glass)
at commit `54339a38f2c8df4fd52243ece1e813cc4eeeaa86` (see `UPSTREAM_COMMIT.txt`),
under the MIT License (see `LICENSE`, Copyright (c) 2026 Bilal Abdullah Gürşen).

Only the components this plugin uses were copied, plus the internal modules
they import (the `engine`, `glass-layer`, `dom-snapshot`, `glass-popup`,
`glass-sweep` and `controls/glass` files):

- `glass-button.tsx` — GlassButton
- `glass-action-button.tsx` — GlassActionButton
- `glass-badge.tsx` — GlassBadge
- `glass-slide-to-confirm.tsx` — GlassSlideToConfirm
- `glass-card.tsx` — GlassCard

`glass-select.tsx`, `glass-input.tsx`, `glass-popup.tsx` and `controls/*` are
also copied (they arrived with the dependency closure) but are **not imported**
by the current client: their DOM-geometry measuring (popup anchoring, canvas
track sizing) misrenders inside the DSH sidebar host, so the panel uses
GlassButton groups, a native range input and plain inputs instead. They stay
in the tree so re-enabling one needs no re-copy.

Nothing in this directory is edited by hand — customise the kit only through
its documented props, `className`s and the `--glass-tint` CSS variable, per
the upstream docs (https://liquidglass.onemorethink.dev). To upgrade, re-copy
the folder from a newer upstream commit and rebuild (`npm run build`).

Behavioural dependencies (`@ui-sdk/core` / `@ui-sdk/react`) are pinned to the
exact beta versions the kit's install adds (`0.1.0-beta.13`) in the root
`package.json` devDependencies and bundled into `lib/client.js` at build
time; `react` / `react-dom` stay external (the DSH host provides them).
