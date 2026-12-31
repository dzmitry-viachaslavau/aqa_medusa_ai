import eslint from '@eslint/js'
import prettier from 'eslint-config-prettier'
import playwright from 'eslint-plugin-playwright'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig(
  globalIgnores(['stand/', 'playwright-report/', 'test-results/']),
  eslint.configs.recommended,
  {
    files: ['**/*.ts'],
    // Rules that read types: they catch a missing await and any "any".
    extends: [tseslint.configs.strictTypeChecked],
    languageOptions: {
      parserOptions: { projectService: true },
    },
    rules: {
      // Playwright needs "({}, use)" when a fixture has no dependencies.
      'no-empty-pattern': ['error', { allowObjectPatternsAsParameters: true }],
    },
  },
  {
    files: ['tests/**/*.ts'],
    extends: [playwright.configs['flat/recommended']],
    rules: {
      // Project rules: these are errors, not warnings.
      'playwright/no-focused-test': 'error',
      'playwright/no-skipped-test': 'error',
      'playwright/no-wait-for-timeout': 'error',
      'playwright/expect-expect': 'error',
      // The plugin does not report test.fixme, so this rule does.
      'no-restricted-properties': [
        'error',
        { object: 'test', property: 'fixme', message: 'Fix the test or delete it.' },
      ],
    },
  },
  // Last: turns off the rules that Prettier covers.
  prettier,
)
