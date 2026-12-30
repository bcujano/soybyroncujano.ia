# Cómo cargar productos
1. Foto cuadrada (1:1) en `public/tienda/fotos/`, por ejemplo `silla.jpg`.
2. Añadir el producto en `productos.json`:
   `{ "id": "silla", "nombre": "Silla de roble", "categoria": "Muebles", "precio": 85, "foto": "/tienda/fotos/silla.jpg" }`
3. Precio final en USD, con IVA. Una categoría nueva se añade en `categorias`.
4. `npm run build` en `tools/` para que los primeros 4 salgan en la portada.
