# PA3 - Universidad Tecnológica XYZ -Continental

## Descripción
Sistema backend de gestión académica basado en microservicios para estudiantes y cursos.

## Tecnologías
- Node.js + Express
- MySQL (Docker)
- Jest + Supertest
- API Gateway (http-proxy-middleware)

## Requisitos
- Docker Desktop
- Node.js

## Ejecución
1. Levantar bases de datos: `docker compose up -d`
2. Instalar dependencias y correr servicios:
   - Estudiantes: `cd estudiantes-service && npm install && npm run dev`
   - Cursos: `cd cursos-service && npm install && npm run dev`
   - Gateway: `cd api-gateway && npm install && npm run dev`

## Pruebas
- Estudiantes: `cd estudiantes-service && npm test` (6/6 passed)
- Cursos: `cd cursos-service && npm test` (5/5 passed)

## Endpoints (vía Gateway en puerto 4000)
- GET/POST/PUT/DELETE `http://localhost:4000/api/estudiantes`
- GET/POST/PUT/DELETE `http://localhost:4000/api/cursos`
