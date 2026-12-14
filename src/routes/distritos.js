const { Router } = require('express');
const { pool } = require('../../config/db');

const router = Router();
const EJES = new Set(['seguridad', 'salud', 'movilidad', 'servicios']);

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
