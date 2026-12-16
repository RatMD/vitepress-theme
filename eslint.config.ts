import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import prettier from 'eslint-config-prettier/flat';
import importPlugin from 'eslint-plugin-import-x';
import vue from 'eslint-plugin-vue';

export default defineConfigWithVueTs(
    {
        name: 'vitepress-theme/generated-files',
        ignores: [
            '**/node_modules/**',
            '.qa/**',
            '.vscode/**',
            '.idea/**',
            '.fleet/**',
            '**/dist/**',
            'example/.vitepress/cache/**',
            'theme/config.mjs',
            'build/**',
            'coverage/**',
            'test-results/**',
            'playwright-report/**',
            '.tmp/**',
            'tmp/**',
            '.codex-staging/**',
            '.agents/**',
        ],
    },
    vue.configs['flat/essential'],
    vueTsConfigs.recommended,
    prettier,
    {
        name: 'vitepress-theme/conventions',
        files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
        plugins: { import: importPlugin },
        languageOptions: {
            parserOptions: { vueFeatures: { filter: false } },
        },
        rules: {
            curly: ['error', 'all'],
            'vue/multi-word-component-names': 'off',
            'vue/no-reserved-component-names': ['error', { htmlElementCaseSensitive: true }],
            'vue/padding-line-between-blocks': ['error', 'always'],
            'vue/block-lang': ['error', { script: { lang: 'ts' } }],
            'vue/enforce-style-attribute': ['error', { allow: ['scoped'] }],
            'vue/block-order': [
                'error',
                { order: ['template', 'script:not([setup])', 'script[setup]', 'style'] },
            ],
            '@typescript-eslint/consistent-type-imports': [
                'error',
                { prefer: 'type-imports', fixStyle: 'separate-type-imports' },
            ],
            'import/order': [
                'error',
                {
                    groups: [
                        'type',
                        'builtin',
                        'external',
                        'internal',
                        'parent',
                        'sibling',
                        'index',
                    ],
                    alphabetize: { order: 'asc', caseInsensitive: true },
                },
            ],
            'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
        },
    },
);
