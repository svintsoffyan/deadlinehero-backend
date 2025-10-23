import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { StoreDeadlineBodyDto } from '../dto/store';
import { UpdateDeadlinesBodyDto } from '../dto/update/body';
import { ShowDeadlineParamsDto } from '../dto/show';
import { UpdateDeadlinesParamsDto } from '../dto/update/params';
import { DeadlineService } from '../services/deadline.service';
import { RemoveDeadlinesParamsDto } from '../dto/remove';

@Controller()
export class DeadlineController {
  constructor(private readonly deadlineService: DeadlineService) {}

  @MessagePattern({ cmd: 'listDeadlines' })
  async list() {
    return await this.deadlineService.listDeadlines();
  }

  @MessagePattern({ cmd: 'showDeadlines' })
  async show(
    @Payload()
    data: {
      params: ShowDeadlineParamsDto;
    },
  ) {
    return await this.deadlineService.showDeadlines(data);
  }

  @MessagePattern({ cmd: 'storeDeadlines' })
  async store(
    @Payload()
    data: {
      body: StoreDeadlineBodyDto;
    },
  ) {
    return await this.deadlineService.storeDeadlines(data);
  }

  @MessagePattern({ cmd: 'updateDeadlines' })
  async update(
    @Payload()
    data: {
      body: UpdateDeadlinesBodyDto;
      params: UpdateDeadlinesParamsDto;
    },
  ) {
    return await this.deadlineService.updateDeadlines(data);
  }

  @MessagePattern({ cmd: 'removeDeadline' })
  async remove(
    @Payload()
    data: {
      params: RemoveDeadlinesParamsDto;
    },
  ) {
    return await this.deadlineService.removeDeadlines(data);
  }
}
