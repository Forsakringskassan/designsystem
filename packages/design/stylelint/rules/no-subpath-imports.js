const path = require("node:path");
const stylelint = require("stylelint");

/**
 * @typedef { import("postcss").Root } Root
 * @typedef { import("postcss").AtRule } AtRule
 */

/**
 * @typedef {Object} PackageEntry
 * @property {string} name - Package name, e.g. `@fkui/design`.
 * @property {string[]} [allow] - Glob patterns of full import paths that may
 * be imported, e.g. `@fkui/design/src/core/**`.
 */

/**
 * @typedef {Object} ImportPath
 * @property {string} url - The imported url as written in the source.
 * @property {number} index - Offset of the url in the at-rule params.
 */

const ruleName = "fkui/no-subpath-imports";
const messages = stylelint.utils.ruleMessages(ruleName, {
    rejected: (url, name) =>
        `Unexpected subpath import "${url}", only "${name}" and supported subpaths may be imported`,
});

const atRules = new Set(["use", "import", "forward"]);
const importPrefix = /^(?:~|pkg:)/;

/** @type {PackageEntry[]} */
const defaultOptions = [{ name: "@fkui/design", allow: [] }];

/**
 * Normalize a sass path so `foo/_bar.scss`, `foo/bar.scss` and `foo/bar`
 * compare equal.
 *
 * @param {string} url
 * @returns {string}
 */
function normalize(url) {
    return url
        .replace(/\.(?:scss|sass|css)$/, "")
        .replace(/(^|\/)_([^/]+)$/, "$1$2");
}

/**
 * Find the package entry the url is a deep import of, if any.
 *
 * @param {PackageEntry[]} entries
 * @param {string} url
 * @returns {PackageEntry | undefined}
 */
function findPackage(entries, url) {
    return entries.find((it) => url.startsWith(`${it.name}/`));
}

/**
 * @param {PackageEntry} entry
 * @param {string} url
 * @returns {boolean}
 */
function isAllowed(entry, url) {
    const normalizedUrl = normalize(url);
    const patterns = entry.allow ?? [];
    return patterns.some(
        (pattern) =>
            path.posix.matchesGlob(url, pattern) ||
            path.posix.matchesGlob(normalizedUrl, normalize(pattern)),
    );
}

/**
 * @param {AtRule} node
 * @returns {IterableIterator<ImportPath>}
 */
function* extractImports(node) {
    const { params } = node;
    for (const match of params.matchAll(/(["'])(.*?)\1/g)) {
        yield { url: match[2], index: match.index + 1 };

        /* `@use` and `@forward` only take a single url, any further strings
         * belongs to `with (..)` or similar */
        if (node.name !== "import") {
            return;
        }
    }
}

/**
 * @param {unknown} value
 * @returns {boolean}
 */
function isString(value) {
    return typeof value === "string";
}

/**
 * @param {unknown} value
 * @returns {boolean}
 */
function isPackageEntry(value) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return false;
    }
    const { name, allow, ...rest } = /** @type {Record<string, unknown>} */ (
        value
    );
    if (Object.keys(rest).length > 0 || !isString(name)) {
        return false;
    }
    return (
        allow === undefined || (Array.isArray(allow) && allow.every(isString))
    );
}

/**
 * @param {unknown} value
 * @returns {boolean}
 */
function isPackageEntries(value) {
    return Array.isArray(value) && value.every(isPackageEntry);
}

/**
 * @param {boolean} actual
 * @param {PackageEntry[]} [options]
 */
function rule(actual, options) {
    /**
     * @param {Root} root
     */
    function noSubpathImports(root, result) {
        const validOptions = stylelint.utils.validateOptions(
            result,
            ruleName,
            { actual },
            {
                actual: options,
                possible: isPackageEntries,
                optional: true,
            },
        );
        if (!validOptions) {
            return;
        }

        const entries = options ?? defaultOptions;

        root.walkAtRules(
            /**
             * @param {AtRule} node
             */
            (node) => {
                if (!atRules.has(node.name.toLowerCase())) {
                    return;
                }

                for (const { url, index } of extractImports(node)) {
                    const bare = url.replace(importPrefix, "");
                    const entry = findPackage(entries, bare);
                    if (!entry || isAllowed(entry, bare)) {
                        continue;
                    }

                    const offset = `@${node.name}${node.raws.afterName ?? " "}`
                        .length;
                    stylelint.utils.report({
                        result,
                        ruleName,
                        message: messages.rejected(url, entry.name),
                        node,
                        index: offset + index,
                        endIndex: offset + index + url.length,
                    });
                }
            },
        );
    }

    return noSubpathImports;
}

module.exports = stylelint.createPlugin(ruleName, rule);
module.exports.messages = messages;
module.exports.ruleName = ruleName;
