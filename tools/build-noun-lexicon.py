#!/usr/bin/env python3
"""Builds .cache/de-nouns.tsv (word, genders, plurals) from the kaikki.org Wiktionary extract.

The extract (about 1.1 GB, CC BY-SA / GFDL) is a development-time reference only; it is not shipped.
  curl -L -o German.jsonl https://kaikki.org/dictionary/German/kaikki.org-dictionary-German.jsonl
  python3 -I tools/build-noun-lexicon.py German.jsonl
"""
import json, os, sys

G = {"masculine": "m", "feminine": "f", "neuter": "n"}
BAD = {"nonstandard", "archaic", "obsolete", "rare", "uncommon", "dated", "dialectal", "colloquial"}
src = sys.argv[1]
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".cache", "de-nouns.tsv")
os.makedirs(os.path.dirname(out), exist_ok=True)
nouns = {}
with open(src, encoding="utf-8") as f:
    for line in f:
        try:
            e = json.loads(line)
        except ValueError:
            continue
        if e.get("pos") != "noun" or e.get("lang_code") != "de":
            continue
        w = e.get("word", "")
        if not w or " " in w or not w[0].isupper():
            continue
        g, p = nouns.setdefault(w, (set(), set()))
        for s in e.get("senses", []):
            if "form-of" in s.get("tags", []):
                continue
            for t in s.get("tags", []):
                if t in G:
                    g.add(G[t])
        for h in e.get("head_templates", []):
            first = str(h.get("args", {}).get("1", "")).split(",")[0].strip()
            for ch in first:
                if ch in "mfn" and len(first) <= 3:
                    g.add(ch)
            if "plural only" in h.get("expansion", "") or first == "p":
                g.add("pl")
        for fm in e.get("forms", []):
            tags = set(fm.get("tags", []))
            if {"nominative", "plural"} <= tags and not (tags & BAD) and fm.get("form") not in ("-", ""):
                p.add(fm["form"])
with open(out, "w", encoding="utf-8") as o:
    for w in sorted(nouns):
        g, p = nouns[w]
        if g:
            o.write(f"{w}\t{','.join(sorted(g))}\t{','.join(sorted(p))}\n")
print(f"{len(nouns)} nouns -> {out}")
