import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { ProductsService } from './products.service';

// Assisted-by: Antigravity:Gemini 4 Hydrogen (2026-12-08)
describe('ProductsService', () => {
  let service: ProductsService;

  const mockProduct = {
    id: 1,
    name: 'Ikan Lele Konsumsi (8–10 ekor/kg)',
    slug: 'ikan-lele-konsumsi-8-10',
    description: 'Ikan lele segar pilihan.',
    category: 'Konsumsi (8–10 ekor/kg)',
    price: 25000,
    image: '/assets/foto/Ikan_lele_segar_5b6a360e.jpg',
    minOrder: '3 kg',
    characteristics: ['Ukuran seragam 8-10 ekor/kg'],
    isAvailable: true,
    createdAt: new Date('2026-10-20T08:00:00Z'),
  };

  const mockPrisma = {
    product: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      findFirst: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined and return all products', async () => {
    mockPrisma.product.findMany.mockResolvedValue([mockProduct]);
    expect(service).toBeDefined();
    await expect(service.findAll()).resolves.toHaveLength(1);
  });

  it('should return a single product by ID', async () => {
    mockPrisma.product.findUnique.mockResolvedValue(mockProduct);
    const product = await service.findOne(1);
    expect(product.id).toBe(1);
    expect(product.name).toContain('Ikan Lele Konsumsi');
  });

  it('should throw NotFoundException when product ID does not exist', async () => {
    mockPrisma.product.findUnique.mockResolvedValue(null);
    await expect(service.findOne(9999)).rejects.toThrow(NotFoundException);
  });

  it('should create a new product', async () => {
    const newProduct = {
      ...mockProduct,
      id: 6,
      name: 'Ikan Lele Asap Purbalingga',
      slug: 'ikan-lele-asap-purbalingga',
      price: 38000,
    };
    mockPrisma.product.findFirst.mockResolvedValue(null);
    mockPrisma.product.create.mockResolvedValue(newProduct);

    const created = await service.create({
      name: 'Ikan Lele Asap Purbalingga',
      description: 'Ikan lele diasap alami dengan kayu keras berkualitas.',
      category: 'Olahan Lele',
      price: 38000,
    });

    expect(created.id).toBe(6);
    expect(created.isAvailable).toBe(true);
  });

  it('should throw ConflictException when creating duplicate product name', async () => {
    mockPrisma.product.findFirst.mockResolvedValue(mockProduct);
    await expect(
      service.create({
        name: 'Ikan Lele Konsumsi (8–10 ekor/kg)',
        description: 'Produk duplikat untuk pengujian conflict exception.',
        category: 'Konsumsi',
        price: 25000,
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('should update an existing product', async () => {
    const updatedProduct = { ...mockProduct, price: 27000, minOrder: '5 kg' };
    mockPrisma.product.findUnique.mockResolvedValue(mockProduct);
    mockPrisma.product.findFirst.mockResolvedValue(null);
    mockPrisma.product.update.mockResolvedValue(updatedProduct);

    const updated = await service.update(1, { price: 27000, minOrder: '5 kg' });
    expect(updated.price).toBe(27000);
    expect(updated.minOrder).toBe('5 kg');
  });

  it('should remove an existing product', async () => {
    mockPrisma.product.findUnique.mockResolvedValue(mockProduct);
    mockPrisma.product.delete.mockResolvedValue(mockProduct);

    const deleted = await service.remove(1);
    expect(deleted.id).toBe(1);
  });
});
