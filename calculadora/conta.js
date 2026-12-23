/* A conta, sem tela. Funciona no navegador (window.CONTA) e no Node (require). */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.CONTA = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const HORAS_MES = 730; // 8.760 horas do ano ÷ 12

  /* "1,5" "1.5" "1.200" "1,200.5" -> número. Grupos de 3 dígitos valem como milhar, com ponto ou vírgula
     ("1.200" e "1,200" são mil e duzentos), porque a notícia pode vir de qualquer país. Inválido -> NaN. */
  function lerNumero(texto) {
    const s = String(texto == null ? '' : texto).trim().replace(/[\s\u00a0\u202f]/g, '');
    for (const [mil, dec] of [['.', ','], [',', '.']]) {
      const g = new RegExp('^[1-9]\\d{0,2}(\\' + mil + '\\d{3})+(\\' + dec + '\\d+)?$');
      if (g.test(s)) return Number(s.split(mil).join('').replace(dec, '.'));
    }
    return /^\d+([.,]\d+)?$/.test(s) ? Number(s.replace(',', '.')) : NaN;
  }

  const FATOR = { MW: 1, GW: 1000 };

  /* Teto: o data center ligado na potência inteira, o ano todo. */
  function casas(potencia, unidade, kwhMes) {
    const mw = potencia * FATOR[unidade];
    if (!(mw > 0) || !(kwhMes > 0) || !isFinite(mw) || !isFinite(kwhMes)) return null;
    const kwhMesDC = mw * 1000 * HORAS_MES;
    return { mw: mw, kwhMes: kwhMesDC, casas: kwhMesDC / kwhMes };
  }

  /* Quantas vezes as casas da cidade; null quando a pessoa não preencheu. */
  function vezesCidade(nCasas, casasCidade) {
    return nCasas > 0 && casasCidade > 0 ? nCasas / casasCidade : null;
  }

  /* O consumo mensal por casa que está por trás de uma manchete do tipo "X MW = N casas". */
  function casaDaManchete(mw, nCasas) {
    return mw > 0 && nCasas > 0 ? (mw * 1000 * HORAS_MES) / nCasas : null;
  }

  /* Dois algarismos com sentido: 365.000 -> 370.000. O resto seria precisão falsa. */
  function arredonda(n) {
    if (!(n > 0)) return 0;
    if (n < 10) return Math.round(n * 10) / 10;
    const p = Math.pow(10, Math.floor(Math.log10(n)) - 1);
    return Math.round(n / p) * p;
  }

  /* Respostas 'sim' | 'nao' | 'naosei'. O degrau é o mais alto com "sim". */
  function degrau(r) {
    if (r.funciona === 'sim') return 'funcionando';
    if (r.contrato === 'sim') return 'contratado';
    if (r.licenca === 'sim') return 'autorizado';
    return 'anunciado';
  }

  return { HORAS_MES, lerNumero, casas, vezesCidade, casaDaManchete, arredonda, degrau };
});
