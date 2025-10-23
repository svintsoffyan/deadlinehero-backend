import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { ShowDeadlineParamsDto } from '../../../services/deadlines/dto/show';
import { StoreDeadlineBodyDto } from '../../../services/deadlines/dto/store';
import { UpdateDeadlinesParamsDto } from '../../../services/deadlines/dto/update/params';
import { UpdateDeadlinesBodyDto } from '../../../services/deadlines/dto/update/body';
import { RemoveDeadlinesParamsDto } from '../../../services/deadlines/dto/remove';

@Controller('deadlines')
export class DeadlineController {
  constructor(
    @Inject('DEADLINES_SERVICE') private readonly deadlineProxy: ClientProxy,
  ) {}

  @Get()
  async list() {
    return await firstValueFrom(
      this.deadlineProxy.send({ cmd: 'listDeadlines' }, {}),
    );
  }

  @Get(':deadlineId')
  async show(@Param() params: ShowDeadlineParamsDto) {
    return await firstValueFrom(
      this.deadlineProxy.send({ cmd: 'showDeadlines' }, { params }),
    );
  }

  @Post()
  async store(@Body() body: StoreDeadlineBodyDto) {
    return await firstValueFrom(
      this.deadlineProxy.send({ cmd: 'storeDeadlines' }, { body }),
    );
  }

  @Patch(':deadlineId')
  async update(
    @Body() body: UpdateDeadlinesBodyDto,
    @Param() params: UpdateDeadlinesParamsDto,
  ) {
    return await firstValueFrom(
      this.deadlineProxy.send({ cmd: 'updateDeadlines' }, { body, params }),
    );
  }

  @Delete(':deadlineId')
  async remove(
    @Param()
    params: RemoveDeadlinesParamsDto,
  ) {
    return await firstValueFrom(
      this.deadlineProxy.send({ cmd: 'removeDeadlines' }, { params }),
    );
  }
}
