import { Controller, Get } from '@nestjs/common';
import { IndicatorsService } from './indicators.service';

@Controller('api/indicators')
export class IndicatorsController {
  constructor(private readonly service: IndicatorsService) {}

  @Get()
  obtenerTodos() {
    return this.service.obtenerIndicadores();
  }
}