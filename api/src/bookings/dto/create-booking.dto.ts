import { IsDateString, IsString } from 'class-validator';

export class CreateBookingDto {
  @IsString()
  spaceId: string;

  @IsDateString()
  startTime: string;

  @IsDateString()
  endTime: string;
}
