#!/usr/bin/env python3
"""把 src/template.html + src/style.css + src/app.js 内联成单文件 index.html，
并把 assets/ 下的小图以 data URI 内嵌（字标、校徽、中学部建模材料图）。"""
import base64
import mimetypes
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
template = (ROOT / "src" / "template.html").read_text(encoding="utf-8")
css = (ROOT / "src" / "style.css").read_text(encoding="utf-8")
js = (ROOT / "src" / "app.js").read_text(encoding="utf-8")

if "</script" in js.lower():
    raise SystemExit("app.js 中包含 </script，需要转义后再内联")

html = template.replace("/*__CSS__*/", css).replace("/*__JS__*/", js)


def asset_uri(name: str) -> str:
    p = ROOT / "assets" / name
    if not p.exists():
        raise SystemExit(f"缺少素材：{p}")
    mime = mimetypes.guess_type(name)[0] or "application/octet-stream"
    return f"data:{mime};base64," + base64.b64encode(p.read_bytes()).decode("ascii")


def repl(m):
    return asset_uri(m.group(1))


html = re.sub(r"__ASSET:([A-Za-z0-9_.-]+)__", repl, html)
(ROOT / "index.html").write_text(html, encoding="utf-8")
print(f"index.html 已生成：{len(html):,} chars")
