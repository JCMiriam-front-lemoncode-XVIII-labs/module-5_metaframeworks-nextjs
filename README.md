# Módulo 5 Metaframeworks · Next.js

Portal de alquiler vacacional de casas rurales desarrollado para el laboratorio de MetaFrameworks de Lemoncode. La aplicación consume el `api-server` oficial del curso y permite explorar, buscar y consultar el detalle de sus alojamientos.

## Requisitos implementados

- Listado responsive de casas rurales.
- Página de detalle con descripción, dirección, habitaciones, camas, baños, servicios y reseñas.
- Navegación entre listado y detalle.
- Server-Side Rendering en ambas páginas.
- Consumo de `GET /api/houses` y `GET /api/houses/:id`.
- Estilos compatibles con SSR mediante CSS Modules.

### Opcionales

- Búsqueda instantánea por nombre o ciudad.
- Botón de solicitud de reserva con confirmación visual.
- Optimización de imágenes con `next/image`.
- Metadatos dinámicos para cada alojamiento.
- Valoración media calculada a partir de las reseñas.
- Página 404 y estado de error con opción de reintento.

## Estrategia de renderizado

El listado y el detalle utilizan **Server-Side Rendering (SSR)**. Cada petición consulta el `api-server` con `cache: "no-store"` y genera HTML actualizado en el servidor. Esta estrategia permite mostrar inmediatamente cambios de precio, servicios o reseñas sin reconstruir la aplicación.

La mayor parte de la interfaz está implementada con Server Components. Solo la búsqueda y la solicitud de reserva son Client Components porque necesitan estado e interacción en el navegador.

## Rutas

| Ruta                       | Renderizado | Descripción                        |
| -------------------------- | ----------- | ---------------------------------- |
| `/`                        | SSR         | Listado y búsqueda de alojamientos |
| `/houses/:id`              | SSR         | Detalle de una casa rural          |
| Cualquier ruta inexistente | Estático    | Página 404 personalizada           |

## Estructura

```text
src/
├── app/
│   ├── houses/[id]/             # Página de detalle SSR
│   ├── error.tsx                # Error boundary del API
│   ├── layout.tsx               # Layout raíz e integración MUI
│   ├── not-found.tsx            # Página 404
│   └── page.tsx                 # Listado SSR
├── common/
│   ├── components/              # Componentes compartidos
│   ├── models/                  # Contratos de dominio
│   └── utils/                   # Formateadores
└── features/houses/
    ├── api/                     # Acceso al API
    └── components/              # Búsqueda, tarjetas y reserva
```

Cada página y componente mantiene sus estilos en un archivo `*.module.css` situado junto a su implementación. `globals.css` contiene únicamente variables, reset y utilidades globales.

## Puesta en marcha

### Requisitos

- Node.js 20 o superior.
- pnpm 9.

### Instalación

1. Instala las dependencias de la aplicación:

   ```bash
   pnpm install
   ```

2. Clona el repositorio del curso e instala las dependencias del mock:

   ```bash
   git clone https://github.com/Lemoncode/master-frontend-metaframeworks-lab.git mock/master-frontend-metaframeworks-lab
   pnpm --dir mock/master-frontend-metaframeworks-lab/api-server install
   ```

3. Arranca Next.js y el API simultáneamente:

   ```bash
   pnpm dev
   ```

4. Abre [http://localhost:3000](http://localhost:3000).

La carpeta `mock/` está excluida de Git para evitar anidar el repositorio del curso dentro de esta entrega.

## Configuración del API

La aplicación utiliza el [`api-server` oficial de Lemoncode](https://github.com/Lemoncode/master-frontend-metaframeworks-lab/tree/main/api-server) como única fuente de datos e imágenes.

La URL predeterminada es `http://localhost:3001`. Para utilizar otra dirección, copia `.env.example` como `.env.local` y modifica:

```env
API_BASE_URL=http://localhost:3001
```

Al utilizar SSR, `pnpm build` no necesita que la API esté arrancada, pero sí debe estar disponible al ejecutar la aplicación y atender las peticiones.

## Scripts

| Comando          | Descripción                                      |
| ---------------- | ------------------------------------------------ |
| `pnpm dev`       | Arranca Next.js y el mock API                    |
| `pnpm dev:next`  | Arranca únicamente Next.js en el puerto 3000     |
| `pnpm dev:api`   | Arranca únicamente el mock API en el puerto 3001 |
| `pnpm build`     | Genera el build de producción                    |
| `pnpm start`     | Sirve el build de producción                     |
| `pnpm lint`      | Ejecuta ESLint                                   |
| `pnpm typecheck` | Comprueba los tipos de TypeScript                |

## Tecnologías

- Next.js 15 con App Router.
- React 19 y TypeScript.
- Server Components y SSR.
- CSS Modules responsive.
- Material Icons con integración SSR para Emotion.
- Next.js Image.
