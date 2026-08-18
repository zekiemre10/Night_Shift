# config/

Oyunun **tüm ayarlanabilir değerleri** burada. Amaç basit: denge ayarı yapmak
için kod aramak zorunda kalmamak.

## Kural: sihirli sayı yasak

Oyun mantığında çıplak sayı yazılmaz.

```ts
// ❌ bu değer altı ay sonra kimsenin bulamayacağı bir yerde
this.player.x += 250 * deltaSeconds;

// ✅
import { PLAYER } from '@/config';
this.player.x += PLAYER.speed * deltaSeconds;
```

Bu kural **GAME-7 incelemelerinde** takip edilecek.

**Sihirli sayı olmayan şeyler:** ortalamak için `/ 2`, milisaniyeyi saniyeye
çevirmek için `/ 1000`, yön için `-1` / `+1`, `setOrigin(0.5)`. Bunlar denge
değeri değil, aritmetik — sabite çevirmek kodu okunmaz yapar.

## Dosyalar

| Dosya            | İçindekiler                                                        |
| ---------------- | ------------------------------------------------------------------ |
| `player.ts`      | Oyuncu: hız, can, dokunulmazlık süresi, hitbox                     |
| `combat.ts`      | Vuruş: hasar, bekleme süresi, mermi hızı, kritik                   |
| `enemy.ts`       | Düşman: hız, can, temas hasarı, doğum aralığı, aggro               |
| `room.ts`        | Oda: ölçüler, duvar/kapı, doğum kenar payı                         |
| `dev.ts`         | **Geçici** — sadece `DevScene`'in görselleri. GAME-11'de silinecek |
| `viewport.ts`    | Tuval ölçüleri (960×540) ve arka plan. Hiçbir şey import etmez     |
| `game.config.ts` | Phaser **motor** yapılandırması — oynanış değeri değil             |
| `mutable.ts`     | Katmanın altyapısı (aşağıda)                                       |
| `index.ts`       | Tek giriş noktası                                                  |

## Kullanım

Her zaman barrel üzerinden:

```ts
import { PLAYER, COMBAT, ENEMY, ROOM } from '@/config';
```

> `game.config.ts` bilerek barrel'a dahil **değil**: sahne import ettiği için
> dairesel import oluşturuyor. Ona `@/config/game.config` yolundan erişilir.

## Neden `as const` + yazılabilir kopya

Her modül önce bir **varsayılan** tanımlar (`as const`, readonly), sonra ondan
türetilmiş **yazılabilir** bir kopya export eder:

```ts
export const PLAYER_DEFAULTS = { speed: 250 /* ... */ } as const;
export const PLAYER = createConfig(PLAYER_DEFAULTS);
```

Sebebi: tip çıkarımı `as const`'tan geliyor (yanlış alan adı derleme hatası),
ama denge ayarları (**GAME-44**) ve yükseltmeler (**GAME-55**) çalışma zamanında
değer değiştirebilmeli.

`Mutable<T>` literal tipleri tabanına genişletir (`250` → `number`). Bu olmasa
`PLAYER.speed = 300` bile derleme hatası verirdi.

Ne korunur, ne serbesttir:

```ts
PLAYER.speed = 600; // ✅
applyConfigOverrides(PLAYER, { maxHealth: 120 }); // ✅
PLAYER.speeed; // ❌ derleme hatası
applyConfigOverrides(PLAYER, { spd: 300 }); // ❌ derleme hatası
applyConfigOverrides(PLAYER, { speed: 'hizli' }); // ❌ derleme hatası
```

Varsayılanlar hiç bozulmaz, o yüzden her zaman geri dönülebilir:

```ts
import { resetAllConfig } from '@/config';
resetAllConfig();
```

## Geliştirme modunda konsoldan okuma

`pnpm dev` ile açtığında tarayıcı konsolunda:

```js
NS_CONFIG.config.PLAYER; // değerleri oku
NS_CONFIG.config.PLAYER.speed = 600; // canlı değiştir, etkisi anında görülür
NS_CONFIG.defaults.PLAYER; // varsayılanlar
NS_CONFIG.reset(); // hepsini varsayılana döndür
```

`import.meta.env.DEV` ile korunuyor — **üretim derlemesinde bu blok bundle'a
hiç girmiyor**.

Kalıcı bir denge değişikliği yapıyorsan konsoldan değil **dosyadan** değiştir;
konsol sadece deneme içindir, sayfayı yenileyince kaybolur.

## JSON değil TypeScript

Otomatik tamamlama ve derleme zamanı kontrolü için. JSON'da `speeed` yazsan
kimse fark etmez; burada derleme durur.
