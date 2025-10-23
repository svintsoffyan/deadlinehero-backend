import { IsNumberString } from 'class-validator';

export class RemoveDeadlinesParamsDto {
  @IsNumberString()
  deadline: number;
}
