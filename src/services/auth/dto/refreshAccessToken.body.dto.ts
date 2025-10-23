import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class RefreshAccessTokenBodyDto {
  @IsNumber()
  @IsNotEmpty()
  userId: number;

  @IsString()
  @IsNotEmpty()
  refreshToken: string;
}
