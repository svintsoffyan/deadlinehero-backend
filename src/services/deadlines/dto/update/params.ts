import { IsNumberString } from 'class-validator';

export class UpdateDeadlinesParamsDto {
  @IsNumberString()
  deadlineId: number;
}
