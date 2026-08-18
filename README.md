# Night Shift

Phaser tabanlı bir oyun. Depo **pnpm workspace** (monorepo) olarak kurulmuştur:
oyun istemcisi, ileride gelecek backend ve ikisinin paylaştığı tipler tek depoda durur.

## Gereksinimler

| Araç | Sürüm | Not |
| ---- | ----- | --- |
| Node.js | **24.18.0** | `.nvmrc` ile sabit, `engines` ile zorunlu (`>=24 <25`) |
| pnpm | **11.22.0** | `packageManager` alanı ile sabit, Corepack indirir |

Node sürümünü nvm kullanıyorsan:

```bash
nvm use          # .nvmrc dosyasını okur
```

pnpm'i ayrıca kurmana gerek yok, Node ile gelen Corepack hallediyor:

```bash
corepack enable  # pnpm komutunu PATH'e ekler (Windows'ta yönetici gerekebilir)
```

Windows'ta `corepack enable` "EPERM / operation not permitted" verirse (Node
`C:\Program Files` altındaysa olur), shim'leri kullanıcı dizinine kur ve o
dizini PATH'e ekle:

```bash
mkdir -p "$HOME/.corepack-bin"
corepack enable --install-directory "$HOME/.corepack-bin"
# sonra bu dizini kalıcı olarak PATH'e ekle
```

`corepack pnpm install` şeklinde ön ekle kullanmak da işe yarar **ama** kökteki
`build` / `test` gibi script'ler içeride `pnpm -r` çağırdığı için `pnpm`
komutunun PATH'te olması gerekir.

## Kurulum

```bash
git clone <repo-url>
cd Night_Shift
pnpm install
```

## Dizin yapısı

```
Night_Shift/
├─ apps/
│  ├─ game/            # @night-shift/game  — Phaser istemcisi (oyunun kendisi)
│  │  └─ src/
│  │     ├─ scenes/    # Phaser sahneleri
│  │     ├─ entities/  # oyun nesneleri (oyuncu, düşman, mermi...)
│  │     ├─ systems/   # oyun mantığı (skor, hasar, dalga, input)
│  │     ├─ ui/        # HUD ve arayüz bileşenleri
│  │     ├─ config/    # sabitler, Phaser konfigürasyonu, denge değerleri
│  │     └─ assets/    # görsel/işitsel varlıklar
│  └─ api/             # @night-shift/api  — backend, yer tutucu (EPIC GAME-90)
└─ packages/
   └─ shared/          # @night-shift/shared — ortak tipler ve sabitler
```

Her klasörde ne işe yaradığını anlatan bir `README.md` var. Yeni dosyayı
"nereye koyayım" diye düşünüyorsan önce o README'ye bak.

## Komutlar

Kökten çalıştırılır:

| Komut | Ne yapar |
| ----- | -------- |
| `pnpm install` | Tüm workspace bağımlılıklarını kurar |
| `pnpm dev` | Oyunu geliştirme modunda başlatır (GAME-6 ile aktifleşecek) |
| `pnpm build` | Tüm paketleri derler (script'i olanlar) |
| `pnpm test` | Tüm testleri çalıştırır (script'i olanlar) |
| `pnpm typecheck` | Tip denetimi |
| `pnpm lint` | Lint |

Tek pakete komut göndermek için:

```bash
pnpm --filter @night-shift/game <komut>
```

`build` / `test` / `lint` şu an `--if-present` ile çalışır; ilgili script'ler
paketlere eklendikçe kendiliğinden devreye girer.

## Dal stratejisi

- `main` — kararlı, yayınlanabilir sürüm. Doğrudan push yok.
- `develop` — geliştirmenin toplandığı dal. Feature dalları buraya PR açar.
- `feature/GAME-<id>-<kisa-aciklama>` — her iş paketi kendi dalında.

Akış: `develop`'tan dal aç → çalış → `develop`'a PR → inceleme → merge.
Sürüm zamanı `develop` → `main`.

## Paket sınırları

- Oyun ve backend'in ortak kullandığı her tip/sabit `packages/shared` içine yazılır,
  iki tarafa kopyalanmaz.
- `packages/shared` Phaser'a, DOM'a veya Node API'lerine bağımlı olmaz.
- Kullanıcıya görünen tüm metinler yerelleştirilebilir olmalıdır (TR + EN).

## Durum

Bu depo şu an **iskelet** (GAME-5). Vite + TypeScript + Phaser kurulumu GAME-6,
sonrası GAME-7 ile gelecek.
