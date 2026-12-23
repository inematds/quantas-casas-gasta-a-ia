# AI power, counted in homes

[![AI power, counted in homes. Do the math with your electricity bill.](guia/assets/banner-en.jpg)](https://inematds.github.io/quantas-casas-gasta-a-ia/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

🎬 Video: https://youtube.com/shorts/WPTN6v5rrcc

## What it is

A free browser calculator for anyone who reads a news story about an AI data center and wonders how big the number is. Enter the data center’s power rating in megawatts or gigawatts and the electricity use on your bill. The calculator tells you how many homes like yours would use the same amount of electricity. It also drafts a message with questions for your local government or the company and helps you tell what’s already running from what’s still a promise. All you need is the news story and your electricity bill.

## 📖 User guide

- **Do the math now:** https://inematds.github.io/quantas-casas-gasta-a-ia/calculadora/?lang=en
- **Read the full guide in plain language:** https://inematds.github.io/quantas-casas-gasta-a-ia/guia/en/
- **Build it from scratch:** [PLAYBOOK.md](PLAYBOOK.md) (in Portuguese)

## Use your AI to analyze a full news story

Paste this into the AI you already use (ChatGPT, Claude, Gemini), with the news story at the end:

```text
I’m going to paste a news story about an AI data center. Use only what’s in the story. If a detail is missing, write “the story doesn’t say.” My home uses [200] kWh per month. Use plain language. 1) Find the power rating in MW or GW, convert it to MW if needed, and calculate how many homes like mine use the same amount of electricity: MW × 1,000 × 730 ÷ my monthly use in kWh. Show the math and explain that this is the upper limit, with everything running at full power. 2) Put each claim into one of four groups: already running, ordered with a date, approved, or only announced. Say who made each claim. 3) Write the three most important questions the story leaves unanswered about electricity, water, taxes, and jobs. Here’s the story: [paste here]
```

## What it doesn’t do

- It doesn’t measure a data center’s actual electricity use. It shows the upper limit, with everything running at full power for the entire month.
- It doesn’t predict your electricity bill or tell you whether a project is good or bad.
- It doesn’t research the story or send the message for you.

## Where the numbers come from

| Number | Source (in English) |
|---|---|
| A 100 MW AI data center = 100,000 homes. The largest one under construction = 20 times as many. | [International Energy Agency, Energy and AI, 2025](https://www.iea.org/reports/energy-and-ai/executive-summary) |
| Up to seven years to connect a large data center to the power grid in Northern Virginia | [Data Center Knowledge, August 2024](https://datacenterknowledge.com/energy-power-supply/data-centers-face-seven-year-wait-for-power-hookups-in-virginia) |
| A solar cell production line costing more than €60 million. Singulus had €48.3 million in sales in 2025. | [Interesting Engineering, November 2026](https://interestingengineering.com/energy/spacex-singulus-hjt-solar-cell-production-line) |
| Up to 1 million satellites approved | [Via Satellite, November 25, 2026](https://www.satellitetoday.com/connectivity/2026/11/25/fcc-approves-spacexs-1-million-satellite-orbital-data-center-constellation/) |
| 100 GW in space = 800 GW on Earth | An estimate by [Elon Musk, November 11, 2026](https://teslanorth.com/2026/11/11/musk-space-solar-100gw-800gw-earth/), still unproven |

Nothing from the plan is in orbit. INEMA has no ties to these companies.

---

## Local setup

You can use the calculator without installing anything. To run or edit it on your machine:

```bash
git clone https://github.com/inematds/quantas-casas-gasta-a-ia.git
cd quantas-casas-gasta-a-ia
python3 -m http.server 8000      # open http://localhost:8000/calculadora/?lang=en
node --test tests/*.test.js      # 15 tests, less than 1 second
```

You need a browser. Running the tests requires Node 20 or later. There are no dependencies, AI tools, or APIs.

### The math

`homes = MW × 1,000 × 730 ÷ monthly electricity use in kWh`

- 730 is the average number of hours in a month (8,760 ÷ 12). The estimate assumes full power the whole time, so it shows the upper limit.
- The result is rounded to three significant digits. The calculation details show the unrounded value.
- A power rating like `1,500` can mean 1,500 or 1.5, so the screen asks which one before showing the result. For the homes in your city, only whole numbers are accepted.
- For the usage on your bill, periods and commas follow the selected language. In Portuguese, `1.200` means one thousand two hundred and `200,000` means two hundred. English reverses the separators. In Spanish, either separator is accepted for thousands.
- If you enter less than 10 or more than 5,000 kWh, the calculator asks you to check the number.
- 100 MW ÷ 100,000 homes works out to 730 kWh per home per month. This works backward from the agency’s comparison, assuming full power.

### URL options

| Part | Effect |
|---|---|
| `?lang=pt`, `en`, or `es` | Sets the language |
| `?ver=casas`, `perguntas`, or `noticia` | Opens that tab directly |

### Files

| File | What it does |
|---|---|
| `calculadora/index.html` | Calculator interface |
| `calculadora/conta.js` | Calculation and claim categories (browser and Node) |
| `calculadora/textos.js` | Generated text in all three languages |
| `ferramentas/` | Text for each language and the script that combines it |
| `tests/conta.test.js` | 15 tests covering number parsing, the calculation, city input, rounding, claim categories, and languages |
| `PLAYBOOK.md` | How to build it from scratch (in Portuguese) |
| `guia/` | The guide (GitHub Pages) in Portuguese, English (`en/`), and Spanish (`es/`) |

## The process from start to finish

Who does it: 🧠 You · ⚙️ The program · 🤖 `claude -p` (unused in this kit).

| # | Step | Command or where to go | Who |
|---|---|---|---|
| 1 | Find the power rating in MW or GW | The news story | 🧠 |
| 2 | Find your electricity use in kWh | Your electricity bill | 🧠 |
| 3 | Calculate the number of homes | “Count in homes” tab | ⚙️ |
| 4 | Tell fact from promise | “Fact or promise” tab | 🧠 ⚙️ |
| 5 | Draft and send the questions | “Questions to ask” tab | 🧠 ⚙️ |
| 6 | Edit the text (maintenance) | `python3 ferramentas/monta_textos.py` | ⚙️ |
| 7 | Run the tests (maintenance) | `node --test tests/*.test.js` | ⚙️ |
| 8 | Publish (maintenance) | `git push` → GitHub Pages (Actions) | ⚙️ |

## Three ways to get started

- **Roadmap (understand it):** The guide — https://inematds.github.io/quantas-casas-gasta-a-ia/guia/en/
- **Playbook (build it from scratch):** [PLAYBOOK.md](PLAYBOOK.md) (in Portuguese)
- **Kit (use it):** This repository.