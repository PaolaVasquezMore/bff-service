# BFF Service – Indicadores Económicos de Chile

Taller de Desarrollo Frontend & Backend for Frontend (BFF)

## Integrante

Paola Vasquez Moreno, Rol USM: 202073119-5, Correo: paola.vasquez@usm.cl

## Descripción

Servicio intermedio (Backend for Frontend) desarrollado con NestJS. Consume la API pública
[mindicador.cl](https://mindicador.cl/api), transforma los datos con un mapper y los entrega
al frontend en un formato simplificado. Si la API externa falla, responde con datos
degradados en lugar de caerse.

## Tecnologías

- NestJS + TypeScript
- @nestjs/axios (cliente HTTP)

## Estructura

```
src/
├── modules/indicators/
│   ├── dto/
│   │   ├── indicators-api.dto.ts      # DTO externo (respuesta de mindicador)
│   │   └── indicators-client.dto.ts   # DTO que recibe el frontend
│   ├── mapper/indicators.mapper.ts    # Transforma DTO externo -> DTO cliente
│   ├── indicators.controller.ts       # Ruta GET /api/indicators
│   ├── indicators.service.ts          # Petición con axios + fallback
│   └── indicators.module.ts
├── app.module.ts
└── main.ts
```

## Ejecución

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run start:dev
```

El servidor queda en `http://localhost:3000`.

## Endpoint

`GET /api/indicators`

Respuesta normal:

```json
{
  "datos": [
    {
      "codigo": "dolar",
      "nombre": "Dólar observado",
      "unidad": "Pesos",
      "categoria": "Divisas",
      "valor": 1024.61,
      "formato_valor": "$1.024,61",
      "fecha": "2026-12-03"
    }
  ],
  "degradado": false,
  "actualizadoEn": "2026-12-03T11:28:44.365Z"
}
```

## Resiliencia y fallback

Si mindicador.cl no responde, entrega error 5xx o supera el timeout (15 s), el servicio
no lanza el error. Responde con `datos: []`, `degradado: true` y un `mensaje` descriptivo.

## CORS

El BFF acepta peticiones desde `http://localhost:5173` (frontend con Vite).

## Frontend

Repositorio del frontend: https://github.com/PaolaVasquezMore/frontend-client.
