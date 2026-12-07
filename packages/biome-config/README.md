# @fyloup/psmc-biome-config

A [Biome](https://biomejs.dev) shareable config for apps built with `@fyloup/psmc-ui`. It flags
code that bypasses the PSMC components and tokens, and names the replacement in each message.

## Install

The package is published to GitHub Packages, which needs a token with the `read:packages` scope.
The `.npmrc` setup is in the [repository README](https://github.com/Fyloup/psmc-ui#install).

```sh
bun add -d @fyloup/psmc-biome-config
```

Then extend it in the app's `biome.json`:

```json
{
  "extends": ["@fyloup/psmc-biome-config"]
}
```

The GritQL plugins are part of the config, so they apply with no extra setup.

## What it flags

- Raw native controls: `<button>`, `<select>`, `<dialog>`, `<progress>`, `<meter>` and
  `<details>`, checkbox, radio, range, date, search, number and file inputs, and `role="dialog"`.
  Plain text and hidden inputs are allowed.
- Imports of other UI kits (MUI, Chakra, Radix, Headless UI, shadcn/ui) and other icon libraries,
  including `lucide-react` directly: icons come from `@fyloup/psmc-icons`.
- Colour literals in code and CSS (hex values, named colours, colour functions): use a
  `--psmc-ui-` colour token.
- `box-shadow` and `drop-shadow`: PSMC elevation comes from surfaces and 1px borders.

It also enables Biome's recommended rules and formatter with two-space indentation.
