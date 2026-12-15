import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Download, LocateFixed, Maximize, Minimize, Minus, Navigation, Plus } from 'lucide-react';
import { NIVELES, ORDEN_LEYENDA, nivelDe } from '../datos/niveles';
import { PERIODO } from '../datos/distritosDemo';
import { useDatos } from '../datos/DatosContext';
import { useAvisos } from './Avisos';

// Piezas pequeñas que se repiten en varias pantallas.

export function EtiquetaDatos() {
    const { fuente } = useDatos();
    return (
        <span className="etiqueta">{fuente === 'api' ? 'Datos de prueba desde la API' : 'Datos de demostración'}</span>
    );
}

export function Cabecera({ titulo, insignia, subtitulo, textoExportar = 'Exportar informe' }) {
    const mostrarAviso = useAvisos();
    const mes = PERIODO.charAt(0).toUpperCase() + PERIODO.slice(1);
    return (
        <header className="cabecera">
            <div>
                <EtiquetaDatos />
                <h1>
                    {titulo}
                    {insignia && <span className="insignia">{insignia}</span>}
                </h1>
                {subtitulo && <p className="subtitulo">{subtitulo}</p>}
            </div>
            <div className="cabecera-acciones">
                <button type="button" className="boton boton-secundario" onClick={() => mostrarAviso('proximamente')}>
                    <CalendarDays size={18} aria-hidden="true" /> {mes}
                </button>
                <button type="button" className="boton boton-primario" onClick={() => mostrarAviso('proximamente')}>
                    <Download size={18} aria-hidden="true" /> {textoExportar}
                </button>
            </div>
        </header>
    );
}

export function Leyenda() {
    return (
        <ul className="leyenda" aria-label="Leyenda de colores">
            {ORDEN_LEYENDA.map((id) => (
                <li key={id}>
                    <span className="cuadro" style={{ background: NIVELES[id].color }} />
                    {NIVELES[id].nombre}
                    {NIVELES[id].rango && ` · ${NIVELES[id].rango}`}
                </li>
            ))}
        </ul>
    );
}

// Barra de progreso de 0 a 100. "intensa" usa el color de texto del nivel (más oscuro).
export function Barra({ nota, intensa = false, color }) {
    const nivel = nivelDe(nota);
    return (
        <span className="barra" role="presentation">
            <span
                className="barra-relleno"
                style={{ width: `${nota ?? 0}%`, background: color || (intensa ? nivel.texto : nivel.color) }}
            />
        </span>
    );
}

export function NivelInsignia({ nota, nivel: nivelFijo }) {
    const nivel = nivelFijo || nivelDe(nota);
    return (
        <span className="nivel-insignia" style={{ color: nivel.texto, background: nivel.fondo }}>
            {nivel.nombre === 'Sin datos (no es un 0)' ? 'Sin datos' : nivel.nombre}
        </span>
    );
}

// Minigráfica decorativa de tendencia (en el prototipo es ilustrativa, no son datos).
export function MiniGrafica({ color }) {
    return (
        <svg viewBox="0 0 80 32" width="80" height="32" aria-hidden="true">
            <polyline
                points="2,28 14,20 24,24 36,12 46,18 58,8 68,13 78,3"
                fill="none"
                stroke={color}
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
            />
        </svg>
    );
}

export function Interruptor({ texto, activo, alCambiar }) {
    return (
        <label className="interruptor">
            <span>{texto}</span>
            <input type="checkbox" role="switch" checked={activo} onChange={(e) => alCambiar(e.target.checked)} />
            <span className="interruptor-pista" aria-hidden="true" />
        </label>
    );
}

// Niveles de zoom del mapa simplificado (1 = mapa completo).
const NIVELES_ZOOM = [1, 1.5, 2.25, 3];

const limitar = (valor, minimo, maximo) => Math.min(Math.max(valor, minimo), maximo);

/**
 * Zoom, desplazamiento y pantalla completa de un mapa SVG.
 * Recibe el viewBox completo del mapa [x, y, ancho, alto] y devuelve lo que necesitan
 * el SVG (viewBox y eventos para arrastrar) y los botones de ControlesMapa.
 */
export function useZoomMapa([x, y, ancho, alto]) {
    const [nivel, setNivel] = useState(0);
    const [centro, setCentro] = useState([x + ancho / 2, y + alto / 2]);
    const [completa, setCompleta] = useState(false);
    const zonaRef = useRef(null);
    const arrastre = useRef(null);

    const zoom = NIVELES_ZOOM[nivel];
    const anchoVista = ancho / zoom;
    const altoVista = alto / zoom;

    // El centro no puede salirse del mapa: así nunca se ve una zona vacía.
    const ajustarCentro = ([cx, cy], z) => {
        const mitadAncho = ancho / z / 2;
        const mitadAlto = alto / z / 2;
        return [limitar(cx, x + mitadAncho, x + ancho - mitadAncho), limitar(cy, y + mitadAlto, y + alto - mitadAlto)];
    };

    const cambiarNivel = (nuevo) => {
        setNivel(nuevo);
        setCentro((c) => ajustarCentro(c, NIVELES_ZOOM[nuevo]));
    };

    useEffect(() => {
        const alCambiar = () => setCompleta(document.fullscreenElement === zonaRef.current);
        document.addEventListener('fullscreenchange', alCambiar);
        return () => document.removeEventListener('fullscreenchange', alCambiar);
    }, []);

    // Arrastrar para moverse por el mapa cuando está ampliado.
    const alPulsar = (e) => {
        if (nivel === 0) return;
        arrastre.current = { inicioX: e.clientX, inicioY: e.clientY, centro, movido: false };
    };
    const alMover = (e) => {
        const a = arrastre.current;
        if (!a) return;
        const dx = e.clientX - a.inicioX;
        const dy = e.clientY - a.inicioY;
        if (Math.abs(dx) + Math.abs(dy) > 5) a.movido = true;
        if (!a.movido) return;
        const svg = e.currentTarget;
        // Unidades del mapa por cada píxel de pantalla (el SVG usa "meet").
        const escala = Math.max(anchoVista / svg.clientWidth, altoVista / svg.clientHeight);
        setCentro(ajustarCentro([a.centro[0] - dx * escala, a.centro[1] - dy * escala], zoom));
    };
    const alSoltar = () => {
        setTimeout(() => (arrastre.current = null), 0);
    };
    // Si se ha arrastrado, el clic no abre la ficha del distrito.
    const alClicCaptura = (e) => {
        if (arrastre.current?.movido) {
            e.stopPropagation();
            e.preventDefault();
        }
    };

    return {
        zonaRef,
        completa,
        propsSvg: {
            viewBox: `${centro[0] - anchoVista / 2} ${centro[1] - altoVista / 2} ${anchoVista} ${altoVista}`,
            className: nivel > 0 ? 'mapa-svg mapa-ampliado' : 'mapa-svg',
            onPointerDown: alPulsar,
            onPointerMove: alMover,
            onPointerUp: alSoltar,
            onPointerLeave: alSoltar,
            onClickCapture: alClicCaptura
        },
        puedeAcercar: nivel < NIVELES_ZOOM.length - 1,
        puedeAlejar: nivel > 0,
        acercar: () => cambiarNivel(Math.min(nivel + 1, NIVELES_ZOOM.length - 1)),
        alejar: () => cambiarNivel(Math.max(nivel - 1, 0)),
        centrar: () => {
            setNivel(0);
            setCentro([x + ancho / 2, y + alto / 2]);
        },
        pantallaCompleta: () => {
            if (document.fullscreenElement) document.exitFullscreen();
            else zonaRef.current?.requestFullscreen?.();
        }
    };
}

/**
 * Botones de la derecha del mapa. Acercar, alejar, centrar y pantalla completa funcionan;
 * "Mi ubicación" muestra el aviso "Próximamente" (la web no pide la ubicación del usuario).
 */
export function ControlesMapa({ mapa }) {
    const mostrarAviso = useAvisos();
    const proximamente = () => {
        // El aviso se abre fuera del mapa: primero se sale de pantalla completa para que se vea.
        if (document.fullscreenElement) document.exitFullscreen();
        mostrarAviso('proximamente');
    };
    const botones = [
        ['Mi ubicación', Navigation, proximamente, true],
        ['Acercar', Plus, mapa.acercar, mapa.puedeAcercar],
        ['Alejar', Minus, mapa.alejar, mapa.puedeAlejar],
        ['Centrar', LocateFixed, mapa.centrar, true],
        [
            mapa.completa ? 'Salir de pantalla completa' : 'Pantalla completa',
            mapa.completa ? Minimize : Maximize,
            mapa.pantallaCompleta,
            true
        ]
    ];
    return (
        <div className="controles-mapa">
            {botones.map(([texto, Icono, accion, activo]) => (
                <button key={texto} type="button" aria-label={texto} title={texto} onClick={accion} disabled={!activo}>
                    <Icono size={18} aria-hidden="true" />
                </button>
            ))}
            <span className="norte" aria-hidden="true">
                N
            </span>
        </div>
    );
}

export function PestanasNota({ activa, alCambiar, opciones = ['Nota media', 'Por tema'] }) {
    return (
        <div className="pestanas" role="tablist">
            {opciones.map((o) => (
                <button
                    key={o}
                    type="button"
                    role="tab"
                    aria-selected={activa === o}
                    className={activa === o ? 'activa' : ''}
                    onClick={() => alCambiar(o)}
                >
                    {o}
                </button>
            ))}
        </div>
    );
}
