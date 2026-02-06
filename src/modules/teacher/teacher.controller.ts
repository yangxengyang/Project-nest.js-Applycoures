import { promises } from 'dns';
import { TeacherOrmEntity } from '../../common/infrastructure/database/typeorms/entitiy/teacher.orm';
import { Controller, Get, Body, Post, Put, Param, Delete,ParseIntPipe, } from '@nestjs/common';
import { TeacherService } from './teacher.service';
import { CreateTeacherDto } from './dto/create.dto';
import { UpdateTeacherDto } from './dto/update.dto';

@Controller()
export class TeacherController {
  constructor(private readonly _teacherService: TeacherService) {}

  @Get('get-all')
 async getAll(): Promise<TeacherOrmEntity[]> {
  return await this._teacherService.findAll();
}

  @Post('create-teacher')
  async createTeacher(@Body() body: CreateTeacherDto): 
  Promise<TeacherOrmEntity>{
    return await this._teacherService.createTeacher(body);
  }
@Put('update-teacher/:id')
	async updateTeacher(@Param('id') id: number, @Body() body: UpdateTeacherDto) {
		return this._teacherService.updateTeacher(id,body);
	}

@Delete('teacher/:id')
async deleteTeacher(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
  return await this._teacherService.deleteTeacher(id);
}
} 