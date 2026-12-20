#!/usr/bin/env python3
"""把 src/template.html + src/style.css 打包后的 app.bundle.js 内联成单文件 index.html，
并把 assets/ 下的小图以 data URI 内嵌（字标、校徽、中学部建模材料图）。"""
import base64
import mimetypes
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
template = (ROOT / "src" / "template.html").read_text(encoding="utf-8")
css = (ROOT / "src" / "style.css").read_text(encoding="utf-8")
import shutil
import subprocess
import tempfile

CACHE = ROOT / "src" / "app.bundle.js"


def bundle_js() -> str:
    """用 esbuild 把 app.js + three + OrbitControls 打成一个自包含脚本；离线时退回缓存。"""
    with tempfile.TemporaryDirectory() as td:
        td = Path(td)
        shutil.copy(ROOT / "src" / "app.js", td / "app.js")
        (td / "vendor").mkdir()
        shutil.copy(ROOT / "vendor" / "OrbitControls.js", td / "vendor" / "OrbitControls.js")
        shutil.copy(ROOT / "vendor" / "three.module.min.js", td / "vendor" / "three.module.min.js")
        out = td / "app.bundle.js"
        try:
            subprocess.run(
                ["npx", "--yes", "esbuild@0.24.0", str(td / "app.js"), "--bundle", "--minify",
                 "--format=esm", "--target=es2020", f"--alias:three={td / 'vendor' / 'three.module.min.js'}",
                 f"--outfile={out}", "--log-level=error"],
                check=True, timeout=240,
            )
        except Exception as exc:  # noqa: BLE001
            if CACHE.exists():
                print(f"esbuild 不可用（{exc}），使用缓存 src/app.bundle.js")
                return CACHE.read_text(encoding="utf-8")
            raise SystemExit(f"esbuild 打包失败且没有缓存：{exc}")
        data = out.read_text(encoding="utf-8")
        CACHE.write_text(data, encoding="utf-8")
        return data


js = bundle_js()
if "</script" in js.lower():
    raise SystemExit("打包脚本中包含 </script，需要转义后再内联")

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
