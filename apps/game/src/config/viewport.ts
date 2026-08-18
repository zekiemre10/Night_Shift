/**
 * Ekran/tuval olculeri. Bu dosya bilerek "yaprak": hicbir seyi import etmiyor,
 * boylece hem Phaser yapilandirmasi hem oyun sabitleri ondan okuyabiliyor ve
 * dairesel import olusmuyor.
 */

/**
 * Sabit ic cozunurluk. Oyun mantigi HER ZAMAN bu koordinat sisteminde calisir;
 * farkli ekran boyutlarina uyum Scale.FIT ile sadece gorsel olarak yapilir.
 * Boylece "buyuk ekranda daha genis goruyorum" tarzi denge sorunlari olusmaz.
 */
export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;

/** Tuvalin basildigi DOM elemani (index.html). */
export const GAME_PARENT_ID = 'game-root';

export const BACKGROUND_COLOR = '#0b0d13';
