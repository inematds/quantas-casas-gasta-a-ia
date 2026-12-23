#!/usr/bin/env python3
"""Monta calculadora/textos.js a partir de textos.pt.json, textos.en.json e textos.es.json (nesta pasta)."""
import json
from pathlib import Path
A = Path(__file__).resolve().parent
t = {l: json.loads((A / f"textos.{l}.json").read_text(encoding="utf-8")) for l in ("pt", "en", "es")}
(A.parent / "calculadora/textos.js").write_text(
    "/* Gerado por ferramentas/monta_textos.py. Edite ferramentas/textos.<idioma>.json. */\n"
    "(function(r,t){if(typeof module==='object'&&module.exports)module.exports=t;else r.TEXTOS=t})"
    "(typeof self!=='undefined'?self:this," + json.dumps(t, ensure_ascii=False, indent=1) + ");\n", encoding="utf-8")
print("calculadora/textos.js:", {l: len(v) for l, v in t.items()})
