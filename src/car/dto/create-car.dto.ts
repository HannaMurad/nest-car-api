import { IsInt, IsString, Max, Min } from "class-validator";

export class CreateCarDto {
    @IsString()
    brand: string;
    
    @IsString()
    model: string;

    @IsInt()
    @Min(1886) // first car invented :)
    @Max(new Date().getFullYear() + 1) // allow next year models
    year: number;
}