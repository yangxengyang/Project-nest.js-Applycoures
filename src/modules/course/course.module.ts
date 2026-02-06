import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CourseController } from './course.controller';
import { CourseService } from './course.service';
import { CourseCategoryOrmEntity } from 'src/common/infrastructure/database/typeorms/entitiy/course-category.orm';

@Module({
  imports: [TypeOrmModule.forFeature([CourseCategoryOrmEntity])],
  controllers: [CourseController],
  providers: [CourseService],
  exports: [CourseService], 
})
export class CourseModule {}
