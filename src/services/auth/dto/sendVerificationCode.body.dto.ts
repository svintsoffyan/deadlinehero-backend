import { IsEmail } from 'class-validator';

export class SendVerificationCodeBodyDto {
  @IsEmail()
  email: string;
}
