import { munieru } from '@munierujp/eslint-config'
import { defineConfig } from 'eslint/config'
import html from 'eslint-plugin-html'
import globals from 'globals'

export default defineConfig([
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
