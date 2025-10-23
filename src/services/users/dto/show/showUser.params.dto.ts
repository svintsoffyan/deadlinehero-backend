import { IsNumberString } from 'class-validator';

export class ShowUserParamsDto {
  @IsNumberString()
  userId: number;
}
