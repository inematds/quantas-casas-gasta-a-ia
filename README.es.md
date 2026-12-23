# ¿Cuántas casas gasta la IA?

[![¿Cuántas casas gasta la IA? Haz el cálculo con tu factura de luz](guia/assets/banner-es.jpg)](https://inematds.github.io/quantas-casas-gasta-a-ia/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

🎬 Video: https://youtube.com/shorts/WPTN6v5rrcc

## Qué es

Una calculadora gratis que funciona en el navegador. Si lees una noticia sobre un centro de datos de inteligencia artificial y no sabes
si la cifra es grande, ingresa la potencia (en megavatios o gigavatios) y el consumo de tu factura de luz. La calculadora te dice cuántas
casas como la tuya gastarían esa misma energía. También prepara un mensaje con preguntas para el municipio o la empresa y te ayuda a separar
lo que ya funciona de lo que es una promesa. Solo necesitas la noticia y tu factura de luz.

## 📖 Guía de uso

- **Haz el cálculo ahora:** https://inematds.github.io/quantas-casas-gasta-a-ia/calculadora/?lang=es
- **Guía completa, sin tecnicismos:** https://inematds.github.io/quantas-casas-gasta-a-ia/guia/es/
- **Construye desde cero:** [PLAYBOOK.md](PLAYBOOK.md) (en portugués)

## Para analizar una noticia completa con tu IA

Pega esto en la IA que ya usas (ChatGPT, Claude, Gemini) y agrega el texto de la noticia al final:

```text
Voy a pegar una noticia sobre un centro de datos de inteligencia artificial. Usa solo lo que aparece en el texto. Si falta un dato, escribe "la noticia no lo dice". Mi casa gasta [200] kWh al mes. En palabras simples: 1) encuentra la potencia en MW o GW y calcula cuántas casas como la mía gastan la misma energía, así: MW × 1.000 × 730 ÷ mi consumo en kWh. Muestra el cálculo y aclara que es el máximo, con todo encendido a plena potencia; 2) clasifica cada afirmación en uno de cuatro grupos: ya funciona, pedido con fecha, autorizado o solo anunciado, y di quién hizo cada afirmación; 3) escribe las tres preguntas más importantes que la noticia dejó sin responder sobre energía, agua, impuestos y empleos. Esta es la noticia: [pega aquí]
```

## Qué no hace

- No mide el consumo real de un centro de datos. Muestra el máximo, con todo encendido a plena potencia durante todo el mes.
- No predice tu factura de luz ni dice si un proyecto es bueno o malo.
- No investiga la noticia ni envía el mensaje por ti.

## De dónde salen las cifras

| Cifra | Fuente (en inglés) |
|---|---|
| Centro de datos de IA de 100 MW = 100 mil casas; el más grande en construcción = 20 veces más | [Agencia Internacional de Energía, Energy and AI, 2025](https://www.iea.org/reports/energy-and-ai/executive-summary) |
| Hasta siete años de espera para conectar un centro de datos grande a la red eléctrica en el norte de Virginia | [Data Center Knowledge, agosto de 2024](https://datacenterknowledge.com/energy-power-supply/data-centers-face-seven-year-wait-for-power-hookups-in-virginia) |
| Línea de producción de celdas solares por más de 60 millones de euros; Singulus vendió 48,3 millones en 2025 | [Interesting Engineering, noviembre de 2026](https://interestingengineering.com/energy/spacex-singulus-hjt-solar-cell-production-line) |
| Hasta 1 millón de satélites autorizados | [Via Satellite, 25/11/2026](https://www.satellitetoday.com/connectivity/2026/11/25/fcc-approves-spacexs-1-million-satellite-orbital-data-center-constellation/) |
| 100 GW en el espacio = 800 GW en la Tierra | cálculo de [Elon Musk, 11/11/2026](https://teslanorth.com/2026/11/11/musk-space-solar-100gw-800gw-earth/), aún sin comprobar |

Nada de lo previsto en el plan está en órbita. INEMA no tiene relación con esas empresas.

---

## Instalación técnica

No necesitas instalar nada para usar la calculadora. Para ejecutarla o modificarla en tu máquina:

```bash
git clone https://github.com/inematds/quantas-casas-gasta-a-ia.git
cd quantas-casas-gasta-a-ia
python3 -m http.server 8000      # abre http://localhost:8000/calculadora/?lang=es
node --test tests/*.test.js      # 15 pruebas, menos de 1 segundo
```

Necesitas un navegador. Para las pruebas, necesitas Node 20 o una versión más reciente. Sin dependencias, sin IA y sin API.

### El cálculo

`casas = MW × 1.000 × 730 ÷ consumo mensual en kWh`

- 730 es el promedio de horas al mes (8.760 ÷ 12). El cálculo supone que todo funciona a plena potencia todo el tiempo y da el máximo.
- El resultado se redondea a tres cifras. El cálculo detallado muestra el valor sin redondear.
- Una potencia como `1,500` puede ser 1.500 o 1,5: la pantalla pregunta cuál es antes de mostrar el resultado. En las casas de la ciudad, solo valen números enteros.
- En el consumo de la factura, el punto y la coma se interpretan según el idioma. En portugués, `1.200` es mil doscientos y `200,000` es doscientos. En inglés es al revés. En español, ambos separadores se interpretan como separadores de miles.
- Si ingresas un consumo menor de 10 o mayor de 5.000 kWh, aparece un aviso para que revises la cifra.
- 100 MW ÷ 100 mil casas = 730 kWh por casa. Es el cálculo inverso de la comparación de la agencia, suponiendo que todo funciona a plena potencia.

### Opciones de la dirección

| Parte | Efecto |
|---|---|
| `?lang=pt`, `en` o `es` | idioma |
| `?ver=casas`, `perguntas` o `noticia` | abre directamente esa pestaña |

### Archivos

| Archivo | Qué es |
|---|---|
| `calculadora/index.html` | la interfaz |
| `calculadora/conta.js` | el cálculo y la clasificación de las afirmaciones de la noticia (navegador y Node) |
| `calculadora/textos.js` | archivo generado con los textos en los tres idiomas |
| `ferramentas/` | textos por idioma y el script que los reúne |
| `tests/conta.test.js` | 15 pruebas de lectura de números, cálculo, ciudad, redondeo, clasificación e idiomas |
| `PLAYBOOK.md` | construir desde cero (en portugués) |
| `guia/` | la guía (GitHub Pages) en PT, `en/` y `es/` |

## El proceso, de principio a fin

Quién lo hace: 🧠 tú · ⚙️ el programa · 🤖 `claude -p` (no se usa en este kit).

| # | Paso | Comando o lugar | Quién |
|---|---|---|---|
| 1 | Encuentra la potencia en MW o GW | la noticia | 🧠 |
| 2 | Encuentra el consumo en kWh | la factura de luz | 🧠 |
| 3 | Calcula cuántas casas equivalen | pestaña "Contar en casas" | ⚙️ |
| 4 | Separa los hechos de las promesas | pestaña "Hecho o promesa" | 🧠 ⚙️ |
| 5 | Prepara y envía las preguntas | pestaña "Preguntas para hacer" | 🧠 ⚙️ |
| 6 | (mantenimiento) Cambia los textos | `python3 ferramentas/monta_textos.py` | ⚙️ |
| 7 | (mantenimiento) Ejecuta las pruebas | `node --test tests/*.test.js` | ⚙️ |
| 8 | (mantenimiento) Publica | `git push` → GitHub Pages (Actions) | ⚙️ |

## Tres perspectivas

- **Roadmap (entender)** · La guía en https://inematds.github.io/quantas-casas-gasta-a-ia/guia/es/
- **Playbook (construir desde cero)** · [PLAYBOOK.md](PLAYBOOK.md) (en portugués)
- **Kit (usar)** · Este repositorio.