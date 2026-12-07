#!/usr/bin/env python3
"""Fail closed until the VNPCCC Core and Console localization is complete."""
import json
import re
import sys
from collections import Counter
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]
SETS = [
    ("console/src/assets/i18n", ".json"),
    ("internal/api/ui/login/static/i18n", ".yaml"),
    ("internal/static/i18n", ".yaml"),
    ("internal/notification/static/i18n", ".yaml"),
    ("apps/login/locales", ".json"),
]
LOCALES = ("vi", "zh-TW")
TOKEN = re.compile(r"\{\{\s*[^{}]+?\s*\}\}|\{[A-Za-z_][\w.-]*\}|%\[\d+\][a-zA-Z]|%[sdv]")
def load(path):
    if path.suffix == ".json":
        return json.loads(path.read_text(encoding="utf-8"))
    return yaml.load(path.read_text(encoding="utf-8"), Loader=yaml.BaseLoader)
def flatten(value, path=()):
    if isinstance(value, dict):
        return {k: v for key, item in value.items() for k, v in flatten(item, (*path, str(key))).items()}
    if isinstance(value, list):
        return {k: v for index, item in enumerate(value) for k, v in flatten(item, (*path, str(index))).items()}
    return {path: value}
def placeholders(value):
    return Counter(re.sub(r"\s+", "", m.group()) for m in TOKEN.finditer(str(value)))
failed = False
for directory, suffix in SETS:
    base = ROOT / directory
    reference = flatten(load(base / ("en" + suffix)))
    for locale in LOCALES:
        path = base / (locale + suffix)
        if not path.is_file():
            print(f"FAIL {directory}/{locale}: missing file ({len(reference)} reference keys)")
            failed = True
            continue
        candidate = flatten(load(path))
        missing = set(reference) - set(candidate)
        extra = set(candidate) - set(reference)
        empty = {key for key in reference.keys() & candidate.keys() if not str(candidate[key]).strip() and str(reference[key]).strip()}
        mismatch = {key for key in reference.keys() & candidate.keys() if placeholders(reference[key]) != placeholders(candidate[key])}
        bad = missing | empty | mismatch
        print(f"{directory}/{locale}: {len(reference) - len(bad)}/{len(reference)} keys; missing={len(missing)}, extra={len(extra)}, empty={len(empty)}, placeholder mismatch={len(mismatch)}")
        for kind, keys in (("missing", missing), ("extra", extra), ("empty", empty), ("placeholder mismatch", mismatch)):
            for key in sorted(keys)[:20]:
                print(f"  {kind}: {'.'.join(key)}")
        failed |= bool(bad or extra)
hosted_login_catalogs = load(ROOT / "internal/query/v2-default.json")
for locale in LOCALES:
    bundled = load(ROOT / "apps" / "login" / "locales" / (locale + ".json"))
    if hosted_login_catalogs.get(locale) != bundled:
        print(f"FAIL Core hosted Login V2/{locale}: catalog differs from Login V2")
        failed = True
    else:
        print(f"Core hosted Login V2/{locale}: matches the Login V2 catalog")
sys.exit(1 if failed else 0)
