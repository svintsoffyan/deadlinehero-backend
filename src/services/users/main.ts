import { config } from 'dotenv';
config();
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';
import { getRabbitMQMicroserviceConfig } from '../../core/config/typeORM.config';
import { UsersModule } from './user.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    UsersModule,
    getRabbitMQMicroserviceConfig('users_queue'),
  );

  await app.listen();
}
bootstrap();
