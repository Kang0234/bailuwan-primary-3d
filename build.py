#!/usr/bin/env python3
"""把 src/template.html + src/style.css + src/app.js 内联成单文件 index.html。"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
template = (ROOT / "src" / "template.html").read_text(encoding="utf-8")
css = (ROOT / "src" / "style.css").read_text(encoding="utf-8")
js = (ROOT / "src" / "app.js").read_text(encoding="utf-8")

if "</script" in js.lower():
    raise SystemExit("app.js 中包含 </script，需要转义后再内联")

html = template.replace("/*__CSS__*/", css).replace("/*__JS__*/", js)
(ROOT / "index.html").write_text(html, encoding="utf-8")
print(f"index.html 已生成：{len(html):,} chars")