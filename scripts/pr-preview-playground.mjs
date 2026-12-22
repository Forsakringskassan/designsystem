/**
 * Points the Vue playground (docs/playground) to the packages deployed
 * together with a PR preview.
 *
 * Must run before the documentation is built so the playground link in the
 * documentation uses the same packages.
 *
 * Usage: node scripts/pr-preview-playground.mjs <preview-url>
 */

import fs from "node:fs/promises";
import path from "node:path";

const playgroundFolder = path.join(import.meta.dirname, "../docs/playground");

/**
 * @param {string} previewUrl
 * @returns {Promise<void>}
 */
async function updateImportMap(previewUrl) {
    const filePath = path.join(playgroundFolder, "import-map.json");
    const importMap = JSON.parse(await fs.readFile(filePath, "utf8"));

    /* Must match the packages copied in the pr-preview workflow */
    const packages = new Set([
        "date",
        "logic",
        "vue",
        "vue-labs",
        "icon-lib-default",
        "theme-default",
        "design",
    ]);

    const unpkgPrefix = /^https:\/\/unpkg\.com\/@fkui\/([^@/]+)@latest\//;
    const replaced = new Set();
    for (const [name, url] of Object.entries(importMap.imports)) {
        const match = unpkgPrefix.exec(url);
        if (!match || !packages.has(match[1])) {
            continue;
        }
        const [prefix, pkg] = match;
        const filename = url.slice(prefix.length);
        importMap.imports[name] = `${previewUrl}/packages/${pkg}/${filename}`;
        replaced.add(pkg);
    }

    const missing = packages.difference(replaced);
    if (missing.size > 0) {
        const names = [...missing].map((pkg) => `@fkui/${pkg}`);
        throw new Error(`${names.join(", ")} not found in ${filePath}`);
    }

    await fs.writeFile(
        filePath,
        `${JSON.stringify(importMap, null, 4)}\n`,
        "utf8",
    );
}

const [arg] = process.argv.slice(2);
if (!arg) {
    throw new Error("Usage: pr-preview-playground.mjs <preview-url>");
}
const previewUrl = arg.replace(/\/+$/, "");

await updateImportMap(previewUrl);
