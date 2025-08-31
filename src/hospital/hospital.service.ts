import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateHospitalDto } from './dto/create-hospital.dto';
import { UpdateHospitalDto } from './dto/update-hospital.dto';
import { PrismaService } from 'src/db/prisma.service';
import { Prisma } from 'generated/prisma';

@Injectable()
export class HospitalService {
  constructor(private prisma: PrismaService){}
async  create(data: CreateHospitalDto) {
  const newHospital = await this.prisma.hospital.create({
    data
  })
  return newHospital
  }

  async findAll() {
    const hospitals = await this.prisma.hospital.findMany({include: {workers: true, patients:true, appointments:true}})
    return hospitals
  }

  async findOne(id: number) {
    const hospital = await this.prisma.hospital.findUnique({
      include: {workers:true, patients:true, appointments:true},
      where: {id}
    })
    if(!hospital){
      throw new NotFoundException('Hospital not found')
    }
    return hospital
  }

  async update(id: number, data: CreateHospitalDto) {
    const hospital = await this.prisma.hospital.update({
      data,
      where: {id}
    })
  }

  async remove(id: number) {
    await this.prisma.hospital.delete({
      where: {id}
    })
    return { message: 'success'}
  }
}
