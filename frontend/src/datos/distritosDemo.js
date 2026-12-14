// DATOS DE DEMOSTRACIÓN
// Copiados del prototipo de Figma "Mockups" (fichas de los 7 distritos y comparador, 11/12/2026)
// y de la tabla de cambios del prototipo (cambio 29). No son datos reales: el cálculo real de
// las notas lo hará Calculadora4ejes en el backend con el Open Data del Ayuntamiento y de la EMT.
//
// "codigo" es el número oficial de cada distrito del Ayuntamiento de Madrid. Es el id que la web
// usa para pedir las notas al backend (GET /api/distritos/:codigo/indicadores?eje=...).

export const PERIODO = 'septiembre 2026';

export const TEMAS = [
    { id: 'seguridad', nombre: 'Seguridad', descripcion: 'Entorno urbano y protección' },
    { id: 'salud', nombre: 'Salud', descripcion: 'Bienestar y calidad ambiental' },
    { id: 'movilidad', nombre: 'Movilidad', descripcion: 'Conectividad y accesibilidad' },
    { id: 'servicios', nombre: 'Servicios', descripcion: 'Equipamientos de proximidad' }
];

export const DISTRITOS_DEMO = [
    {
        slug: 'centro',
        codigo: 1,
        nombre: 'Centro',
        descripcion: 'El distrito histórico y más céntrico de Madrid.',
        temas: { seguridad: 65, salud: 48, movilidad: 72, servicios: 63 },
        sensores: 24,
        barrios: [
            { nombre: 'Palacio', nota: 64, sensores: 4 },
            { nombre: 'Embajadores', nota: 58, sensores: 5 },
            { nombre: 'Cortes', nota: 63, sensores: 4 },
            { nombre: 'Justicia', nota: 66, sensores: 4 },
            { nombre: 'Universidad', nota: 61, sensores: 4 },
            { nombre: 'Sol', nota: 60, sensores: 3 }
        ],
        entorno: {
            no2: { valor: 28, nota: 58 },
            pm25: { valor: 12, nota: 72 },
            ruido: { valor: 67, nota: 46 }
        },
        vigilar: 'La salud (aire y ruido) es lo que más hay que vigilar en Centro.',
        frase: { tipo: 'mejora', texto: 'El entorno acústico es la principal oportunidad de mejora.' },
        comparadoCon: 'chamberi'
    },
    {
        slug: 'tetuan',
        codigo: 6,
        nombre: 'Tetuán',
        descripcion: 'Distrito del norte, junto al paseo de la Castellana.',
        temas: { seguridad: 68, salud: 62, movilidad: 82, servicios: 76 },
        sensores: 16,
        barrios: [
            { nombre: 'Bellas Vistas', nota: 70, sensores: 3 },
            { nombre: 'Cuatro Caminos', nota: 76, sensores: 3 },
            { nombre: 'Castillejos', nota: 75, sensores: 3 },
            { nombre: 'Almenara', nota: 69, sensores: 2 },
            { nombre: 'Valdeacederas', nota: 68, sensores: 2 },
            { nombre: 'Berruguete', nota: 74, sensores: 3 }
        ],
        entorno: {
            no2: { valor: 26, nota: 62 },
            pm25: { valor: 11, nota: 76 },
            ruido: { valor: 63, nota: 58 }
        },
        vigilar: 'La salud (aire y ruido) es lo que más hay que vigilar en Tetuán.',
        frase: { tipo: 'destaca', texto: 'Destaca por su movilidad.' },
        comparadoCon: 'centro'
    },
    {
        slug: 'chamartin',
        codigo: 5,
        nombre: 'Chamartín',
        descripcion: 'Distrito del norte, entre la Castellana y la M-30.',
        temas: { seguridad: 86, salud: 74, movilidad: 85, servicios: 79 },
        sensores: 18,
        barrios: [
            { nombre: 'El Viso', nota: 85, sensores: 3 },
            { nombre: 'Prosperidad', nota: 79, sensores: 3 },
            { nombre: 'Ciudad Jardín', nota: 82, sensores: 3 },
            { nombre: 'Hispanoamérica', nota: 81, sensores: 3 },
            { nombre: 'Nueva España', nota: 80, sensores: 3 },
            { nombre: 'Castilla', nota: 79, sensores: 3 }
        ],
        entorno: {
            no2: { valor: 24, nota: 70 },
            pm25: { valor: 10, nota: 80 },
            ruido: { valor: 62, nota: 60 }
        },
        vigilar: 'La salud (aire y ruido) es lo que más hay que vigilar en Chamartín.',
        frase: { tipo: 'destaca', texto: 'Destaca por su seguridad.' },
        comparadoCon: 'centro'
    },
    {
        slug: 'chamberi',
        codigo: 7,
        nombre: 'Chamberí',
        descripcion: 'Un distrito residencial y conectado en el corazón de Madrid.',
        temas: { seguridad: 86, salud: 76, movilidad: 90, servicios: 84 },
        sensores: 18,
        barrios: [
            { nombre: 'Vallehermoso', nota: 82, sensores: 3 },
            { nombre: 'Ríos Rosas', nota: 86, sensores: 4 },
            { nombre: 'Almagro', nota: 89, sensores: 3 },
            { nombre: 'Gaztambide', nota: 80, sensores: 2 },
            { nombre: 'Arapiles', nota: 83, sensores: 3 },
            { nombre: 'Trafalgar', nota: 84, sensores: 3 }
        ],
        entorno: {
            no2: { valor: 22, nota: 74 },
            pm25: { valor: 10, nota: 80 },
            ruido: { valor: 61, nota: 62 }
        },
        vigilar: 'El ruido es lo que más hay que vigilar en Chamberí.',
        frase: { tipo: 'destaca', texto: 'Destaca por su movilidad y acceso a servicios de proximidad.' },
        comparadoCon: 'centro'
    },
    {
        slug: 'salamanca',
        codigo: 4,
        nombre: 'Salamanca',
        descripcion: 'Distrito del este, de calles amplias y comerciales.',
        temas: { seguridad: 88, salud: 80, movilidad: 90, servicios: 86 },
        sensores: 20,
        barrios: [
            { nombre: 'Recoletos', nota: 89, sensores: 4 },
            { nombre: 'Goya', nota: 87, sensores: 4 },
            { nombre: 'Fuente del Berro', nota: 85, sensores: 3 },
            { nombre: 'Guindalera', nota: 84, sensores: 3 },
            { nombre: 'Lista', nota: 86, sensores: 3 },
            { nombre: 'Castellana', nota: 85, sensores: 3 }
        ],
        entorno: {
            no2: { valor: 23, nota: 72 },
            pm25: { valor: 9, nota: 86 },
            ruido: { valor: 59, nota: 66 }
        },
        vigilar: 'La salud (aire y ruido) es lo que más hay que vigilar en Salamanca.',
        frase: { tipo: 'destaca', texto: 'Destaca por su movilidad.' },
        comparadoCon: 'centro'
    },
    {
        slug: 'retiro',
        codigo: 3,
        nombre: 'Retiro',
        descripcion: 'Distrito junto al parque de El Retiro.',
        temas: { seguridad: 95, salud: 93, movilidad: 84, servicios: 84 },
        sensores: 16,
        barrios: [
            { nombre: 'Pacífico', nota: 86, sensores: 3 },
            { nombre: 'Adelfas', nota: 88, sensores: 3 },
            { nombre: 'Estrella', nota: 91, sensores: 2 },
            { nombre: 'Ibiza', nota: 90, sensores: 3 },
            { nombre: 'Jerónimos', nota: 92, sensores: 3 },
            { nombre: 'Niño Jesús', nota: 87, sensores: 2 }
        ],
        entorno: {
            no2: { valor: 18, nota: 88 },
            pm25: { valor: 8, nota: 90 },
            ruido: { valor: 55, nota: 80 }
        },
        vigilar: 'La movilidad es lo que más hay que vigilar en Retiro.',
        frase: { tipo: 'destaca', texto: 'Destaca por su seguridad.' },
        comparadoCon: 'centro'
    },
    {
        slug: 'arganzuela',
        codigo: 2,
        nombre: 'Arganzuela',
        descripcion: 'Distrito del sur, junto a Madrid Río.',
        temas: { seguridad: 69, salud: 66, movilidad: 82, servicios: 67 },
        sensores: 16,
        barrios: [
            // "celda": posición en el mapa de barrios (en Figma el orden del mapa y el de la tabla
            // no coinciden en Arganzuela)
            { nombre: 'Imperial', nota: 70, sensores: 3, celda: 0 },
            { nombre: 'Acacias', nota: 72, sensores: 2, celda: 2 },
            { nombre: 'Chopera', nota: 69, sensores: 2, celda: 1 },
            { nombre: 'Legazpi', nota: 71, sensores: 2 },
            { nombre: 'Delicias', nota: 70, sensores: 2 },
            { nombre: 'Palos de Moguer', nota: 73, sensores: 3 },
            { nombre: 'Atocha', nota: 72, sensores: 2 }
        ],
        entorno: {
            no2: { valor: 27, nota: 60 },
            pm25: { valor: 11, nota: 76 },
            ruido: { valor: 64, nota: 56 }
        },
        vigilar: 'La salud (aire y ruido) es lo que más hay que vigilar en Arganzuela.',
        frase: { tipo: 'destaca', texto: 'Destaca por su movilidad.' },
        comparadoCon: 'centro'
    }
];

// Tarjetas "Así se vive en Centro" del mapa y pantalla Sensores (iguales que en Figma).
export const RESUMEN_SENSORES = {
    distrito: 'centro',
    cobertura: 92,
    aire: { palabra: 'Regular', nivel: 'atencion' },
    ruido: { palabra: 'Alto', nivel: 'critico' }
};
