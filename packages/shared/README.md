# @night-shift/shared

Oyun (`apps/game`) ve backend (`apps/api`) arasında paylaşılan tipler, sabitler
ve saf yardımcı fonksiyonlar.

## Kurallar

- Buraya **sadece** her iki taraftan da import edilebilen kod girer.
- Phaser, DOM veya Node API bağımlılığı **eklenmez** — çalışma zamanı bağımsız kalsın.
- API sözleşmesi (istek/yanıt tipleri) burada tek yerde durur; iki tarafa kopyalanmaz.

## Kullanım

```ts
import { SHARED_PACKAGE_NAME } from '@night-shift/shared';
```

Tüketen paketler bağımlılığı `"@night-shift/shared": "workspace:*"` olarak tanımlar.
