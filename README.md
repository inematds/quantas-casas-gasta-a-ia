# Quantas casas gasta a IA?

[![Quantas casas gasta a IA? Faça a conta com a sua luz](guia/assets/banner.jpg)](https://inematds.github.io/quantas-casas-gasta-a-ia/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

🎬 Vídeo: https://youtube.com/shorts/WPTN6v5rrcc

## O que é

Uma calculadora grátis, no navegador, para quem lê a notícia de um data center de inteligência artificial e não sabe
se o número é grande. Você digita o tamanho (em megawatts ou gigawatts) e o consumo da sua conta de luz, e ela responde
em casas como a sua. Também monta uma mensagem com perguntas para a prefeitura ou a empresa e ajuda a separar o que já
funciona do que é promessa. Precisa só da notícia e da sua conta de luz.

## 📖 Guia de uso

- **Fazer a conta agora:** https://inematds.github.io/quantas-casas-gasta-a-ia/calculadora/
- **Guia completo, sem nada técnico:** https://inematds.github.io/quantas-casas-gasta-a-ia/guia/
- **Construir do zero:** [PLAYBOOK.md](PLAYBOOK.md)

## Para analisar uma notícia inteira com a sua IA

Cole na IA que você já usa (ChatGPT, Claude, Gemini), com o texto da notícia no fim:

```text
Vou colar uma notícia sobre um data center de inteligência artificial. Use só o que está no texto; quando faltar um dado, escreva "a notícia não diz". Minha casa gasta [200] kWh por mês. Em linguagem simples: 1) ache o tamanho em MW ou GW e calcule quantas casas como a minha gastam a mesma energia, assim: MW × 1.000 × 730 ÷ o meu consumo em kWh. Mostre a conta e lembre que é o teto, com tudo ligado no máximo; 2) separe cada afirmação em quatro grupos: já funciona, encomendado com data, autorizado ou só anunciado, e diga quem afirmou; 3) escreva as três perguntas mais importantes que a notícia deixou sem resposta sobre energia, água, impostos e empregos. A notícia é esta: [cole aqui]
```

## O que ela não faz

- Não mede o consumo real de um data center: mostra o teto, com tudo ligado no máximo o mês inteiro.
- Não prevê a sua conta de luz nem diz se um projeto é bom ou ruim.
- Não pesquisa a notícia nem envia a mensagem por você.

## De onde vêm os números

| Número | Fonte (em inglês) |
|---|---|
| Data center de IA de 100 MW = 100 mil casas; o maior em construção = 20 vezes mais | [Agência Internacional de Energia, Energy and AI, 2025](https://www.iea.org/reports/energy-and-ai/executive-summary) |
| Até sete anos de espera para ligar um data center grande no norte da Virgínia | [Data Center Knowledge, agosto de 2024](https://datacenterknowledge.com/energy-power-supply/data-centers-face-seven-year-wait-for-power-hookups-in-virginia) |
| Linha de células solares por mais de 60 milhões de euros; Singulus vendeu 48,3 milhões em 2025 | [Interesting Engineering, novembro de 2026](https://interestingengineering.com/energy/spacex-singulus-hjt-solar-cell-production-line) |
| Até 1 milhão de satélites autorizados | [Via Satellite, 25/11/2026](https://www.satellitetoday.com/connectivity/2026/11/25/fcc-approves-spacexs-1-million-satellite-orbital-data-center-constellation/) |
| 100 GW no espaço = 800 GW na Terra | conta de [Elon Musk, 11/11/2026](https://teslanorth.com/2026/11/11/musk-space-solar-100gw-800gw-earth/), ainda sem prova |

Nada do plano está em órbita. O INEMA não tem ligação com essas empresas.

---

## Instalação técnica

Não precisa instalar para usar. Para rodar ou mudar na sua máquina:

```bash
git clone https://github.com/inematds/quantas-casas-gasta-a-ia.git
cd quantas-casas-gasta-a-ia
python3 -m http.server 8000      # abra http://localhost:8000/calculadora/
node --test tests/*.test.js      # 15 testes, menos de 1 segundo
```

Pré-requisitos: um navegador. Para os testes, Node 20 ou mais novo. Nenhuma dependência, nenhuma IA e nenhuma API.

### A conta

`casas = MW × 1.000 × 730 ÷ consumo mensal em kWh`

- 730 é a média de horas por mês (8.760 ÷ 12). Supõe potência máxima o tempo todo: é o teto.
- O resultado é arredondado para três algarismos. A conta aberta mostra o valor sem arredondar.
- Potência como `1,500` pode ser 1.500 ou 1,5: a tela pergunta qual é antes de mostrar o resultado. Nas casas da cidade, só vale número inteiro.
- No consumo da conta de luz, ponto e vírgula seguem o idioma: em português, `1.200` é mil e duzentos e `200,000` é duzentos; em inglês, o contrário; em espanhol, os dois valem como milhar.
- Consumo abaixo de 10 ou acima de 5.000 kWh mostra um aviso para conferir o número.
- 100 MW ÷ 100 mil casas = 730 kWh por casa. É a conta de volta sobre a comparação da agência, supondo potência máxima.

### Opções do endereço

| Parte | Efeito |
|---|---|
| `?lang=pt`, `en` ou `es` | idioma |
| `?ver=casas`, `perguntas` ou `noticia` | abre direto naquela aba |

### Arquivos

| Arquivo | O que é |
|---|---|
| `calculadora/index.html` | a tela |
| `calculadora/conta.js` | a conta e os degraus da notícia (navegador e Node) |
| `calculadora/textos.js` | textos nos três idiomas, gerado |
| `ferramentas/` | textos por idioma e o script que os junta |
| `tests/conta.test.js` | 15 testes: leitura de números, conta, cidade, arredondamento, degraus e idiomas |
| `PLAYBOOK.md` | construir do zero |
| `guia/` | o guia (GitHub Pages) em PT, `en/` e `es/` |

## O processo, do início ao fim

Quem faz: 🧠 você · ⚙️ o programa · 🤖 `claude -p` (não usado neste kit).

| # | Passo | Comando ou lugar | Quem |
|---|---|---|---|
| 1 | Achar o tamanho em MW ou GW | a notícia | 🧠 |
| 2 | Achar o consumo em kWh | a conta de luz | 🧠 |
| 3 | Calcular as casas | aba "Contar em casas" | ⚙️ |
| 4 | Separar fato de promessa | aba "Fato ou promessa" | 🧠 ⚙️ |
| 5 | Montar e mandar as perguntas | aba "Perguntas para fazer" | 🧠 ⚙️ |
| 6 | (manutenção) Mudar textos | `python3 ferramentas/monta_textos.py` | ⚙️ |
| 7 | (manutenção) Testar | `node --test tests/*.test.js` | ⚙️ |
| 8 | (manutenção) Publicar | `git push` → GitHub Pages (Actions) | ⚙️ |

## Três visões

- **Roadmap (entender):** o guia — https://inematds.github.io/quantas-casas-gasta-a-ia/guia/
- **Playbook (construir do zero):** [PLAYBOOK.md](PLAYBOOK.md)
- **Kit (usar):** este repositório.
