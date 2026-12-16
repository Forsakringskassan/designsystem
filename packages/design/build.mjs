import fs from "node:fs/promises";
import path from "node:path/posix";
import { styleText } from "node:util";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";
import postcss, { CssSyntaxError } from "postcss";
import { verifyVars } from "postcss-verify-variables";
import * as sass from "sass";

const themeLight = await fs.readFile(
    new URL(import.meta.resolve("@fkui/theme-default/theme-light")),
    "utf8",
);

async function postprocess(css, from, to, { minify, sourceMap }) {
    /** @type {import("cssnano").Options} */
    const cssnanoOptions = {
        preset: ["default", { discardComments: { removeAll: true } }],
    };
    const plugins = [
        autoprefixer,
        verifyVars({
            global: themeLight,
            ignore: ["--f-font-family"], // Used by fonts.scss
        }),
        minify ? cssnano(cssnanoOptions) : false,
    ].filter(Boolean);
    return await postcss(plugins).process(css, {
        from,
        to,
        map: { prev: sourceMap },
    });
}

/**
 *
 * @param {number} size
 * @returns {string}
 */
function prettySize(size) {
    if (size < 1024) {
        return `${size} B`;
    }
    if (size < 1024 * 1024) {
        const divisor = 1024;
        const rounded = (size / divisor).toFixed(2);
        return `${rounded} kB`;
    }
    const divisor = 1024 * 1024;
    const rounded = (size / divisor).toFixed(2);
    return `${rounded} mB`;
}

async function compileSass(src, dst) {
    const data = /* SCSS */ `
        @use "src/core/config-variables" with (
            $asset-path: "assets",
            $asset-path-images: "assets/images"
        );
        @use "${src}"
    `;
    const result = sass.compileString(data, {
        style: "expanded",
        loadPaths: ["."],
        sourceMap: true,
        sourceMapIncludeSources: true,

        /* consider all current active deprecations to be fatal, i.e. fail the build */
        fatalDeprecations: Object.values(sass.deprecations)
            .filter((it) => it.status === "active")
            .map((it) => it.id),
    });

    const development = await postprocess(result.css, src, dst, {
        minify: false,
        sourceMap: result.sourceMap,
    });
    const production = await postprocess(result.css, src, dst, {
        minify: true,
        sourceMap: result.sourceMap,
    });
    const { dir, name } = path.parse(dst);

    await fs.writeFile(dst, development.css, "utf8");
    await fs.writeFile(
        path.join(dir, `${name}.min.css`),
        production.css,
        "utf8",
    );
    console.log(
        styleText("cyan", dst),
        "written  ",
        styleText("bold", prettySize(development.css.length)),
        "| min:",
        prettySize(production.css.length),
    );
}

await fs.rm("lib", { recursive: true, force: true });
await fs.mkdir("lib", { recursive: true });

console.group();
try {
    await compileSass("src/fkui.scss", "lib/fkui.css");
    await compileSass("src/fonts.scss", "lib/fonts.css");
} catch (err) {
    console.log();
    if (err instanceof CssSyntaxError) {
        console.error(`${err.file}:${err.line}:${err.column}: ${err.reason}`);
        console.log(err.showSourceCode());
        process.exitCode = 1;
    } else {
        throw err;
    }
}
console.groupEnd();
