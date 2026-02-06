import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmRepositoryModule } from './common/infrastructure/database/typeorms/type-orm.module';
import { AuthModule } from './auth/auth.module';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './auth/guard/jwt.guard';
import { Studentservice } from './modules/student/student.service';
import { TransactionModule } from './common/infrastructure/transation/transaction.module';
import { TeacherModule } from './modules/teacher/teacher.module';
import { CourseModule } from './modules/course/course.module';


@Module({
  imports: [TypeOrmRepositoryModule, TransactionModule, AuthModule, TeacherModule,CourseModule],
  controllers: [AppController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    AppService,
    Studentservice,
    CourseModule,
    ],
  exports: [],
})
export class AppModule {}

