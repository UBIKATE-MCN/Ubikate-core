import { AudioLines, ChartNoAxesColumnIncreasing, Radio, Wind } from 'lucide-react';
import { useDatos } from '../datos/DatosContext';
import { PERIODO, RESUMEN_SENSORES } from '../datos/distritosDemo';
import { nivelDe } from '../datos/niveles';
import { MenuLateral } from '../componentes/Layout';
import { Barra, Cabecera, MiniGrafica, NivelInsignia } from '../componentes/Comunes';
import { CajaComoLeer } from '../componentes/PanelAsiSeVive';

// Pantalla "Sensores" (Red de sensores en Figma): 3 tarjetas en fila con los datos de Centro.
export default function Sensores() {
    const { porSlug, madrid, distritos } = useDatos();
    const d = porSlug(RESUMEN_SENSORES.distrito);
    const aire = nivelDe(d.entorno.no2.nota);
    const ruido = nivelDe(d.entorno.ruido.nota);
    return (
        <div className="pantalla">
            <MenuLateral />
            <main className="contenido">
                <Cabecera titulo="Sensores" subtitulo="Aire y ruido medidos en cada distrito (datos de ejemplo)." />
                <div className="resumen-fila">
                    <span className="pildora">
                        <ChartNoAxesColumnIncreasing size={16} aria-hidden="true" /> Nota media{' '}
                        <strong>{madrid.notaMedia} / 100</strong>
                    </span>
                    <span className="texto-suave">{distritos.length} distritos</span>
                </div>

                <h2 className="panel-titulo">Así se vive en {d.nombre}</h2>
                <p className="panel-sub">Datos de ejemplo · {PERIODO}</p>

                <ul className="rejilla-sensores">
                    <li className="tarjeta">
                        <div className="tarjeta-fila">
                            <span className="tarjeta-nombre">
                                <Radio size={18} aria-hidden="true" /> Sensores
                            </span>
                            <span className="etiqueta">Ejemplo</span>
                        </div>
                        <p className="cifra">
                            {d.sensores} <small>puntos de medición</small>
                        </p>
                        <div className="tarjeta-fila texto-suave">
                            <span>Cobertura del distrito</span>
                            <span style={{ color: '#0573B3' }}>{RESUMEN_SENSORES.cobertura} / 100</span>
                        </div>
                    </li>
                    <li className="tarjeta">
                        <div className="tarjeta-fila">
                            <span className="tarjeta-nombre">
                                <Wind size={18} aria-hidden="true" style={{ color: aire.texto }} /> Calidad del aire
                            </span>
                            <NivelInsignia nota={d.entorno.no2.nota} />
                        </div>
                        <div className="tarjeta-fila">
                            <p className="cifra">
                                {d.entorno.no2.valor} <small>µg/m³ · NO₂</small>
                            </p>
                            <MiniGrafica color={aire.texto} />
                        </div>
                        <div className="tarjeta-fila texto-suave">
                            <span>Puntuación del indicador</span>
                            <span style={{ color: aire.texto }}>{d.entorno.no2.nota} / 100</span>
                        </div>
                        <Barra nota={d.entorno.no2.nota} intensa />
                        <p className="texto-suave">PM2,5: {d.entorno.pm25.valor} µg/m³ · Muestra ilustrativa</p>
                    </li>
                    <li className="tarjeta">
                        <div className="tarjeta-fila">
                            <span className="tarjeta-nombre">
                                <AudioLines size={18} aria-hidden="true" style={{ color: ruido.texto }} /> Nivel de
                                ruido
                            </span>
                            <NivelInsignia nota={d.entorno.ruido.nota} />
                        </div>
                        <div className="tarjeta-fila">
                            <p className="cifra">
                                {d.entorno.ruido.valor} <small>dB(A)</small>
                            </p>
                            <MiniGrafica color={ruido.texto} />
                        </div>
                        <div className="tarjeta-fila texto-suave">
                            <span>Puntuación del indicador</span>
                            <span style={{ color: ruido.texto }}>{d.entorno.ruido.nota} / 100</span>
                        </div>
                        <Barra nota={d.entorno.ruido.nota} intensa />
                        <p className="texto-suave">Promedio diurno · Muestra ilustrativa</p>
                    </li>
                </ul>
                <CajaComoLeer />
            </main>
        </div>
    );
}
