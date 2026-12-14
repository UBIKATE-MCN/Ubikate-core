// Niveles de la leyenda (Informe 4 y prototipo de Figma).
// Crítico 0-49 · Atención 50-69 · Favorable 70-84 · Óptimo 85-100 · Sin datos (no es un 0)

export const NIVELES = {
    critico: { id: 'critico', nombre: 'Crítico', rango: '0–49', color: '#D9534F', texto: '#C0433E', fondo: '#FBE9E8' },
    atencion: {
        id: 'atencion',
        nombre: 'Atención',
        rango: '50–69',
        color: '#F2A285',
        texto: '#C0433E',
        fondo: '#FBECE5'
    },
    favorable: {
        id: 'favorable',
        nombre: 'Favorable',
        rango: '70–84',
        color: '#6FB3DE',
        texto: '#0573B3',
        fondo: '#E6F1F9'
    },
    optimo: { id: 'optimo', nombre: 'Óptimo', rango: '85–100', color: '#7CC9A0', texto: '#2E8A57', fondo: '#E5F4EC' },
    sinDatos: {
        id: 'sinDatos',
        nombre: 'Sin datos (no es un 0)',
        rango: '',
        color: '#D5D9DE',
        texto: '#6B7785',
        fondo: '#EEF0F2'
    }
};

export const ORDEN_LEYENDA = ['critico', 'atencion', 'favorable', 'optimo', 'sinDatos'];

/**
 * Devuelve el nivel de una nota. Una nota que no existe (null/undefined) es "Sin datos",
 * nunca un 0: así no se confunde un distrito sin información con uno que suspende.
 */
export function nivelDe(nota) {
    if (nota === null || nota === undefined || Number.isNaN(nota)) return NIVELES.sinDatos;
    if (nota < 50) return NIVELES.critico;
    if (nota < 70) return NIVELES.atencion;
    if (nota < 85) return NIVELES.favorable;
    return NIVELES.optimo;
}

/**
 * Media redondeada de una lista de notas, ignorando las que faltan.
 * OJO: es el cálculo provisional del prototipo (media simple). Los informes no fijan pesos;
 * cuando Calculadora4ejes esté terminada, la nota vendrá calculada desde el backend.
 */
export function media(notas) {
    const validas = notas.filter((n) => typeof n === 'number' && !Number.isNaN(n));
    if (validas.length === 0) return null;
    return Math.round(validas.reduce((a, b) => a + b, 0) / validas.length);
}
