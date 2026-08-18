# @night-shift/game

Night Shift'in Phaser istemcisi — oyunun kendisi.

## Çalıştırma

Kökten ya da bu klasörden:

```bash
pnpm dev       # geliştirme sunucusu -> http://localhost:5173
pnpm build     # tip denetimi + üretim derlemesi -> dist/
pnpm preview   # derlenmiş çıktıyı yerelde sun -> http://localhost:4173
pnpm typecheck # sadece tip denetimi
```

`build`, `vite build`'den önce `tsc --noEmit` çalıştırır: tip hatası varsa derleme çıkmaz.

## Dizin yapısı

| Klasör         | Ne işe yarar                                                      |
| -------------- | ----------------------------------------------------------------- |
| `src/scenes`   | Phaser sahneleri (Boot, Preload, Menu, Game, GameOver...)         |
| `src/entities` | Oyun nesneleri (oyuncu, düşman, mermi, eşya)                      |
| `src/systems`  | Oyun mantığı (skor, hasar, dalga, input, kayıt) — test edilebilir |
| `src/ui`       | HUD ve arayüz bileşenleri                                         |
| `src/config`   | Sabitler, Phaser konfigürasyonu, denge değerleri                  |
| `src/assets`   | Görsel/işitsel varlıklar (kodun import ettiği)                    |
| `public/`      | Olduğu gibi kopyalanan dosyalar (favicon vb.)                     |

Her klasörün kendi `README.md`'sinde "buraya ne girer / ne girmez" yazıyor.

## Import alias

`@/` → `src/`. İki yerde tanımlı ve **ikisi birlikte güncellenmeli**:
`tsconfig.json` (`paths`) ve `vite.config.ts` (`resolve.alias`).

```ts
import { gameConfig } from '@/config/game.config';
```

## Teknik kararlar

- **Renderer `Phaser.WEBGL`** — `AUTO` değil. Hangi renderer'da olduğumuzu bilmek
  performans ölçümü için önemli. WebGL yoksa canvas'a düşme davranışı **GAME-83**'te.
- **Sabit iç çözünürlük 960×540** + `Scale.FIT` + `CENTER_BOTH`. Oyun mantığı her
  zaman 960×540 koordinat sisteminde çalışır; ekran boyutu sadece görsel ölçeği
  değiştirir, yani büyük ekrandaki oyuncu daha geniş alan görmez.
- **`pixelArt: true`, `antialias: false`** — placeholder sprite'lar bulanıklaşmasın.
- **TypeScript `strict`** açık; ayrıca `noUnusedLocals`, `noUnusedParameters`,
  `noImplicitOverride`, `verbatimModuleSyntax`.
- **Phaser 3** (3.90) kullanılıyor. Phaser 4 çıktı ama iş paketi 3 diyor; sürüm
  yükseltmesi ayrı bir karar.

## Geçici olan ne var

- `src/scenes/DevScene.ts` — dönen kare + FPS göstergesi. Sadece "iskelet ayakta mı"
  sorusunu cevaplıyor. Gerçek sahne mimarisi **GAME-11** ile gelecek ve bu sahne silinecek.
- FPS göstergesi de geçici; kalıcı HUD **GAME-63** paketinde.

## Bağımlılık

`@night-shift/shared` paketini `workspace:*` ile kullanır — oyun ve backend'in ortak
tipleri oraya yazılır, buraya kopyalanmaz.
