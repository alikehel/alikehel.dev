import { defineConfig, lazyPlugins } from "vite-plus";

import { cloudflare } from "@cloudflare/vite-plugin";
import mdx from "@mdx-js/rollup";
import rehypeShiki from "@shikijs/rehype";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { env } from "node:process";
import rehypeSlug from "rehype-slug";
import remarkFrontmatter from "remark-frontmatter";
import remarkGfm from "remark-gfm";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";

const siteUrl = "https://alikehel.dev";

export default defineConfig({
    staged: {
        "*": "vp check --fix",
    },
    lint: {
        plugins: ["oxc", "typescript", "unicorn", "react"],
        categories: {
            correctness: "warn",
        },
        env: {
            builtin: true,
            browser: true,
            node: true,
        },
        ignorePatterns: ["dist", ".wrangler", ".tanstack", "old", "src/routeTree.gen.ts", "worker-configuration.d.ts"],
        rules: {
            "constructor-super": "error",
            "for-direction": "error",
            "getter-return": "error",
            "no-async-promise-executor": "error",
            "no-case-declarations": "error",
            "no-class-assign": "error",
            "no-compare-neg-zero": "error",
            "no-cond-assign": "error",
            "no-const-assign": "error",
            "no-constant-binary-expression": "error",
            "no-constant-condition": "error",
            "no-control-regex": "error",
            "no-debugger": "error",
            "no-delete-var": "error",
            "no-dupe-class-members": "error",
            "no-dupe-else-if": "error",
            "no-dupe-keys": "error",
            "no-duplicate-case": "error",
            "no-empty": "error",
            "no-empty-character-class": "error",
            "no-empty-pattern": "error",
            "no-empty-static-block": "error",
            "no-ex-assign": "error",
            "no-extra-boolean-cast": "error",
            "no-fallthrough": "error",
            "no-func-assign": "error",
            "no-global-assign": "error",
            "no-import-assign": "error",
            "no-invalid-regexp": "error",
            "no-irregular-whitespace": "error",
            "no-loss-of-precision": "error",
            "no-misleading-character-class": "error",
            "no-new-native-nonconstructor": "error",
            "no-nonoctal-decimal-escape": "error",
            "no-obj-calls": "error",
            "no-prototype-builtins": "error",
            "no-redeclare": "error",
            "no-regex-spaces": "error",
            "no-self-assign": "error",
            "no-setter-return": "error",
            "no-shadow-restricted-names": "error",
            "no-sparse-arrays": "error",
            "no-this-before-super": "error",
            "no-unassigned-vars": "error",
            "no-undef": "error",
            "no-unexpected-multiline": "error",
            "no-unreachable": "error",
            "no-unsafe-finally": "error",
            "no-unsafe-negation": "error",
            "no-unsafe-optional-chaining": "error",
            "no-unused-labels": "error",
            "no-unused-private-class-members": "error",
            "no-unused-vars": "error",
            "no-useless-assignment": "error",
            "no-useless-backreference": "error",
            "no-useless-catch": "error",
            "no-useless-escape": "error",
            "no-with": "error",
            "preserve-caught-error": "error",
            "require-yield": "error",
            "use-isnan": "error",
            "valid-typeof": "error",
            "no-array-constructor": "error",
            "no-unused-expressions": "error",
            "react/rules-of-hooks": "error",
            "react/exhaustive-deps": "warn",
            "react/static-components": "error",
            "react/use-memo": "error",
            "react/void-use-memo": "error",
            "react/preserve-manual-memoization": "error",
            "react/immutability": "error",
            "react/globals": "error",
            "react/refs": "error",
            "react/set-state-in-effect": "error",
            "react/error-boundaries": "error",
            "react/purity": "error",
            "react/set-state-in-render": "error",
            "react/unsupported-syntax": "warn",
            "typescript/ban-ts-comment": "error",
            "typescript/no-duplicate-enum-values": "error",
            "typescript/no-empty-object-type": "error",
            "typescript/no-explicit-any": "error",
            "typescript/no-extra-non-null-assertion": "error",
            "typescript/no-misused-new": "error",
            "typescript/no-namespace": "error",
            "typescript/no-non-null-asserted-optional-chain": "error",
            "typescript/no-require-imports": "error",
            "typescript/no-this-alias": "error",
            "typescript/no-unnecessary-type-constraint": "error",
            "typescript/no-unsafe-declaration-merging": "error",
            "typescript/no-unsafe-function-type": "error",
            "typescript/no-wrapper-object-types": "error",
            "typescript/prefer-as-const": "error",
            "typescript/prefer-namespace-keyword": "error",
            "typescript/triple-slash-reference": "error",
            "vite-plus/prefer-vite-plus-imports": "error",
        },
        overrides: [
            {
                files: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"],
                rules: {
                    "constructor-super": "off",
                    "getter-return": "off",
                    "no-class-assign": "off",
                    "no-const-assign": "off",
                    "no-dupe-class-members": "off",
                    "no-dupe-keys": "off",
                    "no-func-assign": "off",
                    "no-import-assign": "off",
                    "no-new-native-nonconstructor": "off",
                    "no-obj-calls": "off",
                    "no-redeclare": "off",
                    "no-setter-return": "off",
                    "no-this-before-super": "off",
                    "no-undef": "off",
                    "no-unreachable": "off",
                    "no-unsafe-negation": "off",
                    "no-var": "error",
                    "no-with": "off",
                    "prefer-const": "error",
                    "prefer-rest-params": "error",
                    "prefer-spread": "error",
                },
            },
            {
                files: ["src/**/*"],
                jsPlugins: ["eslint-plugin-check-file"],
                rules: {
                    "check-file/filename-naming-convention": [
                        "error",
                        {
                            "**/*.{ts,tsx}": "KEBAB_CASE",
                        },
                        {
                            ignoreMiddleExtensions: true,
                        },
                    ],
                    "check-file/folder-naming-convention": [
                        "error",
                        {
                            "src/**/!^[.*": "KEBAB_CASE",
                        },
                    ],
                },
            },
            {
                // TanStack Router file-based routes use names like `__root.tsx` and `$slug.tsx`
                files: ["src/routes/**"],
                jsPlugins: ["eslint-plugin-check-file"],
                rules: {
                    "check-file/filename-naming-convention": "off",
                },
            },
        ],
        options: {
            typeAware: true,
            typeCheck: true,
        },
        jsPlugins: [
            {
                name: "vite-plus",
                specifier: "vite-plus/oxlint-plugin",
            },
        ],
    },
    fmt: {
        printWidth: 120,
        semi: true,
        singleQuote: false,
        tabWidth: 4,
        trailingComma: "all",
        sortImports: {
            customGroups: [
                {
                    groupName: "react",
                    elementNamePattern: ["react", "react/**", "react-dom", "react-dom/**", "vite", "vite-plus"],
                },
            ],
            groups: [
                "react",
                ["builtin", "external"],
                ["internal", "subpath"],
                ["parent", "sibling", "index"],
                "unknown",
            ],
        },
        sortPackageJson: {},
        sortTailwindcss: {
            stylesheet: "./src/styles/globals.css",
        },
        ignorePatterns: [
            "pnpm-lock.yaml",
            "src/routeTree.gen.ts",
            "worker-configuration.d.ts",
            "dist",
            ".wrangler",
            ".tanstack",
            "old",
        ],
    },
    server: {
        // portless assigns the port/host and passes them via env
        port: Number(env.PORT) || 3000,
        host: env.HOST,
    },
    preview: {
        port: Number(env.PORT) || 4173,
    },
    resolve: {
        tsconfigPaths: true,
    },
    plugins: lazyPlugins(() => [
        cloudflare({ viteEnvironment: { name: "ssr" } }),
        {
            enforce: "pre",
            ...mdx({
                remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: "frontmatter" }], remarkGfm],
                // Code blocks are highlighted at build time, so no highlighter ships to the browser
                rehypePlugins: [rehypeSlug, [rehypeShiki, { theme: "github-dark-default" }]],
            }),
        },
        tailwindcss(),
        tanstackStart({
            // Every page becomes static HTML at build time. Pages are found by crawling links from "/".
            prerender: {
                enabled: true,
                autoSubfolderIndex: false,
                // Entry pages link back to a section of the home page (/#work and so on); those are not pages of their own
                filter: (page) => !page.path.includes("#"),
            },
            pages: [
                { path: "/rss.xml", sitemap: { exclude: true } },
                // The sections of the home page that entry pages link back to: anchors, not pages
                ...["work", "freelance", "education", "projects"].map((id) => ({
                    path: `/#${id}`,
                    sitemap: { exclude: true },
                })),
                // Shown after sending the contact form: not linked from any page, and kept out of the sitemap
                ...["/contact/sent", "/contact/error", "/ar/contact/sent", "/ar/contact/error"].map((path) => ({
                    path,
                    sitemap: { exclude: true },
                })),
            ],
            sitemap: { enabled: true, host: siteUrl },
        }),
        react(),
    ]),
});
