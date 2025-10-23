import { IsNumber, IsString } from 'class-validator';

export class StoreDeadlineBodyDto {
  @IsString()
  title: string;

  @IsString()
  description: string;

  @IsNumber()
  startDate: number;

  @IsNumber()
  endDate: number;
}
