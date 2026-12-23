#!/usr/bin/env python3
"""Clasifica consultas de Search Console con reglas regex configurables.

Uso:
  python classify_queries.py input.csv output.csv --column query

El CSV de entrada debe contener una columna de consultas. Las reglas de ejemplo
son deliberadamente genéricas: edítalas y valida los resultados antes de usarlas.
"""
import argparse
import csv
import re
import unicodedata
from pathlib import Path

RULES = [
    ("question", re.compile(
        r"\b(qué|que|cómo|como|cuándo|cuando|dónde|donde|cuánto|cuanto|"
        r"cuál|cual|por qué|porque|quién|quien|para qué|para que)\b",
        re.IGNORECASE
    )),
    ("commercial", re.compile(
        r"\b(mejor|comparativa|opiniones|precio|precios|coste|costo|"
        r"presupuesto|alternativas)\b", re.IGNORECASE
    )),
    ("transactional", re.compile(
        r"\b(contratar|reservar|comprar|pedir cita|solicitar|llamar)\b",
        re.IGNORECASE
    )),
    ("navigational", re.compile(
        r"\b(login|iniciar sesión|iniciar sesion|teléfono|telefono|"
        r"dirección|direccion|web oficial)\b", re.IGNORECASE
    )),
]

def normalize(value):
    return unicodedata.normalize("NFC", (value or "").strip())

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("input_csv")
    parser.add_argument("output_csv")
    parser.add_argument("--column", default="query")
    args = parser.parse_args()

    src, dst = Path(args.input_csv), Path(args.output_csv)
    with src.open("r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        if not reader.fieldnames or args.column not in reader.fieldnames:
            raise SystemExit(f"No existe la columna '{args.column}'. Columnas: {reader.fieldnames}")
        rows = list(reader)
        fields = list(reader.fieldnames) + ["regex_labels", "regex_rules_matched"]

    for row in rows:
        query = normalize(row.get(args.column, ""))
        matched = [name for name, pattern in RULES if pattern.search(query)]
        row["regex_labels"] = ";".join(matched) if matched else "unclassified"
        row["regex_rules_matched"] = ";".join(matched)

    with dst.open("w", encoding="utf-8-sig", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(rows)

    print(f"Procesadas {len(rows)} filas. Resultado: {dst}")

if __name__ == "__main__":
    main()
