import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
export default [
  { ignores: ["dist/**", ".site/**"] },
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      globals: globals.node,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { react },
    settings: { react: { version: "detect" } },
    rules: { ...react.configs.recommended.rules, "react/prop-types": "off" },
  },
  {
    files: ["src/main.js", "scripts/browser.js"],
    languageOptions: { globals: globals.browser },
  },
];
