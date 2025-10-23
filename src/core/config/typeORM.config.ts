import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import process from 'node:process';
import { NestApplicationContextOptions } from '@nestjs/common/interfaces/nest-application-context-options.interface';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

export const getTypeOrmConfig = (): TypeOrmModuleAsyncOptions => ({
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    type: 'postgres',
    host: configService.getOrThrow<string>('POSTGRES_HOST'),
    port: +configService.getOrThrow<number>('POSTGRES_PORT'),
    username: configService.getOrThrow<string>('POSTGRES_USER'),
    password: configService.getOrThrow<string>('POSTGRES_PASSWORD'),
    database: configService.getOrThrow<string>('POSTGRES_DB'),
    autoLoadEntities: true,
    synchronize: true,
  }),
});

export const getRabbitMQMicroserviceConfig = (
  queue: string,
): (NestApplicationContextOptions & MicroserviceOptions) | undefined => ({
  transport: Transport.RMQ,
  options: {
    urls: [`amqp://${process.env.RABBITMQ_HOST}:${process.env.RABBITMQ_PORT}`],
    queue: queue,
    queueOptions: {
      durable: false,
    },
  },
});
