# entities/

Oyun nesneleri: oyuncu, düşman, mermi, toplanabilir eşya vb.
Genelde `Phaser.GameObjects.Sprite` / `Physics.Arcade.Sprite` türevi sınıflar.

**Buraya girer:** nesnenin kendi görünümü, animasyonu ve kendine ait davranışı.
**Buraya girmez:** birden fazla nesneyi ilgilendiren kurallar (çarpışma çözümü,
skor, dalga yönetimi) — onlar `systems/` içine.
