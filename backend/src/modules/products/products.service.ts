
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { QueryProductDto } from './dto/query-product.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  // Create a new product
  async create(dto: CreateProductDto) {
    try {
      const product = await this.prisma.product.create({
        data: {
          name: dto.name,
          sku: dto.sku,
          description: dto.description,
          quantity: dto.quantity ?? 0,
          reorderLevel: dto.reorderLevel ?? 5,
          unitPrice: dto.unitPrice,
          category: dto.categoryId
            ? { connect: { id: dto.categoryId } }
            : undefined,
        },
        include: { category: true },
      });

      return this.formatProduct(product);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Product SKU already exists');
      }
      throw error;
    }
  }

  // Get products with search and pagination
  async findAll(query: QueryProductDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 10;

    const where: Prisma.ProductWhereInput = {
      ...(query.search
        ? {
            OR: [
              { name: { contains: query.search, mode: 'insensitive' } },
              { sku: { contains: query.search, mode: 'insensitive' } },
            ],
          }
        : {}),
      ...(query.categoryId ? { categoryId: query.categoryId } : {}),
      ...(query.lowStock !== undefined
        ? { quantity: { lte: query.lowStock } }
        : {}),
    };

    const [products, total] = await Promise.all([
      this.prisma.product.findMany({
        where,
        include: { category: true },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      data: products.map((product) => this.formatProduct(product)),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Get one product by ID
  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return this.formatProduct(product);
  }

  // Update an existing product
  async update(id: string, dto: UpdateProductDto) {
    try {
      await this.findOne(id);

      const product = await this.prisma.product.update({
        where: { id },
        data: {
          name: dto.name,
          sku: dto.sku,
          description: dto.description,
          quantity: dto.quantity,
          reorderLevel: dto.reorderLevel,
          unitPrice: dto.unitPrice,
          ...(dto.categoryId
            ? { category: { connect: { id: dto.categoryId } } }
            : {}),
        },
        include: { category: true },
      });

      return this.formatProduct(product);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Product SKU already exists');
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Product not found');
      }
      throw error;
    }
  }

  // Delete a product
  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.product.delete({
      where: { id },
    });

    return {
      message: 'Product deleted successfully',
    };
  }

  // Convert database Decimal price to a number
  private formatProduct(product: any) {
    return {
      ...product,
      unitPrice: Number(product.unitPrice),
    };
  }
}
