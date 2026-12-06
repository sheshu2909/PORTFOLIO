import { readFile, writeFile, readdir, rm } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = process.cwd();
const ssrDir = path.join(root, "dist-ssr");
const indexPath = path.join(root, "dist", "index.html");
const MOUNT = '<div id="root"></div>';

async function main() {
  // The SSR bundle is emitted as a single entry; find it rather than assume a name.
  const entries = (await readdir(ssrDir)).filter((f) => f.endsWith(".js"));
  if (entries.length !== 1) {
    throw new Error(`expected one SSR entry in dist-ssr, found: ${entries.join(", ") || "none"}`);
  }

  const mod = await import(pathToFileURL(path.join(ssrDir, entries[0])).href);
  if (typeof mod.render !== "function") {
    throw new Error(`${entries[0]} does not export render()`);
  }

  const html = mod.render();
  if (!html || html.length < 1000) {
    throw new Error(`rendered markup looks empty (${html ? html.length : 0} chars)`);
  }

  const source = await readFile(indexPath, "utf8");
  if (!source.includes(MOUNT)) {
    throw new Error(`mount point ${MOUNT} not found in dist/index.html`);
  }

  await writeFile(indexPath, source.replace(MOUNT, `<div id="root">${html}</div>`), "utf8");

  console.log(
    `prerendered dist/index.html: ${html.length} chars of HTML, mount point replaced`
  );
}

main()
  .then(() => rm(ssrDir, { recursive: true, force: true }))
  .catch(async (error) => {
    console.error(`prerender failed: ${error.message}`);
    await rm(ssrDir, { recursive: true, force: true });
    process.exit(1);
  });
