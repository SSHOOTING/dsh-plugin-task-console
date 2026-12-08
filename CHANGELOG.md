# Changelog

## 0.1.1

- Honesty fix: removed the advertised `pause / inject / retry-current / terminate` controls.
  They were a hardcoded string in `formatReport`; the plugin has always been read-only and registers
  only `/task-console`. The report now states `Read-only · no side effects` and `analyze()` exposes
  `readOnly: true` instead of a fabricated `controls` array.
- Replaced the wrong demo image (it showed `safe-route /route-check`, not this plugin) with a real
  terminal capture of `/task-console`, referenced by absolute raw.githubusercontent URL on npm/GitHub.
- npm and GitHub READMEs are now the same full content (G4); both include the demo image, install
  command and 30-second demo. Added regression tests that fail if fake controls ever return.

## 0.1.0

- Initial release: `/task-console` read-only task live console view.
