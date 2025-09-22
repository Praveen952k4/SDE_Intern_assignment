import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';

// Mock TypeORM repository
type MockRepository<T = any> = {
  create: jest.Mock;
  save: jest.Mock;
  find: jest.Mock;
  findOneBy: jest.Mock;
  preload: jest.Mock;
  remove: jest.Mock;
};

const createMockRepository = (): MockRepository<Product> => ({
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOneBy: jest.fn(),
  preload: jest.fn(),
  remove: jest.fn(),
});

describe('ProductsService', () => {
  let service: ProductsService;
  let productRepository: MockRepository<Product>;

  const mockProduct: Product = {
    id: 'a-uuid',
    name: 'Test Product',
    description: 'Test Description',
    price: 100,
    stock: 10,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: getRepositoryToken(Product),
          useValue: createMockRepository(),
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
    productRepository = module.get(getRepositoryToken(Product)) as MockRepository<Product>;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create()', () => {
    it('should create and return a product', async () => {
      const createProductDto: CreateProductDto = {
        name: 'New Product',
        price: 150,
        stock: 20,
      };
      productRepository.create.mockReturnValue(mockProduct);
      productRepository.save.mockResolvedValue(mockProduct);

      const result = await service.create(createProductDto);

      expect(productRepository.create).toHaveBeenCalledWith(createProductDto);
      expect(productRepository.save).toHaveBeenCalledWith(mockProduct);
      expect(result).toEqual(mockProduct);
    });
  });

  describe('findAll()', () => {
    it('should return an array of products', async () => {
      productRepository.find.mockResolvedValue([mockProduct]);
      const result = await service.findAll();
      expect(result).toEqual([mockProduct]);
      expect(productRepository.find).toHaveBeenCalled();
    });
  });

  describe('findOne()', () => {
    it('should return a single product', async () => {
      productRepository.findOneBy.mockResolvedValue(mockProduct);
      const result = await service.findOne(mockProduct.id);
      expect(result).toEqual(mockProduct);
      expect(productRepository.findOneBy).toHaveBeenCalledWith({ id: mockProduct.id });
    });

    it('should throw NotFoundException if product is not found', async () => {
      productRepository.findOneBy.mockResolvedValue(null);
      await expect(service.findOne('non-existent-id')).rejects.toThrow(NotFoundException);
    });
  });

  describe('update()', () => {
    it('should update and return a product', async () => {
      const updateDto = { price: 120 };
      const updatedProduct = { ...mockProduct, ...updateDto };

      productRepository.preload.mockResolvedValue(updatedProduct);
      productRepository.save.mockResolvedValue(updatedProduct);

      const result = await service.update(mockProduct.id, updateDto);

      expect(productRepository.preload).toHaveBeenCalledWith({
        id: mockProduct.id,
        ...updateDto,
      });
      expect(productRepository.save).toHaveBeenCalledWith(updatedProduct);
      expect(result).toEqual(updatedProduct);
    });

    it('should throw NotFoundException if product to update is not found', async () => {
      productRepository.preload.mockResolvedValue(null);
      await expect(service.update('non-existent-id', {})).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove()', () => {
    it('should remove a product', async () => {
      productRepository.findOneBy.mockResolvedValue(mockProduct);
      productRepository.remove.mockResolvedValue(mockProduct);

      await service.remove(mockProduct.id);

      expect(productRepository.findOneBy).toHaveBeenCalledWith({ id: mockProduct.id });
      expect(productRepository.remove).toHaveBeenCalledWith(mockProduct);
    });

    it('should throw NotFoundException if product to remove is not found', async () => {
      productRepository.findOneBy.mockResolvedValue(null);
      await expect(service.remove('non-existent-id')).rejects.toThrow(NotFoundException);
    });
  });
});
