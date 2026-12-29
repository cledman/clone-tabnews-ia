import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import vitest from '@vitest/eslint-plugin';

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ['test/**/*.js', '**/*.test.js', '**/*.spec.js'],
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      'vitest/no-mocks-import': 'error',
      'vitest/no-restricted-vi-methods': [
        'error',
        {
          mock: 'Mocks are not allowed per AGENTS.md',
          doMock: 'Mocks are not allowed per AGENTS.md',
        },
      ],
    },
  },
]);

export default eslintConfig;
