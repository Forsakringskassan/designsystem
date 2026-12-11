import type { Console } from "node:console";
import { parseArgs } from "node:util";
import { type InstallOptions, installSkills } from "./install.ts";

export interface CliOptions extends Omit<InstallOptions, "targetDirectory"> {
    console: Console;
    version: string;
}

const usage = `Usage: fkui-install-skills [options]

Options:
  -t, --target <directory>  Install skills to this directory (default: .agents/skills)
  -v, --version             Show version
  -h, --help                Show help`;

function getArgs(
    args: string[],
    console: Console,
): { help: boolean; version: boolean; target: string } | null {
    try {
        const { values } = parseArgs({
            args,
            options: {
                help: {
                    type: "boolean",
                    short: "h",
                    default: false,
                },
                target: {
                    type: "string",
                    short: "t",
                    default: ".agents/skills",
                },
                version: {
                    type: "boolean",
                    short: "v",
                    default: false,
                },
            },
            allowPositionals: false,
            strict: true,
        });
        return values;
    } catch (error) {
        console.error(error instanceof Error ? error.message : String(error));
        console.error(usage);
        return null;
    }
}

export async function cli(
    argv: string[],
    options: CliOptions,
): Promise<number> {
    const { console } = options;

    const parsedArgs = getArgs(argv, console);
    if (!parsedArgs) {
        return 1;
    }

    const { help, target, version } = parsedArgs;

    if (help) {
        console.log(usage);
        return 0;
    }

    if (version) {
        console.log(`fkui-install-skills ${options.version}`);
        return 0;
    }

    try {
        await installSkills({ ...options, targetDirectory: target });
        console.log(`Installed FKUI skills to "${target}"`);
        return 0;
    } catch (error) {
        console.error(error instanceof Error ? error.message : String(error));
        return 1;
    }
}
