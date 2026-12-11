import { type Dirent } from "node:fs";
import type * as fsPromises from "node:fs/promises";

const fkuiSkillPrefix = "fkui-";

function isRelevant(entry: Dirent): boolean {
    return entry.isDirectory() && entry.name.startsWith(fkuiSkillPrefix);
}

/** @internal */
export async function getSkills(
    source: string,
    fs: Pick<typeof fsPromises, "readdir">,
): Promise<Set<string>> {
    const entries = await fs.readdir(source, { withFileTypes: true });
    return new Set(entries.filter(isRelevant).map((entry) => entry.name));
}
