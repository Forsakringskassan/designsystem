---
name: commit-message
description: Writes commit messages for this repository. Use when creating, amending or rewording commits.
title: commit-message
---

## Format

```text
type: short summary (refs XYZ-1234)

Optional longer description explaining why the change was made.
```

Commit messages are checked by commitlint (`@forsakringskassan/commitlint-config`) in a `commit-msg` hook.
The messages are used to generate the changelog.

## Scope

Do not add a scope to `feat` and `fix` commits.
The scope (e.g. the affected package) is added automatically when the changelog is generated, so write `fix: ...`, not `fix(vue): ...` or `feat(logic): ...`.

A scope is acceptable for other types where it adds information, for example `chore(deps): ...` or `refactor(eslint): ...`.

## Issue reference

The subject must end with an issue reference, commitlint rejects the commit otherwise:

- `(fixes XYZ-1234)` when the commit completely resolves the issue.
- `(refs XYZ-1234)` when it is only part of the work.

If you don't know the issue number, first look for it in the related GitHub issue (if any, see below), otherwise ask the user for it; never invent one.

- Changes that touch production code (anything shipped in a published package) should reference a proper issue, otherwise the change can't be traced back to why it was made.
- Other changes (tests, docs, tooling, CI, dependencies, agent instructions etc.) may use the placeholder `SFKUI-6500` when there is no specific issue.

This is not a strict rule: if the user explicitly wants to use the placeholder for a production change, do so, but point out that it loses traceability.

### GitHub issues

When the work relates to a GitHub issue, reference it in the body (not the subject) in addition to the issue reference in the subject:

- `fixes #123` when the commit completely resolves the GitHub issue (GitHub closes it automatically when merged).
- `refs #123` when it is only part of the work.

The GitHub issue may mention the issue number to use in the subject (e.g. in the description or comments, readable with `gh issue view <number> --comments`).
Use it if present; if not, ask the user as described above.

```text
fix: cancel pending debounce on unmount in `ICalendarMonthGrid` (fixes XYZ-1234)

The debounced resize handler could fire after the component was unmounted.

fixes #1234
```

## Subject and body

- Write the commit message in English, regardless of the language used in the conversation with the user.
- The full header line (type, subject and issue reference) must be at most 100 characters, enforced by commitlint.
  Aim for 72 characters or less when possible, as recommended by the commit template.
- Start the subject with a lowercase letter, use imperative mood, and don't end with a period (before the issue reference).
- Wrap code identifiers in backticks, e.g. ``fix: pass arguments to `debounce()` when `immediate` is set (refs XYZ-1234)``.
- Add a body, separated by a blank line, when the reason for the change isn't obvious from the subject.
  Describe why, not how.
  Body lines have no length limit.

## Breaking changes

A breaking change is anything that requires consumers to change their code or that changes existing behaviour they may depend on: removed or renamed exports, props, events, slots or CSS classes, changed function signatures or defaults, raised peer dependency versions etc.

- Mark it by starting a paragraph in the body with `BREAKING CHANGE:` followed by a description of what breaks and how consumers should migrate.
- Before committing, explain to the user what is breaking and what effect it has (e.g. that it triggers a new major version), and get their confirmation.
  Don't commit a breaking change the user hasn't acknowledged.
- If you suspect a change might be breaking but aren't sure, ask instead of guessing.

## Types

| Type       | Use for                                             |
| ---------- | --------------------------------------------------- |
| `feat`     | A new user-visible feature or API.                  |
| `fix`      | A user-visible bug fix.                             |
| `refactor` | Code changes without user-visible behaviour change. |
| `perf`     | Performance improvements.                           |
| `docs`     | Documentation only.                                 |
| `test`     | Test changes only.                                  |
| `style`    | Cosmetic changes only.                              |
| `build`    | Build process only.                                 |
| `ci`       | CI/CD configuration only.                           |
| `revert`   | Reverting a commit.                                 |
| `chore`    | Anything not fitting the other types.               |

Pick the type from the user's perspective: an internal helper that consumers can't see is `refactor`, even if it is new code.

## Committing

- Keep one logical change per commit.
  When the user asks for separate commits (e.g. one per component), follow that.
- The pre-commit hook runs `lint-staged` (Prettier and ESLint) and may modify staged files.
  If commitlint rejects the message, fix the message and commit again; don't bypass hooks with `--no-verify`.
- Only commit or push when the user asks.
