import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { getRabbitMQProviderConfig } from '../../core/config/rabbitmq.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getTypeOrmConfig } from '../../core/config/typeORM.config';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { AuthController } from './controller/auth.controller';
import { AuthService } from './service/auth.service';

@Module({
  imports: [
    ClientsModule.registerAsync([
      getRabbitMQProviderConfig('USERS_SERVICE', 'users_queue'),
    ]),

    TypeOrmModule.forRootAsync(getTypeOrmConfig()),
    TypeOrmModule.forFeature([]),
    ConfigModule,
    JwtModule.register({}),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
