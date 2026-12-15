// Desde la raíz del repositorio: node tests/fase5/banco.cjs
const { once } = require('node:events');
const { conBaseTemporal } = require('./entorno.cjs');

const estados = [];
function ficha(id, titulo, lineas, estado) {
  console.log('\n[' + id + '] ' + titulo);
  for (const linea of lineas) console.log(linea);
  console.log('Estado: ' + estado);
  estados.push(estado);
}
const evaluar = (ok) => ok ? 'Conforme' : 'No conforme';

async function ejecutar({ version, detener }) {
  // El pool debe tomar las variables de la instancia temporal antes de abrir la primera conexión.
  const app = require('../../src/app');
  const Usuario = require('../../src/models/Usuario');
  const { pool } = require('../../config/db');
  const api = app.listen(0, '127.0.0.1');
  await once(api, 'listening');
  const origen = 'http://127.0.0.1:' + api.address().port;
  async function get(ruta) {
    const r = await fetch(origen + ruta, { signal: AbortSignal.timeout(5000) });
    return { status: r.status, tipo: r.headers.get('content-type'), json: await r.json() };
  }
  const huella = (r) => ['HTTP ' + r.status + ' | ' + r.tipo, JSON.stringify(r.json)];
  console.log('UBIKATE | Grupo 8 | ' + new Date().toISOString());
  console.log('Node ' + process.version + ' | MariaDB ' + version + ' | ' + origen);
  try {
    const r = await get('/api/health');
    const fecha = r.json.timestamp;
    ficha('CP-01', 'Estado de la API', ['GET /api/health', ...huella(r)], evaluar(
      r.status === 200 && r.tipo?.includes('application/json') && r.json.status === 'ok' &&
      r.json.service === 'ubikate-core' && typeof fecha === 'string' &&
      !Number.isNaN(Date.parse(fecha)) && new Date(fecha).toISOString() === fecha));

    const ruta = '/api/qa-inexistente';
    const e = await get(ruta);
    ficha('CP-02', 'Ruta desconocida', ['GET ' + ruta, ...huella(e)], evaluar(
      e.status === 404 && e.tipo?.includes('application/json') &&
      e.json.status === 'error' && e.json.message === 'Ruta no encontrada'));

    const bd = await get('/api/health/db');
    ficha('CP-03', 'Conexión con MariaDB', ['GET /api/health/db', ...huella(bd)], evaluar(
      bd.status === 200 && bd.json.status === 'ok' && bd.json.database === 'connected'));

    const correo = 'prueba@example.test';
    const usuario = new Usuario(1, correo, 'clave-de-prueba');
    const valida = usuario.login(correo, 'clave-de-prueba');
    const erronea = usuario.login(correo, 'otra-clave');
    const vacia = usuario.login(correo, '');
    const serializado = JSON.stringify(usuario);
    const exponeContrasena = serializado.includes('clave-de-prueba') || serializado.includes(usuario.password);
    const usuarioGuardado = new Usuario(1, correo, usuario.password);
    const usuarioConMismaClave = new Usuario(2, correo, 'clave-de-prueba');
    const otroCorreo = usuario.login('otro@example.test', 'clave-de-prueba');
    ficha('CP-05', 'Validación de la contraseña', ['Usuario.login() | hash scrypt con sal individual',
      'Clave correcta -> ' + valida, 'Clave incorrecta -> ' + erronea,
      'Clave vacía -> ' + vacia, 'Correo incorrecto -> ' + otroCorreo,
      'La misma clave genera hashes distintos -> ' + (usuario.password !== usuarioConMismaClave.password),
      'Hash opaco tras reconstruir el usuario -> ' + usuarioGuardado.login(correo, 'clave-de-prueba'),
      'La serialización expone la contraseña -> ' + exponeContrasena],
      evaluar(valida && !erronea && !vacia && !otroCorreo && usuario.password !== usuarioConMismaClave.password &&
        usuarioGuardado.login(correo, 'clave-de-prueba') && !exponeContrasena));

    const ejes = ['seguridad', 'salud', 'movilidad', 'servicios'];
    await pool.query("INSERT INTO DISTRITO (id_distrito,nombre) VALUES (901,'Centro'),(902,'Retiro')");
    for (const [i, eje] of ejes.entries()) {
      await pool.execute('INSERT INTO DATOS_MUNICIPIO (id_distrito,eje,valor,fuente) VALUES (901,?,?,?), (902,?,?,?)',
        [eje, i + 5, 'fixture QA', eje, i + 1, 'fixture QA']);
    }
    const trazas = ['Distritos 901 y 902 | 8 indicadores sintéticos',
      'GET /api/distritos/901/indicadores?eje=… | cuatro ejes y aislamiento entre distritos'];
    let filtrosCorrectos = true;
    for (const [i, eje] of ejes.entries()) {
      const f = await get('/api/distritos/901/indicadores?eje=' + eje);
      trazas.push(eje + ' -> ' + f.status + ' ' + JSON.stringify(f.json));
      const fila = Array.isArray(f.json) && f.json.length === 1 && f.json[0];
      filtrosCorrectos &&= f.status === 200 && fila?.id_distrito === 901 && fila.eje === eje &&
        Number(fila.valor) === i + 5;
    }
    const otroDistrito = await get('/api/distritos/902/indicadores?eje=seguridad');
    const ejeInvalido = await get('/api/distritos/901/indicadores?eje=precio');
    const sinDistrito = await get('/api/distritos/999/indicadores?eje=seguridad');
    trazas.push('Retiro seguridad -> ' + otroDistrito.status + ' ' + JSON.stringify(otroDistrito.json));
    trazas.push('Eje no permitido -> ' + ejeInvalido.status + ' ' + JSON.stringify(ejeInvalido.json));
    trazas.push('Distrito sin datos -> ' + sinDistrito.status + ' ' + JSON.stringify(sinDistrito.json));
    const aislamientoCorrecto = Array.isArray(otroDistrito.json) && otroDistrito.json.length === 1 &&
      Number(otroDistrito.json[0].id_distrito) === 902 && Number(otroDistrito.json[0].valor) === 1;
    ficha('CP-06', 'Filtro por distrito y eje', trazas, evaluar(filtrosCorrectos && aislamientoCorrecto &&
      ejeInvalido.status === 400 && sinDistrito.status === 404));

    const notaCentro = await get('/api/distritos/901/puntuacion');
    const notaRetiro = await get('/api/distritos/902/puntuacion');
    const notaSinDatos = await get('/api/distritos/999/puntuacion');
    ficha('CP-08', 'Cálculo de la nota media de los cuatro ejes', [
      'GET /api/distritos/901/puntuacion -> ' + notaCentro.status + ' ' + JSON.stringify(notaCentro.json),
      'Media esperada del distrito 901 -> 6.5',
      'GET /api/distritos/902/puntuacion -> ' + notaRetiro.status + ' ' + JSON.stringify(notaRetiro.json),
      'Media esperada del distrito 902 -> 2.5',
      'Distrito sin notas -> ' + notaSinDatos.status + ' ' + JSON.stringify(notaSinDatos.json)
    ], evaluar(notaCentro.status === 200 && notaCentro.json.puntuacion_4ejes === 6.5 &&
      notaRetiro.status === 200 && notaRetiro.json.puntuacion_4ejes === 2.5 && notaSinDatos.status === 404));

    const sesion = await pool.getConnection();
    try {
      await sesion.beginTransaction();
      const insertar = 'INSERT INTO VIVIENDA (id_distrito,direccion) VALUES (?,?)';
      const [alta] = await sesion.execute(insertar, [901, 'Vivienda QA']);
      let codigo = 'ACEPTADO';
      try { await sesion.execute(insertar, [999, 'Vivienda QA']); }
      catch (err) { codigo = err.code; }
      const [[antes]] = await sesion.query("SELECT COUNT(*) AS n FROM VIVIENDA WHERE direccion='Vivienda QA'");
      await sesion.rollback();
      const [[despues]] = await sesion.query("SELECT COUNT(*) AS n FROM VIVIENDA WHERE direccion='Vivienda QA'");
      ficha('CP-07', 'Integridad de la vivienda', ['INSERT con distrito 901 -> ' + alta.affectedRows + ' fila',
        'INSERT con distrito 999 -> ' + codigo, 'Filas antes de ROLLBACK: ' + antes.n,
        'Filas después de ROLLBACK: ' + despues.n],
        evaluar(alta.affectedRows === 1 && codigo === 'ER_NO_REFERENCED_ROW_2' && antes.n === 1 && despues.n === 0));
    } finally { await sesion.rollback(); sesion.release(); }

    await detener();
    const caida = await get('/api/health/db');
    const salud = await get('/api/health');
    ficha('CP-04', 'Caída de la base de datos', ['MariaDB temporal detenida', 'GET /api/health/db',
      ...huella(caida), 'GET /api/health -> ' + salud.status + ' ' + salud.json.status], evaluar(
      caida.status === 503 && caida.json.status === 'error' && caida.json.database === 'unreachable' &&
      typeof caida.json.code === 'string' && caida.json.code.length > 0 &&
      salud.status === 200 && salud.json.status === 'ok'));
  } finally {
    await pool.end();
    await new Promise((ok) => api.close(ok));
  }
}

conBaseTemporal(ejecutar).then(() => {
  console.log('\nRESULTADO | ' + estados.filter(e => e === 'Conforme').length + ' conformes | ' +
    estados.filter(e => e === 'No conforme').length + ' no conformes | ' +
    estados.filter(e => e === 'Bloqueado').length + ' bloqueados');
  if (estados.some(e => e !== 'Conforme')) process.exitCode = 1;
}).catch(err => { console.error('Banco interrumpido:', err.message); process.exitCode = 2; });

