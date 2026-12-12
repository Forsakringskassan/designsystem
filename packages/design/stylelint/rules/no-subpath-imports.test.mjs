import { describe, it } from "node:test";
import stylelint from "stylelint";
import plugin from "../index.js";

const ruleName = "fkui/no-subpath-imports";

async function lint(code, options = true) {
    const { results } = await stylelint.lint({
        code,
        config: {
            plugins: [plugin],
            rules: {
                [ruleName]: options,
            },
        },
    });
    const [{ warnings, parseErrors, invalidOptionWarnings }] = results;
    return { warnings, parseErrors, invalidOptionWarnings };
}

function message(url) {
    return `Unexpected subpath import "${url}", only "@fkui/design" and supported subpaths may be imported (${ruleName})`;
}

describe("disallowed imports", () => {
    it("should warn when using @use with src path", async (t) => {
        const { warnings, parseErrors } = await lint(
            `@use "@fkui/design/src/foo.scss";`,
        );
        t.assert.deepStrictEqual(parseErrors, []);
        t.assert.partialDeepStrictEqual(warnings, [
            {
                line: 1,
                column: 7,
                endLine: 1,
                endColumn: 32,
                rule: ruleName,
                severity: "error",
                text: message("@fkui/design/src/foo.scss"),
            },
        ]);
    });

    it("should warn when using @import with src path", async (t) => {
        const { warnings, parseErrors } = await lint(
            `@import '@fkui/design/src/foo';`,
        );
        t.assert.deepStrictEqual(parseErrors, []);
        t.assert.partialDeepStrictEqual(warnings, [
            {
                line: 1,
                column: 10,
                endColumn: 30,
                rule: ruleName,
                text: message("@fkui/design/src/foo"),
            },
        ]);
    });

    it("should warn when using @forward with src path", async (t) => {
        const { warnings } = await lint(`@forward "@fkui/design/src/foo";`);
        t.assert.strictEqual(warnings.length, 1);
        t.assert.strictEqual(warnings[0].text, message("@fkui/design/src/foo"));
    });

    it("should warn for each url in @import with multiple urls", async (t) => {
        const { warnings } = await lint(
            `@import "@fkui/design/src/foo", "@fkui/design/src/bar";`,
        );
        t.assert.deepStrictEqual(
            warnings.map((it) => it.text),
            [message("@fkui/design/src/foo"), message("@fkui/design/src/bar")],
        );
    });

    it("should handle ~ and pkg: prefixes", async (t) => {
        const { warnings } = await lint(`
            @use "~@fkui/design/src/foo";
            @use "pkg:@fkui/design/src/bar";
        `);
        t.assert.deepStrictEqual(
            warnings.map((it) => it.text),
            [
                message("~@fkui/design/src/foo"),
                message("pkg:@fkui/design/src/bar"),
            ],
        );
    });

    it("should handle @use with namespace and configuration", async (t) => {
        const { warnings } = await lint(
            `@use "@fkui/design/src/foo" as foo with ($a: "@fkui/design/src/bar");`,
        );
        t.assert.deepStrictEqual(
            warnings.map((it) => it.text),
            [message("@fkui/design/src/foo")],
        );
    });

    it("should warn for subpaths not in allow list", async (t) => {
        const { warnings } = await lint(`@use "@fkui/design/src/foo";`, [
            true,
            [{ name: "@fkui/design", allow: ["@fkui/design/src/bar"] }],
        ]);
        t.assert.deepStrictEqual(
            warnings.map((it) => it.text),
            [message("@fkui/design/src/foo")],
        );
    });

    it("should warn for non-src subpaths by default", async (t) => {
        const { warnings } = await lint(`@use "@fkui/design/lib/fonts.css";`);
        t.assert.deepStrictEqual(
            warnings.map((it) => it.text),
            [message("@fkui/design/lib/fonts.css")],
        );
    });

    it("should not match `*` across directories", async (t) => {
        const { warnings } = await lint(
            `@use "@fkui/design/src/core/mixins/breakpoints";`,
            [
                true,
                [{ name: "@fkui/design", allow: ["@fkui/design/src/core/*"] }],
            ],
        );
        t.assert.deepStrictEqual(
            warnings.map((it) => it.text),
            [message("@fkui/design/src/core/mixins/breakpoints")],
        );
    });

    it("should handle multiple packages", async (t) => {
        const { warnings } = await lint(
            `
            @use "@fkui/design/src/foo";
            @use "@fkui/theme-default/src/bar";
            @use "@fkui/theme-default/dist/baz";
        `,
            [
                true,
                [
                    { name: "@fkui/design" },
                    {
                        name: "@fkui/theme-default",
                        allow: ["@fkui/theme-default/dist/**"],
                    },
                ],
            ],
        );
        t.assert.deepStrictEqual(
            warnings.map((it) => it.text),
            [
                message("@fkui/design/src/foo"),
                `Unexpected subpath import "@fkui/theme-default/src/bar", only "@fkui/theme-default" and supported subpaths may be imported (${ruleName})`,
            ],
        );
    });
});

describe("allowed imports", () => {
    it("should not warn for package root", async (t) => {
        const { warnings } = await lint(`
            @use "@fkui/design";
            @import "@fkui/design";
        `);
        t.assert.deepStrictEqual(warnings, []);
    });

    it("should not warn for other packages", async (t) => {
        const { warnings } = await lint(`
            @use "@fkui/theme-default/src/foo";
            @use "@fkui/design-extra/src/foo";
            @use "./src/foo";
        `);
        t.assert.deepStrictEqual(warnings, []);
    });

    it("should not warn for imports matching allow list", async (t) => {
        const { warnings } = await lint(
            `
            @use "@fkui/design/src/core/config-variables";
            @use "@fkui/design/src/core/mixins/breakpoints.scss";
            @use "@fkui/design/src/core/mixins/_breakpoints";
            @import "~@fkui/design/src/fonts";
            @use "pkg:@fkui/design/lib/fonts.css";
        `,
            [
                true,
                [
                    {
                        name: "@fkui/design",
                        allow: [
                            "@fkui/design/src/core/**",
                            "@fkui/design/src/fonts.scss",
                            "@fkui/design/lib/*.css",
                        ],
                    },
                ],
            ],
        );
        t.assert.deepStrictEqual(warnings, []);
    });

    it("should not warn for unrelated at-rules", async (t) => {
        const { warnings } = await lint(`
            @include foo("@fkui/design/src/foo");
            @media screen { .foo { color: red; } }
        `);
        t.assert.deepStrictEqual(warnings, []);
    });
});

describe("options", () => {
    for (const [description, options] of [
        ["object instead of array", { allow: ["foo"] }],
        ["missing name", [{ allow: ["foo"] }]],
        ["non-string pattern", [{ name: "foo", allow: [1] }]],
        ["unknown property", [{ name: "foo", ignore: [] }]],
    ]) {
        it(`should report invalid options (${description})`, async (t) => {
            const { invalidOptionWarnings } = await lint(`@use "foo";`, [
                true,
                options,
            ]);
            t.assert.strictEqual(invalidOptionWarnings.length, 1);
        });
    }
});
