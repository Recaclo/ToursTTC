# Tours TTC

Página web de Tours TTC, renta de autobuses. Hecha con React y Vite.

## Uso

```bash
npm install      # instalar dependencias (solo la primera vez)
npm run dev      # ver la página en tu computadora
npm run build    # generar la versión final en dist/
```

Para publicar, sube los cambios a `main` con `git push`: Vercel actualiza la página.

## Agregar una página

1. Crea el archivo en `src/pages/` y su ruta en `src/App.jsx`.
2. Agrega su título y descripción en `src/paginas.js`.
3. Agrega su dirección en `public/sitemap.xml`.

## Cambiar de dominio

Actualiza la dirección en `src/paginas.js`, `index.html`, `public/sitemap.xml` y `public/robots.txt`.

## Cambiar el número de teléfono

Se edita en `src/contacto.js`. Los croquis de `src/assets/` también lo llevan escrito en la imagen.
