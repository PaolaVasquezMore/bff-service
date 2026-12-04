import { Injectable, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { IndAPIresponse } from './dto/indicators-api.dto';
import { IndClienteResponse } from './dto/indicators-client.dto';
import { mapearIndicadores } from './mapper/indicators.mapper';

@Injectable()
export class IndicatorsService {
  private readonly logger = new Logger(IndicatorsService.name);
  private readonly URL_API = 'https://mindicador.cl/api';

  // Nest nos entrega el cliente HTTP (axios) ya listo para usar
  constructor(private readonly http: HttpService) {}
  

  async obtenerIndicadores(): Promise<IndClienteResponse> {
    try {
      // 1. Pedimos los datos a mindicador (máximo 5 segundos de espera)
      const { data } = await firstValueFrom(
        this.http.get<IndAPIresponse>(this.URL_API, { timeout: 15000  }),
      );

      // 2. Si salió bien, transformamos con el mapper y respondemos
      return {
        datos: mapearIndicadores(data),
        degradado: false,
        actualizadoEn: new Date().toISOString(),
      };
    } catch (error) {
      // 3. Si algo falló (timeout, error 5xx, sin internet), NO lanzamos el error
      this.logger.error(`API externa falló: ${(error as Error).message}`);
      return {
        datos: [],
        degradado: true,
        mensaje: 'El servicio de indicadores no está disponible por ahora.',
        actualizadoEn: new Date().toISOString(),
      };
    }
  }
}