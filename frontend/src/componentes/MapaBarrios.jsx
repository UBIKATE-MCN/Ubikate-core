import { nivelDe } from '../datos/niveles';

// Mapa simplificado de los barrios de un distrito (como en la ficha de Figma).
// El distrito se dibuja como un cuadrilátero y se divide en celdas, una por barrio.
// Es un esquema: "Límite orientativo del distrito".

const ESQUINAS = { si: [206, 36], sd: [638, 41], id: [728, 254], ii: [160, 279] };

// Celdas en coordenadas relativas (0 a 1): [izquierda, arriba, derecha, abajo]
const CELDAS = {
    6: [
        [0, 0, 0.34, 0.5],
        [0.34, 0, 0.68, 0.5],
        [0.68, 0, 1, 1],
        [0, 0.5, 0.23, 1],
        [0.23, 0.5, 0.46, 1],
        [0.46, 0.5, 0.68, 1]
    ],
    7: [
        [0, 0, 0.34, 0.5],
        [0.34, 0, 0.68, 0.5],
        [0.68, 0, 1, 0.5],
        [0, 0.5, 0.23, 1],
        [0.23, 0.5, 0.46, 1],
        [0.46, 0.5, 0.68, 1],
        [0.68, 0.5, 1, 1]
    ]
};

// Interpolación bilineal: pasa un punto (u, v) del cuadrado 0-1 al cuadrilátero del distrito.
function punto(u, v) {
    const { si, sd, id, ii } = ESQUINAS;
    const x = (1 - u) * (1 - v) * si[0] + u * (1 - v) * sd[0] + u * v * id[0] + (1 - u) * v * ii[0];
    const y = (1 - u) * (1 - v) * si[1] + u * (1 - v) * sd[1] + u * v * id[1] + (1 - u) * v * ii[1];
    return [x, y];
}

export const VISTA_BARRIOS = [0, 0, 884, 314];

export default function MapaBarrios({ barrios, capas, propsSvg }) {
    const celdas = CELDAS[barrios.length] || CELDAS[6];
    const contorno = [punto(0, 0), punto(1, 0), punto(1, 1), punto(0, 1)].map((p) => p.join(',')).join(' ');
    return (
        <svg {...propsSvg} preserveAspectRatio="xMidYMid meet" role="img" aria-label="Mapa de barrios del distrito">
            <rect width="884" height="314" fill="#E9EEEA" />
            <g stroke="#F6F8F6" strokeWidth="2" aria-hidden="true">
                {Array.from({ length: 12 }, (_, i) => (
                    <line key={`v${i}`} x1={i * 80} y1="0" x2={i * 80 - 10} y2="314" />
                ))}
                {Array.from({ length: 5 }, (_, i) => (
                    <line key={`h${i}`} x1="0" y1={i * 75 + 20} x2="884" y2={i * 75 + 15} />
                ))}
            </g>
            {barrios.map((b, i) => {
                const [u0, v0, u1, v1] = celdas[b.celda ?? i] || celdas[i];
                const esquinas = [punto(u0, v0), punto(u1, v0), punto(u1, v1), punto(u0, v1)];
                const nivel = nivelDe(b.nota);
                const relleno = capas.colores ? nivel.color : '#E1E7EE';
                const [cx, cy] = punto((u0 + u1) / 2, (v0 + v1) / 2);
                const [sx, sy] = punto(u0 + (u1 - u0) * 0.2, v0 + (v1 - v0) * 0.82);
                return (
                    <g key={b.nombre}>
                        <polygon
                            points={esquinas.map((p) => p.join(',')).join(' ')}
                            fill={relleno}
                            stroke={capas.bordes ? '#FFFFFF' : relleno}
                            strokeWidth={capas.bordes ? 7 : 1}
                            strokeLinejoin="round"
                        >
                            <title>{`${b.nombre} · ${b.nota} / 100`}</title>
                        </polygon>
                        {capas.sensores && (
                            <circle cx={sx} cy={sy} r="4" fill="#FFFFFF" stroke="#0573B3" strokeWidth="2.5" />
                        )}
                        <g className="mapa-etiqueta mapa-etiqueta-quieta" aria-hidden="true">
                            <rect x={cx - 64} y={cy - 22} width="128" height="44" rx="8" />
                            <text x={cx} y={cy - 3} textAnchor="middle" className="mapa-etiqueta-barrio">
                                {b.nombre}
                            </text>
                            <text x={cx} y={cy + 14} textAnchor="middle" className="mapa-etiqueta-nota">
                                {b.nota} / 100
                            </text>
                        </g>
                    </g>
                );
            })}
            <polygon points={contorno} fill="none" stroke="#0573B3" strokeWidth="2" />
            <text x="690" y="300" textAnchor="end" className="mapa-rotulo-escala">
                Límite orientativo del distrito
            </text>
        </svg>
    );
}
