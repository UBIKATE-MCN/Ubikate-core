import { useNavigate } from 'react-router-dom';
import { nivelDe } from '../datos/niveles';

// Mapa simplificado de los 7 distritos del interior de la M-30, dibujado en SVG.
// Igual que en el prototipo de Figma: "Mapa simplificado: los bordes son aproximados".
// No usa Google Maps (necesita clave de pago); en la memoria queda como mejora para el despliegue.
// Coordenadas en un lienzo propio, no geográficas. VISTA_DISTRITOS es el encuadre completo
// (incluye todo el anillo de la M-30); con "meet" el mapa se ve entero a cualquier ancho.

export const VISTA_DISTRITOS = [480, 360, 960, 640];

const FORMAS = {
    tetuan: {
        puntos: '808,440 880,418 945,408 956,500 968,585 845,603 780,540 795,485',
        etiqueta: [900, 513],
        sensor: [878, 565]
    },
    chamartin: {
        puntos: '945,408 1015,395 1090,405 1135,470 1148,535 1160,598 1065,592 968,585 956,500',
        etiqueta: [1062, 515],
        sensor: [1012, 548]
    },
    chamberi: {
        puntos: '780,540 845,603 968,585 972,640 978,695 860,705 735,652 757,595',
        etiqueta: [885, 655],
        sensor: [820, 628]
    },
    salamanca: {
        puntos: '968,585 1065,592 1160,598 1172,655 1185,712 1080,718 978,695 972,640',
        etiqueta: [1085, 673],
        sensor: [1040, 620]
    },
    centro: {
        puntos: '735,652 860,705 978,695 985,725 948,826 870,840 790,848 692,790 700,740 714,695',
        etiqueta: [850, 772],
        sensor: [910, 800]
    },
    retiro: {
        puntos: '985,725 1080,718 1185,712 1210,765 1235,812 1180,840 1130,862 948,826',
        etiqueta: [1143, 779],
        sensor: [1180, 808]
    },
    arganzuela: {
        puntos: '692,790 790,848 870,840 948,826 1130,862 1080,910 1005,962 920,960 830,952 760,915 700,860 680,820',
        etiqueta: [926, 903],
        sensor: [840, 912]
    }
};

const ANILLO_M30 =
    '800,430 940,397 1015,384 1096,395 1146,463 1171,594 1196,707 1250,816 1136,874 1008,976 824,964 748,926 688,869 666,820 678,738 720,646 768,533 786,474';

const COLOR_APAGADO = '#E1E7EE';

export default function MapaDistritos({ distritos, notaDe, conNotas, capas, propsSvg }) {
    const navegar = useNavigate();

    const abrirFicha = (slug) => navegar(`/distritos/${slug}`);

    return (
        <svg
            {...propsSvg}
            preserveAspectRatio="xMidYMid meet"
            role="group"
            aria-label="Mapa de los 7 distritos del interior de la M-30"
        >
            {/* Fondo: cuadrícula de calles, zonas vecinas y río (decorativo) */}
            <rect x="-400" y="0" width="3000" height="1400" fill="#E9EEEA" />
            <g stroke="#F6F8F6" strokeWidth="3" aria-hidden="true">
                {Array.from({ length: 16 }, (_, i) => (
                    <line key={`v${i}`} x1={360 + i * 80} y1="352" x2={340 + i * 80} y2="1036" />
                ))}
                {Array.from({ length: 9 }, (_, i) => (
                    <line key={`h${i}`} x1="330" y1={380 + i * 80} x2="1570" y2={370 + i * 80} />
                ))}
            </g>
            <g fill="#DDE7DA" aria-hidden="true">
                <polygon points="330,455 520,452 610,540 560,700 465,712 330,650" />
                <polygon points="330,760 520,715 610,800 585,1000 330,1036" />
                <polygon points="1240,475 1390,445 1570,560 1570,720 1300,700" />
            </g>
            <path
                d="M620 352 C 650 450, 590 560, 598 690 C 606 800, 690 900, 740 1036"
                fill="none"
                stroke="#AFD6E0"
                strokeWidth="11"
                aria-hidden="true"
            />
            <g className="mapa-rotulo" aria-hidden="true">
                <text x="530" y="568">
                    Moncloa-Aravaca
                </text>
                <text x="1305" y="769">
                    Moratalaz
                </text>
                <text x="1250" y="969">
                    Puente de Vallecas
                </text>
                <text x="585" y="800" transform="rotate(72 585 800)">
                    Río Manzanares
                </text>
            </g>

            {/* Anillo de la M-30 */}
            <polygon points={ANILLO_M30} fill="#F4F6F8" stroke="#93A6B7" strokeWidth="5" />

            {/* Distritos */}
            {distritos.map((d) => {
                const forma = FORMAS[d.slug];
                if (!forma) return null;
                const nota = notaDe(d);
                const nivel = nivelDe(nota);
                const relleno = capas.colores ? nivel.color : COLOR_APAGADO;
                return (
                    <polygon
                        key={d.slug}
                        className="mapa-distrito"
                        points={forma.puntos}
                        fill={relleno}
                        stroke={capas.bordes ? '#FFFFFF' : relleno}
                        strokeWidth={capas.bordes ? 5 : 1}
                        strokeLinejoin="round"
                        tabIndex={0}
                        role="link"
                        aria-label={`${d.nombre}: ${nota ?? 'sin datos'} sobre 100, ${nivel.nombre}. Abrir ficha`}
                        onClick={() => abrirFicha(d.slug)}
                        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && abrirFicha(d.slug)}
                    >
                        <title>{`${d.nombre} · ${nota ?? 'Sin datos'}${nota != null ? ' / 100' : ''}`}</title>
                    </polygon>
                );
            })}

            {/* Parque de El Retiro, la Castellana, Sol y M-30 */}
            <polygon
                points="1000,745 1062,740 1088,795 1045,818 998,800"
                fill="#8DBF9F"
                stroke="#FFFFFF"
                strokeWidth="2"
                opacity=".85"
                pointerEvents="none"
            />
            <g className="mapa-rotulo" aria-hidden="true" pointerEvents="none">
                <text x="1043" y="795" textAnchor="middle">
                    El Retiro
                </text>
                <text x="935" y="742" textAnchor="middle">
                    Sol
                </text>
                <text x="961" y="425" transform="rotate(86 961 425)" fontSize="13" opacity=".8">
                    P.º de la Castellana
                </text>
            </g>
            <g pointerEvents="none" aria-hidden="true">
                <rect x="1155" y="572" width="58" height="28" rx="5" fill="#FFFFFF" stroke="#93A6B7" />
                <text x="1184" y="592" textAnchor="middle" className="mapa-m30">
                    M-30
                </text>
            </g>

            {/* Sensores */}
            {capas.sensores &&
                distritos.map((d) => {
                    const forma = FORMAS[d.slug];
                    return forma ? (
                        <circle
                            key={`s-${d.slug}`}
                            cx={forma.sensor[0]}
                            cy={forma.sensor[1]}
                            r="6"
                            fill="#FFFFFF"
                            stroke="#0573B3"
                            strokeWidth="3"
                            pointerEvents="none"
                        />
                    ) : null;
                })}

            {/* Etiquetas: nombre y, en la vista de nota media, la nota */}
            {distritos.map((d) => {
                const forma = FORMAS[d.slug];
                if (!forma) return null;
                const [x, y] = forma.etiqueta;
                const nota = notaDe(d);
                const ancho = Math.max(80, d.nombre.length * 11 + 24);
                const alto = conNotas ? 52 : 32;
                return (
                    <g
                        key={`e-${d.slug}`}
                        className="mapa-etiqueta"
                        onClick={() => abrirFicha(d.slug)}
                        aria-hidden="true"
                    >
                        <rect x={x - ancho / 2} y={y - alto / 2} width={ancho} height={alto} rx="10" />
                        <text x={x} y={conNotas ? y - 4 : y + 6} textAnchor="middle" className="mapa-etiqueta-nombre">
                            {d.nombre}
                        </text>
                        {conNotas && (
                            <text x={x} y={y + 17} textAnchor="middle" className="mapa-etiqueta-nota">
                                {nota != null ? `${nota} / 100` : 'Sin datos'}
                            </text>
                        )}
                    </g>
                );
            })}

            {/* Escala orientativa */}
            <g aria-hidden="true">
                <line x1="1410" y1="992" x2="1495" y2="992" stroke="#93A6B7" strokeWidth="4" />
                <text x="1545" y="1016" textAnchor="end" className="mapa-rotulo-escala">
                    ≈ 1 km · orientativo
                </text>
            </g>
        </svg>
    );
}
