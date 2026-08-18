# @night-shift/api

Night Shift backend'i — **NestJS + PostgreSQL**.

## Çalıştırma

```bash
# 1) Ortam dosyasını hazırla (bir kez)
cp apps/api/.env.example apps/api/.env
#    .env içindeki DATABASE_PASSWORD değerini kendin belirle

# 2) PostgreSQL'i ayağa kaldır (depo kökünden)
pnpm db:up

# 3) Göçleri çalıştır
pnpm --filter @night-shift/api migration:run

# 4) API'yi başlat
pnpm dev:api
```

Sonra: **http://localhost:3000/health**

```json
{ "status": "ok", "info": { "database": { "status": "up" } } }
```

Veritabanı erişilemiyorsa aynı uç **503** döner — bu bilerek böyle: `/health`
"süreç ayakta mı" değil "iş görebiliyor mu" sorusunu cevaplıyor.

| Komut                                                                          | Ne yapar                                |
| ------------------------------------------------------------------------------ | --------------------------------------- |
| `pnpm db:up` / `pnpm db:down` / `pnpm db:logs`                                 | PostgreSQL konteyneri (kökten)          |
| `pnpm dev:api`                                                                 | API'yi izleme modunda başlatır (kökten) |
| `pnpm --filter @night-shift/api build`                                         | `dist/` üretir                          |
| `pnpm --filter @night-shift/api start`                                         | Derlenmiş çıktıyı çalıştırır            |
| `pnpm --filter @night-shift/api migration:run`                                 | Bekleyen göçleri uygular                |
| `pnpm --filter @night-shift/api migration:revert`                              | Son göçü geri alır                      |
| `pnpm --filter @night-shift/api migration:generate src/database/migrations/Ad` | Entity değişikliğinden göç üretir       |

## Gizli değerler

**Gerçek parola/anahtar yalnızca `.env` dosyasında durur.** Koda, `.env.example`
dosyasına, commit mesajına veya PR açıklamasına yazılmaz.

`.env` `.gitignore`'da; `.env.example` ise şablon olarak commit edilir ve
**sadece yer tutucu** değer içerir.

> Bu ekipte daha önce bir anahtar commit mesajına düştü ve parola rotasyonu
> gerekti. Kural bu yüzden var.

Yanlışlıkla commit ettiysen: parolayı **hemen değiştir**, sonra geçmişi temizle.
Sadece geçmişi temizlemek yetmez — push edildiği anda sızmış sayılır.

## Neden PostgreSQL (bilinçli sapma)

Ekip standardı NestJS + **MongoDB**. Bu projede veritabanı olarak **PostgreSQL**
seçildi. Sebep: liderlik tablosu ve koşu (run) kayıtları ilişkisel ve sıralama
ağırlıklı veriler — sıralı sorgular, indeksli sıralama ve tutarlı sayaçlar
PostgreSQL'de hem daha basit hem daha hızlı.

Sapma bilinçlidir ve GAME-91 kapsamında kayıt altına alınmıştır.

## Yapı

```
apps/api/
├─ docker-compose.yml     # yerel PostgreSQL
├─ .env.example           # şablon — gerçek değerler .env'de
└─ src/
   ├─ main.ts             # giriş noktası
   ├─ app.module.ts       # kök modül: config + TypeORM + health
   ├─ config/env.ts       # ortam değişkeni doğrulama
   ├─ health/             # GET /health
   └─ database/           # DataSource + göçler
```

## Derleme aracı notu

Nest CLI değil doğrudan `tsc` kullanılıyor. Sebep: depo TypeScript 7 kullanıyor
ve Nest CLI'nin ihtiyaç duyduğu programatik derleyici API'si TypeScript 7.0'da
yok (7.1'de dönmesi bekleniyor). `tsc` dekoratör metadata'sını (`emitDecoratorMetadata`)
üretiyor, NestJS bağımlılık enjeksiyonu sorunsuz çalışıyor.

Nest CLI geri geldiğinde `nest build`'e dönmek tek satırlık bir değişiklik.

## Şema değişiklikleri

Her zaman göç ile. `synchronize` kapalı ve üretimde açılması `config/env.ts`
tarafından engelleniyor. Ayrıntı: [src/database/README.md](src/database/README.md).
