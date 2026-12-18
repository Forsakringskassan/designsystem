import assert from "node:assert/strict";
import { Console } from "node:console";
import { snapshot, test } from "node:test";
import { Volume } from "memfs";
import { WritableStreamBuffer } from "stream-buffers";
import type { CliOptions } from "./cli.ts";
import { cli } from "./cli.ts";
import type { SkillsFileSystem } from "./install.ts";

snapshot.setDefaultSnapshotSerializers([(value) => value]);

interface TestContext {
    fs: Volume["promises"];
    options: CliOptions;
    stdout: WritableStreamBuffer;
    stderr: WritableStreamBuffer;
    volume: Volume;
}

function createContext(files: Record<string, string> = {}): TestContext {
    const volume = Volume.fromJSON(
        {
            "/package/skills/fkui-component-lookup/SKILL.md": "skill contents",
            "/package/skills/fkui-component-lookup/components.json": "{}",
            ...files,
        },
        "/",
    );
    const stdout = new WritableStreamBuffer();
    const stderr = new WritableStreamBuffer();
    const options = {
        console: new Console(stdout, stderr),
        cwd: "/project",
        fs: volume.promises as unknown as SkillsFileSystem,
        skillsDirectory: "/package/skills",
        version: "test-version",
    };

    return { fs: volume.promises, options, stdout, stderr, volume };
}

function contents(buffer: WritableStreamBuffer): string {
    const value = buffer.getContentsAsString();
    return typeof value === "string" ? value : "";
}

test("shows help and version", async (t) => {
    const helpContext = createContext();

    assert.equal(await cli(["--help"], helpContext.options), 0);
    t.assert.snapshot(contents(helpContext.stdout));

    const versionContext = createContext();
    assert.equal(await cli(["--version"], versionContext.options), 0);
    t.assert.snapshot(contents(versionContext.stdout));
});

test("installs skills to the default target", async (t) => {
    const context = createContext();
    const { fs } = context;

    assert.equal(await cli([], context.options), 0);
    const defaultSkill = await fs.readFile(
        "/project/.agents/skills/fkui-component-lookup/SKILL.md",
        "utf8",
    );
    assert.equal(defaultSkill, "skill contents");
    assert.equal(
        await fs.readFile(
            "/project/.agents/skills/fkui-component-lookup/.gitignore",
            "utf8",
        ),
        "*\n",
    );
    t.assert.snapshot(contents(context.stdout));
});

test("installs skills to a custom target", async (t) => {
    const context = createContext();
    const { fs } = context;

    assert.equal(await cli(["--target", "custom/skills"], context.options), 0);
    assert.equal(
        await fs.readFile(
            "/project/custom/skills/fkui-component-lookup/components.json",
            "utf8",
        ),
        "{}",
    );
    assert.equal(
        await fs.readFile(
            "/project/custom/skills/fkui-component-lookup/.gitignore",
            "utf8",
        ),
        "*\n",
    );
    t.assert.snapshot(contents(context.stdout));
});

test("adds an ignore file to each skill on reinstall", async () => {
    const context = createContext({
        "/package/skills/fkui-other/SKILL.md": "other skill",
        "/project/.agents/skills/fkui-component-lookup/.gitignore": "old",
    });
    const { fs } = context;

    assert.equal(await cli([], context.options), 0);
    for (const skill of ["fkui-component-lookup", "fkui-other"]) {
        assert.equal(
            await fs.readFile(
                `/project/.agents/skills/${skill}/.gitignore`,
                "utf8",
            ),
            "*\n",
        );
    }
});

test("removes stale FKUI skills and preserves other entries", async () => {
    const context = createContext({
        "/project/.agents/skills/fkui-old/old.txt": "old",
        "/project/.agents/skills/another-skill/keep.txt": "keep",
    });
    const { fs } = context;

    assert.equal(await cli([], context.options), 0);
    await assert.rejects(
        fs.readFile("/project/.agents/skills/fkui-old/old.txt", "utf8"),
    );
    assert.equal(
        await fs.readFile(
            "/project/.agents/skills/another-skill/keep.txt",
            "utf8",
        ),
        "keep",
    );
});

test("rejects unknown options", async (t) => {
    const context = createContext();

    assert.equal(await cli(["--unknown"], context.options), 1);
    t.assert.snapshot(contents(context.stderr));
});

test("rejects an overlapping target", async (t) => {
    const context = createContext();

    assert.equal(await cli(["--target", "/package"], context.options), 1);
    t.assert.snapshot(contents(context.stderr));
});

test("rejects a target symlink into the bundled skills", async (t) => {
    const context = createContext();
    const { fs } = context;
    await fs.mkdir("/project", { recursive: true });
    await fs.symlink("/package/skills", "/project/linked-skills", "dir");

    assert.equal(await cli(["--target", "linked-skills"], context.options), 1);
    t.assert.snapshot(contents(context.stderr));
    assert.equal(
        await fs.readFile(
            "/package/skills/fkui-component-lookup/SKILL.md",
            "utf8",
        ),
        "skill contents",
    );
});
