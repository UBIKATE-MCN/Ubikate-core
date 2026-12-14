const Vivienda = require('./Vivienda');
const { randomBytes, scryptSync, timingSafeEqual } = require('node:crypto');

const PARAMETROS_HASH = { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

function generarHash(password, salt) {
    const hash = scryptSync(password, salt, 64, PARAMETROS_HASH).toString('hex');
    return 'scrypt:16384:8:1:' + salt.toString('hex') + ':' + hash;
}

function verificarHash(password, almacenado) {
    const partes = almacenado.split(':');
    if (partes.length !== 6 || partes[0] !== 'scrypt') return false;
    const [, n, r, p, saltHex, hashHex] = partes;
    if (Number(n) !== 16384 || Number(r) !== 8 || Number(p) !== 1 ||
        !/^[a-f0-9]{32}$/i.test(saltHex) || !/^[a-f0-9]{128}$/i.test(hashHex)) return false;

    const salt = Buffer.from(saltHex, 'hex');
    const esperado = Buffer.from(hashHex, 'hex');
    const calculado = scryptSync(password, salt, esperado.length, PARAMETROS_HASH);
    return timingSafeEqual(calculado, esperado);
}

/**
 * Usuario de Ubikate.
 *
 * Refactorización POO (Fase 3 - Ideación):
 *  - Los favoritos son una colección de OBJETOS (`favoritos: List<Vivienda>`),
 *    no ids numéricos. La tabla puente USUARIO_FAVORITOS (relación N:M) es un
 *    detalle de la base de datos que se resuelve en la capa de acceso a datos.
 */
class Usuario {
    constructor(idUsuario, email, password) {
        this.idUsuario = idUsuario;
        this.email = email;
        this.password = Usuario.esHashValido(password)
            ? password
            : Usuario.crearHashPassword(password);
        this.favoritos = []; // List<Vivienda>
    }

    static crearHashPassword(password) {
        if (typeof password !== 'string' || password.length === 0) {
            throw new TypeError('La contraseña debe ser una cadena no vacía');
        }
        return generarHash(password, randomBytes(16));
    }

    static esHashValido(password) {
        return typeof password === 'string' &&
            /^scrypt:16384:8:1:[a-f0-9]{32}:[a-f0-9]{128}$/i.test(password);
    }

    registrar() {
        return Usuario.esHashValido(this.password);
    }

    login(user, pass) {
        if (typeof user !== 'string' || typeof pass !== 'string' ||
            user.length === 0 || pass.length === 0 ||
            user.trim().toLowerCase() !== this.email.trim().toLowerCase()) return false;
        try {
            return verificarHash(pass, this.password);
        } catch {
            return false;
        }
    }

    agregarFavorito(vivienda) {
        if (!(vivienda instanceof Vivienda)) {
            throw new TypeError('agregarFavorito() espera una instancia de Vivienda');
        }
        if (!this.esFavorito(vivienda)) {
            this.favoritos.push(vivienda);
        }
    }

    eliminarFavorito(vivienda) {
        const i = this.favoritos.indexOf(vivienda);
        if (i !== -1) this.favoritos.splice(i, 1);
    }

    esFavorito(vivienda) {
        return this.favoritos.includes(vivienda);
    }

    /** Copia de la lista, para que nadie la modifique desde fuera. */
    getFavoritos() {
        return [...this.favoritos];
    }

    /** Serialización para la API: nunca se expone la contraseña. */
    toJSON() {
        return {
            idUsuario: this.idUsuario,
            email: this.email,
            favoritos: this.favoritos
        };
    }
}

module.exports = Usuario;
