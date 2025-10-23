import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeadlineEntity } from '../entity/deadline.entity';
import { ShowDeadlineParamsDto } from '../dto/show';
import { RemoveDeadlinesParamsDto } from '../dto/remove';
import { UpdateDeadlinesBodyDto } from '../dto/update/body';
import { UpdateDeadlinesParamsDto } from '../dto/update/params';
import { StoreDeadlineBodyDto } from '../dto/store';

@Injectable()
export class DeadlineService {
  constructor(
    @InjectRepository(DeadlineEntity)
    private readonly deadlineRepository: Repository<DeadlineEntity>,
  ) {}

  async listDeadlines(): Promise<DeadlineEntity[]> {
    return this.deadlineRepository.find();
  }

  async showDeadlines(options: {
    params: ShowDeadlineParamsDto;
  }): Promise<DeadlineEntity> {
    const deadline = await this.deadlineRepository.findOne({
      where: { id: options.params.deadlineId },
    });
    if (!deadline) {
      throw new NotFoundException(`Deadline with this id not found`);
    }
    return deadline;
  }

  async storeDeadlines(options: {
    body: StoreDeadlineBodyDto;
  }): Promise<DeadlineEntity> {
    const deadline = this.deadlineRepository.create(options.body);

    return this.deadlineRepository.save(deadline);
  }

  async updateDeadlines(options: {
    body: UpdateDeadlinesBodyDto;
    params: UpdateDeadlinesParamsDto;
  }) {
    const deadline = await this.deadlineRepository.findOne({
      where: { id: options.params.deadlineId },
    });

    if (!deadline) throw new NotFoundException(`Deadline not found`);

    Object.assign(deadline, options.body);
    return this.deadlineRepository.save(deadline);
  }

  async removeDeadlines(options: {
    params: RemoveDeadlinesParamsDto;
  }): Promise<void> {
    const deadline = await this.deadlineRepository.findOne({
      where: { id: options.params.deadline },
    });

    if (!deadline) throw new NotFoundException(`Deadline not found`);

    await this.deadlineRepository.remove(deadline);
  }
}
