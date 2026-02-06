import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { CourseOrmEntity } from './course.orm';
import { StudentOrmEntity } from './student.orm';

export enum ApplyCourseStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

@Entity({ name: 'apply_courses' })
export class ApplyCourseOrmEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  course_id: number;

  @Column()
  student_id: number;

  @Column('double')
  price: number;

  @Column('text')
  reason: string;

  @Column({
    type: 'enum',
    enum: ApplyCourseStatus,
    default: ApplyCourseStatus.PENDING,
  })
  status: ApplyCourseStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt?: Date;

  @ManyToOne(() => CourseOrmEntity, (course) => course.applyCourses)
  @JoinColumn({ name: 'course_id' })
  course: CourseOrmEntity;

  @ManyToOne(() => StudentOrmEntity, (student) => student.applyCourses)
  @JoinColumn({ name: 'student_id' })
  student: StudentOrmEntity;
}
