import { Body, Controller, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { LoginBodyDto } from '../../../services/auth/dto/loginDto';

import { SingUpDto } from '../../../services/auth/dto/singUp';

@Controller('/auth')
export class AuthController {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authProxy: ClientProxy,
  ) {}

  @Post('singup')
  async register(@Body() body: SingUpDto) {
    return await firstValueFrom(
      this.authProxy.send({ cmd: 'singUpUser' }, body),
    );
  }

  @Post('login')
  async login(@Body() body: LoginBodyDto) {
    return await firstValueFrom(
      this.authProxy.send({ cmd: 'loginUser' }, body),
    );
  }
}
