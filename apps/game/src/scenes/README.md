# scenes/

Phaser sahneleri (`Phaser.Scene` sınıfları). Her ekran/oyun durumu bir sahnedir:
`BootScene`, `PreloadScene`, `MenuScene`, `GameScene`, `GameOverScene` gibi.

**Buraya girer:** sahne yaşam döngüsü (`preload` / `create` / `update`), sahneler arası geçiş.
**Buraya girmez:** oyun kuralları ve durum hesabı — onlar `systems/` içine.
Sahne mümkün olduğunca ince kalsın: entity'leri kurar, sistemleri çalıştırır.
