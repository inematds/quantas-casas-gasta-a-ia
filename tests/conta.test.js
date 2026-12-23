'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../calculadora/conta.js');
const T = require('../calculadora/textos.js');

test('lê número com ponto, vírgula e milhar, conforme o idioma', () => {
  const comuns = { '100': 100, '1,5': 1.5, '1.5': 1.5, '1.200,5': 1200.5, '1,200.5': 1200.5, '1.000.000': 1e6, ' 1 000 ': 1000, '0,125': 0.125 };
  for (const l of ['pt', 'en', 'es']) for (const [t, n] of Object.entries(comuns)) assert.equal(C.lerNumero(t, l), n, l + ' ' + t);
  assert.equal(C.lerNumero('200,000', 'pt'), 200);
  assert.equal(C.lerNumero('1.200', 'pt'), 1200);
  assert.equal(C.lerNumero('200.000', 'en'), 200);
  assert.equal(C.lerNumero('1,200', 'en'), 1200);
  assert.equal(C.lerNumero('1.200', 'es'), 1200);
  assert.equal(C.lerNumero('1,200', 'es'), 1200);
});
test('potência e casas da cidade: três dígitos após ponto ou vírgula são milhar', () => {
  assert.equal(C.lerNumero('1,000'), 1000);
  assert.equal(C.lerNumero('1.000'), 1000);
  assert.equal(C.lerNumero('1,2'), 1.2);
  assert.equal(C.lerInteiro('50,000'), 50000);
  assert.equal(C.lerInteiro('50.000'), 50000);
  assert.ok(Number.isNaN(C.lerInteiro('50,5')));
});
test('potência de leitura dupla: devolve as duas, em vez de adivinhar', () => {
  assert.deepEqual(C.leituras('1,500'), [1500, 1.5]);
  assert.deepEqual(C.leituras('1.000'), [1000, 1]);
  for (const t of ['100', '1,5', '1500', '1.200,5', '1.000.000', '0,125', '']) assert.equal(C.leituras(t), null, t);
});
test('avisa quando o consumo é fora do comum para uma casa', () => {
  assert.deepEqual([1.2, 200, 1200, 200000].map(C.foraDoComum), [true, false, false, true]);
});
test('recusa o que não é número', () => {
  for (const t of ['', 'abc', '-5', '1,', '1..2', '100 MW', '1e5', '1.20.300', null, undefined]) assert.ok(Number.isNaN(C.lerNumero(t, 'pt')), String(t));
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
test('arredonda para três algarismos', () => {
  assert.equal(C.arredonda(364999), 365000);
  assert.equal(C.arredonda(3.65), 3.7);
  assert.equal(C.arredonda(42), 42);
  assert.equal(C.arredonda(0), 0);
});
test('o degrau é o mais alto com sim, e "não sei" não sobe', () => {
  assert.equal(C.degrau({ funciona: 'nao', contrato: 'sim', licenca: 'sim' }), 'contratado');
  assert.equal(C.degrau({ funciona: 'nao', contrato: 'naosei', licenca: 'sim' }), 'autorizado');
  assert.equal(C.degrau({ funciona: 'sim', contrato: 'nao', licenca: 'nao' }), 'funcionando');
  assert.equal(C.degrau({ funciona: 'naosei', contrato: 'nao', licenca: 'nao' }), 'semresposta');
  assert.equal(C.degrau({ funciona: 'nao', contrato: 'nao', licenca: 'nao' }), 'anunciado');
});
test('"não sei" acima do degrau confirmado: o resultado é só o mínimo', () => {
  assert.equal(C.soMinimo({ funciona: 'nao', contrato: 'naosei', licenca: 'sim' }), true);
  assert.equal(C.soMinimo({ funciona: 'nao', contrato: 'nao', licenca: 'sim' }), false);
  assert.equal(C.soMinimo({ funciona: 'nao', contrato: 'sim', licenca: 'naosei' }), false);
  for (const l of ['pt', 'en', 'es']) assert.ok(T[l].nMin.autorizado && T[l].nMin.contratado && T[l].nRes.semresposta);
});
test('os três idiomas têm as mesmas chaves, listas e marcadores', () => {
  const forma = (v) => Array.isArray(v) ? v.map(forma) : v && typeof v === 'object'
    ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, forma(v[k])])) : (String(v).match(/\{\w+\}/g) || []).sort().join();
  assert.deepEqual(forma(T.en), forma(T.pt));
  assert.deepEqual(forma(T.es), forma(T.pt));
});
