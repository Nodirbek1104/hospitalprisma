import { IsEnum, IsInt, IsNotEmpty, IsString } from 'class-validator';
import { WorkerRole} from 'generated/prisma';

export class CreateWorkerDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(WorkerRole)
  role: WorkerRole;

  @IsInt()
  hospitalId: number;
}
