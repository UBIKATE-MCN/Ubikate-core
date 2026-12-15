const { Router } = require('express');
const { pool } = require('../../config/db');
const Distrito = require('../models/Distrito');
const Calculadora4ejes = require('../models/Calculadora4ejes');

const router = Router();
const EJES = new Set(['seguridad', 'salud', 'movilidad', 'servicios']);

// GET /api/distritos/:id/puntuacion
router.get('/:id/puntuacion', async (req, res, next) => {
    const idDistrito = Number(req.params.id);
    if (!Number.isSafeInteger(idDistrito) || idDistrito < 1) {
        return res.status(400).json({
            status: 'error',
            message: 'El identificador del distrito debe ser un entero positivo'
        });
    }

    try {
        const [filas] = await pool.execute(
            `SELECT eje, valor
             FROM DATOS_MUNICIPIO
             WHERE id_distrito = ?
             ORDER BY id_dato`,
            [idDistrito]
        );
        const distrito = new Distrito(idDistrito, '', null, null);
        distrito.indicadores = filas;

        const puntuacion = new Calculadora4ejes().procesarDatos(distrito);
        if (puntuacion === null) {
            return res.status(404).json({
                status: 'error',
                message: 'No hay notas válidas para calcular la puntuación del distrito'
            });
        }

        return res.json({ id_distrito: idDistrito, puntuacion_4ejes: puntuacion });
    } catch (error) {
        return next(error);
    }
});

// GET /api/distritos/:id/indicadores?eje=seguridad
router.get('/:id/indicadores', async (req, res, next) => {
    const idDistrito = Number(req.params.id);
    const eje = typeof req.query.eje === 'string' ? req.query.eje.trim().toLowerCase() : '';

    if (!Number.isSafeInteger(idDistrito) || idDistrito < 1) {
        return res.status(400).json({
            status: 'error',
            message: 'El identificador del distrito debe ser un entero positivo'
        });
    }
    if (!EJES.has(eje)) {
        return res.status(400).json({
            status: 'error',
            message: 'El eje debe ser seguridad, salud, movilidad o servicios'
        });
    }

    try {
        const [filas] = await pool.execute(
            `SELECT id_distrito, eje, valor, fuente
             FROM DATOS_MUNICIPIO
             WHERE id_distrito = ? AND LOWER(eje) = ?
             ORDER BY id_dato`,
            [idDistrito, eje]
        );
        if (filas.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'No hay indicadores para ese distrito y eje'
            });
        }
        return res.json(filas);
    } catch (error) {
        return next(error);
    }
});

module.exports = router;
