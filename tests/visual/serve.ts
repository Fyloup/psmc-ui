// Serves apps/storybook/storybook-static for the visual suite (design.md D12).
const root = `${import.meta.dir}/../../apps/storybook/storybook-static`;
const port = Number(process.env.PORT ?? 6006);

Bun.serve({
  port,
  async fetch(req) {
    const url = new URL(req.url);
    const path = decodeURIComponent(
      url.pathname === "/" ? "/index.html" : url.pathname,
    );
    if (path.includes("..")) return new Response("forbidden", { status: 403 });
    const file = Bun.file(`${root}${path}`);
    return (await file.exists())
      ? new Response(file)
      : new Response("not found", { status: 404 });
  },
});
console.log(`serving ${root} on http://localhost:${port}`);
