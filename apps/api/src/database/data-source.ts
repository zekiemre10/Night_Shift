import { config as loadDotenv } from 'dotenv';
import { join } from 'node:path';
import { DataSource } from 'typeorm';
import { validateEnv } from '../config/env';

/**
 * TypeORM CLI'nin (goc uretme/calistirma) kullandigi DataSource.
 *
 * NestJS uygulamasi baglantiyi TypeOrmModule uzerinden kurar; bu dosya
 * sadece komut satiri icindir. Ikisi de ayni ayarlari ayni yerden okur.
 */
loadDotenv({ path: join(__dirname, '..', '..', '.env'), quiet: true });

const env = validateEnv(process.env as Record<string, unknown>);

export const dataSourceOptions = {
  type: 'postgres' as const,
  host: env.database.host,
  port: env.database.port,
  username: env.database.user,
  password: env.database.password,
  database: env.database.name,

  /** Sema degisiklikleri her zaman goc ile; otomatik senkron kapali. */
  synchronize: false,
  logging: env.database.logging,

  /**
   * Hem kaynak (.ts) hem derlenmis (.js) calistirmada ayni glob islesin diye
   * __dirname'e gore veriliyor.
   */
  entities: [join(__dirname, '..', '**', '*.entity.{ts,js}')],
  migrations: [join(__dirname, 'migrations', '*.{ts,js}')],
  migrationsTableName: 'migrations',
};

export default new DataSource(dataSourceOptions);
