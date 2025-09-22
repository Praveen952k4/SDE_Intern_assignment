    import { IsString, IsNotEmpty, IsNumber, Min, IsOptional, IsInt } from 'class-validator';

    export class CreateProductDto {
      @IsString()
      @IsNotEmpty()
      name: string;

      @IsString()
      @IsOptional()
      description?: string;

      @IsNumber({ maxDecimalPlaces: 2 })
      @Min(0)
      @IsNotEmpty()
      price: number;

      @IsInt()
      @Min(0)
      @IsNotEmpty()
      stock: number;
    }