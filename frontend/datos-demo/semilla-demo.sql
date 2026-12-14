-- Ubikate · Semilla OPCIONAL de datos de demostración para probar la web en modo API.
-- Mete en ubikate_db las mismas notas de ejemplo del prototipo de Figma (NO son datos reales).
-- Usa los códigos oficiales de distrito del Ayuntamiento de Madrid como id_distrito.
-- Se puede ejecutar varias veces: borra antes las filas de demostración que hubiera.
-- Requisito: haber creado antes las tablas con config/ubikate_db.sql.
-- En phpMyAdmin, selecciona antes la base ubikate_db a la izquierda y usa la pestaña Importar.

USE ubikate_db;

DELETE FROM DATOS_MUNICIPIO WHERE fuente = 'Datos de demostración (prototipo Figma)';

INSERT INTO DISTRITO (id_distrito, nombre, puntuacion_4ejes) VALUES
    (1, 'Centro', 62.00),
    (6, 'Tetuán', 72.00),
    (5, 'Chamartín', 81.00),
    (7, 'Chamberí', 84.00),
    (4, 'Salamanca', 86.00),
    (3, 'Retiro', 89.00),
    (2, 'Arganzuela', 71.00)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), puntuacion_4ejes = VALUES(puntuacion_4ejes);

INSERT INTO DATOS_MUNICIPIO (id_distrito, eje, valor, fuente) VALUES
    (1, 'seguridad', 65.00, 'Datos de demostración (prototipo Figma)'),
    (1, 'salud', 48.00, 'Datos de demostración (prototipo Figma)'),
    (1, 'movilidad', 72.00, 'Datos de demostración (prototipo Figma)'),
    (1, 'servicios', 63.00, 'Datos de demostración (prototipo Figma)'),
    (6, 'seguridad', 68.00, 'Datos de demostración (prototipo Figma)'),
    (6, 'salud', 62.00, 'Datos de demostración (prototipo Figma)'),
    (6, 'movilidad', 82.00, 'Datos de demostración (prototipo Figma)'),
    (6, 'servicios', 76.00, 'Datos de demostración (prototipo Figma)'),
    (5, 'seguridad', 86.00, 'Datos de demostración (prototipo Figma)'),
    (5, 'salud', 74.00, 'Datos de demostración (prototipo Figma)'),
    (5, 'movilidad', 85.00, 'Datos de demostración (prototipo Figma)'),
    (5, 'servicios', 79.00, 'Datos de demostración (prototipo Figma)'),
    (7, 'seguridad', 86.00, 'Datos de demostración (prototipo Figma)'),
    (7, 'salud', 76.00, 'Datos de demostración (prototipo Figma)'),
    (7, 'movilidad', 90.00, 'Datos de demostración (prototipo Figma)'),
    (7, 'servicios', 84.00, 'Datos de demostración (prototipo Figma)'),
    (4, 'seguridad', 88.00, 'Datos de demostración (prototipo Figma)'),
    (4, 'salud', 80.00, 'Datos de demostración (prototipo Figma)'),
    (4, 'movilidad', 90.00, 'Datos de demostración (prototipo Figma)'),
    (4, 'servicios', 86.00, 'Datos de demostración (prototipo Figma)'),
    (3, 'seguridad', 95.00, 'Datos de demostración (prototipo Figma)'),
    (3, 'salud', 93.00, 'Datos de demostración (prototipo Figma)'),
    (3, 'movilidad', 84.00, 'Datos de demostración (prototipo Figma)'),
    (3, 'servicios', 84.00, 'Datos de demostración (prototipo Figma)'),
    (2, 'seguridad', 69.00, 'Datos de demostración (prototipo Figma)'),
    (2, 'salud', 66.00, 'Datos de demostración (prototipo Figma)'),
    (2, 'movilidad', 82.00, 'Datos de demostración (prototipo Figma)'),
    (2, 'servicios', 67.00, 'Datos de demostración (prototipo Figma)');
