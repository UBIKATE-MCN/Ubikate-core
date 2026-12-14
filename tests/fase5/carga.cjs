// Ejecutar desde la raíz con Node.js 22+ y MariaDB de XAMPP disponible.
const autocannon = require('autocannon');
const path = require('node:path');
const { once } = require('node:events');
const { conBaseTemporal } = require('./entorno.cjs');

const resultados = [];

function cargar(url, clientes) {
  return new Promise((resolve, reject) => {
    const latencias = [];
    const prueba = autocannon({ url, connections: clientes, duration: 10, pipelining: 1 },
      (error, resultado) => {
        if (error) return reject(error);
        latencias.sort((a, b) => a - b);
        const indiceP50 = Math.max(0, Math.ceil(latencias.length * 0.50) - 1);
        const indiceP95 = Math.max(0, Math.ceil(latencias.length * 0.95) - 1);
        return resolve({ resultado, latenciaP50Ms: latencias[indiceP50], latenciaP95Ms: latencias[indiceP95] });
      });
    prueba.on('response', (cliente, estado, bytes, latenciaMs) => latencias.push(latenciaMs));
  });
}

async function ejecutar({ detener }) {
  const { pool } = require('../../config/db');
  const app = require('../../src/app');
  const servidor = app.listen(0, '127.0.0.1');
  await once(servidor, 'listening');
  const base = 'http://127.0.0.1:' + servidor.address().port;

  try {
    await pool.query("INSERT INTO DISTRITO (id_distrito, nombre) VALUES (901, 'Centro QA')");
    await pool.execute(
      'INSERT INTO DATOS_MUNICIPIO (id_distrito, eje, valor, fuente) VALUES (?, ?, ?, ?)',
      [901, 'seguridad', 7.5, 'fixture de carga']
    );

    for (const ruta of ['/api/health/db', '/api/distritos/901/indicadores?eje=seguridad']) {
      for (const clientes of [1, 10, 20]) {
        const { resultado, latenciaP50Ms, latenciaP95Ms } = await cargar(base + ruta, clientes);
        resultados.push({
          fecha: new Date().toISOString(),
          ruta,
          clientes,
          duracionSegundos: resultado.duration,
          solicitudesPorSegundo: resultado.requests.average,
          latenciaP50Ms,
          latenciaP95Ms,
          totalSolicitudes: resultado.requests.total,
          respuestasNo2xx: resultado.non2xx,
          errores: resultado.errors,
          timeouts: resultado.timeouts
        });
        console.log(JSON.stringify(resultados.at(-1)));
      }
    }
  } finally {
    await new Promise((resolve) => servidor.close(resolve));
    await detener();
    await pool.end();
  }
}

conBaseTemporal(ejecutar).then(() => {
  const archivo = path.resolve(__dirname, '../../docs/pruebas/fase6/carga-20261214.json');
  require('node:fs').mkdirSync(path.dirname(archivo), { recursive: true });
  require('node:fs').writeFileSync(archivo, JSON.stringify({
    herramienta: 'Autocannon', version: require('autocannon/package.json').version,
    node: process.version, sistema: process.platform, fechaUtc: new Date().toISOString(),
    perfil: '10 s por combinación, conexiones persistentes, sin pipeline', resultados
  }, null, 2) + '\n');
  console.log('Resultados guardados en ' + archivo);
}).catch((error) => {
  console.error('Prueba de carga interrumpida:', error.message);
  process.exitCode = 2;
});
