"""Builds every CV from data.json: a Word master for each, then a PDF made from it by Microsoft Word.

Run:  python tools/cv/build.py
Public copies (no referees)  -> PDF in assets/docs, Word in ../private/cvs/public-word
Complete copies (referees)   -> Word and PDF in ../private/cvs/complete   (never committed)
"""
import datetime, hashlib, json, os, subprocess
from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, Mm, RGBColor

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
PRIVATE = os.path.abspath(os.path.join(ROOT, "..", "private"))
NAVY, INK, GREY = RGBColor(0x16, 0x22, 0x3A), RGBColor(0x22, 0x22, 0x26), RGBColor(0x55, 0x58, 0x60)
GOLD = "B8975A"


def fmt(p, before=0, after=0, line=1.08, keep=False):
    f = p.paragraph_format
    f.space_before, f.space_after, f.line_spacing = Pt(before), Pt(after), line
    f.keep_with_next, f.widow_control = keep, True
    return p


def run(p, text, size=10.5, bold=False, color=INK):
    r = p.add_run(text)
    r.font.size, r.bold, r.font.color.rgb = Pt(size), bold, color
    return r


def link(p, text, url, size=9.5):
    rid = p.part.relate_to(url, "http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink", is_external=True)
    h = OxmlElement("w:hyperlink")
    h.set(qn("r:id"), rid)
    r = run(p, text, size, color=NAVY)
    r.underline = True
    h.append(r._r)
    p._p.append(h)


def rule(p, color=GOLD, size=8):
    borders = OxmlElement("w:pBdr")
    bottom = OxmlElement("w:bottom")
    for k, v in (("val", "single"), ("sz", str(size)), ("space", "2"), ("color", color)):
        bottom.set(qn("w:" + k), v)
    borders.append(bottom)
    p._p.get_or_add_pPr().insert(1, borders)


def heading(d, text):
    p = fmt(d.add_paragraph(style="Heading 1"), 9, 4, keep=True)
    run(p, text.upper(), 11, True, NAVY)
    rule(p)


def bullet(d, text, lead=None, size=10.5):
    p = fmt(d.add_paragraph(style="List Bullet"), 0, 1.5)
    if lead:
        run(p, lead + ": ", size, True)
    run(p, text, size)
    return p


def build(data, v, referees, path):
    me = data["person"]
    d = Document()
    st = d.styles["Normal"]
    st.font.name, st.font.size = "Calibri", Pt(10.5)
    h1 = d.styles["Heading 1"]
    h1.font.name = "Calibri"
    fonts = h1.element.rPr.rFonts
    for k in ("asciiTheme", "hAnsiTheme", "cstheme", "eastAsiaTheme"):
        fonts.attrib.pop(qn("w:" + k), None)
    s = d.sections[0]
    s.page_height, s.page_width = Mm(297), Mm(210)
    s.top_margin = s.bottom_margin = Mm(14)
    s.left_margin = s.right_margin = Mm(17)
    d.core_properties.title = f"{me['name']} - {v['title']}"
    d.core_properties.author = me["name"]

    # header: identity on the left, photograph upper right
    t = d.add_table(rows=1, cols=2)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    left, right = t.rows[0].cells
    for col, w in zip(t.columns, (Mm(141), Mm(35))):
        col.width = w
        for c in col.cells:
            c.width = w
    run(fmt(left.paragraphs[0], 0, 1), me["name"], 24, True, NAVY)
    run(fmt(left.add_paragraph(), 0, 6), v["headline"], 12, True, RGBColor(0x7D, 0x61, 0x2B))
    p = fmt(left.add_paragraph(), 0, 1)
    run(p, f"{me['location']}   |   {me['phone']}   |   ", 9.5, color=GREY)
    link(p, me["email"], "mailto:" + me["email"])
    p = fmt(left.add_paragraph(), 0, 1)
    run(p, "LinkedIn: ", 9.5, color=GREY)
    link(p, me["linkedin"].replace("https://www.", ""), me["linkedin"])
    p = fmt(left.add_paragraph(), 0, 1)
    run(p, "Portfolio: ", 9.5, color=GREY)
    link(p, me["portfolio"].replace("https://", "").rstrip("/"), me["portfolio"])
    pic = fmt(right.paragraphs[0], 0, 0, 1.0)
    pic.alignment = 2
    pic.add_run().add_picture(os.path.join(ROOT, me["photo"]), width=Mm(33))
    rule(fmt(d.add_paragraph(), 0, 0, 0.5), "16223A", 12)

    heading(d, "Professional profile")
    run(fmt(d.add_paragraph(), 0, 2), v["summary"])

    heading(d, "Selected achievements")
    for figure, label in v["highlights"]:
        p = fmt(d.add_paragraph(style="List Bullet"), 0, 1.5)
        run(p, figure + "  ", 10.5, True, NAVY)
        run(p, label)

    heading(d, "Core competencies and technical skills")
    for k, text in v["skills"]:
        bullet(d, text, k)

    def quals():
        heading(d, v.get("qualsTitle", "Education and certifications"))
        for q in v["quals"]:
            bullet(d, data["quals"][q])

    if v.get("qualsFirst"):
        quals()
    heading(d, "Employment")
    for key, keys in v["jobs"]:
        j = data["jobs"][key]
        run(fmt(d.add_paragraph(), 5, 0, keep=True), j["title"], 11, True, NAVY)
        run(fmt(d.add_paragraph(), 0, 2, keep=True), f"{j['org']}   |   {j['when']}", 9.5, color=GREY)
        for i, b in enumerate(keys):
            bp = bullet(d, j["bullets"][b])
            bp.paragraph_format.keep_with_next = i < len(keys) - 1 and len(keys) < 5
    if v["projects"]:
        heading(d, "Selected projects")
        for k, text in v["projects"]:
            bullet(d, text, k)
    if not v.get("qualsFirst"):
        quals()
    heading(d, "Languages")
    run(fmt(d.add_paragraph(), 0, 2), me["languages"])

    heading(d, "Referees")
    if referees:
        for i, r in enumerate(referees):
            run(fmt(d.add_paragraph(), 2, 0, keep=True), r["name"], 10.5, True, NAVY)
            p = fmt(d.add_paragraph(), 0, 2, keep=i < len(referees) - 1)
            run(p, f"{r['role']}   |   Tel: {r['phone']}", 10, color=GREY)
    else:
        run(fmt(d.add_paragraph(), 0, 2), "Professional referees are available on request.")

    foot = fmt(s.footer.paragraphs[0])
    foot.alignment = 2
    run(foot, f"{me['name']}  ·  {v['title']}  ·  page ", 8, color=GREY)
    field = OxmlElement("w:fldSimple")
    field.set(qn("w:instr"), "PAGE")
    foot._p.append(field)
    d.save(path)


def to_pdf(pairs):
    jobs = os.path.join(HERE, "_jobs.json")
    with open(jobs, "w", encoding="utf-8") as f:
        json.dump(pairs, f)
    ps = ("$ErrorActionPreference='Stop'; $w = New-Object -ComObject Word.Application; $w.Visible = $false; try { "
          f"$list = Get-Content -Raw -Encoding UTF8 '{jobs}' | ConvertFrom-Json; foreach ($j in $list) {{ "
          "$d = $w.Documents.Open($j[0], $false, $true); "
          "$d.ExportAsFixedFormat($j[1], 17, $false, 0, 0, 1, 1, 0, $true, $true, 1, $true); $d.Close($false) } } "
          "finally { $w.Quit() }")
    try:
        subprocess.run(["powershell", "-NoProfile", "-Command", ps], check=True)
    finally:
        os.remove(jobs)


def main():
    with open(os.path.join(HERE, "data.json"), encoding="utf-8") as f:
        data = json.load(f)
    ref_file = os.path.join(PRIVATE, "referees.json")
    referees = None
    if os.path.exists(ref_file):
        with open(ref_file, encoding="utf-8") as f:
            referees = json.load(f)
    pub_word = os.path.join(PRIVATE, "cvs", "public-word")
    full = os.path.join(PRIVATE, "cvs", "complete")
    docs = os.path.join(ROOT, "assets", "docs")
    preview = os.path.join(docs, "preview")
    for x in (pub_word, full, preview):
        os.makedirs(x, exist_ok=True)
    manifest = os.path.join(docs, "cv-list.js")
    old = {}
    if os.path.exists(manifest):
        with open(manifest, encoding="utf-8") as f:
            txt = f.read()
        old = {c["id"]: c for c in json.loads(txt[txt.index("["):txt.rindex("]") + 1])}
    today = datetime.date.today().isoformat()
    pairs, cards = [], []
    for v in data["versions"]:
        stem = f"Joseph_Omondi_Otieno_{v['file']}_CV"
        docx, pdf = os.path.join(pub_word, stem + ".docx"), os.path.join(docs, stem + ".pdf")
        build(data, v, None, docx)
        pairs.append([docx, pdf])
        if referees:
            cdocx = os.path.join(full, stem + "_Complete.docx")
            build(data, v, referees, cdocx)
            pairs.append([cdocx, cdocx[:-5] + ".pdf"])
        used = {"v": v, "p": data["person"], "j": [[data["jobs"][k], b] for k, b in v["jobs"]], "q": [data["quals"][q] for q in v["quals"]]}
        rev = hashlib.sha1(json.dumps(used, sort_keys=True).encode()).hexdigest()[:10]
        cards.append({"id": v["id"], "title": v["title"], "field": v["field"], "about": v["about"], "icon": v["icon"],
                      "pdf": f"assets/docs/{stem}.pdf", "preview": f"assets/docs/preview/{v['id']}.jpg", "rev": rev,
                      "updated": old[v["id"]]["updated"] if old.get(v["id"], {}).get("rev") == rev else today})
    to_pdf(pairs)
    with open(manifest, "w", encoding="utf-8") as f:
        f.write("/* Written by tools/cv/build.py. Do not edit. */\nwindow.CV_LIST = " + json.dumps(cards, indent=1) + ";\n")
    for c in cards:
        subprocess.run(["pdftoppm", "-f", "1", "-l", "1", "-singlefile", "-jpeg", "-r", "55",
                        os.path.join(ROOT, c["pdf"]), os.path.join(ROOT, c["preview"])[:-4]], check=True)
        # both pages, for the on-site preview viewer
        subprocess.run(["pdftoppm", "-jpeg", "-r", "110", "-jpegopt", "quality=80", os.path.join(ROOT, c["pdf"]), os.path.join(ROOT, c["preview"])[:-4] + "-page"], check=True)
    for _, pdf in pairs:
        info = subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout
        print(next(x for x in info.splitlines() if x.startswith("Pages")).split()[-1], "pages", os.path.basename(pdf))


if __name__ == "__main__":
    main()
