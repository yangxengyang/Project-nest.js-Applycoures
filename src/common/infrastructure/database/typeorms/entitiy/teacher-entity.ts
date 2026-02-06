// teacher.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, ManyToOne } from 'typeorm';
import { CourseCategoryOrmEntity } from './course-category.orm';
import { CourseOrmEntity } from './course.orm';

@Entity()
export class Teacher {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

@OneToMany(() => CourseOrmEntity, course => course.teacher)
courses: CourseOrmEntity[];

}
