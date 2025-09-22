    import { PartialType } from '@nestjs/mapped-types';
    import { CreateProductDto } from './create-product.dto';

    // All fields from CreateProductDto are now optional
    export class UpdateProductDto extends PartialType(CreateProductDto) {}