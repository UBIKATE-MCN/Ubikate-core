# Aportación técnica de Manuel para el Informe 6

Estado de revisión: 15 de diciembre de 2026. Las correcciones de autenticación y filtrado descritas aquí se integraron en `main` mediante el PR #8. La aplicación React + Vite se integró mediante el PR #9, la revisión del prototipo y el material de testeo mediante el PR #10, y este informe mediante el PR #11. La calculadora de cuatro ejes y su endpoint se integraron mediante el PR #12. La conexión con las fuentes oficiales de datos abiertos (`APIConnector`) sigue pendiente. La aplicación se ha verificado en local con datos de demostración; esto no equivale a una conexión a fuentes oficiales ni a un despliegue en producción.

## Diagrama de clases

El diagrama actualizado para la memoria está en [`docs/img/UML-actualizado.svg`](../../img/UML-actualizado.svg), con vista previa en [`docs/img/UML-actualizado.png`](../../img/UML-actualizado.png). Representa las clases de dominio y marca `APIConnector` como pendiente. La imagen anterior [`docs/img/UML.png`](../../img/UML.png) conserva el modelo conceptual de la fase 3. El diagrama de apuntes de testeo integrado en el PR #7 describe otra técnica y no sustituye al UML.

## Base de datos

El esquema continúa teniendo cinco tablas: `DISTRITO`, `VIVIENDA`, `USUARIO`, `USUARIO_FAVORITOS` y `DATOS_MUNICIPIO`. La revisión de CP-05 no requiere migración: `USUARIO.password VARCHAR(255)` ya admite el hash scrypt con sal. CP-06 lee `DATOS_MUNICIPIO` y tampoco modifica las tablas. El SQL anexo es una copia limpia del script vigente en `config/ubikate_db.sql`, sin introducir un segundo diseño de esquema.

La prueba se hace sobre una instancia MariaDB temporal y datos ficticios. No altera ni confirma el estado de la base persistente de XAMPP del equipo. No se encontró una exportación de datos real con la que comparar el esquema desplegado. Si se hicieron cambios manuales en phpMyAdmin fuera de este repositorio, hay que contrastarlos antes de afirmar que la base local coincide con el script.

La comprobación confirma que el esquema admite el hash, pero no revisa ni migra contraseñas que pudieran existir ya en una base persistente. Antes de activar un inicio de sesión conectado a usuarios existentes, habría que verificar esos registros y migrar de forma controlada cualquier contraseña antigua en texto plano.

## APIConnector y Calculadora4ejes

`APIConnector` recibe `baseUrl` y `token`, pero `fetchMadridOpenData()` devuelve `{}` y `checkStatus()` devuelve `true`. No consulta el portal municipal, no envía el token ni valida una respuesta remota.

`Calculadora4ejes` combina las notas de `distrito.indicadores`: primero promedia las filas disponibles de cada eje y después calcula la media simple de las notas de eje. Admite pesos explícitos, aunque el valor por defecto es el mismo peso para los cuatro ejes. Los valores aceptados ya deben estar en escala 0–100; la función no transforma mediciones brutas porque no hay rangos, unidades y dirección de mejora definidos. Si no hay notas válidas devuelve `null`, no cero. Las cifras fijas de `Distrito.getCalidadAire()` y `getZonasVerdes()` siguen siendo valores de prueba.

## Rutas y frontend

En `main` están disponibles `GET /api/health`, `GET /api/health/db` y `GET /api/distritos/:id/indicadores?eje=seguridad|salud|movilidad|servicios`. El filtro devuelve las filas de `DATOS_MUNICIPIO` del distrito y eje pedidos; rechaza identificadores inválidos o ejes no permitidos con 400 y devuelve 404 cuando no hay indicadores. También está disponible `GET /api/distritos/:id/puntuacion`, integrado mediante el PR #12, que devuelve la media calculada por `Calculadora4ejes` y 404 si no hay ninguna nota válida.

El frontend React + Vite está integrado en `frontend/` y consume desde la API las puntuaciones de los cuatro ejes y la nota media por distrito. La verificación de integración se hizo en local, con Express en el puerto 5000 y Vite en el 3000. La semilla opcional `frontend/datos-demo/semilla-demo.sql` añade 28 indicadores sintéticos identificados como datos de demostración y actualiza las puntuaciones de ejemplo de los siete distritos; no son datos oficiales ni reales. Las puntuaciones por barrio, aire, ruido y sensores que muestra la web siguen siendo de demostración. La página estática `public/index.html` continúa enlazando al diagnóstico de salud.

La autenticación corregida sigue siendo lógica de modelo, no una ruta HTTP. Registro, inicio de sesión, persistencia de usuarios y emisión de sesión/token no están conectados a la API.

## Testeo con usuarios

El PR #10 incorporó el guion y el kit para realizar sesiones sobre el prototipo de Figma. El kit contiene cinco tareas, hoja de observación, cuestionario y plantilla de matriz de feedback. A fecha de esta revisión, el repositorio contiene el material de preparación, pero no resultados de sesiones reales. Por tanto, las sesiones no deben presentarse como realizadas hasta añadir sus resultados.

## CP-05 y CP-06

CP-05 genera sales aleatorias de 16 bytes y deriva hashes scrypt de 64 bytes. `login()` comprueba el correo y compara el hash con `timingSafeEqual`. Una clave correcta se acepta y una clave incorrecta, vacía o con otro correo se rechaza. La serialización JSON omite la contraseña y su hash. La regresión del 14/12/2026 verificó también la reconstrucción del usuario a partir del hash guardado.

CP-06 consulta los cuatro valores permitidos mediante parámetros SQL. Se verificó que cada respuesta contiene el indicador pedido y que no se filtran los datos del otro distrito. La regresión comprobó además el 400 de un eje no permitido y el 404 de un distrito sin datos.

## CP-08 · Calculadora de cuatro ejes

La regresión del 15/12/2026 verificó el cálculo con notas sintéticas de dos distritos: 6,5 y 2,5, además de la respuesta 404 cuando no hay notas. La ejecución completa terminó con 8 casos conformes, 0 no conformes y 0 bloqueados. Esto valida el comportamiento técnico de la fórmula provisional de media simple; el equipo aún debe confirmar que esa fórmula será la definitiva. No valida la normalización de mediciones brutas de fuentes oficiales.

## Regresión y carga

La última ejecución de `npm run test:regression` pasó 8 de 8 casos el 15/12/2026, en Node.js 24.21.0 y MariaDB 10.4.32, con datos ficticios en una base temporal. El [registro de consola del 15/12](regresion-calculadora-20261215.txt) contiene la salida, incluidas las comprobaciones CP-08. El [registro anterior](regresion-20261214.txt) conserva las 7 comprobaciones previas. En [evidencias](evidencias/) se adjunta un resumen visual generado desde el registro anterior; no es una captura directa de la ventana de terminal.

La carga se midió con Autocannon 9.0.0, configurando seis tramos de 10 segundos: `GET /api/health/db` y el endpoint de filtros, cada uno con 1, 10 y 20 conexiones persistentes, sin pipeline. Se registraron solicitudes/s, latencia p50 y p95, códigos no 2xx, errores y timeouts. La duración observada de cada tramo está en el JSON; con 20 conexiones algunos tramos se redondean a 11 segundos. Los seis tramos tuvieron cero respuestas no 2xx, cero errores y cero timeouts.

| Ruta | Clientes | Solicitudes/s | p50 (ms) | p95 (ms) | Total |
|---|---:|---:|---:|---:|---:|
| `/api/health/db` | 1 | 3343.00 | 0.2809 | 0.3627 | 33426 |
| `/api/health/db` | 10 | 7119.46 | 1.3476 | 1.6422 | 78313 |
| `/api/health/db` | 20 | 6988.91 | 2.8105 | 3.1534 | 76859 |
| `/api/distritos/901/indicadores?eje=seguridad` | 1 | 2858.60 | 0.3350 | 0.4113 | 28580 |
| `/api/distritos/901/indicadores?eje=seguridad` | 10 | 5737.20 | 1.7184 | 1.9550 | 57365 |
| `/api/distritos/901/indicadores?eje=seguridad` | 20 | 6702.00 | 2.9488 | 3.2850 | 67015 |

La serie completa está en [`carga-20261214.json`](carga-20261214.json) y su resumen visual en [`evidencias/resumen-carga-20261214.png`](evidencias/resumen-carga-20261214.png). Es una tabla generada a partir del JSON original, no una captura directa del terminal. El ensayo usa una base y un proceso de API locales, datos sintéticos, seis ventanas cortas y una muestra reducida. Sus cifras describen ese equipo y esa configuración. No estiman la capacidad del despliegue ni del servicio en producción.

## Despliegue

El estado documentado y verificado del proyecto es ejecución local con Node.js/Express y MariaDB de XAMPP. `npm start` arranca el backend y no requiere que la API externa funcione para responder `/api/health`. No hay URL pública de Render ni base de datos en la nube configuradas en el repositorio. Render continúa como opción pendiente, no como despliegue realizado.

## Dedicación

Las 173 horas son la estimación acordada por el grupo y confirmada por Manuel el 14/12/2026. La cifra se presenta como estimación de dedicación, no como un registro horario diario.

## Reflexión personal · borrador para revisar

Mi parte se ha centrado en el backend, el modelo de datos y la calidad. El trabajo de pruebas me ha permitido detectar diferencias entre lo que muestran los diseños y lo que realmente responde la API. Corregir el hash de las contraseñas y completar el filtro ha convertido dos incidencias reproducibles en casos que pasan en regresión. También he comprobado que tener clases preparadas en el diagrama no significa que la integración externa o el cálculo estén terminados. El contrato del filtro ya está integrado con el frontend en `main`; para cerrar el proyecto hay que mantener la memoria y la presentación alineadas con ese estado y documentar las sesiones reales de testeo cuando se completen. Este texto sigue siendo un borrador para que Manuel lo revise y lo exprese con sus propias palabras.
