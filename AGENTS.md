## Architecture
- The immersive experience is built on three.js with the `3d-game` skill. Before any change to its rendering or performance, small fixes included, read that skill when available. Why: rendering defects need scene-specific checks.
- Keep bilingual content in one typed dictionary and share a language provider across routes; store only the visitor language preference in a cookie. Why: switching must preserve navigation and keep translations maintainable.
