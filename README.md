# Night Shift

Tarayıcıda çalışan, **Phaser 3** ile yazılan bir oyun. Üç kişilik bir ekiple
geliştiriliyor; iş `GAME-xx` paketleri hâlinde bölünüyor ve her şey PR ile giriyor.

<!--
TODO: Oyunun konsepti burada 2-3 cümleyle anlatılacak (tür, temel mekanik, hedef).
Ekip konsepti netleştirince doldurulmalı; şu an teknik iskelet aşamasındayız.
-->

Nasıl çalıştığımız — dal, commit ve PR kuralları — [CONTRIBUTING.md](CONTRIBUTING.md) içinde.

## Hızlı başlangıç

```bash
git clone https://github.com/zekiemre10/Night_Shift.git
cd Night_Shift
pnpm install
pnpm dev
```

Tarayıcıda http://localhost:5173 açılır. `pnpm install` aynı zamanda Git
kancalarını da kurar — ayrı bir kurulum adımı yok.

## Gereksinimler

| Araç    | Sürüm       | Not                                                    |
| ------- | ----------- | ------------------------------------------------------ |
| Node.js | **24.18.0** | `.nvmrc` ile sabit, `engines` ile zorunlu (`>=24 <25`) |
| pnpm    | **11.22.0** | `packageManager` alanı ile sabit, Corepack indirir     |

nvm kullanıyorsan doğru Node sürümüne geçmek için:

```bash
nvm use          # .nvmrc dosyasını okur
```

pnpm'i ayrıca kurmana gerek yok, Node ile gelen Corepack hallediyor:

```bash
corepack enable  # pnpm komutunu PATH'e ekler
```

### Windows'ta `corepack enable` hata verirse

Node `C:\Program Files` altındayken "EPERM / operation not permitted" alırsın.
Shim'leri kullanıcı dizinine kur ve o dizini PATH'e ekle:

```bash
mkdir -p "$HOME/.corepack-bin"
corepack enable --install-directory "$HOME/.corepack-bin"
# sonra bu dizini kalıcı olarak PATH'e ekle
```

`corepack pnpm install` şeklinde ön ekle kullanmak da işe yarar **ama** kökteki
`build` / `lint` gibi script'ler içeride `pnpm -r` çağırdığı için `pnpm`
komutunun PATH'te olması gerekir.

## Komutlar

Kökten çalıştırılır:

| Komut                                | Ne yapar                                                  |
| ------------------------------------ | --------------------------------------------------------- |
| `pnpm install`                       | Tüm workspace bağımlılıklarını ve Git kancalarını kurar   |
| `pnpm dev`                           | Oyunu geliştirme modunda başlatır → http://localhost:5173 |
| `pnpm build`                         | Tüm paketleri derler (tip denetimi dâhil)                 |
| `pnpm preview`                       | Derlenmiş oyunu yerelde sunar → http://localhost:4173     |
| `pnpm test`                          | Tüm testleri çalıştırır (script'i olanlar)                |
| `pnpm typecheck`                     | Tip denetimi                                              |
| `pnpm lint`                          | ESLint — tüm depo                                         |
| `pnpm lint:fix`                      | ESLint, düzeltebildiklerini düzeltir                      |
| `pnpm format`                        | Prettier ile biçimlendirir                                |
| `pnpm format:check`                  | Biçim bozuksa hata verir (CI için)                        |
| `pnpm dev:api`                       | Backend'i izleme modunda başlatır → http://localhost:3000 |
| `pnpm db:up` / `db:down` / `db:logs` | Yerel PostgreSQL konteyneri                               |

Tek pakete komut göndermek için:

```bash
pnpm --filter @night-shift/game <komut>
```

## Backend (API)

Oyun tek başına çalışır; backend sadece skor/koşu kayıtları gerektiğinde lazım.

```bash
cp apps/api/.env.example apps/api/.env   # bir kez; DATABASE_PASSWORD'ü doldur
pnpm db:up                                # PostgreSQL (Docker)
pnpm --filter @night-shift/api migration:run
pnpm dev:api                              # http://localhost:3000/health
```

`/health` veritabanına da bakar: bağlantı varsa **200**, yoksa **503** döner.

**Gizli değerler yalnızca `apps/api/.env` içinde durur** — koda, `.env.example`
dosyasına veya commit mesajına yazılmaz. Ayrıntı: [apps/api/README.md](apps/api/README.md).

## Dizin yapısı

```
Night_Shift/
├─ apps/
│  ├─ game/            # @night-shift/game — Phaser 3 + Vite + TS istemcisi
│  │  ├─ index.html
│  │  ├─ vite.config.ts
│  │  ├─ tsconfig.json
│  │  ├─ public/       # olduğu gibi kopyalanan dosyalar (favicon)
│  │  └─ src/
│  │     ├─ main.ts    # giriş noktası
│  │     ├─ scenes/    # Phaser sahneleri
│  │     ├─ entities/  # oyun nesneleri (oyuncu, düşman, mermi...)
│  │     ├─ systems/   # oyun mantığı (skor, hasar, dalga, input)
│  │     ├─ ui/        # HUD ve arayüz bileşenleri
│  │     ├─ config/    # sabitler, Phaser konfigürasyonu, denge değerleri
│  │     └─ assets/    # görsel/işitsel varlıklar
│  └─ api/             # @night-shift/api — NestJS + PostgreSQL backend
│     ├─ docker-compose.yml
│     ├─ .env.example
│     └─ src/
│        ├─ config/    # ortam değişkeni doğrulama
│        ├─ health/    # GET /health
│        └─ database/  # DataSource + göçler
└─ packages/
   └─ shared/          # @night-shift/shared — ortak tipler ve sabitler
```

Her klasörde ne işe yaradığını anlatan bir `README.md` var. "Bu dosyayı nereye
koyayım" diye düşünüyorsan önce o README'ye bak.

### Yapılandırma

Oyuncu hızı, hasar, bekleme süresi gibi **tüm ayarlanabilir değerler**
[`apps/game/src/config`](apps/game/src/config/README.md) altında. Oyun mantığında
çıplak sayı yazılmaz — `250` yerine `PLAYER.speed`.

```ts
import { PLAYER, COMBAT, ENEMY, ROOM } from '@/config';
```

Geliştirme modunda değerler tarayıcı konsolundan okunabilir ve canlı
değiştirilebilir (`NS_CONFIG`); üretim derlemesinde bu blok bundle'a girmez.
Ayrıntı için [config/README.md](apps/game/src/config/README.md).

### Paket sınırları

- Oyun ve backend'in ortak kullandığı her tip/sabit `packages/shared` içine yazılır,
  iki tarafa kopyalanmaz.
- `packages/shared` Phaser'a, DOM'a veya Node API'lerine bağımlı olmaz.
- Kullanıcıya görünen tüm metinler yerelleştirilebilir olmalıdır (TR + EN).

## Kod kalitesi

Biçim tartışmasını araca yaptırıyoruz. `pnpm install` sonrası kancalar kurulur ve:

| An                   | Ne çalışır                                | Ne olur                                                                                                                   |
| -------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `git commit`         | `lint-staged` → ESLint `--fix` + Prettier | Sadece **staged** dosyalara bakar; düzeltilebilenleri düzeltip commit'e ekler, düzeltilemeyen lint hatasında commit durur |
| `git commit` (mesaj) | `commitlint`                              | Conventional Commits'e uymayan mesajı reddeder                                                                            |

Kancada test çalıştırılmıyor — commit'i yavaşlatır. Testler CI'da (**GAME-85**).

Kural seviyeleri:

- `@typescript-eslint/no-explicit-any` → **uyarı**. Baştan sert kural ilerlemeyi
  durdurur; sıkılaştırma ayrı bir karar olacak.
- `@typescript-eslint/no-unused-vars` ve `prefer-const` → **hata**. Oyun döngüsünde
  ölü değişken ve yanlış `let` gerçek hata sebebi. Bilerek kullanılmayan parametre
  için `_` öneki: `_time`.
- `no-console` → uyarı (`console.warn` / `console.error` serbest).
- Biçim kuralları tamamen Prettier'da; `eslint-config-prettier` çakışanları kapatıyor.

Commit mesajı biçimi ve kancayı atlama kuralı için [CONTRIBUTING.md](CONTRIBUTING.md).

## Katkı

Dal adları, commit biçimi, PR akışı, inceleme halkası ve Definition of Done:
**[CONTRIBUTING.md](CONTRIBUTING.md)**. Özet:

- `main` yayın, `develop` geliştirme — ikisine de doğrudan push yok.
- Dalını `develop`'tan aç: `feature/GAME-12-oyuncu-hareketi`.
- Commit: `feat(GAME-12): oyuncu hareketi eklendi`.
- PR'ı `develop`'a aç, şablonu doldur, halkadaki kişiyi reviewer ata.

## Durum

- **GAME-5** — depo, pnpm workspace, dizin yapısı ✅
- **GAME-6** — Vite + TypeScript + Phaser 3 iskeleti, ilk çalışan sahne ✅
  `pnpm dev` ile tarayıcıda dönen bir kare ve FPS göstergesi çıkıyor.
  Bu sahne (`DevScene`) geçicidir; gerçek sahne mimarisi GAME-11'de gelecek.
- **GAME-7** — ESLint + Prettier + typecheck + Git kancaları ✅
- **GAME-8** — dal/commit/PR kuralları, CONTRIBUTING, PR şablonu ✅
- **GAME-9** — merkezî yapılandırma katmanı (`src/config`) ✅
- **GAME-91** — NestJS iskeleti, `/health`, Docker Compose + PostgreSQL, göç altyapısı ✅
