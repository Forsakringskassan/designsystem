# @fkui/skills

Install the package as a development dependency:

```bash
npm install --save-dev @fkui/skills
```

Add the installer to your npm `prepare` script so skills are installed when the project dependencies are installed:

```json
{
    "name": "my-app",
    "private": true,
    "scripts": {
        "prepare": "fkui-install-skills"
    },
    "devDependencies": {
        "@fkui/skills": "^7.0.0"
    }
}
```

If your project already has a `prepare` script, add `fkui-install-skills` to the existing command rather than replacing it.
You can run `npm run prepare` to update the installed skills after upgrading the package.

The installer copies the bundled `fkui-*` skills to `.agents/skills` and removes obsolete FKUI skills there.
Each installed skill contains a `.gitignore` that ignores its contents.
Files already tracked by Git remain tracked.

Use `--target` or `-t` to choose another directory:

```bash
fkui-install-skills --target .github/skills
```

The installer only removes entries with the reserved `fkui-` prefix in its target directory.
Other entries are preserved.
