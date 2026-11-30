import type { StorybookConfig } from "@storybook/react-vite";

// GitHub Pages serves the repository under /<repository>/ (see .github/workflows/pages.yml). The
// Storybook CLI has no base option, so the Pages workflow sets PSMC_STORYBOOK_BASE and the build
// uses it as the Vite base. Unset, the build is served from the root, as before.
const base = process.env.PSMC_STORYBOOK_BASE;

const config: StorybookConfig = {
  stories: [
    "../../../packages/ui/src/**/*.stories.@(ts|tsx)",
    "../src/**/*.stories.@(ts|tsx)",
  ],
  addons: ["@storybook/addon-a11y"],
  framework: { name: "@storybook/react-vite", options: {} },
  viteFinal: async function applyBasePath(viteConfig) {
    if (base) viteConfig.base = base;
    return viteConfig;
  },
};

export default config;
