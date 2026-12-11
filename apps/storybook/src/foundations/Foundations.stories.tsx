import * as lucide from "@fyloup/psmc-icons";
import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ComponentType, ReactNode } from "react";
import tokens from "../../../../design/psmc/tokens.json";
import iconsReadme from "../../../../packages/icons/README.md?raw";
import {
  colourRows,
  fontStacks,
  iconRows,
  typeGroups,
  type ValueFamily,
  type ValueRow,
  valueFamilies,
} from "./data.ts";
import "./foundations.css";

// Foundations are built at build time from design/psmc/tokens.json and the icons README (design.md
// D1). The tables are generated from the data, so a token added to the file appears here with no edit.

type IconComponent = ComponentType<{ "aria-hidden"?: "true" }>;
// Every export of the icons package is a Lucide component (forwardRef objects, not functions).
const iconComponents: Record<string, IconComponent> = Object.fromEntries(
  Object.entries(lucide) as [string, IconComponent][],
);

function Section({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section className="psmc-ui-foundations-section">
      <h2 className="psmc-ui-text-title">{title}</h2>
      {intro ? (
        <p className="psmc-ui-text-body psmc-ui-foundations-usage">{intro}</p>
      ) : null}
      {children}
    </section>
  );
}

// Light and dark columns each set data-theme, so both values show side by side on any page theme.
function ColourTable() {
  const rows = colourRows(tokens);
  return (
    <div className="psmc-ui-foundations-panel">
      {/* biome-ignore lint/correctness/noRestrictedElements: the Foundations pages document the tokens in reference tables, not app data */}
      <table className="psmc-ui-foundations-table">
        <thead className="psmc-ui-text-overline">
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Light</th>
            <th scope="col">Dark</th>
            <th scope="col">Usage</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <th scope="row">
                <code>{row.name}</code>
              </th>
              <td className="psmc-ui-foundations-theme-cell" data-theme="light">
                <ColourValue name={row.name} value={row.light} />
              </td>
              <td className="psmc-ui-foundations-theme-cell" data-theme="dark">
                <ColourValue name={row.name} value={row.dark} />
              </td>
              <td className="psmc-ui-foundations-usage">{row.usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ColourValue({ name, value }: { name: string; value: string }) {
  return (
    <span className="psmc-ui-foundations-swatch-cell">
      <span
        className="psmc-ui-foundations-swatch"
        aria-hidden="true"
        style={{ backgroundColor: `var(--psmc-ui-${name})` }}
      />
      <span className="psmc-ui-foundations-meta">{value}</span>
    </span>
  );
}

function TypeScaleTable() {
  const groups = typeGroups(tokens);
  const stacks = fontStacks(tokens);
  return (
    <div className="psmc-ui-foundations-section">
      <div className="psmc-ui-foundations-panel">
        {/* biome-ignore lint/correctness/noRestrictedElements: the Foundations pages document the tokens in reference tables, not app data */}
        <table className="psmc-ui-foundations-table">
          <thead className="psmc-ui-text-overline">
            <tr>
              <th scope="col">Font family</th>
              <th scope="col">Stack</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(stacks).map(([key, stack]) => (
              <tr key={key}>
                <th scope="row">
                  <code>{key}</code>
                </th>
                <td className="psmc-ui-foundations-meta">{stack}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {groups.map((group) => (
        <div className="psmc-ui-foundations-panel" key={group.group}>
          <h3 className="psmc-ui-text-section">{group.group}</h3>
          {group.rows.map((row) => (
            <div className="psmc-ui-foundations-type-row" key={row.name}>
              <p
                className={`psmc-ui-text-${row.name} psmc-ui-foundations-type-sample`}
              >
                The quick brown fox jumps over the lazy dog
              </p>
              <div>
                <p className="psmc-ui-foundations-meta">
                  <code>{row.name}</code> {row.fontSize} / {row.lineHeight},{" "}
                  weight {row.fontWeight}
                  {row.letterSpacing ? `, tracking ${row.letterSpacing}` : ""}
                  {row.textTransform ? `, ${row.textTransform}` : ""}
                </p>
                {row.usage ? (
                  <p className="psmc-ui-foundations-usage">{row.usage}</p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// The sample that shows a value: a bar for lengths, a rule for strokes, a corner for radii and a layer
// for opacity. A family without a sample shows the value only.
function sampleFor(family: string, name: string): ReactNode {
  const variable = `var(--psmc-ui-${name})`;
  switch (family) {
    case "spacing":
    case "size":
      return (
        <span className="psmc-ui-foundations-bar" style={{ width: variable }} />
      );
    case "stroke":
      return (
        <span
          className="psmc-ui-foundations-rule"
          style={{ height: variable }}
        />
      );
    case "radius":
      return (
        <span
          className="psmc-ui-foundations-corner"
          style={{ borderRadius: variable }}
        />
      );
    case "opacity":
      return (
        <span
          className="psmc-ui-foundations-layer"
          style={{ opacity: variable }}
        />
      );
    default:
      return null;
  }
}

function ValueTable({ family, rows }: { family: string; rows: ValueRow[] }) {
  return (
    <div className="psmc-ui-foundations-panel">
      {/* biome-ignore lint/correctness/noRestrictedElements: the Foundations pages document the tokens in reference tables, not app data */}
      <table className="psmc-ui-foundations-table">
        <thead className="psmc-ui-text-overline">
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Value</th>
            <th scope="col">Sample</th>
            <th scope="col">Usage</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <th scope="row">
                <code>{row.name}</code>
              </th>
              <td className="psmc-ui-foundations-meta">{row.value}</td>
              <td>{sampleFor(family, row.name)}</td>
              <td className="psmc-ui-foundations-usage">{row.usage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ValueFamilies({ families }: { families: ValueFamily[] }) {
  return (
    <>
      {families.map((family) => (
        <Section key={family.family} title={family.family}>
          <ValueTable family={family.family} rows={family.rows} />
        </Section>
      ))}
    </>
  );
}

function ReferenceIconTable() {
  const rows = iconRows(iconsReadme);
  return (
    <div className="psmc-ui-foundations-panel">
      {/* biome-ignore lint/correctness/noRestrictedElements: the Foundations pages document the tokens in reference tables, not app data */}
      <table className="psmc-ui-foundations-table">
        <thead className="psmc-ui-text-overline">
          <tr>
            <th scope="col">Reference icon</th>
            <th scope="col">Lucide component</th>
            <th scope="col">Icon</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const Icon = iconComponents[row.lucide];
            if (!Icon) throw new Error(`${row.lucide} is not exported`);
            return (
              <tr key={row.reference}>
                <th scope="row">
                  <code>{row.reference}</code>
                </th>
                <td className="psmc-ui-foundations-meta">{row.lucide}</td>
                <td className="psmc-ui-foundations-icon-cell">
                  <Icon aria-hidden="true" />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function IconGalleryGrid() {
  const names = Object.keys(iconComponents).sort();
  return (
    <div className="psmc-ui-foundations-gallery">
      {names.map((name) => {
        const Icon = iconComponents[name];
        if (!Icon) return null;
        return (
          <div className="psmc-ui-foundations-gallery-item" key={name}>
            <Icon aria-hidden="true" />
            <span className="psmc-ui-foundations-gallery-name">{name}</span>
          </div>
        );
      })}
    </div>
  );
}

// The tokens of the background grid. Listed by name: other tokens share the grid- prefix (the GridList's
// grid-item-min-width and grid-item-media-ratio) but do not draw the background.
const BACKGROUND_GRID_TOKENS = new Set([
  "grid-pitch",
  "grid-cross",
  "grid-opacity",
]);

function GridTokens() {
  const rows = valueFamilies(tokens).flatMap((family) =>
    family.rows.filter((row) => BACKGROUND_GRID_TOKENS.has(row.name)),
  );
  return (
    <Section
      title="Grid"
      intro="Every story renders on the grid background (psmc-ui-grid-bg). The grid is drawn with the mark colour, the cross size, the pitch and the opacity below, all from the tokens."
    >
      <ValueTable family="grid" rows={rows} />
    </Section>
  );
}

// One title for the section: each export is one story of the Foundations page.
const meta = {
  title: "Foundations",
} satisfies Meta;
export default meta;

export const Colours: StoryObj<typeof meta> = {
  render: function renderColours() {
    return (
      <Section
        title="Colour"
        intro="Each token has a light and a dark value. The light and dark columns below are rendered with data-theme, so both show at once. Usage notes are from tokens.json."
      >
        <ColourTable />
      </Section>
    );
  },
};

export const TypeScale: StoryObj = {
  render: function renderTypeScale() {
    return (
      <Section
        title="Type scale"
        intro="The eighteen styles are the psmc-ui-text-<style> classes, generated from the type section of tokens.json."
      >
        <TypeScaleTable />
      </Section>
    );
  },
  name: "Type scale",
};

export const ValueFamilyTables: StoryObj = {
  render: function renderValueFamilies() {
    return (
      <Section
        title="Tokens"
        intro="One table for each token family in tokens.json other than colour and type. The families are discovered from the file."
      >
        <ValueFamilies families={valueFamilies(tokens)} />
      </Section>
    );
  },
  name: "Spacing, radius, size, stroke and opacity",
};

export const GridBackground: StoryObj = {
  render: function renderGrid() {
    return <GridTokens />;
  },
  name: "Grid background",
};

export const ReferenceIcons: StoryObj = {
  render: function renderReferenceIcons() {
    return (
      <Section
        title="Reference icons"
        intro="The PSMC reference icons and the Lucide component each one uses. The mapping is the table in packages/icons/README.md, and the icons are the Lucide components with the PSMC stroke."
      >
        <ReferenceIconTable />
      </Section>
    );
  },
  name: "Reference icons",
};

// The full Lucide set is about 2,100 icons, too tall to screenshot. It is tagged visual-skip, so the
// visual suite does not capture it (tests/visual/stories.spec.ts). It still runs the a11y check.
export const IconGallery: StoryObj = {
  render: function renderIconGallery() {
    return (
      <Section
        title="Icon gallery"
        intro="Every Lucide component exported by the icons package, by its canonical name."
      >
        <IconGalleryGrid />
      </Section>
    );
  },
  name: "Icon gallery",
  tags: ["visual-skip"],
};
