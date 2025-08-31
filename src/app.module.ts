import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './db/prisma.module';
import { HospitalModule } from './hospital/hospital.module';
import { WorkersModule } from './workers/workers.module';
import { PatientsModule } from './patients/patients.module';
import { AppointmentModule } from './appointment/appointment.module';

@Module({
  imports: [PrismaModule, HospitalModule, WorkersModule, PatientsModule, AppointmentModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
