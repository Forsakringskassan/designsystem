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

/* Must match the paths the packages are copied to in the pr-preview workflow */
const importMapEntries = {
    "@fkui/date": "packages/date/index.js",
    "@fkui/logic": "packages/logic/index.js",
    "@fkui/vue": "packages/vue/index.esm.js",
    "@fkui/vue-labs": "packages/vue-labs/index.esm.js",
    "@fkui/icon-lib-default/dist/f/injectSpritesheet":
        "packages/icon-lib-default/injectSpritesheet.js",
    "@fkui/theme-default/theme-light": "packages/theme-default/theme-light.css",
    "@fkui/design": "packages/design/fkui.css",
};

/**
 * @param {string} previewUrl
 * @returns {Promise<void>}
 */
async function updateImportMap(previewUrl) {
    const filePath = path.join(playgroundFolder, "import-map.json");
    const importMap = JSON.parse(await fs.readFile(filePath, "utf8"));
    for (const [name, target] of Object.entries(importMapEntries)) {
        if (!Object.hasOwn(importMap.imports, name)) {
            throw new Error(`"${name}" not found in ${filePath}`);
        }
        importMap.imports[name] = previewUrl + target;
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
const previewUrl = arg.endsWith("/") ? arg : `${arg}/`;

await updateImportMap(previewUrl);
