import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { DatosProvider } from './datos/DatosContext';
import { AvisosProvider } from './componentes/Avisos';
import Layout from './componentes/Layout';
import MapaPrincipal from './paginas/MapaPrincipal';
import FichaDistrito from './paginas/FichaDistrito';
import Comparador from './paginas/Comparador';
import Sensores from './paginas/Sensores';
import NoEncontrada from './paginas/NoEncontrada';

// Rutas de la web (SPA: se cambia de pantalla sin recargar la página).
export default function App() {
    return (
        <DatosProvider>
            <AvisosProvider>
                <BrowserRouter>
                    <Routes>
                        <Route element={<Layout />}>
                            <Route index element={<MapaPrincipal />} />
                            <Route path="distritos/:slug" element={<FichaDistrito />} />
                            <Route path="comparar" element={<Comparador />} />
                            <Route path="sensores" element={<Sensores />} />
                            <Route path="*" element={<NoEncontrada />} />
                        </Route>
                    </Routes>
                </BrowserRouter>
            </AvisosProvider>
        </DatosProvider>
    );
}
