# Agents

Tampermonkey userscripts, one `*.user.js` file per script at the repo root.

- Bump `@version` on every change to a script. Tampermonkey only auto-updates when the version goes up.
- Every script header has `@name`, `@description`, `@version`, `@match`, `@grant`, and `@updateURL` and `@downloadURL` pointing at the file on `raw.githubusercontent.com/aidandeno/userscripts/main/`.
- Do not change a script's `@name`. Tampermonkey uses it to identify the script, so a rename installs a second copy instead of updating.
- The repo is public. Keep organisation-specific values (URLs, account IDs, names) out of scripts; store them with `GM_setValue` and let the user set them through a `GM_registerMenuCommand` entry.
- Add each new script to the table in `README.md` with its install link.
