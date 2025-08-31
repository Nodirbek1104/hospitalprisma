import { IsNotEmpty, IsString, isString } from "class-validator";

export class CreateHospitalDto {
    @IsString()
    @IsNotEmpty()
    name:string;
    @IsString()
    @IsNotEmpty()
    address:string
}
