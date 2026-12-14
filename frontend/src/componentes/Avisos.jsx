import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

// Ventanas de aviso del prototipo de Figma (cambios 40, 42 y 43):
// "Próximamente" para lo que aún no está en esta versión, "Ámbito" para el selector de zona
// y "¿Cómo se calcula la nota?".
const AVISOS = {
    proximamente: {
        titulo: 'Próximamente',
        texto: ['Esta opción todavía no está disponible en esta versión.']
    },
    ambito: {
        titulo: 'Madrid, interior de la M-30',
        texto: ['Por ahora Ubikate analiza los 7 distritos del interior de la M-30.']
    },
    calculo: {
        titulo: '¿Cómo se calcula la nota?',
        texto: [
            'Cada distrito tiene una nota de 0 a 100 en cuatro temas: Seguridad, Salud, Movilidad y Servicios. La nota media resume los cuatro.',
            'Los datos salen de los datos abiertos del Ayuntamiento de Madrid y de la EMT.',
            'Crítico 0–49 · Atención 50–69\nFavorable 70–84 · Óptimo 85–100\nEn gris: sin datos (no es un 0).'
        ]
    }
};

const AvisosContext = createContext(() => {});

export function AvisosProvider({ children }) {
    const [abierto, setAbierto] = useState(null);
    const boton = useRef(null);
    const mostrarAviso = useCallback((tipo) => setAbierto(tipo), []);
    const cerrar = () => setAbierto(null);

    useEffect(() => {
        if (!abierto) return undefined;
        boton.current?.focus();
        const alPulsar = (e) => e.key === 'Escape' && cerrar();
        window.addEventListener('keydown', alPulsar);
        return () => window.removeEventListener('keydown', alPulsar);
    }, [abierto]);

    const aviso = abierto ? AVISOS[abierto] : null;
    return (
        <AvisosContext.Provider value={mostrarAviso}>
            {children}
            {aviso && (
                <div className="capa-modal" onClick={cerrar}>
                    <div
                        className="aviso"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="aviso-titulo"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2 id="aviso-titulo">{aviso.titulo}</h2>
                        {aviso.texto.map((p) => (
                            <p key={p}>{p}</p>
                        ))}
                        <button ref={boton} type="button" className="boton boton-primario" onClick={cerrar}>
                            Entendido
                        </button>
                    </div>
                </div>
            )}
        </AvisosContext.Provider>
    );
}

export function useAvisos() {
    return useContext(AvisosContext);
}
