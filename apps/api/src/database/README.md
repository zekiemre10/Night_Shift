# database/

Veritabanı bağlantısı ve göç (migration) altyapısı.

| Dosya            | Ne işe yarar                                                                                                                       |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `data-source.ts` | TypeORM CLI'nin kullandığı `DataSource`. Uygulama bağlantıyı `TypeOrmModule` ile kurar; ikisi de ayarları `config/env.ts`'ten okur |
| `migrations/`    | Göç dosyaları. Elle düzenlenir, sırayla çalışır                                                                                    |

## Kurallar

- **Şema değişikliği her zaman göç ile.** `synchronize` her ortamda kapalı;
  üretimde açılması `env.ts` tarafından engelleniyor.
- Göç dosyaları **commit edildikten sonra değiştirilmez**. Çalışmış bir göçü
  düzeltmek için yeni bir göç yazılır.
- Her göçün çalışan bir `down()` metodu olmalı — geri alınamayan göç, geri
  alınamayan dağıtım demek.

## Komutlar

```bash
pnpm --filter @night-shift/api migration:generate src/database/migrations/AciklayiciAd
pnpm --filter @night-shift/api migration:run
pnpm --filter @night-shift/api migration:revert
```

Üçü de önce `nest build` çalıştırır ve göçü derlenmiş çıktı üzerinden yürütür;
böylece TypeScript sürümüne bağlı bir çalışma zamanı (ts-node) gerekmiyor.
