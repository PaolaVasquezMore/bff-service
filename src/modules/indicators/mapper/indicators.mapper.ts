import { IndItemApi, IndAPIresponse } from '../dto/indicators-api.dto';
import { IndClientedto } from '../dto/indicators-client.dto';

const CATEGORIAS: Record<string, string> = {
  uf: 'Índices tributarios',
  utm: 'Índices tributarios',
  ivp: 'Índices tributarios',
  ipc: 'Índices económicos',
  imacec: 'Índices económicos',
  tpm: 'Índices económicos',
  tasa_desempleo: 'Índices económicos',
  dolar: 'Divisas',
  dolar_intercambio: 'Divisas',
  euro: 'Divisas',
  libra_cobre: 'Commodities',
  bitcoin: 'Criptomonedas',
};

function formatearValor(item: IndItemApi): string {
  if (item.unidad_medida === 'Porcentaje') {
    return `${item.valor.toLocaleString('es-CL')}%`;
  }
  const moneda = item.unidad_medida === 'Dólar' ? 'USD' : 'CLP';
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: moneda,
    maximumFractionDigits: 2,
  }).format(item.valor);
}

export function mapearIndicadores(api: IndAPIresponse): IndClientedto[] {
  const resultado: IndClientedto[] = [];

  for (const clave in api) {
    const item = api[clave];

    if (typeof item !== 'object' || item === null) continue;

    resultado.push({
      codigo: item.codigo,
      nombre: item.nombre,
      unidad: item.unidad_medida,
      categoria: CATEGORIAS[item.codigo] ?? 'Otros',
      valor: item.valor,
      formato_valor: formatearValor(item),
      fecha: item.fecha.slice(0, 10),
    });
  }

  return resultado;
}