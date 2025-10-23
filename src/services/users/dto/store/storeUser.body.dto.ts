import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class StoreUserBodyDto {
  @IsNotEmpty()
  @IsString()
  username: string;

  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email: string;
}
