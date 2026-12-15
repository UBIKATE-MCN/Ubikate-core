# Ubikate · Web (React + Vite)

Web de Ubikate hecha a partir del prototipo de Figma "Mockups". Es una SPA (aplicación de una sola página): se cambia de pantalla sin recargar.

> **Datos de demostración.** La semilla y las notas del prototipo no son datos reales. En modo API, las notas por tema y la nota media se calculan en el backend a partir de los valores guardados; esos valores de la semilla siguen siendo sintéticos.

## Pantallas

| Ruta | Pantalla | Qué hace |
|---|---|---|
| `/` | Mapa de barrios | Mapa de los 7 distritos del interior de la M-30 coloreados por nota. Filtros "¿Qué te importa más?" (Seguridad, Salud, Movilidad, Servicios), que se pueden combinar. Buscador de distrito o barrio, aviso "No hemos encontrado esa zona", aviso "Error de conexión" con Reintentar, interruptores de colores, sensores y bordes. |
| `/?temas=seguridad,salud` | Mapa filtrado | El mismo mapa con los temas elegidos. La ficha usa este enlace al pulsar un tema. |
| `/distritos/:slug` | Ficha del distrito | Una sola plantilla para los 7 distritos (`centro`, `tetuan`, `chamartin`, `chamberi`, `salamanca`, `retiro`, `arganzuela`): nota media, nota por tema, barrios, entorno ambiental y comparativa. |
| `/comparar?a=centro&b=chamberi` | Compara dos zonas | Desplegables A y B con los 7 distritos y botón "Cambiar zonas". |
| `/sensores` | Sensores | Aire y ruido de Centro en 3 tarjetas. |

Lo que el prototipo marca como futura ampliación (exportar, cambiar de mes, controles de zoom, capas por tema de la ficha, avisos y perfil) muestra el aviso "Próximamente", igual que en Figma.

## Capturas

Capturas de la web funcionando (no del prototipo) en [`docs/img/web/`](../docs/img/web/): mapa principal, filtros, búsqueda sin resultados, ficha, comparador, sensores, ayuda y error de conexión.

## Cómo arrancarla

Requisitos: Node.js 22 o superior.

```bash
cd frontend
npm install
npm run dev
```

Abre `http://localhost:3000`.

Para generar la versión de producción (carpeta `dist/`): `npm run build`.

## De dónde salen los datos

Se elige con la variable `VITE_FUENTE_DATOS` (ver `.env.example`):

- **`demo`** (por defecto): usa `src/datos/distritosDemo.js`. No necesita el backend.
- **`api`**: pide las notas de cada tema con `GET /api/distritos/:id/indicadores?eje=...` y la nota media con `GET /api/distritos/:id/puntuacion` (7 distritos × 4 temas y una nota media por distrito). El `id` es el código oficial del distrito del Ayuntamiento de Madrid (Centro 1, Arganzuela 2, Retiro 3, Salamanca 4, Chamartín 5, Tetuán 6, Chamberí 7). Si el backend no responde, la web muestra "No se han podido cargar los datos" con el botón Reintentar. Si un distrito no tiene datos (404), se pinta en gris como "Sin datos (no es un 0)".

Para probar el modo API:

1. Arranca MariaDB (XAMPP) y el backend (`npm start` en la raíz del repositorio).
2. Opcional: carga las notas de ejemplo en la base de datos con [`datos-demo/semilla-demo.sql`](datos-demo/semilla-demo.sql) (en phpMyAdmin, pestaña SQL).
3. Crea `frontend/.env` con `VITE_FUENTE_DATOS=api` y arranca la web con `npm run dev`.

La web usa el puerto 3000 porque es el origen que el backend ya permite por CORS (`config/env.js`).

En modo API solo las notas de los temas vienen del backend; los barrios, el aire y el ruido siguen siendo de ejemplo porque la API todavía no los ofrece.

## Cómo está organizada

```
frontend/
├── src/
│   ├── main.jsx               # Punto de entrada
│   ├── App.jsx                # Rutas
│   ├── estilos.css            # Colores y medidas del Figma
│   ├── datos/
│   │   ├── distritosDemo.js   # Datos de ejemplo del prototipo
│   │   ├── niveles.js         # Crítico / Atención / Favorable / Óptimo / Sin datos
│   │   └── DatosContext.jsx   # Carga los datos (demo o API) y los comparte
│   ├── servicios/api.js       # Llamadas al backend
│   ├── componentes/           # Piezas reutilizables (menú, mapa, avisos…)
│   └── paginas/               # Una por pantalla
└── datos-demo/semilla-demo.sql
```

## Decisiones

- **Mapa simplificado en SVG** en lugar de Google Maps: Google Maps necesita una clave con facturación. El propio prototipo dice "Mapa simplificado: los bordes son aproximados". Google Maps queda como mejora para el despliegue.
- **Nota media = media simple de las notas válidas de los cuatro temas**, igual que en el prototipo. `Calculadora4ejes` la calcula en el backend para el modo API. Los valores deben estar ya expresados en la escala 0–100; la normalización de indicadores brutos de fuentes oficiales queda pendiente porque no hay rangos ni sentido del indicador especificados.
- **"Sin datos" no es un 0**: una nota que falta se pinta en gris, nunca como suspenso.
