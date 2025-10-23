import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { ClientsModule } from '@nestjs/microservices';
import { DeadlineController } from './deadlines/controllers/deadline.controller';
import { getRabbitMQProviderConfig } from '../core/config/rabbitmq.config';
import { UserController } from './users/controller/user.controller';
import { AuthController } from './auth/controller/auth.controller';
import { getJwtConfig } from '../core/config/jwt.config';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    ClientsModule.registerAsync([
      getRabbitMQProviderConfig('DEADLINES_SERVICE', 'deadlines_queue'),
      getRabbitMQProviderConfig('USERS_SERVICE', 'users_queue'),
      getRabbitMQProviderConfig('AUTH_SERVICE', 'auth_queue'),
    ]),
    ConfigModule.forRoot(),
    JwtModule.registerAsync(getJwtConfig()),
  ],
  controllers: [DeadlineController, UserController, AuthController],
  providers: [],
})
export class GatewayModule {}
