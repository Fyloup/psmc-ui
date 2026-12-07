# @fyloup/psmc-tokens

The PSMC design tokens, generated from the PSMC design system. Every token is a CSS custom
property prefixed `--psmc-ui-`, with light and dark values switched by the `data-theme`
attribute on `<html>`.

## Install

The package is published to GitHub Packages, which needs a token with the `read:packages` scope.
The `.npmrc` setup is in the [repository README](https://github.com/Fyloup/psmc-ui#install).
`@fyloup/psmc-ui` installs it for you; add it directly only to import its stylesheets yourself.

```sh
bun add @fyloup/psmc-tokens
```

## Stylesheets

| Entry                                | Contents                                                 |
| ------------------------------------ | -------------------------------------------------------- |
| `@fyloup/psmc-tokens/tokens.css`     | Colour, spacing, radius, size, stroke and opacity tokens |
| `@fyloup/psmc-tokens/typography.css` | The type classes (`display`, `title`, `body`, ...)       |
| `@fyloup/psmc-tokens/fonts.css`      | The font imports                                         |
| `@fyloup/psmc-tokens/grid.css`       | The PSMC grid background                                 |

Use the tokens instead of literal values:

```css
.summary {
  padding: var(--psmc-ui-space-4);
  border: var(--psmc-ui-border-thin) solid var(--psmc-ui-line);
  color: var(--psmc-ui-ink);
}
```

## Typed names

The JavaScript entry exports the token names as TypeScript types (`ColorToken`, `ValueToken`,
`TextStyle`), the `tokens` lists by family, and `cssVar`, which builds a custom property name:

```ts
import { cssVar } from "@fyloup/psmc-tokens";

cssVar("brand"); // "--psmc-ui-brand"
```

The tokens are generated from `design/psmc/tokens.json`, the mirror of the PSMC design system.
Do not edit the generated files.
