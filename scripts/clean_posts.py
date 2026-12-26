"""Convert generated Horizon posts to clean Markdown without raw HTML markup."""
import glob
import html
import re
import sys

DOCS = sys.argv[1] if len(sys.argv) > 1 else "docs"

LINK_RE = re.compile(r'<li>\s*<a\s+href="([^"]+)"[^>]*>(.*?)</a>\s*</li>', re.I | re.S)
ANY_A_RE = re.compile(r'<a\s+href="([^"]+)"[^>]*>(.*?)</a>', re.I | re.S)
DETAILS_RE = re.compile(r'<details>\s*<summary>(.*?)</summary>', re.I | re.S)
ANCHOR_RE = re.compile(r'^\s*<a\s+id="([^"]+)"\s*>\s*</a>\s*$', re.I)
EMPTY_TABLE_RE = re.compile(r'^\s*\|[\s|:\-]+\|\s*$')


def clean(text: str) -> str:
    text = text.replace("{% raw %}", "").replace("{% endraw %}", "")
    text = DETAILS_RE.sub(lambda m: "**" + html.unescape(m.group(1).strip()) + "**", text)
    text = text.replace("</details>", "")
    text = LINK_RE.sub(lambda m: "- [" + html.unescape(m.group(2).strip()) + "](" + m.group(1) + ")", text)
    text = ANY_A_RE.sub(lambda m: "[" + html.unescape(m.group(2).strip()) + "](" + m.group(1) + ")", text)
    text = re.sub(r'</?(?:ul|ol|li|details|summary|div|span)\b[^>]*>', "", text, flags=re.I)
    text = re.sub(r'<a\s+id="([^"]+)"\s*>\s*</a>', lambda m: '<a id="' + m.group(1) + '"></a>', text, flags=re.I)
    out = []
    pending_anchor = None
    for line in text.splitlines():
        if EMPTY_TABLE_RE.match(line):
            continue
        m = ANCHOR_RE.match(line)
        if m:
            pending_anchor = m.group(1)
            continue
        out.append(line)
        if pending_anchor and line.startswith("### "):
            out.append("{: #" + pending_anchor + "}")
            pending_anchor = None
    text = "\n".join(out)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip() + "\n"


count = 0
for path in sorted(glob.glob(f"{DOCS}/_posts/*-summary-*.md")):
    src = open(path, encoding="utf-8").read()
    dst = clean(src)
    if src != dst:
        open(path, "w", encoding="utf-8").write(dst)
        count += 1
    print("cleaned" if src != dst else "ok", path)
print("total cleaned:", count)
