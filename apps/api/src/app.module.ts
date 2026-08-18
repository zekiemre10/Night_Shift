import { join } from 'node:path';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { APP_ENV_KEY, envFactory, type AppEnv } from './config/env';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      /** Derlenmis kod dist/ altinda calisiyor; .env paket kokunde duruyor. */
      envFilePath: join(__dirname, '..', '.env'),
      load: [envFactory],
      cache: true,
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        const env = config.getOrThrow<AppEnv>(APP_ENV_KEY);
        return {
          type: 'postgres' as const,
          host: env.database.host,
          port: env.database.port,
          username: env.database.user,
          password: env.database.password,
          database: env.database.name,
          /** Sema degisiklikleri goc ile; otomatik senkron kapali. */
          synchronize: env.database.synchronize,
          logging: env.database.logging,
          autoLoadEntities: true,
          migrations: [join(__dirname, 'database', 'migrations', '*.{ts,js}')],
          migrationsTableName: 'migrations',
        };
      },
    }),

    HealthModule,
  ],
})
export class AppModule {}
