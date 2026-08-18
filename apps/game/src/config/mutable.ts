/**
 * Yapilandirma katmaninin omurgasi.
 *
 * Degerleri "as const" ile tanimliyoruz: tip cikarimi tam, yanlis alan adi
 * derleme hatasi veriyor. Ama denge ayarlari (GAME-44) ve yukseltmeler
 * (GAME-55) calisma zamaninda deger degistirebilmeli. Bu yuzden her modul
 * once bir VARSAYILAN (readonly, as const) tanimlar, sonra ondan turetilmis
 * yazilabilir bir kopya export eder.
 */

/**
 * Literal tipi tabanina genisletir: 250 -> number, 'abc' -> string.
 *
 * Bu olmadan "as const" yuzunden speed'in tipi literal 250 kalir ve
 * PLAYER.speed = 300 bile derleme hatasi verir — denge ayari (GAME-44) ve
 * yukseltmeler (GAME-55) calismaz hale gelir.
 */
type Widen<T> = T extends number
  ? number
  : T extends string
    ? string
    : T extends boolean
      ? boolean
      : T;

/**
 * readonly isaretlerini kaldirir ve literal tipleri genisletir.
 * Alan adlari ve alan tipleri korunur: yanlis alan adi veya yanlis tip
 * yazmak hala derleme hatasi verir.
 */
export type Mutable<T> = { -readonly [K in keyof T]: Widen<T[K]> };

/**
 * Varsayilanlardan yazilabilir bir kopya uretir.
 * Kopya, orijinal "as const" nesnesinden bagimsizdir; uzerine yazmak
 * varsayilanlari bozmaz, boylece her zaman sifirlanabilir.
 */
// Cast gerekli: calisma zamaninda ayni nesne, sadece tip genisletiliyor.
export function createConfig<T extends object>(defaults: T): Mutable<T> {
  return { ...defaults } as Mutable<T>;
}

/**
 * Yapilandirmanin uzerine yazar. Alan adi yanlissa veya tip uymuyorsa
 * derleme hatasi verir — denge ayarlarinin sessizce kaybolmasini engeller.
 */
export function applyConfigOverrides<T extends object>(target: T, overrides: Partial<T>): void {
  Object.assign(target, overrides);
}

/** Yapilandirmayi varsayilanlara dondurur. */
export function resetConfig<T extends object>(target: Mutable<T>, defaults: T): void {
  Object.assign(target, defaults);
}
