import { promises } from 'dns';
import { Body, Controller, Delete, Get, Param, Post, Put, Query, } from '@nestjs/common';
import { CourseService } from './course.service';
import { UpdateCourseCategoryDto } from './dto/create.dto';
import { CourseCategoryOrmEntity } from 'src/common/infrastructure/database/typeorms/entitiy/course-category.orm';
import { getAllCategoryDto } from './dto/query.dto';
import { PaginatedResponse } from 'src/common/utils/pagination.builder';
import { CreateCourseDto } from './dto/create-course.dto';
import { CourseOrmEntity } from 'src/common/infrastructure/database/typeorms/entitiy/course.orm';
import { UpdateCourseDto } from './dto/udpate-course.dto';
import { CurrentUser } from 'src/common/decorator/user.decorator';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginationResponse } from 'src/common/pagination/pagination.response';

@Controller('course')
export class CourseController {
  constructor(private readonly _courseService: CourseService) {}

  @Get('get-all')
  async getAll(@Query() query: PaginationDto) :Promise<PaginatedResponse<CourseOrmEntity>>{
    
    return await this._courseService.getAll(query);
  } 
  
  @Get('Get-category')
  async getAllCategory(
    @Query() query: getAllCategoryDto,
  ): Promise<PaginatedResponse<CourseCategoryOrmEntity>> {
    return await this._courseService.getAllCategory(query);
  }
  @Post('create-category')
  async createCategory(@Body() body: any): Promise<any> {
    return await this._courseService.createCategory(body);
  }

  @Put('update-category/:id')
  async updateCategory(
    @Param('id') id:number,
    @Body() body: UpdateCourseCategoryDto,
  ): Promise<CourseCategoryOrmEntity>{
    return await this._courseService.updateCategory(id, body);
  }

  @Delete('delete-category/:id')
  async deleteCategory(@Param('id') id: number): Promise<void>{
    return await this._courseService.deleteCategory(id);
  }
  /* CRUD Course */
  @Post('apply-courses')
  async applyCourse(@CurrentUser() user: any, @Body() body: any): Promise<any> {
    return await this._courseService.applyCourse(user.id, body);
  }

  @Get('my-apply-course')
  async myApplyCourse(@CurrentUser() user: any): Promise<any>{
    return await this._courseService.myApplyCourse(user.id);
  }
}
