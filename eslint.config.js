import js from "@eslint/js";
import typescript from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import prettierPlugin from "eslint-plugin-prettier";
import tailwindcssPlugin from "eslint-plugin-tailwindcss";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import importPlugin from "eslint-plugin-import";

export default [
  {
    ignores: [
      "src/assets/css/*",
      "saleor/*",
      "dist",
      ".next",
      "next-env.d.ts",
      "tsup.config.ts",
      "tailwind.config.ts",
      "src/hooks/use-toast.ts",
      "eslint.config.js",
    ],
  },
  {
    files: ["**/*.{js,ts,jsx,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        tsconfigRootDir: process.cwd(),
        project: "./tsconfig.json",
        sourceType: "module",
      },
    },
    plugins: {
      "@typescript-eslint": typescript,
      prettier: prettierPlugin,
      tailwindcss: tailwindcssPlugin,
      "react-hooks": reactHooksPlugin,
      import: importPlugin,
    },
    rules: {
      "no-console": "warn",
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/naming-convention": "off",
      "no-useless-escape": "off",
      "@typescript-eslint/no-non-null-asserted-optional-chain": "off",
      "no-case-declarations": "off",
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "prettier/prettier": "off",
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/no-explicit-any": "error",
      "sort-imports": [
        "error",
        {
          ignoreCase: true,
          ignoreDeclarationSort: true,
        },
      ],
      "import/newline-after-import": ["error", { exactCount: true, count: 1 }],
      "import/order": [
        "warn",
        {
          groups: ["external", "internal", "index", "builtin", "unknown"],
          "newlines-between": "always",
          distinctGroup: true,
          pathGroups: [
            { pattern: "react", group: "external" },
            { pattern: "next", group: "external" },
            { pattern: "sanity", group: "external" },
            { pattern: "components", group: "internal" },
            { pattern: "^[./]", group: "index" },
          ],
          alphabetize: {
            order: "asc",
            caseInsensitive: true,
          },
        },
      ],
    },
  },
  {
    files: ["scripts/**/*.js"],
    languageOptions: {
      parserOptions: {
        project: null, // Disable TypeScript parsing for JS files
      },
    },
  },
  {
    languageOptions: {
      globals: {
        jest: true,
      },
    },
  },
];
