import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class PatientsService {
  constructor(private prisma:PrismaService){}
  async create(data: CreatePatientDto) {
    const patient = await this.prisma.patient.create({
      data
    })
    return patient
  }

  async findAll() {
    const patient = await this.prisma.patient.findMany({include: {hospital:true, appointments:true}})
    return patient
  }

  async findOne(id: number) {
    const patient = await this.prisma.patient.findUnique({
      include: {hospital:true, appointments:true},
      where : {id}
    })
    if(!patient){
      throw new NotFoundException('Patient not found')
    }
    return patient
  }

  async update(id: number, data: UpdatePatientDto) {
    const patient = this.prisma.patient.update({
      data,
      where: {id}
    })
    if(!patient){
      throw new NotFoundException('Patient not found')
    }
    return patient
  }

  async remove(id: number) {
      await this.prisma.patient.delete({
      where: {id}
    })
    return  {message: "success"}
  }
}
