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

const playgroundFolder = "docs/playground";

/* Must match the paths the packages are copied to in the pr-preview workflow */
const importMapEntries = {
    "@fkui/date": "packages/date/index.js",
    "@fkui/logic": "packages/logic/index.js",
    "@fkui/vue": "packages/vue/index.esm.js",
    "@fkui/vue-labs": "packages/vue-labs/index.esm.js",
    "@fkui/icon-lib-default/dist/f/injectSpritesheet":
        "packages/icon-lib-default/injectSpritesheet.js",
};

const setupReplacements = {
    "https://unpkg.com/@fkui/theme-default@latest/dist/theme-light.css":
        "packages/theme-default/theme-light.css",
    "https://unpkg.com/@fkui/design@latest": "packages/design/fkui.css",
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

/**
 * @param {string} previewUrl
 * @returns {Promise<void>}
 */
async function updateSetup(previewUrl) {
    const filePath = path.join(playgroundFolder, "setup.ts");
    let content = await fs.readFile(filePath, "utf8");
    for (const [from, target] of Object.entries(setupReplacements)) {
        if (!content.includes(from)) {
            throw new Error(`"${from}" not found in ${filePath}`);
        }
        content = content.replace(from, () => previewUrl + target);
    }
    await fs.writeFile(filePath, content, "utf8");
}

const [arg] = process.argv.slice(2);
if (!arg) {
    throw new Error("Usage: pr-preview-playground.mjs <preview-url>");
}
const previewUrl = arg.endsWith("/") ? arg : `${arg}/`;

await updateImportMap(previewUrl);
await updateSetup(previewUrl);
