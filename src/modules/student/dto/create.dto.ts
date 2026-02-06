import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateStudentDto {
  @IsEmail({}, { message: 'รูปแบบอีเมลไม่ถูกต้อง' })
  email: string;

  @IsNotEmpty({ message: 'รหัสผ่านห้ามเว้นว่าง' })
  @MinLength(6, { message: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' })
  password: string;

  @IsNotEmpty({ message: 'ชื่อผู้ใช้งานห้ามเว้นว่าง' })
  username: string;

  @IsNotEmpty({ message: 'ຊື່ຕ້ອງມີ' })
  name: string;

  @IsNotEmpty({ message: 'ນາມສະກุลຕ້ອງມີ' })
  surname: string;

  @IsNotEmpty({ message: 'ວັນເດືອນປີຕ້ອງມີ' })
  birth_date: Date;

  @IsEnum(['male', 'female'])
  @IsOptional()
  gender?: 'male' | 'female';

  @IsNotEmpty({ message: 'ທີ່ຢູ່ຕ້ອງມີ' })
  address: string;
    
}