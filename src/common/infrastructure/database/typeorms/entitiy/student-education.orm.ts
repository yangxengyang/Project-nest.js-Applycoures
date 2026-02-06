import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  OneToMany,
} from 'typeorm';
import { StudentOrmEntity } from './student.orm';
import { ApplyCourseOrmEntity } from './apply-course.orm';

export enum StudentEducationStatus {
  STUDYING = 'studying',
  GRADUATED = 'graduate',
}

@Entity('student_educations')
export class StudentEducationOrmEntity {
  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ type: 'bigint', unsigned: true })
  student_id: number;
  @Column({ type: 'varchar', length: 255 })
  level: string;

  @Column({ type: 'varchar', length: 255, name: 'field_of_study' })
  fieldOfStudy: string;

  @Column({ type: 'varchar', length: 255, name: 'current_occupation' })
  currentOccupation: string;

  @Column({ type: 'int', name: 'work_experience' })
  workExperience: number;

  @Column({
    type: 'enum',
    enum: StudentEducationStatus,
    name: 'status',
  })
  status: StudentEducationStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date | null;

  @ManyToOne(() => StudentOrmEntity, (student) => student.educations)
  @JoinColumn({ name: 'student_id' })
  student: StudentOrmEntity;

  @OneToMany(() => ApplyCourseOrmEntity, (apply) => apply.student)
  applyCourses: ApplyCourseOrmEntity[];
}