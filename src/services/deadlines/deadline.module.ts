import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getTypeOrmConfig } from '../../core/config/typeORM.config';
import { DeadlineEntity } from './entity/deadline.entity';
import { DeadlineController } from './controllers/deadline.controller';
import { DeadlineService } from './services/deadline.service';

@Module({
  imports: [
    TypeOrmModule.forRootAsync(getTypeOrmConfig()),
    TypeOrmModule.forFeature([DeadlineEntity]),
  ],
  controllers: [DeadlineController],
  providers: [DeadlineService],
})
export class DeadlineModule {}
