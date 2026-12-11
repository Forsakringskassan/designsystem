import path from "node:path";
import commonjs from "@rollup/plugin-commonjs";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";

const outDir = "dist/esm";

export default {
    input: ["src/index.ts"],
    output: {
        dir: outDir,
        format: "es",
        sourcemap: true,
        sourcemapPathTransform(relativeSourcePath, sourcemapPath) {
            const absolute = path.join(sourcemapPath, relativeSourcePath);
            return path.relative(outDir, absolute);
        },
    },
    plugins: [
        typescript({
            outDir,
            declaration: false,
            declarationMap: false,
            declarationDir: undefined,
        }),
        nodeResolve(),
        commonjs(),
        {
            name: "fk:pkg-package-json",
            generateBundle() {
                this.emitFile({
                    type: "asset",
                    fileName: "package.json",
                    source: JSON.stringify({ type: "module" }, null, 2),
                });
            },
        },
    ],
};
