import { IsNumberString } from 'class-validator';

export class ShowDeadlineParamsDto {
  @IsNumberString()
  deadlineId: number;
}
