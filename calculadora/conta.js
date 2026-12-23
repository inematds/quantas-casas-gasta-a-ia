/* A conta, sem tela. Funciona no navegador (window.CONTA) e no Node (require). */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.CONTA = fabrica();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const HORAS_MES = 730; // 8.760 horas do ano ÷ 12

  /* "1,5" "1.200" "1,200.5" -> número. Um separador sozinho seguido de 3 dígitos segue o idioma:
     pt: "200,000" = 200 e "1.200" = 1200; en: ao contrário; es: milhar nos dois, porque cada país usa um.
     Sem idioma, vale milhar nos dois.
     Inválido -> NaN. */
  function lerNumero(texto, idioma) {
    const s = String(texto == null ? '' : texto).trim().replace(/[\s\u00a0\u202f]/g, '');
    const decimal = { pt: ',', en: '.' }[idioma];
    if (decimal && new RegExp('^\\d+\\' + decimal + '\\d+$').test(s)) return Number(s.replace(decimal, '.'));
    for (const [mil, dec] of [['.', ','], [',', '.']]) {
      const g = new RegExp('^[1-9]\\d{0,2}(\\' + mil + '\\d{3})+(\\' + dec + '\\d+)?$');
      if (g.test(s)) return Number(s.split(mil).join('').replace(dec, '.'));
    }
    return /^\d+([.,]\d+)?$/.test(s) ? Number(s.replace(',', '.')) : NaN;
  }

  /* "1,500" e "1.500" valem 1.500 ou 1,5, conforme o país da notícia. Nesse caso devolve as duas leituras,
     para a pessoa escolher; senão, null. */
  function leituras(texto) {
    const s = String(texto == null ? '' : texto).trim();
    if (!/^[1-9]\d{0,2}[.,]\d{3}$/.test(s)) return null;
    return [Number(s.replace(/[.,]/, '')), Number(s.replace(',', '.'))];
  }

  /* Quantidade de casas: só inteiro, então ponto e vírgula só podem ser milhar. */
  function lerInteiro(texto) {
    const n = lerNumero(texto);
    return Number.isInteger(n) ? n : NaN;
  }

  /* Consumo mensal que pede uma segunda olhada (ponto ou vírgula trocados). Só avisa, não impede. */
  function foraDoComum(kwhMes) { return kwhMes < 10 || kwhMes > 5000; }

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

  /* Três algarismos com sentido: 364.999 -> 365.000. O resto seria precisão falsa. */
  function arredonda(n) {
    if (!(n > 0)) return 0;
    if (n < 100) return Math.round(n * 10) / 10;
    const p = Math.pow(10, Math.floor(Math.log10(n)) - 2);
    return Math.round(n / p) * p;
  }

  /* Respostas 'sim' | 'nao' | 'naosei'. O degrau é o mais alto com "sim". */
  function degrau(r) {
    if (r.funciona === 'sim') return 'funcionando';
    if (r.contrato === 'sim') return 'contratado';
    if (r.licenca === 'sim') return 'autorizado';
    return [r.funciona, r.contrato, r.licenca].includes('naosei') ? 'semresposta' : 'anunciado';
  }

  /* Há "não sei" num degrau acima do que foi confirmado? Então o resultado é só o mínimo. */
  function soMinimo(r) {
    const d = degrau(r);
    return (d === 'contratado' && r.funciona === 'naosei') ||
      (d === 'autorizado' && (r.funciona === 'naosei' || r.contrato === 'naosei'));
  }

  return { HORAS_MES, lerNumero, lerInteiro, leituras, casas, vezesCidade, casaDaManchete, arredonda, degrau, soMinimo, foraDoComum };
});
