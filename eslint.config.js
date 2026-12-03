import { fileURLToPath } from 'node:url'
import { munieru } from '@munierujp/eslint-config'
import { defineConfig, includeIgnoreFile } from 'eslint/config'
import html from 'eslint-plugin-html'
import globals from 'globals'

const gitignorePath = fileURLToPath(new URL('.gitignore', import.meta.url))

export default defineConfig([
  includeIgnoreFile(gitignorePath, { gitignoreResolution: true }),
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
