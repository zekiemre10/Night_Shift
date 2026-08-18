import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import prettierConfig from 'eslint-config-prettier';

export default tseslint.config(
  {
    ignores: ['**/dist/**', '**/node_modules/**', '**/.husky/**'],
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['**/*.{ts,tsx,js,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: { ...globals.browser },
    },
    rules: {
      /**
       * Staj projesinde bastan sert kural ilerlemeyi durdurur:
       * "any" simdilik uyari, hata degil. Sıkılastirma ayri bir karar.
       */
      '@typescript-eslint/no-explicit-any': 'warn',

      /** Oyun dongusunde olu degisken ve yeniden atanmayan let gercek hata sebebi. */
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
      'prefer-const': 'error',

      /** Konsol ciktisi uretim derlemesinde istenmiyor; uyari/hata serbest. */
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'smart'],
    },
  },

  {
    /** Yapilandirma dosyalari tarayicida degil Node'da calisir. */
    files: ['**/*.config.{ts,js,mjs}', 'eslint.config.js', 'commitlint.config.js'],
    languageOptions: { globals: { ...globals.node } },
  },

  /** Prettier ile catisan bicim kurallarini kapatir — EN SONDA olmali. */
  prettierConfig,
);
