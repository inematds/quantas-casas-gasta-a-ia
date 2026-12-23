# Playbook: construir a calculadora do zero

Da pasta vazia à calculadora no ar. Sem dependências: HTML, JavaScript puro e os testes que já vêm no Node.

## 1. Pastas

```text
quantas-casas-gasta-a-ia/
├── calculadora/
│   ├── index.html      a tela (três abas)
│   ├── conta.js        a lógica, sem tela
│   └── textos.js       textos PT/EN/ES (gerado)
├── ferramentas/
│   ├── textos.pt.json  textos (um arquivo por idioma)
│   └── monta_textos.py junta os três em calculadora/textos.js
└── tests/conta.test.js
```

## 2. A lógica (`calculadora/conta.js`)

| Função | O que faz |
|---|---|
| `lerNumero(texto, idioma)` | lê `1,5`, `1.200` e `1,200.5` conforme o idioma (sem idioma, três dígitos após o separador são milhar); devolve NaN se não for número |
| `leituras(texto)` | `1,500` → as duas leituras (1.500 e 1,5), para a pessoa escolher |
| `lerInteiro(texto)` | casas da cidade: só aceita inteiro |
| `casas(potencia, unidade, kwhMes)` | MW × 1.000 × 730 ÷ consumo; `null` com valor inválido |
| `vezesCidade(casas, casasCidade)` | quantas vezes o total de casas da cidade |
| `casaDaManchete(mw, casas)` | o consumo por casa que está por trás de "X MW = N casas" |
| `arredonda(n)` | três algarismos com sentido |
| `foraDoComum(kwhMes)` | pede para conferir ponto e vírgula |
| `degrau(respostas)` | funcionando, contratado, autorizado, anunciado ou sem resposta |
| `soMinimo(respostas)` | há "não sei" acima do degrau confirmado |

Decisões que importam:

- **O consumo é o da pessoa.** Uma média nacional esconderia que a casa das notícias costuma ser de outro país.
- **Sempre "até".** A conta supõe potência máxima o mês inteiro.
- **"Não sei" não vira conclusão.** Só um "sim" sobe degrau; com "não sei" acima dele, o resultado diz "pelo menos".
- **O que a pessoa digita entra na tela por `textContent`**, nunca como HTML.

## 3. Pedido para construir com a IA

```text
Crie uma calculadora de navegador sem dependências em calculadora/index.html, com a lógica separada em calculadora/conta.js (funciona no navegador e no Node). Três abas: (1) recebe a potência de um data center em MW ou GW e o consumo mensal da casa em kWh, e mostra "até N casas como a sua" com a conta aberta: MW × 1.000 × 730 ÷ kWh; (2) oito perguntas para marcar, que viram uma mensagem para copiar; (3) três perguntas (já funciona? tem contrato com data? o governo autorizou?) que devolvem o degrau mais alto com "sim". Escreva os testes primeiro: 100 MW com 200 kWh dá 365.000 casas; 1 GW é igual a 1.000 MW; no consumo em português, "200,000" é duzentos; na potência, "1,500" tem duas leituras e a tela pergunta qual é; zero, negativo e texto não geram resultado.
```

## 4. Testar

```bash
node --test tests/*.test.js     # esperado: pass 15, fail 0
python3 -m http.server 8000     # abra http://localhost:8000/calculadora/
```

Na tela: digite 100 MW e 200 kWh e confira "Até 365.000 casas como a sua". Apague um campo e veja o aviso.

## 5. Mudar textos

Edite `ferramentas/textos.pt.json` (e `en`, `es`) e rode `python3 ferramentas/monta_textos.py`.

## 6. Publicar

Repositório público no GitHub com Pages por Actions (`.github/workflows/pages.yml`). Cada `git push` na `main` publica
a calculadora e o guia. Não há agendamento.
