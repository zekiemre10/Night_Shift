import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { APP_ENV_KEY, type AppEnv } from './config/env';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const env = app.get(ConfigService).getOrThrow<AppEnv>(APP_ENV_KEY);

  await app.listen(env.apiPort);

  Logger.log(`Night Shift API hazir: http://localhost:${env.apiPort}/health`, 'Bootstrap');
}

void bootstrap();
