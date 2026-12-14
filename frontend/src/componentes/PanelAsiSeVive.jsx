import { ArrowRight, AudioLines, Info, Radio, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useDatos } from '../datos/DatosContext';
import { NIVELES } from '../datos/niveles';
import { PERIODO, RESUMEN_SENSORES } from '../datos/distritosDemo';
import { MiniGrafica, NivelInsignia } from './Comunes';

// Columna derecha del mapa: "Así se vive en Centro" (como en Figma).
// En el mapa, aire y ruido van en palabras (Regular, Alto); las cifras están en Ficha y Sensores.
export function CajaComoLeer() {
    return (
        <div className="caja-info">
            <p className="caja-info-titulo">
                <Info size={16} aria-hidden="true" /> Cómo leer las notas
            </p>
            <p>
                Cada zona tiene una nota de 0 a 100. Cuanto más alta, mejor se vive. En gris: aún no hay datos
                suficientes (no es un 0).
            </p>
        </div>
    );
}

export default function PanelAsiSeVive() {
    const { porSlug } = useDatos();
    const distrito = porSlug(RESUMEN_SENSORES.distrito);
    const aire = NIVELES[RESUMEN_SENSORES.aire.nivel];
    const ruido = NIVELES[RESUMEN_SENSORES.ruido.nivel];
    return (
        <aside className="panel-derecho" aria-label={`Así se vive en ${distrito.nombre}`}>
            <h2 className="panel-titulo">Así se vive en {distrito.nombre}</h2>
            <p className="panel-sub">Datos de ejemplo · {PERIODO}</p>

            <Link to="/sensores" className="tarjeta tarjeta-enlace">
                <div className="tarjeta-fila">
                    <span className="tarjeta-nombre">
                        <Radio size={18} aria-hidden="true" /> Sensores
                    </span>
                    <span className="etiqueta">Ejemplo</span>
                </div>
                <p className="cifra">
                    {distrito.sensores} <small>sensores midiendo</small>
                </p>
            </Link>

            <Link to="/sensores" className="tarjeta tarjeta-enlace">
                <div className="tarjeta-fila">
                    <span className="tarjeta-nombre">
                        <Wind size={18} aria-hidden="true" /> Aire
                    </span>
                    <NivelInsignia nivel={aire} />
                </div>
                <div className="tarjeta-fila">
                    <p className="cifra-palabra">{RESUMEN_SENSORES.aire.palabra}</p>
                    <MiniGrafica color={aire.texto} />
                </div>
                <span className="barra">
                    <span
                        className="barra-relleno"
                        style={{ width: `${distrito.entorno.no2.nota}%`, background: aire.texto }}
                    />
                </span>
            </Link>

            <Link to="/sensores" className="tarjeta tarjeta-enlace">
                <div className="tarjeta-fila">
                    <span className="tarjeta-nombre">
                        <AudioLines size={18} aria-hidden="true" /> Ruido
                    </span>
                    <NivelInsignia nivel={ruido} />
                </div>
                <div className="tarjeta-fila">
                    <p className="cifra-palabra">{RESUMEN_SENSORES.ruido.palabra}</p>
                    <MiniGrafica color={ruido.texto} />
                </div>
                <span className="barra">
                    <span
                        className="barra-relleno"
                        style={{ width: `${distrito.entorno.ruido.nota}%`, background: ruido.texto }}
                    />
                </span>
            </Link>

            <Link to="/sensores" className="enlace">
                Ver detalle de aire y ruido <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <CajaComoLeer />
        </aside>
    );
}
