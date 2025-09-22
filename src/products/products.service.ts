    import { Injectable, NotFoundException } from '@nestjs/common';
    import { InjectRepository } from '@nestjs/typeorm';
    import { Repository } from 'typeorm';
    import { Product } from './entities/product.entity';
    import { CreateProductDto } from './dto/create-product.dto';
    import { UpdateProductDto } from './dto/update-product.dto';

    @Injectable()
    export class ProductsService {
      constructor(
        @InjectRepository(Product)
        private readonly productRepository: Repository<Product>,
      ) {}

      /**
       * Creates a new product.
       * @param createProductDto - The data for the new product.
       * @returns The newly created product.
       */
      create(createProductDto: CreateProductDto): Promise<Product> {
        const product = this.productRepository.create(createProductDto);
        return this.productRepository.save(product);
      }

      /**
       * Retrieves all products.
       * @returns A list of all products.
       */
      findAll(): Promise<Product[]> {
        return this.productRepository.find();
      }

      /**
       * Retrieves a single product by its ID.
       * @param id - The ID of the product to retrieve.
       * @returns The found product.
       * @throws NotFoundException if the product with the given ID is not found.
       */
      async findOne(id: string): Promise<Product> {
        const product = await this.productRepository.findOneBy({ id });
        if (!product) {
          throw new NotFoundException(`Product with ID "${id}" not found`);
        }
        return product;
      }

      /**
       * Updates a product by its ID.
       * @param id - The ID of the product to update.
       * @param updateProductDto - The data to update the product with.
       * @returns The updated product.
       */
      async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
        const product = await this.productRepository.preload({
          id: id,
          ...updateProductDto,
        });
        if (!product) {
          throw new NotFoundException(`Product with ID "${id}" not found`);
        }
        return this.productRepository.save(product);
      }

      /**
       * Removes a product by its ID.
       * @param id - The ID of the product to remove.
       */
      async remove(id: string): Promise<void> {
        const product = await this.findOne(id);
        await this.productRepository.remove(product);
      }
    }
    
