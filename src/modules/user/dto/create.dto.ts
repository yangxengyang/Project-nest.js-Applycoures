import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class CreateUserDto{
    @IsEmail({},{message:'ຮູບແບບອິເມວບໍ່ຖືກຕອ້ງ'})
    email:string;

    @IsNotEmpty({ message:'ລະຫັດຜ່ານຫ້າມວ່າງ'})
    @MinLength(6,{message:'ລະຫັດຕ້ອງມີ6ໂຕອັກສອນ'})
    password:string;

    @IsNotEmpty({message:'ຊື່ຜູ້ໃຊ້ຫ້າມວ່າງ'})
    Username: string;
}