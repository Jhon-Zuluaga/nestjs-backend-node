import { IsInt, IsOptional, IsPositive, IsString, MinLength } from "class-validator";

// Validar información (main.ts)
export class CreateCatDto {

    @IsString()
    @MinLength(1)
    name: string;

    @IsInt()
    @IsPositive()
    age: number;        

    @IsString()
    @IsOptional()
    breed?: string;
}
