import { getTypeOrmConfig } from '../../core/config/typeORM.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './entity/user.entity';
import { UsersService } from './service/user.service';
import { Module } from '@nestjs/common';
import { UserController } from './controller/user.controller';

@Module({
  imports: [
    TypeOrmModule.forRootAsync(getTypeOrmConfig()),
    TypeOrmModule.forFeature([UserEntity]),
  ],
  controllers: [UserController],
  providers: [UsersService],
})
export class UsersModule {}
