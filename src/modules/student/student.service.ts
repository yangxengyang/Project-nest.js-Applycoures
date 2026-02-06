import { PaginatedResponse, paginateQueryBuilder } from './../../common/utils/pagination.builder';
import { BadRequestException, HttpException, HttpStatus, Inject, Injectable, InjectableOptions, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { TRANSACTION_MANAGER_SERVICE } from "src/common/constants/inject-key";
import { StudentOrmEntity } from "src/common/infrastructure/database/typeorms/entitiy/student.orm";
import { UserOrmEntity } from "src/common/infrastructure/database/typeorms/entitiy/user.orm";
import { ITransactionManager } from "src/common/infrastructure/transation/transaction.interface";
import { DataSource, Repository } from "typeorm";
import { CreateStudentDto } from "./dto/create.dto";
import { hashPassword } from "src/common/utils/hash-password";
import { paginationResponse } from "src/common/pagination/pagination.response";
import { UpdateStudentDto } from "./dto/update.sdto";
import { AnyTxtRecord } from "dns";
import { StudentEducationOrmEntity } from "src/common/infrastructure/database/typeorms/entitiy/student-education.orm";
import { AddEducationDto } from "./dto/add-profile.dto";
import { link } from 'fs';

@Injectable()
export class Studentservice{
constructor(
    @InjectRepository(StudentOrmEntity)
    private _studentRepo: Repository<StudentOrmEntity>,
    @InjectRepository(UserOrmEntity)
    private _userRepo: Repository<UserOrmEntity>,
    @Inject(TRANSACTION_MANAGER_SERVICE)
    private readonly transactionManagerService: ITransactionManager,
    private readonly dataSource: DataSource,
    @InjectRepository(StudentEducationOrmEntity)
    private _studentEducationRepo: Repository<StudentEducationOrmEntity>,
) {}

async create(body: CreateStudentDto):Promise<StudentOrmEntity>{
try {
    
    const savedStudent =
    await this.transactionManagerService.runInTransaction(
        this.dataSource,
        async (manager) => {

            const check_email = await manager.findOne(UserOrmEntity, { where: { email: body.email } });
            if(check_email){
                throw new HttpException('Email is already registered', HttpStatus.CONFLICT);
            }
            
            const passwordHash = await hashPassword(body.password);

            const user = manager.create(UserOrmEntity, {
              username: body.name,
              email: body.email,
              password: passwordHash,
            });
            const savedUser = await manager.save(UserOrmEntity, user);

            const student = manager.create(StudentOrmEntity, {
              name: body.name,
              email: body.email,
              password: passwordHash,
              surname: body.surname,
              birth_date: body.birth_date,
              gender: body.gender,
              address: body.address,
              user_id: savedUser.id,
            });
            return await manager.save(StudentOrmEntity, student);
          },
        );
      return savedStudent;
    } catch (error) {
      console.log(error);
      throw error;
    }
}
async getAllStudent(query: any): Promise<paginationResponse<StudentOrmEntity>> {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;

    const queryBuilder = this._studentRepo
      .createQueryBuilder('student')
      .leftJoinAndSelect('student.user', 'user') // join with the user table
    return await paginateQueryBuilder(queryBuilder, page, limit);
  }
  
  async deleteStudent(id: number): Promise<void> {
    try {
      await this.transactionManagerService.runInTransaction(
        this.dataSource,
        async (manager) => {
          // Find student with related user_id
          const student = await manager.findOne(StudentOrmEntity, {
            where: { id },
          });

          if (!student) {
            throw new Error(`Student with id ${id} not found`);
          }

          // Delete the student
          await manager.delete(StudentOrmEntity, id);

          // Optionally delete the user as well
          if (student.user_id) {
            await manager.delete(UserOrmEntity, student.user_id);
          }
        },
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async updateStudent(id: number, body: UpdateStudentDto): Promise<StudentOrmEntity> {
    try {
      return await this.transactionManagerService.runInTransaction(
        this.dataSource,
        async (manager) => {
          // Find student
          const student = await manager.findOne(StudentOrmEntity, {
            where: { id },
          });
          if (!student) {
            throw new NotFoundException(`Student with id ${id} not found`);
          }

          // ກວດສອບອີເມວຊ້ຳກັນ
          if (body.email) {
            const existedUser = await manager.findOne(UserOrmEntity, {
              where: { email: body.email },
            });
            if (existedUser && existedUser.id !== student.user_id) {
              throw new BadRequestException('Email นี้ถูกใช้งานแล้ว');
            }
          }

          // Update student fields
          student.name = body.name ?? student.name;
          student.surname = body.surname ?? student.surname;
         student.birth_date = body.birth_date
            ? new Date(body.birth_date)
            : student.birth_date;
          student.gender = (body.gender as 'male' | 'female') ?? student.gender;
          student.address = body.address ?? student.address;

          await manager.save(StudentOrmEntity, student);

          /** Update User */
          if (body.email) {
            const user = await manager.findOne(UserOrmEntity, {
              where: { id: student.user_id },
            });
            if (user) {
              user.username = body.surname ?? user.username;
              user.email = body.email ?? user.email;

              await manager.save(UserOrmEntity, user);
            }
          }
          return student;
        },
      );
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
   async addStudentprofile(
  id: number,
  body: AddEducationDto,
): Promise<StudentEducationOrmEntity> {
  const education = this._studentEducationRepo.create({
    student_id: id,
    level: body.level,
    fieldOfStudy: body.field_of_study,
    currentOccupation: body.current_occupation,
    workExperience: body.work_experience,
    status: body.status,
    student: { id }, // assume student is relation
  });

      const response = await this._studentEducationRepo.save(education);
      return response;
  }

  async getAllStudentProfile(query: any): Promise<PaginatedResponse<StudentEducationOrmEntity>>{
    const page = Number(query.page)  || 1;
    const limit = Number(query.limit) || 10;
    query.status === 'all' ? {} : {status: query.status};

    const queryBuilder =
    this._studentEducationRepo.createQueryBuilder('education');
1
    if (query.status && query.status !== 'all'){
    queryBuilder.where('education.status = :staus', {
      status: query.status,
    });
    }
    queryBuilder.orderBy('education.id', 'DESC');

    return paginateQueryBuilder(queryBuilder, page, limit);
  }

 async UdpatetudentProfile(id: number, body: any): Promise<any> {
    const student = await this._studentEducationRepo.findOne({
      where: { id },
    });

    if (!student) {
       throw new NotFoundException(`Student profile with ID ${id} not found`);


    }

    student.level = body.level ?? student.level;
    student.fieldOfStudy = body.field_of_study;
    student.fieldOfStudy = body.field_of_study;
    student.currentOccupation = body.current_occupation;
    student.workExperience = body.work_experience;
    student.status = body.status;

    const response = await this._studentEducationRepo.save(student);

    return response;
  }

  async deleteStudentProfile(id: number): Promise<any>{
    const resulte = await this._studentEducationRepo.delete(id);

    if (resulte.affected === 0){
  throw new NotFoundException(`Student Education with ID ${id} not found`);
    }
  }
}
  

