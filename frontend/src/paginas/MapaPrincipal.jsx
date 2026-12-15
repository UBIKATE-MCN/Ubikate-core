import { useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChartNoAxesColumnIncreasing, Search, SearchX, SlidersHorizontal, TriangleAlert } from 'lucide-react';
import { useDatos } from '../datos/DatosContext';
import { TEMAS } from '../datos/distritosDemo';
import { media } from '../datos/niveles';
import { MenuLateral, CajaDemo } from '../componentes/Layout';
import {
    Barra,
    Cabecera,
    ControlesMapa,
    Interruptor,
    Leyenda,
    PestanasNota,
    useZoomMapa
} from '../componentes/Comunes';
import { ICONO_TEMA } from '../componentes/IconosTema';
import { SelectorAmbito, SelectorDistrito } from '../componentes/SelectorDistrito';
import MapaDistritos, { VISTA_DISTRITOS } from '../componentes/MapaDistritos';
import PanelAsiSeVive from '../componentes/PanelAsiSeVive';

const TODOS = TEMAS.map((t) => t.id);

// Quita tildes y mayúsculas para que "chamberi" encuentre "Chamberí".
const normalizar = (texto) => texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

// Los temas elegidos se guardan en la dirección (?temas=seguridad,salud). Así un enlace,
// por ejemplo desde la ficha de un distrito, puede abrir el mapa ya filtrado.
function leerTemas(parametros) {
    const lista = (parametros.get('temas') || '').split(',').filter((t) => TODOS.includes(t));
    return lista.length ? lista : TODOS;
}

export default function MapaPrincipal() {
    const { distritos, madrid, estado, reintentar } = useDatos();
    const navegar = useNavigate();
    const [parametros, setParametros] = useSearchParams();
    const temas = leerTemas(parametros);
    const todos = temas.length === TODOS.length;

    const [capas, setCapas] = useState({ colores: true, sensores: true, bordes: true });
    const [busqueda, setBusqueda] = useState('');
    const [sinResultados, setSinResultados] = useState(false);
    const mapa = useZoomMapa(VISTA_DISTRITOS);
    const cajaBusqueda = useRef(null);

    const cambiarTemas = (nuevos) => {
        const ordenados = TODOS.filter((t) => nuevos.includes(t));
        setParametros(ordenados.length === TODOS.length ? {} : { temas: ordenados.join(',') });
    };

    const alternarTema = (id) => {
        if (temas.includes(id)) {
            if (temas.length > 1) cambiarTemas(temas.filter((t) => t !== id));
        } else {
            cambiarTemas([...temas, id]);
        }
    };

    // Nota que pinta el mapa: la nota media, o la media de los temas marcados.
    const notaDe = (d) => (todos ? d.notaMedia : media(temas.map((t) => d.temas[t])));

    const buscar = (e) => {
        e.preventDefault();
        const texto = normalizar(busqueda);
        if (!texto) return;
        const distrito =
            distritos.find((d) => normalizar(d.nombre) === texto) ||
            distritos.find((d) => normalizar(d.nombre).includes(texto)) ||
            distritos.find((d) => d.barrios.some((b) => normalizar(b.nombre).includes(texto)));
        if (distrito) navegar(`/distritos/${distrito.slug}`);
        else setSinResultados(true);
    };

    const buscarDeNuevo = () => {
        setSinResultados(false);
        setBusqueda('');
        cajaBusqueda.current?.focus();
    };

    const nombresFiltro = temas.map((t) => TEMAS.find((x) => x.id === t).nombre).join(' + ');

    return (
        <div className="pantalla">
            <MenuLateral>
                <section className="bloque-lateral" aria-labelledby="que-importa">
                    <h2 id="que-importa" className="lateral-titulo">
                        ¿Qué te importa más? <SlidersHorizontal size={16} aria-hidden="true" />
                    </h2>
                    <p className="lateral-ayuda">Marca lo que quieres ver en el mapa.</p>
                    <ul className="lista-temas">
                        {TEMAS.map((t) => {
                            const Icono = ICONO_TEMA[t.id];
                            const marcado = temas.includes(t.id);
                            return (
                                <li key={t.id}>
                                    <label className="tema-casilla">
                                        <input
                                            type="checkbox"
                                            checked={marcado}
                                            disabled={marcado && temas.length === 1}
                                            onChange={() => alternarTema(t.id)}
                                        />
                                        <Icono size={18} aria-hidden="true" />
                                        <span className="tema-nombre">{t.nombre}</span>
                                        <span className="tema-nota">{madrid.temas[t.id] ?? '–'}</span>
                                    </label>
                                    <Barra nota={madrid.temas[t.id]} color="#6FB3DE" />
                                </li>
                            );
                        })}
                    </ul>
                    <p className="lateral-ayuda">Nota media (0 a 100)</p>
                    <button type="button" className="boton boton-secundario ancho" onClick={() => cambiarTemas(TODOS)}>
                        Restablecer filtros
                    </button>
                </section>
                <hr className="separador" />
                <section className="bloque-lateral">
                    <h2 className="lateral-titulo">Zona</h2>
                    <SelectorAmbito />
                    <SelectorDistrito />
                </section>
                <section className="bloque-lateral">
                    <h2 className="lateral-titulo">Ver en el mapa</h2>
                    <Interruptor
                        texto="Colores por nota"
                        activo={capas.colores}
                        alCambiar={(v) => setCapas({ ...capas, colores: v })}
                    />
                    <Interruptor
                        texto="Sensores"
                        activo={capas.sensores}
                        alCambiar={(v) => setCapas({ ...capas, sensores: v })}
                    />
                    <Interruptor
                        texto="Bordes de los distritos"
                        activo={capas.bordes}
                        alCambiar={(v) => setCapas({ ...capas, bordes: v })}
                    />
                </section>
                <CajaDemo />
            </MenuLateral>

            <main className="contenido">
                <Cabecera
                    titulo="¿Qué tal se vive en cada zona?"
                    subtitulo="Los colores te dicen cómo se vive en cada distrito: del rojo (peor) al verde (mejor). Toca uno para ver su ficha."
                />
                <div className="resumen-fila">
                    <span className="pildora">
                        <ChartNoAxesColumnIncreasing size={16} aria-hidden="true" /> Nota media{' '}
                        <strong>{madrid.notaMedia} / 100</strong>
                    </span>
                    <span className="texto-suave">{distritos.length} distritos</span>
                </div>

                <div className="columnas-mapa">
                    <section className="tarjeta tarjeta-mapa" aria-labelledby="titulo-mapa">
                        <div className="tarjeta-cabecera">
                            <div>
                                <h2 id="titulo-mapa">Mapa de barrios</h2>
                                <p className="texto-suave">Madrid, dentro de la M-30</p>
                            </div>
                            <div className="tarjeta-cabecera-acciones">
                                {!todos && <span className="etiqueta">Filtrado: {nombresFiltro}</span>}
                                <PestanasNota
                                    activa={todos ? 'Nota media' : 'Por tema'}
                                    alCambiar={(o) =>
                                        o === 'Nota media' ? cambiarTemas(TODOS) : todos && cambiarTemas(['seguridad'])
                                    }
                                />
                            </div>
                        </div>

                        <div className="mapa-zona" ref={mapa.zonaRef}>
                            <MapaDistritos
                                distritos={distritos}
                                notaDe={notaDe}
                                conNotas={todos}
                                capas={capas}
                                propsSvg={mapa.propsSvg}
                            />

                            <form className="buscador" role="search" onSubmit={buscar}>
                                <Search size={18} aria-hidden="true" />
                                <input
                                    ref={cajaBusqueda}
                                    type="search"
                                    placeholder="Buscar distrito o dirección"
                                    aria-label="Buscar distrito o dirección"
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                />
                            </form>
                            <ControlesMapa mapa={mapa} />

                            {sinResultados && (
                                <div className="mapa-velo">
                                    <div className="aviso-mapa" role="alertdialog" aria-labelledby="sin-resultados">
                                        <SearchX size={28} aria-hidden="true" className="icono-azul" />
                                        <h3 id="sin-resultados">No hemos encontrado esa zona</h3>
                                        <p>
                                            No encontramos «{busqueda}» en el interior de la M-30. Revisa la dirección o
                                            prueba con un distrito o barrio.
                                        </p>
                                        <button type="button" className="boton boton-primario" onClick={buscarDeNuevo}>
                                            Buscar de nuevo
                                        </button>
                                    </div>
                                </div>
                            )}

                            {estado === 'error' && (
                                <div className="mapa-velo">
                                    <div className="aviso-mapa" role="alertdialog" aria-labelledby="error-conexion">
                                        <TriangleAlert size={28} aria-hidden="true" className="icono-rojo" />
                                        <h3 id="error-conexion">No se han podido cargar los datos</h3>
                                        <p>
                                            Ha fallado la conexión con el servidor de datos. Comprueba tu conexión a
                                            internet y vuelve a intentarlo.
                                        </p>
                                        <button type="button" className="boton boton-primario" onClick={reintentar}>
                                            Reintentar
                                        </button>
                                    </div>
                                </div>
                            )}

                            {estado === 'cargando' && (
                                <div className="mapa-velo">
                                    <p className="aviso-mapa" role="status">
                                        Cargando datos…
                                    </p>
                                </div>
                            )}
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

                    <PanelAsiSeVive />
                </div>
            </main>
        </div>
    );
}
