/**
 * SessionStart hook for Claude Code.
 *
 * `.claude/skills` is a symlink to `.agents/skills`, the skills shared by all
 * coding agents. In a checkout where Git cannot create symlinks (Windows
 * without Developer Mode, or `core.symlinks=false`), Git writes the link as a
 * small text file instead, and Claude Code finds no project skills.
 *
 * When that happens this hook tells the user how to fix the checkout and gives
 * Claude the list of shared skills so it can read them directly. When the link
 * works, or does not exist on this branch, it prints nothing.
 */

import fs from "node:fs";
import path from "node:path";

const repositoryRoot = path.resolve(import.meta.dirname, "..", "..");
const claudeSkillsPath = path.join(repositoryRoot, ".claude", "skills");
const sharedSkillsPath = path.join(repositoryRoot, ".agents", "skills");

const fixSteps = [
    "Claude Code cannot load this repository's skills: .claude/skills is a plain file instead of a symlink to .agents/skills, because Git did not create symlinks in this checkout.",
    "To fix it on Windows:",
    "1. Turn on Developer Mode (Settings > System > For developers).",
    "2. Run: git config --global core.symlinks true",
    "3. In the repository, run: git config --unset core.symlinks (removes a repository-level false, if there is one)",
    "4. Delete the .claude/skills file (rm .claude/skills), then run: git checkout -- .claude/skills",
    "5. Start a new Claude Code session.",
].join("\n");

/**
 * @param {string} folderPath
 * @returns {boolean} true when the path, after following links, is a folder.
 */
function isReachableFolder(folderPath) {
    try {
        return fs.statSync(folderPath).isDirectory();
    } catch {
        return false;
    }
}

/**
 * @param {string} skillFolderName
 * @returns {string} one list line with the skill's path and description.
 */
function describeSharedSkill(skillFolderName) {
    const skillFileRelativePath = `.agents/skills/${skillFolderName}/SKILL.md`;
    const skillFilePath = path.join(
        sharedSkillsPath,
        skillFolderName,
        "SKILL.md",
    );
    const skillFileContent = fs.readFileSync(skillFilePath, "utf8");
    const frontmatterMatch = /^---\r?\n([\s\S]*?)\r?\n---/.exec(
        skillFileContent,
    );
    const descriptionMatch = /^description:[ \t]*(\S.*)$/m.exec(
        frontmatterMatch?.[1] ?? "",
    );
    if (!descriptionMatch) {
        return `- ${skillFolderName}: ${skillFileRelativePath}`;
    }
    return `- ${skillFolderName}: ${skillFileRelativePath} (${descriptionMatch[1].trim()})`;
}

/**
 * @returns {string[]} folder names in `.agents/skills` that hold a SKILL.md.
 */
function findSharedSkillFolderNames() {
    if (!isReachableFolder(sharedSkillsPath)) {
        return [];
    }
    const sharedSkillEntries = fs.readdirSync(sharedSkillsPath, {
        withFileTypes: true,
    });
    return sharedSkillEntries
        .filter((entry) => entry.isDirectory())
        .filter((entry) =>
            fs.existsSync(path.join(sharedSkillsPath, entry.name, "SKILL.md")),
        )
        .map((entry) => entry.name);
}

function main() {
    const claudeSkillsEntry = fs.lstatSync(claudeSkillsPath, {
        throwIfNoEntry: false,
    });
    if (!claudeSkillsEntry || isReachableFolder(claudeSkillsPath)) {
        return;
    }

    const sharedSkillList = findSharedSkillFolderNames()
        .map(describeSharedSkill)
        .join("\n");
    const claudeContext = [
        "This repository's agent skills live in .agents/skills/, but they are not loaded as skills in this session because .claude/skills is not a working symlink in this checkout.",
        "When a task matches one of the skills below, read its SKILL.md with the Read tool and follow it:",
        sharedSkillList,
        "",
        "In your first reply of this session, tell the user in one or two sentences that the skills are not loaded and how to fix it, using the steps below.",
        fixSteps,
    ].join("\n");

    process.stdout.write(
        JSON.stringify({
            systemMessage: fixSteps,
            hookSpecificOutput: {
                hookEventName: "SessionStart",
                additionalContext: claudeContext,
            },
        }),
    );
}

main();
