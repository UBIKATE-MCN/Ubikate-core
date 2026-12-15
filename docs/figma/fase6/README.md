# Prototipo de Figma · Fase 6

Revisión del prototipo de Figma antes del testeo con usuarios y de la entrega final (11/12/2026).

- **Prototipo:** [Figma "Mockups"](https://www.figma.com/design/ElepDIZbeLoD0NhjRL3KaP/Mockups). Las capturas de la [fase 4](../) se hicieron sobre la versión anterior.
- **Documento para la memoria:** [UBIKATE - Cambios del prototipo Figma](../../diseño/UBIKATE%20-%20Cambios%20del%20prototipo%20Figma.pdf), con las tablas de cambios, las futuras ampliaciones y las limitaciones.
- **Capturas:** [`antes/`](antes/) y [`despues/`](despues/), con el mismo número para la misma pantalla. Las de [`futuras-ampliaciones/`](futuras-ampliaciones/) son propuestas que no están conectadas al testeo.
- **Testeo con usuarios:** guion y kit en [`docs/pruebas/fase6/testeo-usuarios`](../../pruebas/fase6/testeo-usuarios/README.md).

Las capturas son del prototipo, no de la web programada. Las de la web están en `docs/img/web/` (rama `feature/frontend-react`).

## Registro de cambios

Archivo: Figma "Mockups". Versión antes: "Antes de la revisión (11/12/2026)". Versión después: "Prototipo listo para el testeo (11/12/2026)".
Capturas: carpeta `antes/` y carpeta `despues/` (mismo número = misma pantalla).

| # | Problema (antes) | Cambio (después) | Heurística de Nielsen | Capturas |
|---|---|---|---|---|
| 1 | La Ficha de distrito no tenía conexiones: no se podía llegar ni salir | "Ficha de distrito" en el menú de las 9 pantallas, clic en Chamberí del mapa → Ficha, menú de la Ficha → resto | 3 Control y libertad | 01, 08 |
| 2 | "Restablecer filtros" tapaba la opción "Ficha de distrito" del menú | Botón debajo de los 4 ejes, con el estilo de los demás botones (decisión de Nacho) | 3 Control y libertad, 8 Diseño minimalista | 02-05 |
| 3 | Solo había una pantalla de error, sin conexión, con otro estilo y mezclando dos problemas | Dos avisos separados (decisión de Carlos): "Búsqueda sin resultados" (buscador → "Calle Inventada 123" → "Buscar de nuevo") y "Error de conexión" ("No se han podido cargar los datos" → "Reintentar") | 9 Ayudar a reconocer y recuperarse de errores, 4 Consistencia | 09 antes; 09 y 10 después |
| 4 | En las pantallas "Solo" los colores no seguían la leyenda y el número global contradecía el color | Colores de la leyenda; se quita el número global; Chamberí y Centro con su nota real por eje (decisión de Nacho) | 4 Consistencia, 2 Relación con el mundo real | 02-05 |
| 5 | Casillas de ejes desactivadas parecían activadas | Casillas desactivadas vacías | 1 Visibilidad del estado | 02-05 |
| 6 | Chamartín (81) en verde "Óptimo" | Azul "Favorable" como dice la leyenda | 4 Consistencia | 01 |
| 7 | Datos de Chamberí distintos en Ficha y Comparador | Se usan los de la Ficha en las dos (decisión de Nacho) | 4 Consistencia | 06, 08 |
| 8 | Iconos del menú cambiados en Comparador y Red de sensores | Mismos iconos en todas las pantallas | 4 Consistencia | 06, 07 |
| 10 | Elementos sin salida que encajan con las tareas del guion | Chamberí en los mapas "Solo" → Ficha; selector "Todos los distritos" → Ficha; "Comparativa territorial" de la Ficha → Comparador | 3 Control y libertad | — |
| 9 | Cabecera de Red de sensores descolocada y sin descripción | Alineada como las demás, con descripción y ruta "Red de sensores" | 4 Consistencia | 07 |

Inicios del prototipo: "Testeo Ubikate" (Mapa principal) y "T5 error de conexión" (para la tarea T5 del guion).

Limitaciones del prototipo (se anotan en el testeo, no se inventan): Índice global/Por eje, zoom y controles del mapa, capas del mapa, Septiembre 2026, Exportar, Cambiar zonas y desplegables del Comparador, distritos distintos de Chamberí, barra inferior (ciudad, avisos, perfil), Guía de indicadores. En T3, pulsar cualquier casilla lleva a "Solo ese eje".

### Pulido visual (11/12/2026, antes del testeo)
Versión antes: "Antes del pulido visual (11/12/2026)".

| # | Problema (antes) | Cambio (después) | Heurística de Nielsen | Capturas |
|---|---|---|---|---|
| 11 | Pantallas "Solo" con el mapa estirado, hueco vacío y sin la columna de indicadores | Mismo diseño que el mapa principal | 4 Consistencia | 02-05 |
| 12 | No se veía qué filtro estaba activo | Etiqueta "Filtrado: <eje>" en la cabecera del mapa | 1 Visibilidad del estado | 02-05 |
| 13 | El Comparador no tenía leyenda de colores (punto mejorable del Informe 4) | Leyenda Crítico / Atención / Favorable / Óptimo bajo la comparación | 6 Reconocer mejor que recordar | 06 |
| 14 | Red de sensores con 3 franjas estiradas | 3 tarjetas en fila, como "Entorno ambiental" de la Ficha | 4 Consistencia, 8 Diseño minimalista | 07 |
| 15 | La pantalla de acceso del diagrama de navegación no estaba diseñada (Informe 4, 2.2) | Pantalla "Acceso": correo, contraseña, Entrar → Mapa principal | 4 Consistencia (mockups = diagrama) | 11 (nueva) |

Flujos del prototipo: "Testeo Ubikate" (Mapa principal), "T5 error de conexión" y "Recorrido completo (con acceso)" para el vídeo.

### Rediseño cercano y colores vivos (11/12/2026, decisión de Nacho)
Versión antes: "Antes del rediseño cercano (11/12/2026)". Versión después: "Rediseño cercano y colores vivos (11/12/2026)".
Motivo: Nacho vio la web "demasiado científica" para el público general. El Informe 4 (heurística 2) ya señalaba que NO₂, PM2,5 y dB(A) eran demasiado técnicos. La paleta sigue siendo de azules institucionales y verdes (guía de estilo del Informe 4).
Las capturas del pulido anterior están en `intermedias-pulido/`; las de `despues/` son las finales.

| # | Problema (antes) | Cambio (después) | Heurística de Nielsen | Capturas |
|---|---|---|---|---|
| 16 | Lenguaje técnico ("índice de habitabilidad", "ejes", "Indicadores · Centro") | Lenguaje llano: "nota", "¿Qué te importa más?", "Así se vive en Centro", "¿Qué tal se vive en cada zona?" | 2 Relación con el mundo real | 01-11 |
| 17 | Cifras técnicas en el mapa (µg/m³, PM2,5, dB(A), puntuaciones) | En el mapa: "Aire: Regular", "Ruido: Alto" y enlace "Ver detalle de aire y ruido" → Sensores. Las cifras quedan en Ficha y Sensores | 2 Mundo real, 8 Diseño minimalista | 01-05, 07, 08 |
| 18 | Aspecto plano y apagado | Tarjetas redondeadas con sombra suave, títulos más grandes, azul principal y 4 colores de la leyenda más vivos (mismos 4 niveles) | 8 Diseño estético y minimalista | 01-11 |
| 19 | En el mapa principal varios distritos no tenían el color de su nivel (Tetuán, Chamartín, Arganzuela, Retiro) | Cada distrito con el color de su nivel de la leyenda | 4 Consistencia | 01 |
| 20 | En "Solo salud", la tarjeta de Centro mostraba el índice global | Muestra su nota de Salud (48, Crítico), como el resto de pantallas "Solo" | 4 Consistencia | 03 |
| 21 | Puntos de sensor tapaban etiquetas de distrito/barrio | Puntos movidos debajo de la etiqueta | 8 Diseño minimalista | 01-05, 08 |

### Conexiones a pantallas existentes (11/12/2026, decisión de Nacho: sin pantallas nuevas)
Versión antes: "Antes de conectar elementos sin interacción (11/12/2026)". Versión después: "Elementos conectados a pantallas existentes (11/12/2026)". No cambia el aspecto, así que las capturas de `despues/` siguen valiendo.

| # | Problema (antes) | Cambio (después) | Heurística de Nielsen |
|---|---|---|---|
| 22 | En la Ficha, las tarjetas de cada tema no llevaban a ningún sitio | Seguridad, Salud, Movilidad y Servicios → mapa filtrado por ese tema | 3 Control y libertad, 7 Flexibilidad |
| 23 | "18 sensores" de la Ficha sin salida | → Sensores | 3 Control y libertad |
| 24 | "Chamberí comparado" de la Ficha sin salida | → Comparador | 3 Control y libertad |
| 25 | Selector "Interior de la M-30" de la Ficha sin salida | → Mapa principal | 3 Control y libertad |
| 26 | En el Comparador, el nombre "Chamberí" no llevaba a su ficha | → Ficha de Chamberí | 6 Reconocer mejor que recordar |
| 27 | Tarjetas Sensores, Aire y Ruido de los mapas sin salida | → Sensores (además del enlace "Ver detalle") | 3 Control y libertad |
| 28 | El buscador de las pantallas "Solo" no hacía nada | → Búsqueda sin resultados, como en el mapa principal | 4 Consistencia |

Limitaciones que quedan (necesitarían pantallas o funciones nuevas que no están en los informes; se anotan en el testeo):
- "Nota media / Por tema" de la cabecera del mapa.
- Controles del mapa (ubicación, zoom +/-, centrar, pantalla completa) y botón "Capas" de la Ficha.
- Interruptores de "Ver en el mapa" (colores, sensores, bordes).
- "Septiembre 2026" (periodo) y "Exportar informe / Exportar ficha".
- "Cambiar zonas" y desplegables del Comparador (solo existe la comparación Chamberí-Centro).
- Selector "Todos los distritos" solo lleva a Chamberí; el resto de distritos no tiene ficha.
- Índice "En esta ficha" (Resumen, Mapa y barrios, Entorno ambiental).
- Barrios del mapa de la Ficha.
- "¿Cómo se calcula la nota?" (no hay pantalla de metodología).
- Barra inferior: ciudad, avisos y perfil.
- En T3, pulsar cualquier casilla lleva a "Solo ese tema" (no se pueden combinar).

### Fichas de los 7 distritos (11/12/2026, decisión de Nacho: dejarlo hecho por adelantado)
Versión antes: "Antes de crear las fichas de los 7 distritos (11/12/2026)". Versión después: "Fichas de los 7 distritos y página Pendiente de confirmar (11/12/2026)".
Motivo: el Informe 4 dice que la Ficha se abre "al hacer clic sobre cualquier distrito del mapa". Antes solo existía la de Chamberí.

| # | Problema (antes) | Cambio (después) | Heurística de Nielsen | Capturas |
|---|---|---|---|---|
| 29 | Solo había ficha de Chamberí | Fichas de Centro, Tetuán, Chamartín, Salamanca, Retiro y Arganzuela con la misma plantilla. Nota media = la del mapa; nota por tema = media de los 4 temas; barrios reales de cada distrito; datos de ejemplo | 4 Consistencia, 3 Control y libertad | 12-17 |
| 30 | Pulsar un distrito del mapa solo funcionaba con Chamberí | Cada distrito (zona y etiqueta) del mapa principal y de las pantallas "Solo" abre su ficha | 3 Control y libertad | 01-05 |
| 31 | "Todos los distritos" y el selector de la Ficha iban siempre a Chamberí | Desplegable "Elige un distrito" con los 7 distritos y su nota | 6 Reconocer mejor que recordar | — |
| 32 | En las pantallas "Solo", Tetuán y Chamartín tenían colores que no cuadraban con su nota media | Recoloreados con sus notas por tema de la ficha | 4 Consistencia | 02-05 |

Datos de ejemplo por tema (Seguridad / Salud / Movilidad / Servicios → nota media): Centro 65/48/72/63 → 62 · Tetuán 68/62/82/76 → 72 · Chamartín 86/74/85/79 → 81 · Chamberí 86/76/90/84 → 84 · Salamanca 88/80/90/86 → 86 · Retiro 95/93/84/84 → 89 · Arganzuela 69/66/82/67 → 71. Sensores: 24+16+18+18+20+16+16 = 128 (cifra de los informes).

### Página "Pendiente de confirmar con el grupo" (no conectada al testeo)
Las propuestas que siguen sin conectar tienen sus capturas en `futuras-ampliaciones/`. Cuando el grupo confirme, se pasa al prototipo lo aprobado.
1. Comparar cualquier par de distritos (Informe 4).
2. Combinar ejes, ej. Seguridad + Salud (Informe 4: "aislar o combinar").
3. Exportar informe: aviso "Informe descargado" (Informe 4; informes detallados de pago en el Informe 5).
4. Capas del mapa: sensores apagados (Informe 4).
5. Selector de mes, ver datos históricos (caso de uso del Informe 3).
6. Nota 0 frente a "Sin datos" (Informe 6, 4.5).
7. Funciones de pago en el menú de perfil: favoritos, avisos e informes detallados (Informe 5, freemium; Informe 3, tabla USUARIO_FAVORITOS).
Siguen como limitación: zoom real (lo hará Google Maps en la web, Informe 6 4.5), "Nota media / Por tema", índice "En esta ficha" y "¿Cómo se calcula la nota?".

### Lo aprobado por Carlos pasa al prototipo (11/12/2026)
Versión antes: "Antes de pasar lo aprobado por Carlos". Versión después: "Aprobado por Carlos: comparador, combinar ejes y Sin datos (11/12/2026)".

| # | Problema (antes) | Cambio (después) | Fuente | Heurística de Nielsen | Capturas |
|---|---|---|---|---|---|
| 33 | Solo se podía comparar Chamberí con Centro; "Cambiar zonas" y los desplegables no hacían nada | Desplegables "Elige la zona A / B" con los 7 distritos y 11 comparaciones nuevas. "Cambiar zonas" intercambia A y B | Informe 4: comparar "dos distritos diferentes" | 3 Control y libertad, 7 Flexibilidad | 06, 18 |
| 34 | Las barras del Comparador no usaban los colores de la leyenda | Barras y cifras coloreadas por nivel (Crítico, Atención, Favorable, Óptimo) | Coherencia con el mapa | 4 Consistencia | 06 |
| 35 | Desde la Ficha no se podía comparar ese distrito | "X comparado" y "Comparativa territorial" abren su comparación | Informe 4 | 3 Control y libertad | — |
| 36 | Al marcar un segundo tema se perdía el primero (no se podían combinar) | 6 pantallas de dos temas a la vez (p. ej. Seguridad + Salud). El color del mapa es la media de los dos | Informe 4: "aislar o combinar" | 7 Flexibilidad, 3 Control y libertad | 19 |
| 37 | Un distrito sin datos podía parecer un 0 | Leyenda "Sin datos (no es un 0)" en gris y frase en "Cómo leer las notas" | Informe 6, 4.5 | 1 Visibilidad del estado, 9 Ayudar con los errores | 01 |

Limitaciones: el Comparador cambia una zona cada vez (todas las parejas necesitarían 21-42 pantallas); se combinan como máximo 2 temas; el zoom no se diseña (en la web lo hará Google Maps, Informe 6 4.5).

### Página "Futuras ampliaciones (a confirmar con Manuel)"
Antes se llamaba "Pendiente de confirmar". Las propuestas 1, 2 y 6 ya están en el prototipo (cambios 33-37). Quedan, sin conectar al testeo: Exportar informe, Capas del mapa, Selector de mes (históricos) y Funciones de pago. Manuel decide cuáles puede programar; el resto va a la memoria como futuras ampliaciones. Capturas en `futuras-ampliaciones/`.

### Todo lo pulsable responde (11/12/2026, petición de Nacho)
Versión antes: "Antes de activar los interruptores de Ver en el mapa (11/12/2026)". Versión después: "Todo lo pulsable responde (11/12/2026)".

| # | Pantalla | Problema (antes) | Cambio (después) | Heurística | Justificación | Capturas |
|---|---|---|---|---|---|---|
| 38 | Mapa principal | Interruptores de "Ver en el mapa" sin acción | Cada uno apaga/enciende colores, sensores o bordes; 7 variantes con todas las combinaciones | 3, 1 | Ya dibujado; Informe 4 "ejes y capas" | 20 |
| 39 | Mapa, Solo, combinaciones | Pestañas "Nota media / Por tema" sin acción; en pantallas filtradas marcaba "Nota media" | "Por tema" → Solo seguridad; en filtradas "Por tema" activa y "Nota media" → mapa principal | 4, 1 | Ya dibujado | 21 |
| 40 | Todas | "¿Cómo se calcula la nota?" sin acción | Ventana con 4 temas 0-100, nota media, fuentes (Ayto. Madrid, EMT) y niveles | 10 | Informes | 22 |
| 41 | Fichas | Índice "En esta ficha" sin acción | Desplaza a Resumen, Mapa y barrios, Entorno ambiental | 6, 7 | Ya dibujado | — |
| 42 | Todas | "Madrid · Área M-30" / "Interior de la M-30" sin acción | Aviso de ámbito: 7 distritos del interior de la M-30 | 2, 1 | Ámbito de los informes | 24 |
| 43 | Todas | Periodo, exportar, controles del mapa, capas fuera del mapa principal, Capas/Por tema de la Ficha, avisos, perfil, tercer tema, recuperar contraseña sin acción | Aviso "Próximamente" | 1, 9 | Futuras ampliaciones o limitación | 23 |
| 44 | Error de conexión | Buscador sin acción | → Búsqueda sin resultados | 4 | Consistencia | — |

Datos comprobados: nota de cada distrito igual en mapa, ficha y Comparador; nota de ficha = media de sus barrios; diferencias de puntos correctas.
Limitaciones nuevas: interruptores solo en el mapa principal (al cambiar de pantalla vuelven a encenderse); campos de Acceso no se escriben; barrios de la Ficha no se pulsan.

### Nota media de Madrid = media de los 7 distritos (11/12/2026, decisión de Nacho)
Versión después: "Nota media de Madrid 78 (11/12/2026)".

| # | Pantalla | Problema (antes) | Cambio (después) | Heurística | Justificación | Capturas |
|---|---|---|---|---|---|---|
| 45 | Todas las que muestran la nota media | La nota media del interior de la M-30 era 76, pero la media de los 7 distritos da 78 | 78 en cabeceras, fichas y Comparador; diferencias con la media recalculadas (Chamberí +6, Centro −16, Tetuán −6, Chamartín +3, Salamanca +8, Retiro +11, Arganzuela −7); notas por tema de Madrid = media de los distritos (Seguridad 80, Salud 71, Movilidad 84, Servicios 77) | 4 Consistencia | Decisión de Nacho | 01-10, 12-17 |
