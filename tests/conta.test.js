'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../calculadora/conta.js');
const T = require('../calculadora/textos.js');

test('lê número com ponto, vírgula e milhar', () => {
  const casos = { '100': 100, '1,5': 1.5, '1.5': 1.5, '1.200': 1200, '1,200': 1200, '1.200,5': 1200.5, '1,200.5': 1200.5, '1.000.000': 1e6, ' 1 000 ': 1000, '0,125': 0.125 };
  for (const [t, n] of Object.entries(casos)) assert.equal(C.lerNumero(t), n, t);
});
test('recusa o que não é número', () => {
  for (const t of ['', 'abc', '-5', '1,', '1..2', '100 MW', '1e5', '1.20.300', null, undefined]) assert.ok(Number.isNaN(C.lerNumero(t)), String(t));
});
test('100 MW com 200 kWh por mês dá 365 mil casas', () => {
  assert.equal(C.casas(100, 'MW', 200).casas, 365000);
});
test('1 GW é igual a 1.000 MW', () => {
  assert.deepEqual(C.casas(1, 'GW', 200), C.casas(1000, 'MW', 200));
});
test('casa que gasta o dobro: cabe metade das casas', () => {
  assert.equal(C.casas(100, 'MW', 400).casas, C.casas(100, 'MW', 200).casas / 2);
});
test('valor zero, negativo ou vazio não gera resultado', () => {
  assert.equal(C.casas(0, 'MW', 200), null);
  assert.equal(C.casas(100, 'MW', 0), null);
  assert.equal(C.casas(NaN, 'GW', 200), null);
});
test('a casa por trás de "100 MW = 100 mil casas" gasta 730 kWh por mês', () => {
  assert.equal(C.casaDaManchete(100, 100000), 730);
});
test('comparação com a cidade', () => {
  assert.equal(C.vezesCidade(365000, 100000), 3.65);
  assert.equal(C.vezesCidade(365000, 0), null);
});
test('arredonda para dois algarismos', () => {
  assert.equal(C.arredonda(365000), 370000);
  assert.equal(C.arredonda(3.65), 3.7);
  assert.equal(C.arredonda(42), 42);
  assert.equal(C.arredonda(0), 0);
});
test('o degrau é o mais alto com sim, e "não sei" não sobe', () => {
  assert.equal(C.degrau({ funciona: 'nao', contrato: 'sim', licenca: 'sim' }), 'contratado');
  assert.equal(C.degrau({ funciona: 'nao', contrato: 'naosei', licenca: 'sim' }), 'autorizado');
  assert.equal(C.degrau({ funciona: 'sim', contrato: 'nao', licenca: 'nao' }), 'funcionando');
  assert.equal(C.degrau({ funciona: 'naosei', contrato: 'nao', licenca: 'nao' }), 'anunciado');
});
test('os três idiomas têm as mesmas chaves, listas e marcadores', () => {
  const forma = (v) => Array.isArray(v) ? v.map(forma) : v && typeof v === 'object'
    ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, forma(v[k])])) : (String(v).match(/\{\w+\}/g) || []).sort().join();
  assert.deepEqual(forma(T.en), forma(T.pt));
  assert.deepEqual(forma(T.es), forma(T.pt));
});
