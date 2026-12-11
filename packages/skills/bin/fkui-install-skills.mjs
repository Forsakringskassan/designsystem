#!/usr/bin/env node

import { Console } from "node:console";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { cli } from "../dist/index.mjs";
import packageJson from "../package.json" with { type: "json" };

const argv = process.argv.slice(2);
const console = new Console(process.stdout, process.stderr);
const cwd = process.cwd();
const skillsDirectory = fileURLToPath(new URL("../skills/", import.meta.url));
const { version } = packageJson;

process.exitCode = await cli(argv, {
    console,
    cwd,
    fs,
    skillsDirectory,
    version,
});
