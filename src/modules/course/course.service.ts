import { ApplyCourseOrmEntity, ApplyCourseStatus } from '../../common/infrastructure/database/typeorms/entitiy/apply-course.orm';
import { PaginatedResponse } from './../../common/utils/pagination.builder';
import { getAllCategoryDto } from './dto/query.dto';
import { BadRequestException, ConflictException, Injectable, NotFoundException, Query } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryBuilder, Repository, SelectQueryBuilder } from 'typeorm';
import { CourseCategoryOrmEntity } from 'src/common/infrastructure/database/typeorms/entitiy/course-category.orm';
import { UpdateCourseCategoryDto } from './dto/create.dto';
import { paginateQueryBuilder } from 'src/common/utils/pagination.builder';
import { CourseOrmEntity, CourseStatus } from 'src/common/infrastructure/database/typeorms/entitiy/course.orm';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/udpate-course.dto';
import { UserOrmEntity } from 'src/common/infrastructure/database/typeorms/entitiy/user.orm';
import { count } from 'console';

@Injectable()
export class CourseService {
  constructor(
    @InjectRepository(CourseCategoryOrmEntity)
    private readonly _courseCategory: Repository<CourseCategoryOrmEntity>,
    @InjectRepository(CourseOrmEntity)
    private readonly _course: Repository<CourseOrmEntity>,
    @InjectRepository(UserOrmEntity) 
    private readonly _user: Repository<UserOrmEntity>,
    @InjectRepository(ApplyCourseOrmEntity) 
    private readonly _applyCourse: Repository<ApplyCourseOrmEntity>,
  ) {}

  async getAll (query: any): Promise<any>{
    const page = Number (query.page) || 1;
    const limit = Number (query.limit)  || 10;

    const QueryBuilder = this._course
    .createQueryBuilder('course')
    .leftJoinAndSelect('course.teacher', 'teacher')
    // .leftJoinAndSelect('course.catecgory', 'category');
    // return paginateQueryBuilder(QueryBuilder,page,limit);
  }

 async getAllCategory(
      query: getAllCategoryDto,
 ):
  Promise<PaginatedResponse<CourseCategoryOrmEntity>> {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;

    const queryBuilder = this._courseCategory.createQueryBuilder('category');

    return paginateQueryBuilder(queryBuilder, page, limit);                 
}

async createCategory(body: any): Promise<any> {

  const checkName = await this._courseCategory.findOne({
    where: { name: body.name },
  });

  if (checkName) {
    throw new BadRequestException('The name already exists');
  }

  const createCategory = this._courseCategory.create({
    name: body.name,
  });

  return await this._courseCategory.save(createCategory);
}
  async updateCategory(
    id: number,
    body: UpdateCourseCategoryDto,
  ): Promise<CourseCategoryOrmEntity> {
    const category = await this._courseCategory.findOne({ where: { id } });

    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    // Check if new name already exists (and is not current one)
    if (body.name && body.name !== category.name) {
      const exists = await this._courseCategory.findOne({
        where: { name: body.name },
      });

      if (exists) {
        throw new BadRequestException('This category name already exists');
      }

      category.name = body.name;
    }

    return await this._courseCategory.save(category);
  }

  async deleteCategory(id: number): Promise<void>{
    const result = await this._courseCategory.delete(id)

    if (result.affected === 0){
        throw new NotFoundException(`Student Education with ID ${id} not found`)
    }
  }

  /* Course Apply */
  async applyCourse(userId: number, body: any): Promise<any> {
    const user = await this._user.findOne({
      where: { id: userId },
      relations: ['student'],
    });

    if (!user || !user.student) {
      throw new NotFoundException('student not found for this user');
    }

    const student_id = user?.student?.id;
    const course = await this._course.findOne({
      where: { 
        id: body.course_id 
      },
    });

    if (!course) {
      throw new NotFoundException(`Course with ID ${body.course_id} not found`);
    }

    const existed = await this._applyCourse.findOne({
  where: {
    course_id: body.course_id,
    student_id: student_id,
  },
});

if (existed) {
  throw new ConflictException('You have already applied for this course.');
}
    const createApply = this._applyCourse.create({
      course_id: body.course_id,
      student_id: student_id,
      price: course?.price || 0, // Default to 0 if course not found
      reason: body.reason || '',
    });

    const savedCourse = await this._applyCourse.save(createApply);

    return savedCourse;
}

async myApplyCourse(userId: number): Promise<any> {
  const applyCourses = await this._applyCourse.find();

  return applyCourses;
}
}



