import { IsEmail, IsNotEmpty } from 'class-validator';

export class ShowUserByEmailParamsDto {
  @IsNotEmpty()
  @IsEmail()
  email: string;
}
