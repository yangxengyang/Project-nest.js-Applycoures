import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserOrmEntity } from './entitiy/user.orm';
import { UsersSeeder } from './seeders/user.seed';
import { SeederService } from './seeders/seeder.service';
import { TransactionModule } from '../../transation/transaction.module';
import { StudentOrmEntity } from './entitiy/student.orm';
import { StudentEducationOrmEntity } from './entitiy/student-education.orm';
import { CourseCategoryOrmEntity } from './entitiy/course-category.orm';
import { CourseOrmEntity } from './entitiy/course.orm';
import { TeacherOrmEntity } from './entitiy/teacher.orm';
import { ApplyCourseOrmEntity } from './entitiy/apply-course.orm';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TransactionModule, // ນຳໃຊ້ TransactionModule ສໍາລັບ TransactionManager
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: any) => ({
        type: 'mysql',
        host: configService.getOrThrow('DB_HOST'),
        port: configService.getOrThrow('DB_PORT'),
        username: configService.getOrThrow('DB_USERNAME'),
        password: configService.getOrThrow('DB_PASSWORD'),
        database: configService.getOrThrow('DB_NAME'),
        entities: [UserOrmEntity,
           StudentOrmEntity,
           StudentEducationOrmEntity,
           TeacherOrmEntity,
           CourseOrmEntity,
           CourseCategoryOrmEntity,
           ApplyCourseOrmEntity,
          ],
        subscribers: [],
        synchronize: configService.getOrThrow('DB_SYNCHRONIZE') === 'true',
        logging: configService.getOrThrow('DB_LOGGING') === 'true',
        migrationsTableName: 'migrations',
      }),
    }),
    TypeOrmModule.forFeature([
      UserOrmEntity,
      StudentOrmEntity,
      StudentEducationOrmEntity,
      TeacherOrmEntity,
      CourseOrmEntity,
      CourseCategoryOrmEntity,
      ApplyCourseOrmEntity,
    ]), // ຖ້າບໍ່ໃຊ້ອັນນີ້ຈະບໍ່ສາມາດເອີ້ນໃຊ້ Repository<User>
  ],
  exports: [TypeOrmModule],
  providers: [UsersSeeder, SeederService],
})
export class TypeOrmRepositoryModule {}