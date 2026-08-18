# Katkı kuralları

Bu dosya "nasıl çalışıyoruz" sorusunun tek cevabı. Tartışma çıktığında burası
kaynak; burada yazmayan bir kural varsa önce buraya yazılır, sonra uygulanır.

Kurulum ve komutlar için [README.md](README.md).

---

## Ekip ve inceleme halkası

Üç kişiyiz ve herkesin PR'ını **belli bir kişi** inceler. Halka şöyle:

| PR'ı açan   | İnceleyen   |
| ----------- | ----------- |
| Çınar Çelik | Berk        |
| Berk        | Zeki Emre   |
| Zeki Emre   | Çınar Çelik |

Halka olmasının sebebi: "kim bakacak" pazarlığı olmasın ve herkes hem inceleme
yapsın hem incelensin. İnceleyecek kişi müsait değilse PR'da yazılı olarak
devret — sessizce başkasına açtırma.

---

## Dal stratejisi

| Dal                                 | Ne işe yarar                 | Kural                                              |
| ----------------------------------- | ---------------------------- | -------------------------------------------------- |
| `main`                              | Yayınlanabilir sürüm         | Doğrudan push **yok**. Sadece `develop`'tan PR ile |
| `develop`                           | Geliştirmenin toplandığı dal | Doğrudan push **yok**. Her şey PR ile girer        |
| `feature/GAME-<no>-<kisa-aciklama>` | Yeni özellik / iş paketi     | `develop`'tan açılır                               |
| `fix/GAME-<no>-<kisa-aciklama>`     | Hata düzeltme                | `develop`'tan açılır                               |

### Dal adı kuralı

**Dal adı paket kodunu içermek zorunda.** Panora kaydı ile kod arasındaki bağ
böyle korunuyor; kod olmadan altı ay sonra "bu dal neydi" sorusunun cevabı yok.

```bash
git switch develop
git pull
git switch -c feature/GAME-12-oyuncu-hareketi
```

✅ `feature/GAME-12-oyuncu-hareketi` · `fix/GAME-40-skor-sifirlanmiyor`
❌ `oyuncu-hareketi` · `feature/emre` · `test2` · `GAME-12`

Kısa açıklama küçük harf, kelimeler tire ile, Türkçe karakter yok (`i` yerine
`ı` yazmak yerine sadeleştir: `oyuncu-hareketi`).

---

## Commit kuralları

[Conventional Commits](https://www.conventionalcommits.org/) kullanıyoruz ve
bunu `commitlint` kancası zorunlu tutuyor:

```
type(GAME-xx): konu
```

| Parça   | Kural                                                                                        |
| ------- | -------------------------------------------------------------------------------------------- |
| `type`  | `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `style`, `perf`, `build`, `ci`, `revert` |
| `scope` | Paket kodu — `GAME-12`. Büyük harf serbest                                                   |
| `konu`  | Türkçe yazılabilir, 100 karakteri geçmesin, nokta ile bitmesin                               |

```bash
git commit -m "feat(GAME-12): oyuncu yatay hareketi eklendi"   # ✅
git commit -m "fix(GAME-40): skor sifirlanma hatasi giderildi" # ✅
git commit -m "duzeltmeler"                                     # ❌ reddedilir
```

Commit anında iki kanca çalışır:

1. **`pre-commit`** — `lint-staged`: sadece staged dosyalara ESLint `--fix` +
   Prettier uygular. Düzeltilemeyen lint hatası varsa commit durur.
2. **`commit-msg`** — `commitlint`: mesaj biçimini denetler.

`--no-verify` ile atlanabilir ama **son çare**. Kanca sürekli engelliyorsa kuralı
tartışıp değiştirmek doğru yol; herkes atlamaya başlarsa kanca anlamsızlaşır.

---

## PR akışı

1. `develop`'tan dalını aç, işini yap, commit'le, push'la.
2. `develop`'a PR aç. Şablon otomatik gelir, **doldur** — silme.
3. **PR başlığı paket kodunu içersin**: `feat(GAME-12): oyuncu hareketi`.
   İnceleyen kişi hangi kabul kriterlerine bakacağını buradan bulur.
4. Halkadaki inceleyeni **Reviewers**'a ata.
5. İnceleme notlarını cevapla; değişiklik yaptıysan aynı dala commit'le.
6. Onay gelince merge et, **dalı sil**, Panora kaydını kapat.

### İnceleyen kişi ne yapar

- Paketin kabul kriterlerini açar ve tek tek bakar — "kod güzel görünüyor" yeterli değil.
- Kapsam dışına taşan değişiklik varsa söyler.
- Anlamadığı yeri sorar; soru sormak incelemeyi yavaşlatmaz, sessiz onay hata üretir.
- Onay veriyorsa **Approve**, değişiklik istiyorsa **Request changes** — yorum bırakıp
  onay vermeden bırakma, PR sahibi ne yapacağını bilemez.

### Ne zaman merge edilir

Tek onay yeter (üç kişiyiz). Onay olmadan kendi PR'ını merge etme; ekip bloke
oluyorsa PR'da gerekçesini yazıp öyle yap, sessizce değil.

---

## Definition of Done

Bir iş paketi ancak bunların **hepsi** doğruysa "bitti" sayılır:

- [ ] Paketteki tüm kabul kriterleri karşılandı — biri karşılanmadıysa PR'da yazılı gerekçesi var
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm build` hatasız geçiyor
- [ ] Commit'ler kancalardan geçti (`--no-verify` kullanılmadı)
- [ ] Sadece o paketin kapsamı değişti — başka paketin alanına girilmedi
- [ ] Davranış değiştiyse README veya ilgili klasör README'si güncellendi
- [ ] Kullanıcıya görünen yeni metinler İngilizce de çalışıyor
- [ ] PR açıldı, şablon dolduruldu, halkadaki kişi inceledi ve onayladı
- [ ] `develop`'a merge edildi ve dal silindi
- [ ] Panora kaydı kapatıldı

"Kodu yazdım" bitti değildir. "Merge edildi ve başkası çalıştırıp gördü" bittidir.

---

## Kapsam disiplini

Her paketin bir sahibi var. Başka paketin dosyalarına dokunman gerekiyorsa:

- Küçük ve zorunluysa yap, PR'ın **"Kapsam dışı bırakılanlar"** bölümünde yaz.
- Büyükse yapma; sahibine söyle veya yeni bir kayıt aç.

Sebebi basit: aynı dosyayı iki kişi değiştirince merge çakışması çıkar ve
inceleme "bu satır neden değişmiş" tartışmasına döner.

---

## Depo ayarları

Bu kuralların bir kısmı GitHub tarafında da açık olmalı (depo sahibi yapar):

- **Settings → General → Default branch** = `develop`
- **Settings → Branches → Add branch ruleset** ile `develop` ve `main`:
  - doğrudan push kapalı (PR zorunlu)
  - en az 1 onay
  - merge sonrası dal silinsin

Kural yazılı olmakla kalmasın, araç da zorlasın — insana bırakılan kural unutulur.
