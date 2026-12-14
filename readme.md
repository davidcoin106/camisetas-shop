# CamisetasShop

Tienda online de camisetas hecha con Node.js, Express y EJS.

**Alumno:** David Coín · 2º DAW · 2026-2027

## Instalación

    npm install
    npm start

Abrir http://localhost:3000

## Rutas

- `/` → camisetas en oferta
- `/estilo/:estilo` → camisetas de un estilo con filtro por color
- `/camiseta/:id` → ficha de una camiseta
- `/sobre-nosotros` → información de la marca
- `/login` y `/logout` → acceso del administrador (usuario `admin`, contraseña `admin`)
- `POST /camiseta/:id/borrar` → eliminar camiseta (solo administrador)

## Estructura

- `app.js`: configuración de Express, EJS, sesión y estáticos.
- `routes/index.js`: rutas de la aplicación.
- `middleware/auth.js`: protege el borrado.
- `data/jsonStoreSync.js` y `data/productos.json`: acceso a datos.
- `views/` y `views/partials/`: plantillas EJS.
- `public/`: CSS y JavaScript del cliente.

## Uso de IA

Se ha usado Claude como asistente integrado para generar código base, vistas y CSS. Todo el código ha sido revisado y probado historia por historia.