import { Injectable, Inject, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { hashPassword } from 'src/common/utils/hash-password';
import { ITransactionManager } from 'src/common/infrastructure/transation/transaction.interface';
import { UserOrmEntity } from 'src/common/infrastructure/database/typeorms/entitiy/user.orm';
import { TRANSACTION_MANAGER_SERVICE } from 'src/common/constants/inject-key';
import { TeacherOrmEntity } from 'src/common/infrastructure/database/typeorms/entitiy/teacher.orm';
import { CreateTeacherDto } from './dto/create.dto';
import { UpdateTeacherDto } from './dto/update.dto';

@Injectable()
export class TeacherService {
  constructor(
    @InjectRepository(TeacherOrmEntity)
    private readonly _teacherRepository: Repository<TeacherOrmEntity>,

    @Inject(TRANSACTION_MANAGER_SERVICE)
    private readonly transactionManagerService: ITransactionManager,

    private readonly dataSource: DataSource,
  ) {}

  async createTeacher(body: CreateTeacherDto): Promise<TeacherOrmEntity> {
    try {
      const savedTeacher = await this.transactionManagerService.runInTransaction(
        this.dataSource,
        async (manager) => {
            const existingUser = await manager.findOne(UserOrmEntity, {
              where: { email: body.email },
            });

            if (existingUser) {
              throw new BadRequestException('Email already exists');
            }
          const passwordHash = await hashPassword(body.password);

          const user = manager.create(UserOrmEntity, {
            username: body.username,
            email: body.email,
            password: passwordHash,
          });
          const savedUser = await manager.save(UserOrmEntity, user);

          const teacher = manager.create(TeacherOrmEntity, {
            specialization: body.specialization,
            experience: body.experience,
            education: body.education,
            user_id: savedUser.id,
          });

          return await manager.save(TeacherOrmEntity, teacher);
        },
      );

      return savedTeacher;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async updateTeacher(
  id: number,
  body: UpdateTeacherDto,
): Promise<TeacherOrmEntity> {
  try {
    const updatedTeacher = await this.transactionManagerService.runInTransaction(
      this.dataSource,
      async (manager) => {
        const teacher = await manager.findOne(TeacherOrmEntity, {
          where: { id },
        });
        if (!teacher) {
          throw new NotFoundException(`Teacher with ID ${id} not found`);
        }

        const user = await manager.findOne(UserOrmEntity, {
          where: { id: teacher.user_id },
        });
        if (!user) {
          throw new NotFoundException(`User for teacher ID ${id} not found`);
        }

        if (body.email && body.email !== user.email) {
          const existingUser = await manager.findOne(UserOrmEntity, {
            where: { email: body.email },
          });
          if (existingUser) {
            throw new BadRequestException('Email already exists');
          }
          user.email = body.email;
        }

        user.username = body.username ?? user.username;

        if (body.password) {
          user.password = await hashPassword(body.password);
        }

        await manager.save(UserOrmEntity, user);

        teacher.specialization = body.specialization ?? teacher.specialization;
        teacher.experience = body.experience ?? teacher.experience;
        teacher.education = body.education ?? teacher.education;

        return await manager.save(TeacherOrmEntity, teacher);
      },
    );

    return updatedTeacher;
  } catch (error) {
    console.error('Error in updateTeacher:', error);
    throw error;
  }
}
async deleteTeacher(id: number): Promise<{ message: string }> {
  try {
    await this.transactionManagerService.runInTransaction(
      this.dataSource,
      async (manager) => {
        // 🔍 Find the teacher
        const teacher = await manager.findOne(TeacherOrmEntity, {
          where: { id },
        });
        if (!teacher) {
          throw new NotFoundException(`Teacher with ID ${id} not found`);
        }

        // 🔍 Find the linked user
        const user = await manager.findOne(UserOrmEntity, {
          where: { id: teacher.user_id },
        });
        if (!user) {
          throw new NotFoundException(`User for teacher ID ${id} not found`);
        }

        // ❌ Delete teacher first (foreign key depends on user_id)
        await manager.remove(TeacherOrmEntity, teacher);

        // ❌ Delete user
        await manager.remove(UserOrmEntity, user);
      },
    );

    return { message: `Teacher with ID ${id} deleted successfully` };
  } catch (error) {
    console.error('Error in deleteTeacher:', error);
    throw error;
  }
}

async findAll(): Promise<TeacherOrmEntity[]> {
  return await this._teacherRepository.find({
    relations: ['user'],
  });
}
}