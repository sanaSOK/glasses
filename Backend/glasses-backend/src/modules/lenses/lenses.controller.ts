import { Controller, Get, Post, Patch, Body, Param } from '@nestjs/common';
import { LensesService } from './lenses.service';
import { CreateLensDto } from './dto/create-lens.dto';

/**
 * Controller for managing Glasses Lenses REST API endpoints.
 * Route Base: /api/lenses
 */
@Controller('lenses')
export class LensesController {
  constructor(private readonly lensesService: LensesService) {}

  // ==========================================================
  // SHOW ALL GLASSES LENSES FROM DATABASE
  // Endpoint: GET /api/lenses
  // SQL Equivalent: SELECT * FROM lenses;
  // Description: Returns all glasses lens records stored in the database.
  // ==========================================================
  @Get()
  findAll() {
    return this.lensesService.findAll();
  }

  // ==========================================================
  // FIND SINGLE LENS BY ID
  // Endpoint: GET /api/lenses/:id
  // SQL Equivalent: SELECT * FROM lenses WHERE id = :id;
  // ==========================================================
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lensesService.findOne(id);
  }

  // ==========================================================
  // ADD NEW LENS TO DATABASE
  // Endpoint: POST /api/lenses
  // SQL Equivalent: INSERT INTO lenses (...) VALUES (...);
  // ==========================================================
  @Post()
  create(@Body() dto: CreateLensDto) {
    return this.lensesService.create(dto);
  }

  // ==========================================================
  // UPDATE LENS STOCK LEVEL IN DATABASE
  // Endpoint: PATCH /api/lenses/:id/stock
  // SQL Equivalent: UPDATE lenses SET stock = :stock WHERE id = :id;
  // ==========================================================
  @Patch(':id/stock')
  updateStock(@Param('id') id: string, @Body('stock') stock: number) {
    return this.lensesService.updateStock(id, stock);
  }
}
