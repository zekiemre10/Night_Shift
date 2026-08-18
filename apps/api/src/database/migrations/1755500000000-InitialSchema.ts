import type { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Ilk goc — goc altyapisinin ucdan uca calistigini kanitlar ve semaya
 * uygulama duzeyi meta verisi icin kucuk bir tablo koyar.
 *
 * Oyunun gercek tablolari (run kayitlari, liderlik tablosu) GAME-92'de gelecek.
 */
export class InitialSchema1755500000000 implements MigrationInterface {
  name = 'InitialSchema1755500000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "app_meta" (
        "key" varchar(64) PRIMARY KEY,
        "value" text NOT NULL,
        "updated_at" timestamptz NOT NULL DEFAULT now()
      )
    `);
    await queryRunner.query(
      `INSERT INTO "app_meta" ("key", "value") VALUES ('schema_bootstrap', 'GAME-91')`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "app_meta"`);
  }
}
