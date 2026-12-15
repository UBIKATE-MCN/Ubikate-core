import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDatos } from '../datos/DatosContext';
import { useAvisos } from './Avisos';

// Selector "Interior de la M-30": por ahora solo hay un ámbito, así que muestra el aviso de ámbito.
export function SelectorAmbito() {
    const mostrarAviso = useAvisos();
    return (
        <button type="button" className="selector" onClick={() => mostrarAviso('ambito')}>
            Interior de la M-30 <ChevronDown size={16} aria-hidden="true" />
        </button>
    );
}

// Desplegable "Elige un distrito" con los 7 distritos y su nota (cambio 31 del prototipo).
export function SelectorDistrito({ actual = '', etiqueta = 'Elige un distrito', alElegir, conNota = true }) {
    const { distritos } = useDatos();
    const navegar = useNavigate();
    return (
        <div className="selector-nativo">
            <select
                aria-label={etiqueta}
                value={actual}
                onChange={(e) => (alElegir ? alElegir(e.target.value) : navegar(`/distritos/${e.target.value}`))}
            >
                {!actual && <option value="">Todos los distritos</option>}
                {distritos.map((d) => (
                    <option key={d.slug} value={d.slug}>
                        {conNota ? `${d.nombre} · ${d.notaMedia ?? 'sin datos'}` : d.nombre}
                    </option>
                ))}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
        </div>
    );
}
