import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class AppointmentService {
  constructor(private prisma: PrismaService){}
  async create(data: CreateAppointmentDto) {
    const appointment = await this.prisma.appointment.create({
      data
    })
    return appointment
  }

 async findAll() {
  const appointment = this.prisma.appointment.findMany({
    include: {doctor: true, patient: true, hospital: true}
  })
  return appointment
  }

  async findOne(id: number) {
    const appointment=this.prisma.appointment.findUnique({
      include:{doctor: true, patient: true, hospital: true},
      where: {id}
    })
    if(!appointment){
      throw new NotFoundException('Appoinment not found')
    }
    return appointment
  }

  async update(id: number, data: UpdateAppointmentDto) {
     return this.prisma.appointment.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
     await this.prisma.appointment.delete({
      where: {id}
    })
    return { message: 'success'}
  }
}
