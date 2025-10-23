import { MessagePattern, Payload } from '@nestjs/microservices';
import { Controller } from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { LoginBodyDto } from '../dto/loginDto';

import { SingUpDto } from '../dto/singUp';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @MessagePattern({ cmd: 'singUpUser' })
  async singUpUser(
    @Payload()
    data: SingUpDto,
  ) {
    return await this.authService.signUp(data);
  }

  @MessagePattern({ cmd: 'loginUser' })
  async loginUser(
    @Payload()
    data: LoginBodyDto,
  ) {
    return await this.authService.login(data);
  }
}
