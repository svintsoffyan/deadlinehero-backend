import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UserEntity } from '../entity/user.entity';
import { StoreUserBodyDto } from '../dto/store/storeUser.body.dto';
import { ShowUserParamsDto } from '../dto/show/showUser.params.dto';
import { ShowUserByEmailParamsDto } from '../dto/show/showUserByEmail.params.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async storeUser(data: { body: StoreUserBodyDto }): Promise<UserEntity> {
    try {
      const user = this.userRepository.create(data.body);
      return await this.userRepository.save(user);
    } catch (err) {
      if (err.code === '23505') {
        throw new BadRequestException('Email уже используется');
      }
      throw err;
    }
  }

  async showUser(data: { params: ShowUserParamsDto }) {
    const user = await this.userRepository.findOne({
      where: { id: data.params.userId },
    });

    if (!user) {
      throw new NotFoundException(
        `User with ID ${data.params.userId} not found`,
      );
    }

    return user;
  }

  async showUserByEmail(data: {
    params: ShowUserByEmailParamsDto;
  }): Promise<UserEntity> {
    const user = await this.userRepository.findOne({
      where: { email: data.params.email },
    });

    if (!user)
      throw new NotFoundException(
        `User with ID ${data.params.email} not found`,
      );

    return user;
  }
}
