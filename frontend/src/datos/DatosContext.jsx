import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DISTRITOS_DEMO, TEMAS } from './distritosDemo';
import { media } from './niveles';
import { FUENTE_DATOS, pedirNotaTema, pedirPuntuacion4ejes } from '../servicios/api';

// Contexto de datos: carga las notas UNA vez y las comparte con todas las pantallas.
// - Modo "demo": usa los datos de ejemplo del prototipo de Figma.
// - Modo "api": pide las notas de cada eje y la media calculada por el backend.
//   El resto de la ficha (barrios, aire, ruido) sigue siendo de ejemplo porque la API
//   todavía no lo ofrece.

const DatosContext = createContext(null);

/**
 * Usa la media del backend cuando está disponible y prepara la media de Madrid.
 */
function prepararDatos(distritos) {
    const conMedia = distritos.map((d) => ({
        ...d,
        notaMedia: typeof d.puntuacion4ejes === 'number' && Number.isFinite(d.puntuacion4ejes)
            ? d.puntuacion4ejes
            : media(TEMAS.map((t) => d.temas[t.id]))
    }));
    const madrid = {
        temas: Object.fromEntries(TEMAS.map((t) => [t.id, media(conMedia.map((d) => d.temas[t.id]))])),
        notaMedia: media(conMedia.map((d) => d.notaMedia))
    };
    return { distritos: conMedia, madrid };
}

async function cargarDesdeApi() {
    return Promise.all(
        DISTRITOS_DEMO.map(async (d) => {
            const [notas, puntuacion4ejes] = await Promise.all([
                Promise.all(TEMAS.map((t) => pedirNotaTema(d.codigo, t.id))),
                pedirPuntuacion4ejes(d.codigo)
            ]);
            return {
                ...d,
                temas: Object.fromEntries(TEMAS.map((t, i) => [t.id, notas[i]])),
                puntuacion4ejes
            };
        })
    );
}

export function DatosProvider({ children }) {
    const [estado, setEstado] = useState('cargando');
    // En modo API se empieza sin notas (null = "sin datos") para no enseñar cifras de ejemplo
    // mientras se cargan las reales.
    const [datos, setDatos] = useState(() =>
        prepararDatos(
            FUENTE_DATOS === 'demo'
                ? DISTRITOS_DEMO
                : DISTRITOS_DEMO.map((d) => ({ ...d, temas: Object.fromEntries(TEMAS.map((t) => [t.id, null])) }))
        )
    );
    const [intento, setIntento] = useState(0);

    useEffect(() => {
        let cancelado = false;
        if (FUENTE_DATOS === 'demo') {
            setDatos(prepararDatos(DISTRITOS_DEMO));
            setEstado('listo');
            return undefined;
        }
        setEstado('cargando');
        cargarDesdeApi()
            .then((distritos) => {
                if (cancelado) return;
                setDatos(prepararDatos(distritos));
                setEstado('listo');
            })
            .catch((error) => {
                if (cancelado) return;
                console.error('No se han podido cargar los datos:', error);
                setEstado('error');
            });
        return () => {
            cancelado = true;
        };
    }, [intento]);

    const reintentar = useCallback(() => setIntento((n) => n + 1), []);

    const valor = useMemo(
        () => ({
            ...datos,
            estado,
            fuente: FUENTE_DATOS,
            reintentar,
            porSlug: (slug) => datos.distritos.find((d) => d.slug === slug)
        }),
        [datos, estado, reintentar]
    );

    return <DatosContext.Provider value={valor}>{children}</DatosContext.Provider>;
}

export function useDatos() {
    const contexto = useContext(DatosContext);
    if (!contexto) throw new Error('useDatos debe usarse dentro de <DatosProvider>');
    return contexto;
}
