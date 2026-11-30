# Material Deportivo UTR - Web

Single Page Application para administrar el inventario y los préstamos de
material deportivo de la UTR. Está construida con React y Vite.

## Desarrollo

```bash
npm install
npm run dev
```

## Despliegue SPA

Las rutas de React Router se resuelven desde `index.html` al recargar:

- Vercel utiliza las reglas de reescritura en `vercel.json`.
- Netlify utiliza `public/_redirects`.

En Vercel, Netlify u otro proveedor, configura las variables de entorno
`VITE_API_URL` y `VITE_API_APP_TOKEN` antes de generar la compilación con
`npm run build`.

Los cambios se trabajan en ramas `feature/*` y se integran primero en
`develop`.
