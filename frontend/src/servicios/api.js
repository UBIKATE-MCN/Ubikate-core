// Conexión con el backend de Express (repositorio ubikate-core, carpeta src/).
// Ruta usada: GET /api/distritos/:id/indicadores?eje=seguridad|salud|movilidad|servicios
// Respuesta: lista de filas de DATOS_MUNICIPIO -> [{ id_distrito, eje, valor, fuente }]

export const FUENTE_DATOS = import.meta.env.VITE_FUENTE_DATOS === 'api' ? 'api' : 'demo';
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

/**
 * Pide la nota de un tema de un distrito.
 * Devuelve un número, o null si el backend responde 404 (no hay datos: "Sin datos", no un 0).
 * Si el servidor no responde o falla, lanza un error para que la web muestre "Error de conexión".
 */
export async function pedirNotaTema(codigoDistrito, tema) {
    const url = `${API_URL}/api/distritos/${codigoDistrito}/indicadores?eje=${encodeURIComponent(tema)}`;
    const respuesta = await fetch(url);
    if (respuesta.status === 404) return null;
    if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`);
    const filas = await respuesta.json();
    if (!Array.isArray(filas) || filas.length === 0) return null;
    // Si hay varias filas para el mismo tema, se usa la media de sus valores.
    const valores = filas.map((f) => Number(f.valor)).filter((v) => !Number.isNaN(v));
    if (valores.length === 0) return null;
    return Math.round(valores.reduce((a, b) => a + b, 0) / valores.length);
}

/** Pide la nota media calculada por el backend; 404 significa que no hay datos. */
export async function pedirPuntuacion4ejes(codigoDistrito) {
    const url = `${API_URL}/api/distritos/${codigoDistrito}/puntuacion`;
    const respuesta = await fetch(url);
    if (respuesta.status === 404) return null;
    if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`);

    const datos = await respuesta.json();
    const puntuacion = Number(datos?.puntuacion_4ejes);
    return Number.isFinite(puntuacion) ? puntuacion : null;
}
