
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseStringPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { QueryProductDto } from './dto/query-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // Create product
  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  // Get all products
  @Get()
  findAll(@Query() query: QueryProductDto) {
    return this.productsService.findAll(query);
  }

  // Get product by ID
  @Get(':id')
  findOne(@Param('id', ParseStringPipe) id: string) {
    return this.productsService.findOne(id);
  }

  // Update product
  @Patch(':id')
  update(
    @Param('id', ParseStringPipe) id: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.productsService.update(id, dto);
  }

  // Delete product
  @Delete(':id')
  remove(@Param('id', ParseStringPipe) id: string) {
    return this.productsService.remove(id);
  }
}
