import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
    ArrowUpRight,
    AudioLines,
    ChartNoAxesColumnIncreasing,
    Cloud,
    Columns2,
    Info,
    Layers,
    Radio,
    Wind
} from 'lucide-react';
import { useDatos } from '../datos/DatosContext';
import { PERIODO, TEMAS } from '../datos/distritosDemo';
import { nivelDe } from '../datos/niveles';
import { MenuLateral, CajaDemo } from '../componentes/Layout';
import {
    Barra,
    Cabecera,
    ControlesMapa,
    Interruptor,
    Leyenda,
    MiniGrafica,
    NivelInsignia,
    PestanasNota,
    useZoomMapa
} from '../componentes/Comunes';
import { ICONO_TEMA } from '../componentes/IconosTema';
import { SelectorAmbito, SelectorDistrito } from '../componentes/SelectorDistrito';
import { useAvisos } from '../componentes/Avisos';
import MapaBarrios, { VISTA_BARRIOS } from '../componentes/MapaBarrios';
import NoEncontrada from './NoEncontrada';

// "6 puntos más que…" / "16 puntos menos que…"
export function textoDiferencia(diferencia, referencia) {
    if (diferencia === 0) return `La misma nota que ${referencia}`;
    const n = Math.abs(diferencia);
    return `${n} ${n === 1 ? 'punto' : 'puntos'} ${diferencia > 0 ? 'más' : 'menos'} que ${referencia}`;
}

const INDICE = [
    ['resumen', 'Resumen del distrito'],
    ['mapa-barrios', 'Mapa y barrios'],
    ['entorno', 'Entorno ambiental'],
    ['comparativa', 'Comparativa territorial']
];

const ENTORNO = [
    { clave: 'no2', titulo: 'Dióxido de nitrógeno', unidad: 'µg/m³ · NO₂', pie: 'Media del mes', Icono: Wind },
    { clave: 'pm25', titulo: 'Partículas finas', unidad: 'µg/m³ · PM2,5', pie: 'Media del mes', Icono: Cloud },
    { clave: 'ruido', titulo: 'Nivel de ruido', unidad: 'dB(A)', pie: 'Media durante el día', Icono: AudioLines }
];

export default function FichaDistrito() {
    const { slug } = useParams();
    const { porSlug, madrid } = useDatos();
    const mostrarAviso = useAvisos();
    const [capas, setCapas] = useState({ colores: true, sensores: true, bordes: true });
    const [seccion, setSeccion] = useState('resumen');
    const mapa = useZoomMapa(VISTA_BARRIOS);

    const d = porSlug(slug);
    if (!d) return <NoEncontrada />;

    const nivel = nivelDe(d.notaMedia);
    const diferenciaMadrid = d.notaMedia != null && madrid.notaMedia != null ? d.notaMedia - madrid.notaMedia : null;
    const mejor = d.barrios.reduce((a, b) => (b.nota > a.nota ? b : a));
    const peor = d.barrios.reduce((a, b) => (b.nota < a.nota ? b : a));
    const otro = porSlug(d.comparadoCon);
    const diferenciaOtro = d.notaMedia != null && otro.notaMedia != null ? d.notaMedia - otro.notaMedia : null;

    const irA = (id) => {
        setSeccion(id);
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className="pantalla">
            <MenuLateral>
                <section className="bloque-lateral">
                    <h2 className="lateral-titulo">Zona</h2>
                    <SelectorAmbito />
                    <SelectorDistrito actual={d.slug} />
                </section>
                <section className="bloque-lateral">
                    <h2 className="lateral-titulo">En esta ficha</h2>
                    <ul className="indice">
                        {INDICE.map(([id, texto]) => (
                            <li key={id}>
                                <button
                                    type="button"
                                    className={seccion === id ? 'activo' : ''}
                                    onClick={() => irA(id)}
                                >
                                    {texto}
                                </button>
                            </li>
                        ))}
                    </ul>
                </section>
                <hr className="separador" />
                <section className="bloque-lateral">
                    <h2 className="lateral-titulo">Ver en el mapa</h2>
                    <Interruptor
                        texto="Nota por barrio"
                        activo={capas.colores}
                        alCambiar={(v) => setCapas({ ...capas, colores: v })}
                    />
                    <Interruptor
                        texto="Sensores"
                        activo={capas.sensores}
                        alCambiar={(v) => setCapas({ ...capas, sensores: v })}
                    />
                    <Interruptor
                        texto="Bordes de los barrios"
                        activo={capas.bordes}
                        alCambiar={(v) => setCapas({ ...capas, bordes: v })}
                    />
                </section>
                <CajaDemo />
            </MenuLateral>

            <main className="contenido">
                <Cabecera
                    titulo={d.nombre}
                    insignia="Ficha del distrito"
                    subtitulo={d.descripcion}
                    textoExportar="Exportar ficha"
                />

                <section id="resumen" className="tarjeta franja-resumen" aria-label="Resumen del distrito">
                    <span className="pildora pildora-grande">
                        <ChartNoAxesColumnIncreasing size={20} aria-hidden="true" /> Nota media{' '}
                        <strong className="nota-grande">{d.notaMedia ?? '–'}</strong>
                        <small>/ 100</small>
                        <NivelInsignia nota={d.notaMedia} />
                    </span>
                    <span className="texto-suave">{d.barrios.length} barrios</span>
                    <Link to="/sensores" className="texto-suave enlace-suave">
                        {d.sensores} sensores
                    </Link>
                    {diferenciaMadrid != null && (
                        <strong style={{ color: diferenciaMadrid >= 0 ? '#2E8A57' : '#C0433E' }}>
                            {textoDiferencia(diferenciaMadrid, 'la media de la M-30')}
                        </strong>
                    )}
                </section>

                <div className="fila-titulo">
                    <h2>Nota por tema</h2>
                    <span className="texto-suave">De 0 a 100: cuanto más alta, mejor</span>
                </div>
                <ul className="rejilla-temas">
                    {TEMAS.map((t) => {
                        const Icono = ICONO_TEMA[t.id];
                        const nota = d.temas[t.id];
                        return (
                            <li key={t.id}>
                                <Link
                                    to={`/?temas=${t.id}`}
                                    className="tarjeta tarjeta-enlace tarjeta-tema"
                                    title={`Ver el mapa filtrado por ${t.nombre}`}
                                >
                                    <div className="tarjeta-fila">
                                        <span className="tarjeta-nombre">
                                            <Icono size={18} aria-hidden="true" /> {t.nombre}
                                        </span>
                                        <span>
                                            <strong className="nota-tema">{nota ?? '–'}</strong>{' '}
                                            <small className="texto-suave">/ 100</small>
                                        </span>
                                    </div>
                                    <Barra nota={nota} intensa />
                                    <p className="texto-suave">{t.descripcion}</p>
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                <div className="columnas-ficha">
                    <section id="mapa-barrios" className="tarjeta tarjeta-mapa" aria-labelledby="titulo-barrios">
                        <div className="tarjeta-cabecera">
                            <div>
                                <h2 id="titulo-barrios">{d.nombre} por barrios</h2>
                                <p className="texto-suave">Nota de cada barrio</p>
                            </div>
                            <PestanasNota
                                activa="Nota media"
                                alCambiar={(o) => o === 'Por tema' && mostrarAviso('proximamente')}
                            />
                        </div>
                        <div className="mapa-zona mapa-zona-baja" ref={mapa.zonaRef}>
                            <MapaBarrios barrios={d.barrios} capas={capas} propsSvg={mapa.propsSvg} />
                            <button type="button" className="chip-capas" onClick={() => mostrarAviso('proximamente')}>
                                <Layers size={16} aria-hidden="true" /> {d.barrios.length} barrios
                            </button>
                            <ControlesMapa mapa={mapa} />
                        </div>
                        <div className="tarjeta-pie">
                            <div className="tarjeta-fila">
                                <Leyenda />
                                <span className="leyenda-sensor">
                                    <span className="punto-sensor" /> Sensor
                                </span>
                            </div>
                            <p className="texto-suave">Mapa simplificado: los bordes son aproximados.</p>
                        </div>
                    </section>

                    <section className="tarjeta" aria-labelledby="titulo-tabla">
                        <div className="tarjeta-fila">
                            <h2 id="titulo-tabla">Los barrios del distrito</h2>
                            <span className="etiqueta">{d.barrios.length} barrios</span>
                        </div>
                        <p className="texto-suave">Nota y sensores · datos de ejemplo</p>
                        <table className="tabla">
                            <thead>
                                <tr>
                                    <th scope="col">Barrio</th>
                                    <th scope="col">Nota</th>
                                    <th scope="col">Sensores</th>
                                </tr>
                            </thead>
                            <tbody>
                                {d.barrios.map((b) => {
                                    const nb = nivelDe(b.nota);
                                    return (
                                        <tr key={b.nombre}>
                                            <td>{b.nombre}</td>
                                            <td>
                                                <strong style={{ color: nb.texto }}>
                                                    <span className="punto" style={{ background: nb.texto }} /> {b.nota}
                                                </strong>
                                            </td>
                                            <td className="texto-suave">{b.sensores}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                        <div className="caja-info">
                            <p className="caja-info-titulo">
                                {mejor.nombre} destaca con {mejor.nota} / 100
                            </p>
                            <p>Entre el mejor y el peor barrio hay {mejor.nota - peor.nota} puntos.</p>
                        </div>
                    </section>
                </div>

                <div className="columnas-ficha">
                    <section id="entorno" className="tarjeta" aria-labelledby="titulo-entorno">
                        <div className="tarjeta-fila">
                            <div>
                                <h2 id="titulo-entorno">Entorno ambiental</h2>
                                <p className="texto-suave">Datos de ejemplo · {PERIODO}</p>
                            </div>
                            <Link to="/sensores" className="enlace">
                                <Radio size={16} aria-hidden="true" /> {d.sensores} sensores
                            </Link>
                        </div>
                        <ul className="rejilla-entorno">
                            {ENTORNO.map(({ clave, titulo, unidad, pie, Icono }) => {
                                const dato = d.entorno[clave];
                                const ne = nivelDe(dato.nota);
                                return (
                                    <li key={clave} className="tarjeta-borde">
                                        <span className="tarjeta-nombre">
                                            <Icono
                                                size={16}
                                                aria-hidden="true"
                                                style={{ color: clave === 'ruido' ? '#C0433E' : '#0573B3' }}
                                            />{' '}
                                            {titulo}
                                        </span>
                                        <div className="tarjeta-fila">
                                            <p className="cifra">
                                                {dato.valor} <small>{unidad}</small>
                                            </p>
                                            <MiniGrafica color={clave === 'ruido' ? '#C0433E' : '#0573B3'} />
                                        </div>
                                        <div className="tarjeta-fila">
                                            <span style={{ color: ne.texto }}>{ne.nombre}</span>
                                            <span style={{ color: ne.texto }}>{dato.nota} / 100</span>
                                        </div>
                                        <Barra nota={dato.nota} intensa />
                                        <p className="texto-suave">{pie}</p>
                                    </li>
                                );
                            })}
                        </ul>
                        <p className="nota-pie">
                            <Info size={16} aria-hidden="true" /> {d.vigilar}
                        </p>
                    </section>

                    <section id="comparativa" className="tarjeta" aria-labelledby="titulo-comparado">
                        <div className="tarjeta-fila">
                            <h2 id="titulo-comparado">
                                <Link to={`/comparar?a=${d.slug}&b=${otro.slug}`} className="enlace-titulo">
                                    {d.nombre} comparado
                                </Link>
                            </h2>
                            <Link
                                to={`/comparar?a=${d.slug}&b=${otro.slug}`}
                                aria-label="Abrir comparador"
                                className="enlace"
                            >
                                <Columns2 size={18} aria-hidden="true" />
                            </Link>
                        </div>
                        <p className="texto-suave">Nota media de 0 a 100</p>
                        {[
                            [d.nombre, d.notaMedia, nivel.texto, true],
                            ['Interior de la M-30', madrid.notaMedia, '#6FB3DE', false],
                            [otro.nombre, otro.notaMedia, nivelDe(otro.notaMedia).texto, false]
                        ].map(([nombre, nota, color, negrita]) => (
                            <div key={nombre} className="fila-comparada">
                                <div className="tarjeta-fila">
                                    <span className={negrita ? 'negrita' : ''}>{nombre}</span>
                                    <strong style={{ color }}>{nota ?? '–'}</strong>
                                </div>
                                <Barra nota={nota} color={color} />
                            </div>
                        ))}
                        {diferenciaOtro != null && (
                            <Link
                                to={`/comparar?a=${d.slug}&b=${otro.slug}`}
                                className="caja-diferencia"
                                style={{
                                    color: diferenciaOtro >= 0 ? '#2E8A57' : '#C0433E',
                                    background: diferenciaOtro >= 0 ? '#E5F4EC' : '#FBE9E8'
                                }}
                            >
                                <strong>
                                    {diferenciaOtro > 0 ? '+' : diferenciaOtro < 0 ? '−' : ''}
                                    {Math.abs(diferenciaOtro)}
                                </strong>
                                <span>{textoDiferencia(diferenciaOtro, otro.nombre).replace(/^\d+ /, '')}</span>
                            </Link>
                        )}
                    </section>
                </div>

                <footer className="pie-pagina">
                    <span>UBIKATE · Datos de ejemplo, no en tiempo real.</span>
                    <button type="button" className="enlace" onClick={() => mostrarAviso('calculo')}>
                        ¿Cómo se calcula la nota? <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                </footer>
            </main>
        </div>
    );
}
