# Tienda en línea · Frontend base

Frontend en React (Vite) para una tienda en línea. **No incluye API simulada**: todas las pantallas
consumen la API real a través de `src/services/`. Los textos son genéricos y la paleta es neutra
(se cambia en `src/index.css`, variables de `:root`).

## Puesta en marcha

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera dist/
```

Dirección de la API en el archivo `.env` (debe incluir `/api`):

```
VITE_API_URL=http://localhost:5015/api
```

Sin la API encendida, las pantallas muestran el mensaje «No se pudo conectar con el servidor» con
un botón **Reintentar**.

## Estructura

```
src/
  main.jsx, App.jsx        Arranque y rutas
  utils.js                 Constantes del contrato, formato de dinero/fecha y validaciones
  services/                TODAS las llamadas a la API (fetch + async/await)
    api.js                 apiRequest(): URL base, token, errores, 204 sin cuerpo, 401 → cierra sesión
    authService.js · catalogoService.js · carritoService.js · direccionService.js · pedidoService.js
  context/                 Estado global: AuthContext (sesión) y CarritoContext (carrito)
  hooks/                   useFetch (carga/error/vacío) y useFormulario (inputs controlados + validación)
  components/              Header, ProductCard, Campo, Estado, FormularioDireccion, RutaProtegida
  pages/                   Una pantalla por archivo
    admin/                 Resumen, Productos, Categorías, Pedidos
```

## Rutas

| Ruta | Acceso |
|---|---|
| `/`, `/producto/:id`, `/login`, `/registro` | Público |
| `/perfil` | Cualquier usuario con sesión |
| `/carrito`, `/checkout`, `/direcciones`, `/mis-pedidos` | Solo `Cliente` |
| `/admin`, `/admin/productos`, `/admin/categorias`, `/admin/pedidos` | Solo `Administrador` |
| cualquier otra | 404 |

## Cómo se conecta con la API

- Cada función de `services/` llama a `apiRequest(endpoint, método, cuerpo, requiereToken)`. Si cambia un endpoint o un campo, se corrige únicamente ahí.
- El token JWT y el usuario se guardan en `localStorage` (`token`, `usuario`) y se envían como `Authorization: Bearer`.
- Respuestas `204` no tienen cuerpo: tras ellas la pantalla vuelve a consultar el recurso.
- `401` en una petición protegida cierra la sesión; `403` muestra «Acceso denegado».
- Subtotal, envío, total y resumen del panel **los calcula la API**; React solo los muestra.
- El carrito usa `item.id` (no `productoId`) para cambiar cantidad o eliminar; el contador del encabezado usa `cantidadTotal`.
- Si un artículo del carrito tiene `disponible: false` se muestra un aviso y se bloquea el pago.
- El pedido solo envía `direccionId` y `metodoPago`.

## Pendiente del equipo

- Repositorio en GitHub con commits de los 4 integrantes.
- Despliegue en Vercel o Netlify (ya incluye `vercel.json` y `public/_redirects` para las rutas de la SPA). Recuerden definir `VITE_API_URL` en el panel del servicio.
- Cambiar `NOMBRE_TIENDA` en `src/utils.js` y el título en `index.html` cuando se defina la temática.
