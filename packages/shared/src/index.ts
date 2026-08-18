/**
 * @night-shift/shared — oyun (apps/game) ve backend (apps/api) arasında
 * paylaşılan tipler, sabitler ve saf yardımcı fonksiyonlar.
 *
 * Kural: buraya SADECE her iki taraftan da import edilebilen kod girer.
 * Phaser'a, DOM'a veya Node API'lerine bağımlılık eklemeyin.
 */

/** Paketin canlı olduğunu doğrulayan geçici işaret; ilk gerçek tip gelince silinecek. */
export const SHARED_PACKAGE_NAME = '@night-shift/shared';
