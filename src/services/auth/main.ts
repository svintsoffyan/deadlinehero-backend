import { config } from 'dotenv';
config();
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';
import { AuthModule } from './auth.module';
import { getRabbitMQMicroserviceConfig } from '../../core/config/typeORM.config';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AuthModule,
    getRabbitMQMicroserviceConfig('auth_queue'),
  );

  await app.listen();
}
bootstrap();
