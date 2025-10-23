import { config } from 'dotenv';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { GatewayModule } from './gateway.module';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
config();

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    GatewayModule,
    new FastifyAdapter(),
    {
      rawBody: true,
    },
  );

  app.setGlobalPrefix('/api');
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));

  await app.listen(
    process.env.APP_LISTEN_PORT || 3000,
    process.env.APP_LISTEN_ADDRESS || '0.0.0.0',
  );
}
bootstrap();
