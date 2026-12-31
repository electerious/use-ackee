import config from '@electerious/eslint-config'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  ...config,
  {
    files: ['src/**/*.js', 'test/**/*.js'],
    languageOptions: {
      globals: {
        location: 'readonly',
        window: 'readonly',
      },
    },
  },
  {
    files: ['test/browser.js'],
    rules: {
      'import-x/dynamic-import-chunkname': 'off',
    },
  },
])
