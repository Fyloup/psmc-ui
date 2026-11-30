# Agent kit

The agent kit makes AI coding agents build UI with psmc-ui instead of hand-building it. It has three parts:

- `skills/psmc-design-system/SKILL.md`, a Claude Code skill: setup, the component inventory, which component to use when, icons, tokens and theme rules, tone, and the Biome config.
- `CLAUDE.md.snippet`, 11 lines for a `CLAUDE.md` or `AGENTS.md` that tells the agent to load the skill and to use psmc-ui only.
- This README, which sets up the skill, the React Aria MCP server and npm auth.

Replace `fyloup` with the GitHub owner of the packages, as in the rest of the repository.

## 1. Install the skill globally

Claude Code reads user skills from `~/.claude/skills/`. Run these from a clone of this repository, so the skill is available in every project:

```sh
mkdir -p "$HOME/.claude/skills"
rm -rf "$HOME/.claude/skills/psmc-design-system"
cp -R agent/skills/psmc-design-system "$HOME/.claude/skills/"
```

Check the result:

```sh
test -f "$HOME/.claude/skills/psmc-design-system/SKILL.md" && echo "skill installed"
```

Run the same commands again after pulling a new version of the skill.

## 2. Add the CLAUDE.md snippet

Choose one place:

- All projects: append the snippet to `~/.claude/CLAUDE.md`.
- One project: append it to the project's `CLAUDE.md` or `AGENTS.md`.

```sh
cat agent/CLAUDE.md.snippet >> "$HOME/.claude/CLAUDE.md"
```

## 3. Add the React Aria MCP server

React Aria publishes an MCP server for its documentation, `@react-aria/mcp`. The agent uses it to look up React Aria props and behaviour when it works on psmc-ui. Add it to Claude Code for your user, so it is available in every project:

```sh
claude mcp add --scope user react-aria -- npx @react-aria/mcp@1.2.1
```

Check that it is registered:

```sh
claude mcp list
```

The command above follows the package's README for Claude Code (`claude mcp add react-aria npx @react-aria/mcp@latest`), with `--scope user` added so the server is global. The version is pinned to 1.2.1, the latest stable release when this kit was written, so every machine runs the same server. To upgrade, change the version in this command and in `agent/kit.test.ts`.

## 4. Configure npm auth for GitHub Packages

The psmc-ui packages are published to GitHub Packages, which needs authentication even for public packages.

1. Create a classic personal access token with the `read:packages` scope (GitHub, Settings, Developer settings, Personal access tokens, Tokens (classic)).
2. Export it in your shell profile, so that it is never written to a file in a repository:

   ```sh
   export GITHUB_TOKEN=<your token>
   ```

3. In each consuming project, add this `.npmrc` (it holds no secret, so it can be committed):

   ```ini
   @fyloup:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
   ```

4. Install the packages and the shared Biome config:

   ```sh
   bun add @fyloup/psmc-ui @fyloup/psmc-icons
   bun add -d @fyloup/psmc-biome-config
   ```

In CI, store the token as a repository secret and pass it as `GITHUB_TOKEN`. The root README has a workflow example.

## 5. Check the setup

- The skill file exists at `~/.claude/skills/psmc-design-system/SKILL.md`.
- `claude mcp list` shows `react-aria`.
- `bun install` in a consuming project resolves `@fyloup/psmc-ui` without an authentication error.
