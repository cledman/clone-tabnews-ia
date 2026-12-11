import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import vitest from '@vitest/eslint-plugin';

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ['test/**/*.js', '**/*.test.js', '**/*.spec.js'],
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.recommended.rules,
    },
  },
]);

export default eslintConfig;
