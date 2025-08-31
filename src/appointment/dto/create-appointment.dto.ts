import { IsDateString, IsEnum, IsInt, IsNotEmpty } from 'class-validator';
import { AppointmentStatus } from 'generated/prisma';

export class CreateAppointmentDto {
  @IsDateString()
  @IsNotEmpty()
  time: Date;

  @IsInt()
  doctorId: number;

  @IsInt()
  patientId: number;

  @IsInt()
  hospitalId: number;

  @IsEnum(AppointmentStatus)
  status: AppointmentStatus;
}
