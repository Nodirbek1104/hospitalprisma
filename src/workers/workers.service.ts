import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateWorkerDto } from './dto/create-worker.dto';
import { UpdateWorkerDto } from './dto/update-worker.dto';
import { PrismaService } from 'src/db/prisma.service';

@Injectable()
export class WorkersService {
  constructor(private prisma: PrismaService){}
async create(data: CreateWorkerDto) {
  const worker = await this.prisma.worker.create({
    data
  })
  return worker
}

  async findAll() {
    const workers = await this.prisma.worker.findMany({include: {hospital:true, appointments:true}})
    if(!workers){
      throw new NotFoundException('workers not found')
    }
    return workers
  }

 async findOne(id: number) {
  const worker = await this.prisma.worker.findUnique({
    include: {hospital:true, appointments:true},
    where: {id}
  })
  if(!worker){
    throw new NotFoundException("worker not found")
  }
  return worker
  }

  async update(id: number, data: UpdateWorkerDto) {
    const worker = await this.prisma.worker.update({
      data,
      where: {id}
    })
    if(!worker){
      throw new NotFoundException('Worker not found')
    }
    return worker
  }

  async remove(id: number) {
    await this.prisma.worker.delete({
      where: {id}
    })
    return  {message: "success"}
  }
}
