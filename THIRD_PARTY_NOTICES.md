# Third-Party Notices

O2 SuperChart's Pine Script runtime uses the following third-party open-source package:

## PineTS

- Package: `pinets`
- Version: `0.13.1` (pinned range in `src/web/package.json`)
- Project: https://github.com/LuxAlgo/PineTS
- Copyright: LuxAlgo / PineTS contributors
- License: GNU Affero General Public License v3.0 only (`AGPL-3.0-only`)
- Full license text: `licenses/pinets-AGPL-3.0.txt` (copied from `src/web/node_modules/pinets/LICENSE`)

PineTS is bundled into the browser frontend (`src/web/src/views/pine_engine.js`).
If O2 is distributed or operated as a network service with PineTS included, the
AGPL-3.0 obligations apply unless a separate commercial license is obtained from
the PineTS copyright holders. The repository's root `LICENSE` must be updated by
the project owner before release to remain compatible with this dependency.
