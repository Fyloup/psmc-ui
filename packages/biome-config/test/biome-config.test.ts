import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, describe, expect, it } from "vitest";

// Each rule runs through the Biome CLI against a temporary consumer project that extends the shared
// config by absolute path (the same resolution a consumer gets from `extends`). Plugins declared in
// the shared config use resolutionKind "config", so they load from the shared config directory.
const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(here, "..", "..", "..");
const biomeBin = join(repoRoot, "node_modules", ".bin", "biome");
const sharedConfig = join(here, "..", "biome.json");
const repoConfig = join(repoRoot, "biome", "repo.biome.json");
const tempRoots: string[] = [];

afterAll(() => {
  for (const root of tempRoots) rmSync(root, { recursive: true, force: true });
});

function lint(
  files: Record<string, string>,
  extendsList: string[] = [sharedConfig],
) {
  const root = mkdtempSync(join(tmpdir(), "psmc-biome-"));
  tempRoots.push(root);
  writeFileSync(
    join(root, "biome.json"),
    JSON.stringify({ root: true, extends: extendsList }),
  );
  for (const [path, content] of Object.entries(files)) {
    const full = join(root, path);
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, content);
  }
  const result = spawnSync(
    biomeBin,
    ["lint", "--colors=off", "--max-diagnostics=100", "."],
    { cwd: root, encoding: "utf8" },
  );
  return { status: result.status, output: `${result.stdout}${result.stderr}` };
}

function expectFlagged(files: Record<string, string>, message: string) {
  const { status, output } = lint(files);
  expect(status, output).not.toBe(0);
  expect(output).toContain(message);
}

function expectClean(files: Record<string, string>) {
  const { status, output } = lint(files);
  expect(status, output).toBe(0);
}

const PSMC_IMPORT = "Import this from @fyloup/psmc-ui instead.";
const ICON_IMPORT = "Import icons from @fyloup/psmc-icons";
const KIT_IMPORT = "Third-party UI kits are not used in PSMC apps.";

describe("forbidden imports (built-in noRestrictedImports)", () => {
  const cases: [string, string][] = [
    ['import { Button } from "react-aria-components";', PSMC_IMPORT],
    ['import { useButton } from "react-aria";', PSMC_IMPORT],
    ['import { useSelectState } from "react-stately";', PSMC_IMPORT],
    ['import { Download } from "lucide-react";', ICON_IMPORT],
    [
      'import { Download } from "lucide-react/dist/esm/icons/download";',
      ICON_IMPORT,
    ],
    ['import { X } from "material-symbols";', ICON_IMPORT],
    ['import { FaBeer } from "react-icons";', ICON_IMPORT],
    ['import { IconAt } from "@tabler/icons-react";', ICON_IMPORT],
    ['import { Dialog } from "@mui/material";', KIT_IMPORT],
    ['import { Dialog } from "@radix-ui/react-dialog";', KIT_IMPORT],
    ['import { Dialog } from "@chakra-ui/react";', KIT_IMPORT],
    ['import { Dialog } from "@headlessui/react";', KIT_IMPORT],
    [
      'import { Button } from "@/components/ui/button";',
      "shadcn/ui components",
    ],
    ['import { Mail } from "@heroicons/react/24/outline";', ICON_IMPORT],
    ['import { Mail } from "@phosphor-icons/react";', ICON_IMPORT],
  ];
  for (const [source, message] of cases) {
    it(`flags ${source}`, () => {
      expectFlagged(
        { "src/a.tsx": `${source}\nexport const x = 1;\n` },
        message,
      );
    });
  }
  it("allows PSMC imports", () => {
    expectClean({
      "src/a.tsx":
        'import { Button } from "@fyloup/psmc-ui";\nimport { Download } from "@fyloup/psmc-icons";\nexport const x = [Button, Download];\n',
    });
  });
});

describe("raw native controls (noRestrictedElements and GritQL plugins)", () => {
  it("flags raw button", () => {
    expectFlagged(
      { "src/a.tsx": "export const x = <button>Save</button>;\n" },
      "Use Button from @fyloup/psmc-ui",
    );
  });
  it("flags raw dialog", () => {
    expectFlagged(
      { "src/a.tsx": "export const x = <dialog />;\n" },
      "Use Modal with Dialog",
    );
  });
  it("flags raw select", () => {
    expectFlagged(
      { "src/a.tsx": "export const x = <select />;\n" },
      "Use Select from @fyloup/psmc-ui",
    );
  });
  it("flags raw checkbox, radio, range and date inputs", () => {
    const cases: [string, string][] = [
      ["checkbox", "Use Checkbox from @fyloup/psmc-ui"],
      ["radio", "Use RadioGroup and Radio"],
      ["range", "Use Slider from @fyloup/psmc-ui"],
      ["date", "Use DateField or DatePicker"],
    ];
    for (const [type, message] of cases) {
      expectFlagged(
        {
          "src/a.tsx": `export const x = <input type="${type}" name="n" />;\n`,
        },
        message,
      );
    }
  });
  it("flags the other native date inputs, naming DateField or DatePicker", () => {
    for (const type of ["datetime-local", "month", "week"]) {
      expectFlagged(
        {
          "src/a.tsx": `export const x = <input type="${type}" name="n" />;\n`,
        },
        "Use DateField or DatePicker from @fyloup/psmc-ui",
      );
    }
  });
  it("flags a raw time input, naming TimeField", () => {
    expectFlagged(
      { "src/a.tsx": 'export const x = <input type="time" name="n" />;\n' },
      "Use TimeField from @fyloup/psmc-ui",
    );
  });
  it("flags a raw table, naming Table", () => {
    expectFlagged(
      { "src/a.tsx": "export const x = <table />;\n" },
      "Use Table from @fyloup/psmc-ui",
    );
  });
  it("flags raw search, number and file inputs, naming the PSMC replacement", () => {
    const cases: [string, string][] = [
      ["search", "Use SearchField from @fyloup/psmc-ui"],
      ["number", "Use NumberField from @fyloup/psmc-ui"],
      ["file", "Use FileTrigger or DropZone from @fyloup/psmc-ui"],
    ];
    for (const [type, message] of cases) {
      expectFlagged(
        {
          "src/a.tsx": `export const x = <input type="${type}" name="n" />;\n`,
        },
        message,
      );
    }
  });
  it("flags raw progress, meter and details elements, naming the PSMC replacement", () => {
    const cases: [string, string][] = [
      ["progress", "Use ProgressBar from @fyloup/psmc-ui"],
      ["meter", "Use Meter from @fyloup/psmc-ui"],
      ["details", "Use Disclosure from @fyloup/psmc-ui"],
    ];
    for (const [tag, message] of cases) {
      expectFlagged({ "src/a.tsx": `export const x = <${tag} />;\n` }, message);
    }
  });
  it("allows hidden and text inputs", () => {
    expectClean({
      "src/a.tsx":
        'export const x = [<input type="hidden" name="h" />, <input type="text" name="t" />];\n',
    });
  });
  it("flags role=dialog on any element", () => {
    expectFlagged(
      { "src/a.tsx": 'export const x = <div role="dialog" />;\n' },
      "instead of a dialog role",
    );
  });
  it("allows a hidden input", () => {
    expectClean({
      "src/a.tsx": 'export const x = <input type="hidden" name="h" />;\n',
    });
  });
  it("allows psmc-ui components", () => {
    expectClean({
      "src/a.tsx":
        'import { Checkbox } from "@fyloup/psmc-ui";\nexport const x = <Checkbox />;\n',
    });
  });
});

describe("CSS colours and shadows", () => {
  function css(body: string) {
    return { "src/a.css": `.a {\n  ${body}\n}\n` };
  }
  it("flags hex colours", () => {
    expectFlagged(css("color: #2462f2;"), "Unexpected hex color");
  });
  for (const fn of [
    "rgb(36 98 242)",
    "rgba(0, 0, 0, 0.5)",
    "hsl(220 90% 50%)",
    "hwb(0 0% 0%)",
    "lab(50 10 10)",
    "lch(50 10 10)",
    "oklab(0.5 0.1 0.1)",
    "oklch(0.5 0.1 200)",
    "color(srgb 1 0 0)",
  ]) {
    it(`flags ${fn}`, () => {
      expectFlagged(css(`color: ${fn};`), "--psmc-ui- colour token");
    });
  }
  for (const name of [
    "red",
    "blue",
    "white",
    "black",
    "rebeccapurple",
    "gray",
  ]) {
    it(`flags named colour ${name}`, () => {
      expectFlagged(css(`color: ${name};`), "named colour");
    });
  }
  it("flags box-shadow", () => {
    expectFlagged(
      css("box-shadow: 0 1px 2px var(--psmc-ui-line);"),
      "not shadows",
    );
  });
  it("flags drop-shadow", () => {
    expectFlagged(
      css("filter: drop-shadow(0 1px 1px var(--psmc-ui-line));"),
      "drop-shadow",
    );
  });
  it("allows token colours, transparent, currentColor and lengths", () => {
    expectClean(
      css(
        "color: var(--psmc-ui-ink);\n  background: transparent;\n  fill: currentColor;\n  padding: 8px;",
      ),
    );
  });
});

describe("repository-only rules do not ship with the shared config", () => {
  it("does not flag length literals through the shared config alone", () => {
    expectClean({ "src/a.css": ".a {\n  padding: 8px;\n  opacity: 0.6;\n}\n" });
  });
});

describe("repository-only rules (biome/repo.biome.json)", () => {
  // The temporary project mirrors packages/ui so that the includes globs match.
  function repoLint(path: string, body: string) {
    return lint({ [path]: body }, [sharedConfig, repoConfig]);
  }

  it("flags a length literal in packages/ui CSS", () => {
    const { status, output } = repoLint(
      "packages/ui/src/a.css",
      ".a {\n  padding: 8px;\n}\n",
    );
    expect(status, output).not.toBe(0);
    expect(output).toContain("length literal");
  });
  it("flags a numeric opacity in packages/icons CSS", () => {
    const { status, output } = repoLint(
      "packages/icons/a.css",
      ".a {\n  opacity: 0.6;\n}\n",
    );
    expect(status, output).not.toBe(0);
    expect(output).toContain("numeric opacity");
  });
  it("flags a class without the psmc-ui- prefix", () => {
    const { status, output } = repoLint(
      "packages/ui/src/a.css",
      ".bad-name {\n  color: var(--psmc-ui-ink);\n}\n",
    );
    expect(status, output).not.toBe(0);
    expect(output).toContain("psmc-ui-");
  });
  it("flags an .is-* state class", () => {
    const { status, output } = repoLint(
      "packages/ui/src/a.css",
      ".is-hover {\n  color: var(--psmc-ui-ink);\n}\n",
    );
    expect(status, output).not.toBe(0);
    expect(output).toContain("data attributes");
  });
  it("allows stroke widths, durations and the documented lucide class exception", () => {
    const { status, output } = repoLint(
      "packages/icons/icons.css",
      "svg.lucide {\n  stroke-width: 1.75;\n}\n.psmc-ui-x {\n  transition: transform 0.15s;\n}\n",
    );
    expect(status, output).toBe(0);
  });

  it("flags any other class without the psmc-ui- prefix in icons.css", () => {
    const { status, output } = repoLint(
      "packages/icons/icons.css",
      ".other {\n  stroke-width: 1.75;\n}\n",
    );
    expect(status, output).not.toBe(0);
    expect(output).toContain("psmc-ui-");
  });
});
