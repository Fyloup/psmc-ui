import type { Decorator, Preview } from "@storybook/react-vite";
import "../../../packages/ui/src/styles.css";
import "./preview.css";

// Light is the default. The toolbar sets data-theme on <html>; it never follows prefers-color-scheme.
const withTheme: Decorator = function withTheme(Story, context) {
  const theme = context.globals.theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", theme);
  return <Story />;
};

// The PSMC grid background is the default page. A story opts out with parameters.grid = false.
const withGrid: Decorator = function withGrid(Story, context) {
  if (context.parameters.grid === false) return <Story />;
  return (
    <div className="psmc-ui-grid-bg psmc-ui-story-frame">
      <Story />
    </div>
  );
};

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Theme",
      defaultValue: "light",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        dynamicTitle: true,
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
      },
    },
  },
  decorators: [withTheme, withGrid],
  parameters: {
    layout: "fullscreen",
    a11y: { test: "error" },
  },
};

// Interaction stories finish with data-story-ready on <html>, which the Playwright suite waits for
// (design.md D11).
export const beforeEach = function clearStoryReady() {
  document.documentElement.removeAttribute("data-story-ready");
};

export const afterEach = function markStoryReady() {
  document.documentElement.setAttribute("data-story-ready", "true");
};

export default preview;
