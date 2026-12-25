# Third-Party Notices & License Boundary

O2's original codebase is licensed under the **MIT + No Capture License (`MITNC-1.1`, `LicenseRef-MITNC-1.1`)** (see root `LICENSE`).

Independent third-party dependencies bundled with or referenced by O2 remain governed strictly by their respective original licenses, separate from O2's root license.

## PineTS (`AGPL-3.0-only` Independent Boundary)

- Package: `pinets`
- Version: `0.13.1` (pinned range in `src/web/package.json`)
- Project: https://github.com/LuxAlgo/PineTS
- Copyright: LuxAlgo / PineTS contributors
- License: GNU Affero General Public License v3.0 only (`AGPL-3.0-only`)
- Full license text: `licenses/pinets-AGPL-3.0.txt` (copied from `src/web/node_modules/pinets/LICENSE`)

### Scope & Compliance Boundary

- `pinets` is used exclusively for O2 SuperChart's Pine Script runtime (`src/web/src/views/pine_engine.js`).
- `MITNC-1.1` applies solely to O2's original code and does **not** re-license or impose additional restrictions on `pinets`.
- Any redistribution or network service deployment that bundles `pinets` remains independently subject to the obligations of `AGPL-3.0-only` unless `pinets` is removed/replaced or a separate commercial license is obtained from the PineTS copyright holders.
