import type * as fsPromises from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { getSkills } from "./get-skills.ts";

export type SkillsFileSystem = Pick<
    typeof fsPromises,
    "cp" | "mkdir" | "readdir" | "realpath" | "rm" | "writeFile"
>;

export interface InstallOptions {
    cwd: string;
    fs: SkillsFileSystem;
    skillsDirectory: string;
    targetDirectory: string;
}

function isWithin(parent: string, child: string): boolean {
    const pathFromParent = relative(parent, child);
    if (pathFromParent === "") {
        return true;
    }
    return (
        pathFromParent !== ".." &&
        !pathFromParent.startsWith(`..${sep}`) &&
        !isAbsolute(pathFromParent)
    );
}

export async function installSkills(options: InstallOptions): Promise<void> {
    const { cwd, fs, skillsDirectory, targetDirectory } = options;
    const target = resolve(cwd, targetDirectory);
    const source = resolve(skillsDirectory);

    if (isWithin(target, source) || isWithin(source, target)) {
        throw new Error(
            "The target directory must not overlap the bundled skills directory.",
        );
    }

    const availableSkills = await getSkills(source, fs);

    await fs.mkdir(target, { recursive: true });
    const actualTarget = await fs.realpath(target);
    const actualSource = await fs.realpath(source);

    if (
        isWithin(actualTarget, actualSource) ||
        isWithin(actualSource, actualTarget)
    ) {
        throw new Error(
            "The target directory must not overlap the bundled skills directory.",
        );
    }

    const installedSkills = await getSkills(actualTarget, fs);
    for (const extraneous of installedSkills.difference(availableSkills)) {
        await fs.rm(resolve(actualTarget, extraneous), {
            recursive: true,
            force: true,
        });
    }

    for (const skill of availableSkills) {
        const destination = resolve(actualTarget, skill);
        await fs.rm(destination, { recursive: true, force: true });
        await fs.cp(resolve(source, skill), destination, { recursive: true });
        await fs.writeFile(resolve(destination, ".gitignore"), "*\n");
    }
}
