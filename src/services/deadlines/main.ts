import { config } from 'dotenv';
config();
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';
import { getRabbitMQMicroserviceConfig } from '../../core/config/typeORM.config';
import { DeadlineModule } from './deadline.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    DeadlineModule,
    getRabbitMQMicroserviceConfig('deadlines_queue'),

  );

  await app.listen();
}
bootstrap();
