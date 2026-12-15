import { Link } from 'react-router-dom';
import { MenuLateral } from '../componentes/Layout';

export default function NoEncontrada() {
    return (
        <div className="pantalla">
            <MenuLateral />
            <main className="contenido">
                <h1>Página no encontrada</h1>
                <p className="subtitulo">Esta dirección no existe en Ubikate.</p>
                <Link to="/" className="boton boton-primario">
                    Volver al mapa
                </Link>
            </main>
        </div>
    );
}
