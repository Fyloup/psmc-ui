# Fonts for the visual suite

Local copies of the Atkinson Hyperlegible Next and Atkinson Hyperlegible Mono files that
`@fyloup/psmc-tokens` loads from Google Fonts. `tests/visual/fixtures.ts` serves them in place of
the network, so every screenshot run uses the same font bytes. The shipped `fonts.css` is unchanged.

- `fonts.css` is the Google Fonts stylesheet fetched with a Chrome user agent.
- Each `.woff2` file is named after its `fonts.gstatic.com` path, with `/` replaced by `_`.
- The fonts are licensed under the SIL Open Font License 1.1 (https://openfontlicense.org).

To refresh them, fetch the stylesheet URL from `packages/tokens/dist/fonts.css` with a Chrome user
agent, download every `fonts.gstatic.com` URL it lists, then regenerate the baselines in Docker.
