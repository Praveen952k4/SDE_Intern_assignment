import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

const mockProduct = {
  id: 'a-uuid',
  name: 'Test Product',
  price: 100,
  stock: 10,
  // ... other fields
};

// Mock ProductsService
const mockProductsService = {
  create: jest.fn().mockResolvedValue(mockProduct),
  findAll: jest.fn().mockResolvedValue([mockProduct]),
  findOne: jest.fn().mockResolvedValue(mockProduct),
  update: jest.fn().mockResolvedValue(mockProduct),
  remove: jest.fn().mockResolvedValue(undefined),
};

describe('ProductsController', () => {
  let controller: ProductsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: mockProductsService,
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a product', async () => {
    const createDto: CreateProductDto = { name: 'New Product', price: 150, stock: 20 };
    expect(await controller.create(createDto)).toEqual(mockProduct);
    expect(mockProductsService.create).toHaveBeenCalledWith(createDto);
  });

  it('should return an array of products', async () => {
    expect(await controller.findAll()).toEqual([mockProduct]);
    expect(mockProductsService.findAll).toHaveBeenCalled();
  });

  it('should return a single product', async () => {
    expect(await controller.findOne(mockProduct.id)).toEqual(mockProduct);
    expect(mockProductsService.findOne).toHaveBeenCalledWith(mockProduct.id);
  });

  it('should update a product', async () => {
    const updateDto: UpdateProductDto = { price: 120 };
    expect(await controller.update(mockProduct.id, updateDto)).toEqual(mockProduct);
    expect(mockProductsService.update).toHaveBeenCalledWith(mockProduct.id, updateDto);
  });

  it('should remove a product', async () => {
    expect(await controller.remove(mockProduct.id)).toBeUndefined();
    expect(mockProductsService.remove).toHaveBeenCalledWith(mockProduct.id);
  });
});

