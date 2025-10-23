import { StoreUserBodyDto } from '../../../services/users/dto/store/storeUser.body.dto';
import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { UserEntity } from '../../../services/users/entity/user.entity';
import { firstValueFrom } from 'rxjs';
import { ShowUserParamsDto } from '../../../services/users/dto/show/showUser.params.dto';
import { ShowUserByEmailParamsDto } from '../../../services/users/dto/show/showUserByEmail.params.dto';

@Controller('users')
export class UserController {
  constructor(
    @Inject('USERS_SERVICE') private readonly usersProxy: ClientProxy,
  ) {}

  @Post()
  async store(@Body() body: StoreUserBodyDto): Promise<UserEntity> {
    return await firstValueFrom(
      this.usersProxy.send({ cmd: 'storeUser' }, { body }),
    );
  }

  @Get('/:userId')
  async show(params: ShowUserParamsDto): Promise<UserEntity> {
    return await firstValueFrom(
      this.usersProxy.send({ cmd: 'showUser' }, { params }),
    );
  }

  @Get('/email/:email')
  async showByEmail(
    @Param() params: ShowUserByEmailParamsDto,
  ): Promise<UserEntity> {
    return await firstValueFrom(
      this.usersProxy.send({ cmd: 'showUserByEmail' }, { params }),
    );
  }
}
