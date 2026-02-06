import {
  IsInt,
  IsString,
  IsDateString,
  IsNotEmpty,
  Min,
} from 'class-validator';

export class CreateCourseDto {
  @IsInt()
  teacher_id: number;

  @IsInt()
  category_id: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsInt()
  @Min(1)
  max_student: number;

  @IsInt()
  duration_hours: number;

  @IsInt()
  price: number;

  @IsDateString()
  register_start_date: string;

  @IsDateString()
  register_end_date: string;

  @IsDateString()
  start_date: string;

  @IsDateString()
  end_date: string;

  @IsString()
  description: string;
}