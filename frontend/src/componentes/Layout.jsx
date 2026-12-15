import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { Bell, ChevronDown, CircleHelp, Columns2, Map, MapPin, Radio } from 'lucide-react';
import Logo from './Logo';
import { useAvisos } from './Avisos';

// Estructura común de todas las pantallas (igual que en Figma):
// menú lateral a la izquierda, contenido en el centro y barra inferior con logo, zona y usuario.
const MENU = [
    { a: '/', texto: 'Mapa de barrios', Icono: Map, fin: true },
    { a: '/comparar', texto: 'Comparar zonas', Icono: Columns2 },
    { a: '/sensores', texto: 'Sensores', Icono: Radio },
    { a: '/distritos/chamberi', texto: 'Ficha del distrito', Icono: MapPin, prefijo: '/distritos' }
];

export function MenuLateral({ children }) {
    const { pathname } = useLocation();
    const mostrarAviso = useAvisos();
    return (
        <aside className="lateral">
            <nav aria-label="Menú principal">
                <ul className="menu">
                    {MENU.map(({ a, texto, Icono, fin, prefijo }) => (
                        <li key={a}>
                            <NavLink
                                to={a}
                                end={fin}
                                className={({ isActive }) =>
                                    'menu-enlace' +
                                    (isActive || (prefijo && pathname.startsWith(prefijo)) ? ' activo' : '')
                                }
                            >
                                <Icono size={18} aria-hidden="true" />
                                {texto}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
            <hr className="separador" />
            {children}
            <button type="button" className="enlace-ayuda" onClick={() => mostrarAviso('calculo')}>
                <CircleHelp size={16} aria-hidden="true" /> ¿Cómo se calcula la nota?
            </button>
        </aside>
    );
}

export function CajaDemo() {
    return (
        <div className="caja-demo">
            <span className="etiqueta">Entorno de demostración</span>
            <p>Los datos son de ejemplo, no en tiempo real.</p>
        </div>
    );
}

function BarraInferior() {
    const mostrarAviso = useAvisos();
    return (
        <footer className="barra-inferior">
            <Logo />
            <div className="barra-derecha">
                <button type="button" className="boton-texto" onClick={() => mostrarAviso('ambito')}>
                    <MapPin size={18} aria-hidden="true" /> Madrid · Área M-30{' '}
                    <ChevronDown size={16} aria-hidden="true" />
                </button>
                <button
                    type="button"
                    className="boton-icono"
                    aria-label="Avisos"
                    onClick={() => mostrarAviso('proximamente')}
                >
                    <Bell size={18} aria-hidden="true" />
                </button>
                <span className="divisor-vertical" />
                <button type="button" className="usuario" onClick={() => mostrarAviso('proximamente')}>
                    <span className="avatar">LC</span>
                    <span className="usuario-texto">
                        <strong>Lucía Cabrera</strong>
                        <small>Usuaria</small>
                    </span>
                    <ChevronDown size={16} aria-hidden="true" />
                </button>
            </div>
        </footer>
    );
}

export default function Layout() {
    return (
        <div className="app">
            <Outlet />
            <BarraInferior />
        </div>
    );
}
