import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeftRight, ArrowUpRight, ChartNoAxesColumnIncreasing, CircleCheck, TriangleAlert } from 'lucide-react';
import { useDatos } from '../datos/DatosContext';
import { TEMAS } from '../datos/distritosDemo';
import { nivelDe } from '../datos/niveles';
import { MenuLateral } from '../componentes/Layout';
import { Barra, Cabecera, Leyenda, NivelInsignia } from '../componentes/Comunes';
import { SelectorDistrito } from '../componentes/SelectorDistrito';
import { textoDiferencia } from './FichaDistrito';

// "Compara dos zonas": desplegables A y B con los 7 distritos y botón "Cambiar zonas"
// (cambio 33 del prototipo). Las zonas van en la dirección: /comparar?a=centro&b=chamberi

function TarjetaZona({ letra, d, madrid, alElegir }) {
    const nivel = nivelDe(d.notaMedia);
    const diferencia = d.notaMedia != null && madrid.notaMedia != null ? d.notaMedia - madrid.notaMedia : null;
    const mejora = d.frase.tipo === 'mejora';
    return (
        <article className="zona" aria-label={`Zona ${letra}: ${d.nombre}`}>
            <div className="tarjeta-fila">
                <div className="zona-elegir">
                    <span className={`letra letra-${letra.toLowerCase()}`}>{letra}</span>
                    <SelectorDistrito
                        actual={d.slug}
                        etiqueta={`Elige la zona ${letra}`}
                        alElegir={alElegir}
                        conNota={false}
                    />
                </div>
                <NivelInsignia nota={d.notaMedia} />
            </div>

            <div className="zona-nota">
                <span className="nota-enorme" style={{ color: nivel.texto }}>
                    {d.notaMedia ?? '–'}
                </span>
                <small>/ 100</small>
                <div>
                    <strong>Nota media</strong>
                    <p className="texto-suave">{diferencia != null && textoDiferencia(diferencia, 'la media')}</p>
                </div>
            </div>

            <ul className="zona-temas">
                {TEMAS.map((t) => {
                    const nota = d.temas[t.id];
                    return (
                        <li key={t.id}>
                            <span>{t.nombre}</span>
                            <Barra nota={nota} />
                            <strong style={{ color: nivelDe(nota).texto }}>{nota ?? '–'} / 100</strong>
                        </li>
                    );
                })}
            </ul>

            <dl className="zona-datos">
                <div>
                    <dt>Contaminación (NO₂)</dt>
                    <dd>{d.entorno.no2.valor} µg/m³</dd>
                </div>
                <div>
                    <dt>Ruido de día</dt>
                    <dd>{d.entorno.ruido.valor} dB(A)</dd>
                </div>
                <div>
                    <dt>Sensores</dt>
                    <dd>{d.sensores} sensores</dd>
                </div>
            </dl>

            <p className={`zona-frase ${mejora ? 'zona-frase-mejora' : ''}`}>
                {mejora ? <TriangleAlert size={16} aria-hidden="true" /> : <CircleCheck size={16} aria-hidden="true" />}
                {d.frase.texto}
            </p>
            <Link to={`/distritos/${d.slug}`} className="enlace">
                Ver ficha de {d.nombre} <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
        </article>
    );
}

export default function Comparador() {
    const { porSlug, madrid, distritos } = useDatos();
    const [parametros, setParametros] = useSearchParams();
    const a = porSlug(parametros.get('a')) || porSlug('centro');
    let b = porSlug(parametros.get('b')) || porSlug('chamberi');
    if (b.slug === a.slug) b = distritos.find((d) => d.slug !== a.slug);

    const elegir = (zona, slug) => {
        const nuevo = { a: a.slug, b: b.slug, [zona]: slug };
        // Si se elige la misma zona en A y en B, se intercambian para no comparar un distrito consigo mismo.
        if (nuevo.a === nuevo.b) {
            nuevo[zona === 'a' ? 'b' : 'a'] = zona === 'a' ? a.slug : b.slug;
        }
        setParametros(nuevo);
    };
    const cambiarZonas = () => setParametros({ a: b.slug, b: a.slug });
    const diferencia = a.notaMedia != null && b.notaMedia != null ? a.notaMedia - b.notaMedia : null;

    return (
        <div className="pantalla">
            <MenuLateral />
            <main className="contenido">
                <Cabecera titulo="Compara dos zonas" />
                <div className="resumen-fila">
                    <span className="pildora">
                        <ChartNoAxesColumnIncreasing size={16} aria-hidden="true" /> Nota media{' '}
                        <strong>{madrid.notaMedia} / 100</strong>
                    </span>
                    <span className="texto-suave">{distritos.length} distritos</span>
                </div>

                <div className="fila-titulo">
                    <div>
                        <h2 className="titulo-comparacion">
                            {a.nombre} frente a {b.nombre}
                        </h2>
                        <p className="texto-suave">Las mismas notas y del mismo mes, para que compares fácil.</p>
                    </div>
                    <button type="button" className="boton boton-secundario" onClick={cambiarZonas}>
                        <ArrowLeftRight size={18} aria-hidden="true" /> Cambiar zonas
                    </button>
                </div>

                <section className="tarjeta comparacion">
                    <TarjetaZona letra="A" d={a} madrid={madrid} alElegir={(s) => elegir('a', s)} />
                    <TarjetaZona letra="B" d={b} madrid={madrid} alElegir={(s) => elegir('b', s)} />
                </section>

                <Leyenda />
                <div className="fila-titulo">
                    {diferencia != null && (
                        <p className="enlace">
                            <ArrowUpRight size={16} aria-hidden="true" /> {a.nombre} tiene{' '}
                            {textoDiferencia(diferencia, b.nombre).replace(/^La misma nota/, 'la misma nota')}.
                        </p>
                    )}
                    <span className="texto-suave">Datos de ejemplo · nota media de los 4 temas, de 0 a 100</span>
                </div>
            </main>
        </div>
    );
}
