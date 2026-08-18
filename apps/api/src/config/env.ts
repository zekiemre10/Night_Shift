/**
 * Ortam degiskenlerinin dogrulanmasi.
 *
 * Uygulama eksik/bozuk bir ayarla acilmasin: hata ilk istekte degil,
 * aciliste ve okunabilir bir mesajla cikmali.
 *
 * GIZLI DEGERLER SADECE .env DOSYASINDA DURUR. Koda, ornek dosyaya veya
 * commit mesajina gercek parola yazilmaz.
 */

export interface AppEnv {
  nodeEnv: 'development' | 'test' | 'production';
  apiPort: number;
  database: {
    host: string;
    port: number;
    user: string;
    password: string;
    name: string;
    /** Uretimde her zaman false; sema degisiklikleri gocle yapilir. */
    synchronize: boolean;
    logging: boolean;
  };
}

function required(raw: Record<string, unknown>, key: string): string {
  const value = raw[key];
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(
      `Ortam degiskeni eksik: ${key}. apps/api/.env.example dosyasini .env olarak kopyalayip doldurun.`,
    );
  }
  return value.trim();
}

function toPort(raw: Record<string, unknown>, key: string, fallback: number): number {
  const value = raw[key];
  if (value === undefined || value === '') return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`Ortam degiskeni gecersiz: ${key} bir port numarasi olmali (1-65535).`);
  }
  return parsed;
}

function toBool(raw: Record<string, unknown>, key: string, fallback: boolean): boolean {
  const value = raw[key];
  if (value === undefined || value === '') return fallback;
  if (value === 'true') return true;
  if (value === 'false') return false;
  throw new Error(`Ortam degiskeni gecersiz: ${key} "true" veya "false" olmali.`);
}

export function validateEnv(raw: Record<string, unknown>): AppEnv {
  const nodeEnv = (raw.NODE_ENV as AppEnv['nodeEnv']) ?? 'development';
  if (!['development', 'test', 'production'].includes(nodeEnv)) {
    throw new Error('NODE_ENV degeri development, test veya production olmali.');
  }

  const synchronize = toBool(raw, 'DATABASE_SYNCHRONIZE', false);
  if (synchronize && nodeEnv === 'production') {
    throw new Error(
      'DATABASE_SYNCHRONIZE uretimde acik olamaz — sema degisiklikleri goc ile yapilir.',
    );
  }

  return {
    nodeEnv,
    apiPort: toPort(raw, 'API_PORT', 3000),
    database: {
      host: required(raw, 'DATABASE_HOST'),
      port: toPort(raw, 'DATABASE_PORT', 5432),
      user: required(raw, 'DATABASE_USER'),
      password: required(raw, 'DATABASE_PASSWORD'),
      name: required(raw, 'DATABASE_NAME'),
      synchronize,
      logging: toBool(raw, 'DATABASE_LOGGING', false),
    },
  };
}

/** ConfigModule bu anahtarla saklar: configService.get<AppEnv>(APP_ENV_KEY) */
export const APP_ENV_KEY = 'app';

export function envFactory(): { [APP_ENV_KEY]: AppEnv } {
  return { [APP_ENV_KEY]: validateEnv(process.env as Record<string, unknown>) };
}
