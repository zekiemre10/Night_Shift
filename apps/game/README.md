# @night-shift/game

Night Shift'in Phaser istemcisi — oyunun kendisi. Depodaki tek "gerçek"
uygulama şimdilik burasıdır.

## Dizin yapısı

| Klasör | Ne işe yarar |
| ------ | ------------ |
| `src/scenes` | Phaser sahneleri (Boot, Preload, Menu, Game, GameOver...) |
| `src/entities` | Oyun nesneleri (oyuncu, düşman, mermi, eşya) |
| `src/systems` | Oyun mantığı (skor, hasar, dalga, input, kayıt) — test edilebilir |
| `src/ui` | HUD ve arayüz bileşenleri |
| `src/config` | Sabitler, Phaser konfigürasyonu, denge değerleri |
| `src/assets` | Görsel/işitsel varlıklar |

Her klasörün kendi `README.md`'sinde "buraya ne girer / ne girmez" yazıyor.

## Durum

Bu paket şu an **iskelet**. Vite + TypeScript + Phaser kurulumu ve build
script'leri **GAME-6** kapsamında gelecek; `src/main.ts` o zaman gerçek
`Phaser.Game` başlatmasıyla değiştirilecek.

## Bağımlılık

`@night-shift/shared` paketini `workspace:*` ile kullanır — oyun ve backend'in
ortak tipleri oraya yazılır, buraya kopyalanmaz.
