import js from "@eslint/js"
import globals from "globals"
import reactHooks from "eslint-plugin-react-hooks"
import reactRefresh from "eslint-plugin-react-refresh"
import tseslint from "typescript-eslint"
import { defineConfig, globalIgnores } from "eslint/config"

import site from "./eslint-rules/index.js"

const restrictedImports = (extra = []) => [
  "error",
  {
    paths: [
      {
        name: "react-router-dom",
        importNames: ["Link", "NavLink"],
        message:
          "Link through <AppLink href=…> (src/components/site/AppLink.tsx); for a Button use render={<AppLink href=… />}",
      },
    ],
    patterns: [
      {
        regex: "^lucide-react$",
        importNamePattern: "^\\*$",
        message: "Import each icon by name from lucide-react",
      },
      ...extra,
    ],
  },
]

const upward = (from, layers) => ({
  regex: `^(?:@/|(?:\\.\\./)+)(${layers.join("|")})(/|$)`,
  message: `${from} must not import ${layers.join(", ")}: dependencies point from pages → components → lib/data`,
})

const jsxRules = {
  "no-restricted-syntax": [
    "error",
    {
      selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
      message:
        "Render text as children; structured data goes through lib/seo.ts",
    },
    {
      selector: "JSXOpeningElement[name.name='button']",
      message: "Use <Button> from @/components/ui/button",
    },
    {
      selector: "JSXOpeningElement[name.name='a']",
      message: "Use <AppLink href=…> from @/components/site/AppLink",
    },
    {
      selector:
        "JSXOpeningElement[name.name='img']:not(:has(JSXAttribute[name.name='width'])), JSXOpeningElement[name.name='img']:not(:has(JSXAttribute[name.name='height']))",
      message:
        "Give every <img> its intrinsic width and height so the page does not shift",
    },
  ],
}

export default defineConfig([
  globalIgnores(["dist", ".claude", ".superpowers"]),
  {
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: "error",
    },
  },
  {
    files: ["**/*.{js,mjs}"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { projectService: true },
    },
    plugins: { site },
    rules: {
      "site/design-classes": "error",
      "site/no-raw-colour": "error",
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": "error",
      "@typescript-eslint/no-deprecated": "error",
      "@typescript-eslint/no-non-null-assertion": "error",
      "@typescript-eslint/consistent-type-assertions": [
        "error",
        { assertionStyle: "never" },
      ],
      "no-new-func": "error",
      "no-implied-eval": "off",
      "@typescript-eslint/no-implied-eval": "error",
      "no-warning-comments": "error",
      complexity: ["error", 10],
      "no-restricted-imports": restrictedImports(),
      ...jsxRules,
    },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-exports": [
        "error",
        { restrictDefaultExports: { direct: true, named: true } },
      ],
    },
  },
  {
    files: ["src/components/ui/**/*.{ts,tsx}"],
    rules: {
      "react-refresh/only-export-components": "off",
      "no-restricted-syntax": "off",
      "no-restricted-imports": restrictedImports([
        upward("components/ui", ["components/site", "pages", "data"]),
        {
          regex: "^\\.\\./site(/|$)",
          message:
            "components/ui must not import components/site: dependencies point from pages → components → lib/data",
        },
      ]),
    },
  },
  {
    files: ["src/data/**/*.ts", "src/lib/**/*.ts"],
    rules: {
      "no-restricted-imports": restrictedImports([
        upward("data and lib", ["components", "pages"]),
      ]),
    },
  },
  {
    files: ["src/components/site/AppLink.tsx"],
    rules: { "no-restricted-imports": "off", "no-restricted-syntax": "off" },
  },
  {
    files: ["src/components/site/Hawk.tsx"],
    rules: { "site/no-raw-colour": "off" },
  },
])
