# @fyloup/psmc-ui

React components for the PSMC design system, built on
[React Aria Components](https://react-spectrum.adobe.com/react-aria/components.html). psmc-ui only
applies the PSMC look: React Aria provides the props, behaviour and accessibility, and psmc-ui
does not change them. Visual props (such as `variant`, `size`, `label` or `icon`) are the only
additions.

## Install

The package is published to GitHub Packages, which needs a token with the `read:packages` scope
even for public packages. The `.npmrc` and CI setup are in the
[repository README](https://github.com/Fyloup/psmc-ui#install).

```sh
bun add @fyloup/psmc-ui
```

`@fyloup/psmc-tokens` and `@fyloup/psmc-icons` are installed with it.

## Usage

Import the stylesheet once, near the app entry, and set the theme on `<html>`
(`data-theme="light"` or `data-theme="dark"`; `prefers-color-scheme` is ignored):

```ts
import "@fyloup/psmc-ui/styles.css";
```

Components use React Aria's API: `onPress`, `isDisabled` and `isPending`, not `onClick`,
`disabled` or `loading`.

```tsx
import { Button, TextField } from "@fyloup/psmc-ui";
import { Download } from "@fyloup/psmc-icons";

export function ExportForm({ onExport }: { onExport: () => void }) {
  return (
    <>
      <TextField label="File name" isRequired />
      <Button variant="secondary" startIcon={<Download />} onPress={onExport}>
        Export
      </Button>
    </>
  );
}
```

Each component is also its own entry with its own stylesheet, for example
`@fyloup/psmc-ui/button` and `@fyloup/psmc-ui/button.css`, so an app can ship only what it uses.
See the [repository README](https://github.com/Fyloup/psmc-ui#usage) for the list of base
stylesheets to import in that case.

## Components

- Actions: Button, IconButton, LinkButton, ToggleButton, ToggleButtonGroup, Toolbar
- Forms: Form, Fieldset, TextField, SearchField, NumberField, Slider, DropZone, FileTrigger
- Choice: Checkbox, RadioGroup, Switch, Select, ComboBox, ListBox, TagGroup
- Overlays: Modal, Popover, Tooltip, Menu
- Navigation: Link, Tabs, Breadcrumbs, Disclosure, DisclosureGroup
- Status: ProgressBar, Meter, and Toast (React Aria's unstable API, exported as
  `UNSTABLE_ToastRegion`, `UNSTABLE_Toast` and `UNSTABLE_ToastQueue`)
- Content: Card, TechTag, SectionLabel, Separator

The Storybook documentation, with every component and state, is at
https://fyloup.github.io/psmc-ui/.

## Related packages

- `@fyloup/psmc-tokens`: the design tokens as CSS custom properties.
- `@fyloup/psmc-icons`: Lucide icons with the PSMC stroke.
- `@fyloup/psmc-biome-config`: Biome rules that steer an app to these components and tokens.
