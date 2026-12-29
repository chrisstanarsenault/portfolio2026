import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier/flat';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default defineConfig(
  globalIgnores(['dist/**', '.astro/**', '.playwright-mcp/**']),
  js.configs.recommended,
  {
    files: ['**/*.{ts,mts,cts,astro}'],
    extends: [tseslint.configs.recommended],
  },
  // Apply Astro's parser after TypeScript so it can handle the template too.
  astro.configs.recommended,
  astro.configs['jsx-a11y-recommended'],
  {
    files: ['**/*.astro'],
    rules: {
      'astro/jsx-a11y/anchor-ambiguous-text': 'warn',
    },
  },
  prettier,
);
