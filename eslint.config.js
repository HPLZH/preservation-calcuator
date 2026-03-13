const globals = require("globals");
const js_configs = require("@eslint/js");
const ts_configs = require("typescript-eslint");
const react = require("eslint-plugin-react");
const react_complier = require("eslint-plugin-react-compiler")

module.exports = [
    { files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"] },
    { languageOptions: { globals: globals.browser } },
    js_configs.configs.recommended,
    ...ts_configs.config(ts_configs.configs.recommended),
    { plugins: { react, react_complier }, },
    { ignores: ["build/", "webpack.*.js", "eslint.config.js"] }
];