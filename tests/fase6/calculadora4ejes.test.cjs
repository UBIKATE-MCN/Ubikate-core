const test = require('node:test');
const assert = require('node:assert/strict');
const Calculadora4ejes = require('../../src/models/Calculadora4ejes');

const distritoCentro = {
    indicadores: [
        { eje: 'seguridad', valor: '65.00' },
        { eje: 'salud', valor: 48 },
        { eje: 'movilidad', valor: 72 },
        { eje: 'servicios', valor: 63 }
    ]
};

test('calcula la media simple de los cuatro ejes y guarda el resultado', () => {
    const calculadora = new Calculadora4ejes();
    assert.equal(calculadora.procesarDatos(distritoCentro), 62);
    assert.equal(calculadora.resultado, 62);
});

test('promedia primero los indicadores dentro de cada eje', () => {
    const calculadora = new Calculadora4ejes();
    const distrito = { indicadores: [
        { eje: 'seguridad', valor: 60 },
        { eje: 'seguridad', valor: 80 },
        { eje: 'salud', valor: 50 },
        { eje: 'movilidad', valor: 70 },
        { eje: 'servicios', valor: 90 }
    ] };
    assert.equal(calculadora.procesarDatos(distrito), 70);
});

test('omite ejes que faltan sin convertirlos en cero', () => {
    const calculadora = new Calculadora4ejes();
    assert.equal(calculadora.procesarDatos({ indicadores: [
        { eje: 'seguridad', valor: 80 },
        { eje: 'salud', valor: 60 }
    ] }), 70);
});

test('devuelve null si no hay puntuaciones válidas', () => {
    const calculadora = new Calculadora4ejes();
    assert.equal(calculadora.procesarDatos({ indicadores: [] }), null);
    assert.equal(calculadora.resultado, null);
    assert.equal(calculadora.procesarDatos({ indicadores: [
        { eje: 'seguridad', valor: null },
        { eje: 'salud', valor: 101 },
        { eje: 'movilidad', valor: 'sin nota' }
    ] }), null);
});

test('acepta pesos definidos por los cuatro ejes', () => {
    const calculadora = new Calculadora4ejes({
        seguridad: 2,
        salud: 1,
        movilidad: 1,
        servicios: 0
    });
    assert.equal(calculadora.procesarDatos({ indicadores: [
        { eje: 'seguridad', valor: 80 },
        { eje: 'salud', valor: 40 },
        { eje: 'movilidad', valor: 60 },
        { eje: 'servicios', valor: 100 }
    ] }), 65);
});

test('rechaza pesos inválidos', () => {
    assert.throws(() => new Calculadora4ejes({ seguridad: 1 }), /peso de salud/);
    assert.throws(() => new Calculadora4ejes({
        seguridad: 0,
        salud: 0,
        movilidad: 0,
        servicios: 0
    }), /Al menos un eje/);
});

test('normalizarValores solo acepta números de 0 a 100', () => {
    const calculadora = new Calculadora4ejes();
    assert.equal(calculadora.normalizarValores('86.00'), 86);
    assert.equal(calculadora.normalizarValores(0), 0);
    assert.equal(calculadora.normalizarValores(''), null);
    assert.equal(calculadora.normalizarValores(null), null);
    assert.equal(calculadora.normalizarValores(-1), null);
    assert.equal(calculadora.normalizarValores(101), null);
});
