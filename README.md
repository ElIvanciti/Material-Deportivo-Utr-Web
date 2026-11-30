# Material Deportivo UTR - Web

SPA para el inventario y los préstamos de material deportivo de la UTR,
construida con React, Vite y React Router.

## Requisitos

- Node.js compatible con la versión instalada de Vite.
- URL de la API y token de aplicación configurados en `.env`.

## Configuración y desarrollo

1. Instala las dependencias con `npm install`.
2. Copia `.env.example` a `.env` y sustituye los valores de ejemplo por la URL
   y el token de aplicación proporcionados por el equipo de la API.
3. Inicia el servidor con `npm run dev`.

`VITE_API_APP_TOKEN` se entrega al navegador como variable pública. No debe
contener una credencial que necesite mantenerse secreta.

## Comandos

- `npm run dev`: inicia el servidor local.
- `npm run lint`: analiza el código.
- `npm run build`: genera la aplicación en `dist/`.
- `npm run preview`: sirve localmente la compilación.

## Funcionalidad

- Registro e inicio de sesión con token JWT de usuario y rol.
- Inventario con filtros por deporte y disponibilidad, y solicitud de préstamo.
- Historial de préstamos.
- Panel ADMIN para artículos, devoluciones y gestión de roles.
- Manejo del token de aplicación `x-api-token`, errores HTTP 401 y 403.

Las rutas SPA se reescriben a `index.html` para despliegues en Vercel y
Netlify. Configura `VITE_API_URL` y `VITE_API_APP_TOKEN` también en las
variables de entorno del proveedor de despliegue.

## GitFlow

Los cambios se trabajan en ramas `feature/*` basadas en `develop`, se publican
para abrir Pull Requests hacia `develop` y se integran a `main` mediante el
flujo acordado por el equipo.
