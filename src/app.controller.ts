import { UserOrmEntity } from './common/infrastructure/database/typeorms/entitiy/user.orm';
import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthService } from './auth/auth.service';
import { promises } from 'dns';
import { Public } from './common/decorator/auth.decorator';
import { CurrentUser } from './common/decorator/user.decorator';
import { CreateUserDto } from './modules/user/dto/create.dto';
import { UpdateUserDto } from './modules/user/update.dto';
import { StudentOrmEntity } from './common/infrastructure/database/typeorms/entitiy/student.orm';
import { Studentservice } from './modules/student/student.service';
import { CreateStudentDto } from './modules/student/dto/create.dto';
import { IPagination } from './common/pagination/pagination.interface';
import { paginationResponse } from './common/pagination/pagination.response';
import { UpdateStudentDto } from './modules/student/dto/update.sdto';
import { AddEducationDto } from './modules/student/dto/add-profile.dto';
import { StudentEducationOrmEntity } from './common/infrastructure/database/typeorms/entitiy/student-education.orm';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private  readonly _authService:AuthService,
    private readonly _studentService:Studentservice
  ) {}


  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Public()
  @Post('Login')
  async Login(@Body() body: any): Promise<string>{
    return await this._authService.Login(body);
  }

  @Get('user')
  async getUser(@CurrentUser() user: any): Promise<string>{
    return await this.appService.getUser(user);
  }

  @Get('users')
  async getUsers(): Promise<UserOrmEntity[]>{
    return await this.appService.getUsers();
  }

  @Public()
  @Post('create-user')
  async register(@Body() body:CreateUserDto): Promise<UserOrmEntity>{
    return await this._authService.register(body);
  }

  @Put('update-user/:id')
  async updataUser(
    @Param('id') id: number,
    @Body() body: UpdateUserDto,
  ): Promise<UserOrmEntity>{
    return await this._authService.updateUserDto(id, body);
  }

  @Delete('delete-user/:id')
  async deleteUser(@Param('id') id: number): Promise<void> {
    return await this._authService.DeleteUser(id);
  }


  @Public()
  @Post('register')
  async create(@Body() body: CreateStudentDto): Promise<StudentOrmEntity>{
    return await this._studentService.create(body);
  }
  @Get('students')
  async getAllStudent(@Query()
   query: any,
  ): Promise<paginationResponse<StudentOrmEntity>> {
    return await this._studentService.getAllStudent(query);
  }

  @Put('students/:id')
  async updateStudent(
    @Param('id') id: number,
    @Body() body: UpdateStudentDto,
  ): Promise<StudentOrmEntity> {
    return await this._studentService.updateStudent(id, body);
  }

  @Delete('student/:id')
  async deleteStudent(@Param('id') id: number): Promise<void> {
    return await this._studentService.deleteStudent(id);
  }
  /** Update Student Profile */
  @Get('student/profile')
  async getAllStudentProfile(@Query() query: any): Promise<any>{
    return await this._studentService.getAllStudentProfile(query);
  }
  
  @Post('student/add-profile/:id')
  async addStudentProfile(
    @Param('id') id: number,
    @Body() body: any,
  ): Promise<any> {
    return await this._studentService.addStudentprofile(id, body);
  }

    @Put('student/add-profile/:id')
  async UdpatetudentProfile(
    @Param('id') id: number,
    @Body() body: AddEducationDto,
  ): Promise<StudentEducationOrmEntity> {
    return await this._studentService.UdpatetudentProfile(id, body);
  }

  @Delete('student/add-profile/:id')
  async deleteStudentProfile(@Param('id') id: number): Promise<void>{
    return await this._studentService.deleteStudentProfile(id);
  }
  

}
