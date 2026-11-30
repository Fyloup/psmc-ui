# @<owner>/psmc-icons

The PSMC icon set. It re-exports [Lucide](https://lucide.dev) (ISC licence) under its Lucide
names, pinned to one version (`lucide-react` 1.82.0), and ships `icons.css`, which draws every
icon with the PSMC stroke.

```tsx
import { Download, TriangleExclamationPoint } from "@<owner>/psmc-icons";
import "@<owner>/psmc-icons/icons.css";

<Download />                                   {/* decorative, aria-hidden */}
<TriangleExclamationPoint aria-label="Error" /> {/* labelled, exposed with its name */}
```

There is no `Icon` component and no name-based lookup. Import each icon you use, so that a
production bundle only contains those icons.

## Stroke

`icons.css` sets `stroke-width: 1.75` on every Lucide SVG (`svg.lucide`). A CSS
declaration overrides the `strokeWidth` attribute, so the PSMC stroke applies whatever
`strokeWidth` prop is passed.

## Reference mapping

Each icon of the PSMC design reference (`design/psmc/assets/Icons`) and its Lucide component:

| Reference icon   | Lucide component           |
| ---------------- | -------------------------- |
| `arrow-right`    | `ArrowRight`               |
| `arrow-up`       | `ArrowUp`                  |
| `arrow-down`     | `ArrowDown`                |
| `arrow-up-right` | `ArrowUpRight`             |
| `download`       | `Download`                 |
| `upload`         | `Upload`                   |
| `at`             | `AtSign`                   |
| `plus`           | `Plus`                     |
| `minus`          | `Minus`                    |
| `check`          | `Check`                    |
| `close`          | `X`                        |
| `chevron-down`   | `ChevronDown`              |
| `chevron-up`     | `ChevronUp`                |
| `chevron-left`   | `ChevronLeft`              |
| `chevron-right`  | `ChevronRight`             |
| `search`         | `Search`                   |
| `calendar`       | `Calendar`                 |
| `clock`          | `Clock`                    |
| `info`           | `Info`                     |
| `check-circle`   | `CircleCheck`              |
| `alert`          | `TriangleExclamationPoint` |
| `more`           | `Ellipsis`                 |
| `list`           | `List`                     |
| `grid`           | `LayoutGrid`               |
| `align-left`     | `TextAlignStart`           |
| `align-center`   | `TextAlignCenter`          |
| `file`           | `File`                     |
| `folder`         | `Folder`                   |
| `home`           | `House`                    |
| `settings`       | `SlidersHorizontal`        |

The mapping is tested: every row must be exported by the package.
