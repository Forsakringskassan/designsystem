import assert from "node:assert/strict";
import test from "node:test";
import { Volume } from "memfs";
import { type GetSkillNamesFileSystem, getSkills } from "./get-skills.ts";

function createFileSystem(
    files: Record<string, string>,
): GetSkillNamesFileSystem {
    return Volume.fromJSON(files, "/")
        .promises as unknown as GetSkillNamesFileSystem;
}

test("keeps only directories with the FKUI prefix", async () => {
    const fs = createFileSystem({
        "/package/skills/fkui-button/SKILL.md": "",
        "/package/skills/other-skill/SKILL.md": "",
        "/package/skills/fkui-readme.txt": "",
    });

    assert.deepEqual(
        await getSkills("/package/skills", fs),
        new Set(["fkui-button"]),
    );
});

test("returns discovered skill names as a set", async () => {
    const fs = createFileSystem({
        "/package/skills/fkui-zebra/SKILL.md": "",
        "/package/skills/fkui-button/SKILL.md": "",
    });

    assert.deepEqual(
        await getSkills("/package/skills", fs),
        new Set(["fkui-zebra", "fkui-button"]),
    );
});
