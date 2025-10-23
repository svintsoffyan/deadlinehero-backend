import { Controller } from '@nestjs/common';
import { UsersService } from '../service/user.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { StoreUserBodyDto } from '../dto/store/storeUser.body.dto';
import { ShowUserParamsDto } from '../dto/show/showUser.params.dto';
import { UserEntity } from '../entity/user.entity';
import { ShowUserByEmailParamsDto } from '../dto/show/showUserByEmail.params.dto';

@Controller()
export class UserController {
  constructor(private readonly usersService: UsersService) {}

  @MessagePattern({ cmd: 'showUser' })
  async showUser(
    @Payload() data: { params: ShowUserParamsDto },
  ): Promise<UserEntity> {
    return await this.usersService.showUser(data);
  }

  @MessagePattern({ cmd: 'storeUser' })
  async storeUser(@Payload() data: { body: StoreUserBodyDto }) {
    return await this.usersService.storeUser(data);
  }

  @MessagePattern({ cmd: 'showUserByEmail' })
  async showUserByEmail(
    @Payload()
    data: {
      params: ShowUserByEmailParamsDto;
    },
  ) {
    return await this.usersService.showUserByEmail(data);
  }
}
