module.exports = {
    plugins: [require.resolve("./index.js")],
    rules: {
        "fkui/deprecated-variable": true,
        "fkui/no-subpath-imports": [
            true,
            [
                {
                    name: "@fkui/design",
                    allow: [
                        "@fkui/design/lib/**",
                        "@fkui/design/src/fkui",
                        "@fkui/design/src/fonts",
                        "@fkui/design/src/components/**",
                    ],
                },
            ],
        ],
    },
};
