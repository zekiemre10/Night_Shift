/**
 * Conventional Commits: "type(scope): konu"
 * Ornek: feat(GAME-6): Vite + TypeScript + Phaser 3 iskeleti
 */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    /** Kapsam olarak ticket numarasi yaziyoruz: GAME-7 (buyuk harf serbest olmali). */
    'scope-case': [2, 'always', ['upper-case', 'lower-case', 'kebab-case']],

    /** Konu Turkce yaziliyor; buyuk/kucuk harf zorlamasi gereksiz gurultu uretiyor. */
    'subject-case': [0],

    'header-max-length': [2, 'always', 100],
    'body-max-line-length': [0],
    'footer-max-line-length': [0],
  },
};
