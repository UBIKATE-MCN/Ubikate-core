const EJES = Object.freeze(['seguridad', 'salud', 'movilidad', 'servicios']);

/**
 * Calcula una puntuación de 0 a 100 a partir de las notas normalizadas de los
 * cuatro ejes. Si no se indican pesos, todos los ejes tienen el mismo peso.
 * Los indicadores sin valor válido se omiten; nunca se convierten en cero.
 */
class Calculadora4ejes {
    constructor(pesos = null) {
        this.pesos = this.normalizarPesos(pesos);
        this.resultado = null;
    }

    normalizarPesos(pesos) {
        const entradas = pesos == null
            ? EJES.map((eje) => [eje, 1])
            : pesos instanceof Map
                ? [...pesos.entries()]
                : Object.entries(pesos);

        const porEje = new Map(entradas);
        const normalizados = new Map();

        for (const eje of EJES) {
            const peso = Number(porEje.get(eje));
            if (!porEje.has(eje) || !Number.isFinite(peso) || peso < 0) {
                throw new TypeError(`El peso de ${eje} debe ser un número no negativo`);
            }
            normalizados.set(eje, peso);
        }

        if ([...normalizados.values()].every((peso) => peso === 0)) {
            throw new RangeError('Al menos un eje debe tener un peso mayor que cero');
        }

        return normalizados;
    }

    /** Acepta notas ya normalizadas entre 0 y 100; los valores brutos requieren otra escala. */
    normalizarValores(valor) {
        if (typeof valor !== 'number' && typeof valor !== 'string') return null;
        if (typeof valor === 'string' && valor.trim() === '') return null;
        const numero = Number(valor);
        if (!Number.isFinite(numero) || numero < 0 || numero > 100) return null;
        return numero;
    }

    /**
     * `distrito.indicadores` debe contener filas con `eje` y `valor`.
     * Primero promedia los indicadores de cada eje y después combina las notas
     * de los ejes con los pesos configurados (por defecto, media simple).
     * Devuelve null si no hay ninguna nota válida.
     */
    procesarDatos(distrito) {
        this.resultado = null;
        if (!Array.isArray(distrito?.indicadores)) return null;

        const valoresPorEje = new Map(EJES.map((eje) => [eje, []]));
        for (const indicador of distrito.indicadores) {
            const eje = typeof indicador?.eje === 'string'
                ? indicador.eje.trim().toLowerCase()
                : '';
            if (!valoresPorEje.has(eje)) continue;

            const valor = this.normalizarValores(indicador.valor);
            if (valor !== null) valoresPorEje.get(eje).push(valor);
        }

        let sumaPonderada = 0;
        let sumaPesos = 0;
        for (const eje of EJES) {
            const valores = valoresPorEje.get(eje);
            const peso = this.pesos.get(eje);
            if (valores.length === 0 || peso === 0) continue;

            const notaEje = valores.reduce((suma, valor) => suma + valor, 0) / valores.length;
            sumaPonderada += notaEje * peso;
            sumaPesos += peso;
        }

        if (sumaPesos === 0) return null;
        this.resultado = Number((sumaPonderada / sumaPesos).toFixed(2));
        return this.resultado;
    }
}

module.exports = Calculadora4ejes;
