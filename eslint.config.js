import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import eslintReact from "@eslint-react/eslint-plugin";
import reactHooks from "eslint-plugin-react-hooks";

export default tseslint.config(
  { ignores: ["dist", "dist-ssr", "node_modules", "docs", "_archive", ".superpowers", ".pnpm-store", ".sixth", "public", "test-results", "playwright-report"] },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: { ecmaVersion: 2022, globals: globals.browser },
    plugins: { "@eslint-react": eslintReact, "react-hooks": reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,
      // SEC-2: no raw HTML injection
      "@eslint-react/dom-no-dangerously-set-innerhtml": "error",
      "@eslint-react/dom-no-unsafe-target-blank": "error",
    },
  },
);
