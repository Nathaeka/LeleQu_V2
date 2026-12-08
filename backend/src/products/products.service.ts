import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity';

// Assisted-by: Antigravity:Gemini 4 Hydrogen (2026-12-08)
@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  private generateSlug(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  private sanitizeImageUrl(url?: string): string {
    if (!url || !url.trim()) {
      return '/assets/foto/Ikan_lele_segar_5b6a360e.jpg';
    }
    const trimmed = url.trim();
    if (
      trimmed.startsWith('javascript:') ||
      trimmed.startsWith('data:') ||
      trimmed.startsWith('vbscript:')
    ) {
      throw new BadRequestException('Format URL gambar tidak diizinkan.');
    }
    return trimmed;
  }

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const trimmedName = createProductDto.name.trim();
    const slug = this.generateSlug(
      createProductDto.slug || createProductDto.name,
    );

    const duplicate = await this.prisma.product.findFirst({
      where: {
        OR: [
          { name: { equals: trimmedName, mode: 'insensitive' } },
          { slug },
        ],
      },
    });

    if (duplicate) {
      throw new ConflictException(
        `Produk dengan nama "${createProductDto.name}" atau slug "${slug}" sudah terdaftar.`,
      );
    }

    return this.prisma.product.create({
      data: {
        name: trimmedName,
        slug,
        description: createProductDto.description.trim(),
        category: createProductDto.category.trim(),
        price: Number(createProductDto.price),
        image: this.sanitizeImageUrl(createProductDto.image),
        minOrder: createProductDto.minOrder?.trim() || '3 kg',
        characteristics: createProductDto.characteristics ?? [],
        isAvailable: createProductDto.isAvailable ?? true,
      },
    });
  }

  async findAll(): Promise<Product[]> {
    return this.prisma.product.findMany({
      orderBy: { id: 'asc' },
    });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });
    if (!product) {
      throw new NotFoundException(`Produk dengan ID ${id} tidak ditemukan.`);
    }
    return product;
  }

  async update(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const existing = await this.findOne(id);

    const nextName =
      updateProductDto.name !== undefined
        ? updateProductDto.name.trim()
        : existing.name;
    const nextSlug =
      updateProductDto.slug !== undefined
        ? this.generateSlug(updateProductDto.slug)
        : updateProductDto.name !== undefined
          ? this.generateSlug(updateProductDto.name)
          : existing.slug;

    const duplicate = await this.prisma.product.findFirst({
      where: {
        id: { not: id },
        OR: [
          { name: { equals: nextName, mode: 'insensitive' } },
          { slug: nextSlug },
        ],
      },
    });

    if (duplicate) {
      throw new ConflictException(
        `Produk lain dengan nama "${nextName}" atau slug "${nextSlug}" sudah ada.`,
      );
    }

    return this.prisma.product.update({
      where: { id },
      data: {
        name: nextName,
        slug: nextSlug,
        description:
          updateProductDto.description !== undefined
            ? updateProductDto.description.trim()
            : existing.description,
        category:
          updateProductDto.category !== undefined
            ? updateProductDto.category.trim()
            : existing.category,
        price:
          updateProductDto.price !== undefined
            ? Number(updateProductDto.price)
            : existing.price,
        image:
          updateProductDto.image !== undefined
            ? this.sanitizeImageUrl(updateProductDto.image)
            : existing.image,
        minOrder:
          updateProductDto.minOrder !== undefined
            ? updateProductDto.minOrder.trim()
            : existing.minOrder,
        characteristics:
          updateProductDto.characteristics !== undefined
            ? updateProductDto.characteristics
            : existing.characteristics,
        isAvailable:
          updateProductDto.isAvailable !== undefined
            ? updateProductDto.isAvailable
            : existing.isAvailable,
      },
    });
  }

  async remove(id: number): Promise<Product> {
    await this.findOne(id);
    return this.prisma.product.delete({
      where: { id },
    });
  }
}
