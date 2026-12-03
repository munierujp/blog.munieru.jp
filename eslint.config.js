import path from 'node:path'
import { munieru } from '@munierujp/eslint-config'
import { defineConfig, includeIgnoreFile } from 'eslint/config'
import html from 'eslint-plugin-html'
import globals from 'globals'

export default defineConfig([
  includeIgnoreFile(path.join(import.meta.dirname, '.gitignore'), { gitignoreResolution: true }),
  ...munieru({ filesJs: ['**/*.html'] }),
  {
    files: ['**/*.html'],
    plugins: { html },
    languageOptions: {
      sourceType: 'script',
      globals: {
        ...globals.browser,
        ...globals.jquery,
        ScrollHint: 'readonly'
      }
    }
  }
])
