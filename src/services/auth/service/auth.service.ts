import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import * as bcrypt from 'bcryptjs';
import { SingUpDto } from '../dto/singUp';
import { LoginBodyDto } from '../dto/loginDto';
import { firstValueFrom } from 'rxjs';
import { UserEntity } from '../../users/entity/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    @Inject('USERS_SERVICE') private readonly usersProxy: ClientProxy,
  ) {}

  async signUp(data: SingUpDto) {
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user: UserEntity = await firstValueFrom(
      this.usersProxy.send(
        { cmd: 'storeUser' },
        {
          body: {
            username: data.username,
            email: data.email,
            password: hashedPassword,
          },
        },
      ),
    );
    const token = this.jwtService.sign(
      { id: user.id },
      {
        secret: this.configService.get('JWT_SECRET'),
        expiresIn: this.configService.get('JWT_EXPIRES'),
      },
    );
    return { token };
  }

  async login(data: LoginBodyDto) {
    const user: UserEntity = await firstValueFrom(
      this.usersProxy.send(
        { cmd: 'showUserByEmail' },
        {
          params: {
            email: data.email,
            password: data.password,
          },
        },
      ),
    );

    if (!user) throw new UnauthorizedException('Неверный email или пароль');

    const passwordMatch = await bcrypt.compare(data.password, user.password);
    if (!passwordMatch)
      throw new UnauthorizedException('Неверный email или пароль');

    const token = this.jwtService.sign(
      { id: user.id },
      {
        secret: this.configService.get('JWT_SECRET'),
      },
    );
    return { token };
  }
}
