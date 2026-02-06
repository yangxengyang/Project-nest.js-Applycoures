import { DataSource, Migration } from 'typeorm';
import { config } from 'dotenv';
import { UserOrmEntity } from './typeorms/entitiy/user.orm';
import { StudentOrmEntity } from './typeorms/entitiy/student.orm';
import { StudentEducationOrmEntity } from './typeorms/entitiy/student-education.orm';
import { TeacherOrmEntity } from './typeorms/entitiy/teacher.orm';
import { CourseOrmEntity } from './typeorms/entitiy/course.orm';
import { CourseCategoryOrmEntity } from './typeorms/entitiy/course-category.orm';
import { ApplyCourseOrmEntity } from './typeorms/entitiy/apply-course.orm';

config(); // ໂຫຼດຈາກ .env
export const dataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '123456',
  database: process.env.DB_NAME || 'apply_course',
  synchronize: Boolean(process.env.DB_SYNCHRONIZE) || false,
  logging: Boolean(process.env.DB_LOGGING || false),
  entities: [
    UserOrmEntity,
    StudentOrmEntity,
    StudentEducationOrmEntity,
    TeacherOrmEntity,
    CourseOrmEntity,
    CourseCategoryOrmEntity,
    ApplyCourseOrmEntity,
  ],
  migrations: [__dirname + '/migrations//*{.ts,.js}'],
  migrationsTableName: 'migrations', // ຊື່ table ສຳຫຼັບເກັບ migrations
});
