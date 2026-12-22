# -*- coding: utf-8 -*-
"""Gera currículos (PDF + DOCX) a partir de resume_master.json (fonte única, PT/EN).

Uso:
  python3 build_resume.py                       -> versões padrão PT e EN (pasta ./out), até 2 páginas
  python3 build_resume.py --variant vaga.json   -> versão adaptada a uma vaga

Formato do variant (todos os campos opcionais, exceto lang):
  {"lang":"pt","slug":"empresa-cargo","title":"...","summary":"...",
   "skills":[["Rótulo","itens"],...],        # substitui/reordena habilidades
   "projects_first":["Walle","Bidding"],     # projetos exibidos primeiro
   "hide_projects":["Pixels Art"],           # só omite do PDF adaptado, nunca do master
   "gaps":[{"req":"Docker","plan":"Curso X (previsão 01/2027)"}]}  # só itens confirmados
REGRA: o variant nunca cria experiência/curso/habilidade que não exista no master."""
import os, json, sys, argparse
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.units import mm
from reportlab.platypus import CondPageBreak, SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
F = next(p for p in ("/usr/share/fonts/truetype/liberation2/", "/usr/share/fonts/truetype/liberation/") if os.path.exists(p))
for n, f in (("R", "Regular"), ("B", "Bold"), ("I", "Italic")):
    pdfmetrics.registerFont(TTFont(n, F + f"LiberationSans-{f}.ttf"))
# Mapeia <b>/<i> para as fontes registradas (senão o negrito não aparece)
pdfmetrics.registerFontFamily("R", normal="R", bold="B", italic="I", boldItalic="B")

M = json.load(open(os.path.join(HERE, "resume_master.json"), encoding="utf-8"))
ACC = HexColor("#8b0000")
base = ParagraphStyle("b", fontName="R", fontSize=8.6, leading=11.2)
def S(name, **kw): return ParagraphStyle(name, parent=base, **kw)
st = {"name": S("n", fontName="B", fontSize=20, leading=23, alignment=1),
      "ttl": S("t", fontSize=10, leading=13, alignment=1, textColor=ACC, fontName="B"),
      "ct": S("c", fontSize=8.2, leading=10.5, alignment=1),
      "h": S("h", fontName="B", fontSize=10, leading=12, textColor=ACC, spaceBefore=5),
      "row": S("r"), "rowr": S("rr", alignment=2, fontName="B"),
      "it": S("i", fontName="I", textColor=HexColor("#444444"))}
# Bullet com recuo para as linhas quebradas dos projetos em destaque
bullet = S("bl", leftIndent=8, firstLineIndent=-6)

def prepare(lang, variant=None):
    d = json.loads(json.dumps(M["langs"][lang]))   # cópia
    v = variant or {}
    for k in ("title", "summary", "skills"):
        if k in v: d[k] = v[k]
    allp = d["proj_prod"] + d["proj_study"]
    first = v.get("projects_first", [])
    hide = set(v.get("hide_projects", []))
    def order(lst): return sorted([p for p in lst if p[0] not in hide], key=lambda p: first.index(p[0]) if p[0] in first else 99)
    d["proj_prod"], d["proj_study"] = order(d["proj_prod"]), order(d["proj_study"])
    d["gaps"] = v.get("gaps", [])
    return d

def contact_line(d):
    c = M["contact"]
    return f'{d["loc"]} | {c["phone"]} | {c["email"]}<br/>{c["linkedin"]} | {c["github"]} | {c["site"]}'

def build_pdf(d, path):
    out = []; W = A4[0] - 28*mm
    def section(t):
        # Evita título de seção órfão no rodapé da página
        out.append(CondPageBreak(25*mm))
        out.append(Paragraph(t.upper(), st["h"])); out.append(HRFlowable(width="100%", thickness=0.6, color=ACC, spaceBefore=1, spaceAfter=3))
    def table(rows, cw, pad):
        t = Table(rows, colWidths=cw)
        t.setStyle(TableStyle([("VALIGN",(0,0),(-1,-1),"TOP"),("LEFTPADDING",(0,0),(-1,-1),0),("RIGHTPADDING",(0,0),(-1,-1),0),("TOPPADDING",(0,0),(-1,-1),pad),("BOTTOMPADDING",(0,0),(-1,-1),pad/2)]))
        return t
    out += [Paragraph("Lucas Muniz", st["name"]), Paragraph(d["title"], st["ttl"]), Paragraph(contact_line(d), st["ct"]), Spacer(1,3), Paragraph(d["summary"], base)]
    section(d["h"]["skills"])
    for k, v in d["skills"]: out.append(Paragraph(f"<b>{k}:</b> {v}", base))
    # Projetos em destaque (Licits, Dimax): nome, papel e bullets de impacto, antes da experiência
    if d.get("featured"):
        section(d["h"]["feat"])
        for f in d["featured"]:
            # Nome e papel à esquerda, período (quando houver) à direita, como na experiência
            head_p = Paragraph(f"<b>{f['name']}</b> <font color='#555555'>· {f['role']}</font>", st["row"])
            out.append(table([[head_p, Paragraph(f.get("dates", ""), st["rowr"])]], [W-38*mm, 38*mm], 1.5))
            for b in f["bullets"]: out.append(Paragraph(f"• {b}", bullet))
            out.append(Spacer(1, 2))
    section(d["h"]["exp"])
    for role, co, city, dates, desc in d["exp"]:
        out.append(table([[Paragraph(f"<b>{role}</b> — {co} <font color='#555555'>({city})</font>", st["row"]), Paragraph(dates, st["rowr"])]], [W-38*mm, 38*mm], 1.5))
        if desc: out.append(Paragraph(desc, base))
    section(d["h"]["edu"])
    rows = []
    for n, inst, dt in d["edu"]:
        label = f"<b>{n}</b>" + (f" — {inst}" if inst != "—" else "")
        rows.append([Paragraph(label, st["row"]), Paragraph("" if dt == "—" else dt, st["rowr"])])
    out.append(table(rows, [W-38*mm, 38*mm], 1.6))
    section(d["h"]["proj"])
    out.append(Paragraph(d["proj_intro"], st["it"]))
    for n, t in d["proj_prod"]: out.append(Paragraph(f"• <b>{n}:</b> {t}", base))
    if d["proj_study"]:
        out += [Spacer(1,2), Paragraph(d["proj_study_label"], st["it"])]
        for n, t in d["proj_study"]: out.append(Paragraph(f"• <b>{n}:</b> {t}", base))
    if d["gaps"]:
        section(d["gaps_title"])
        for g in d["gaps"]: out.append(Paragraph(f"• <b>{g['req']}:</b> {g['plan']}", base))
    section(d["h"]["other"]); out.append(Paragraph(d["other"], base))
    SimpleDocTemplate(path, pagesize=A4, leftMargin=14*mm, rightMargin=14*mm, topMargin=11*mm, bottomMargin=10*mm,
                      title="Lucas Muniz — " + d["title"], author="Lucas Muniz").build(out)

def build_docx(d, path):
    """Versão editável (Word) com o mesmo conteúdo do PDF."""
    import docx
    from docx.shared import Pt, RGBColor, Mm
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    doc = docx.Document()
    for s in doc.sections: s.left_margin = s.right_margin = Mm(14); s.top_margin = Mm(11); s.bottom_margin = Mm(10)
    nst = doc.styles["Normal"]; nst.font.name = "Arial"; nst.font.size = Pt(9)
    nst.paragraph_format.space_after = Pt(1)
    def para(text="", bold=False, size=None, color=None, center=False, italic=False):
        p = doc.add_paragraph(); r = p.add_run(text); r.bold = bold; r.italic = italic
        if size: r.font.size = Pt(size)
        if color: r.font.color.rgb = RGBColor.from_string(color)
        if center: p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        return p
    def rich(label, text):
        p = doc.add_paragraph(); p.add_run(label).bold = True; p.add_run(text); return p
    def head(t):
        p = para(t.upper(), bold=True, size=10, color="8B0000"); p.paragraph_format.space_before = Pt(6)
    c = M["contact"]
    para("Lucas Muniz", bold=True, size=20, center=True); para(d["title"], bold=True, size=10, color="8B0000", center=True)
    para(f'{d["loc"]} | {c["phone"]} | {c["email"]}', size=8.5, center=True); para(f'{c["linkedin"]} | {c["github"]} | {c["site"]}', size=8.5, center=True)
    para(d["summary"])
    head(d["h"]["skills"])
    for k, v in d["skills"]: rich(k + ": ", v)
    # Projetos em destaque (mesmo conteúdo do PDF)
    if d.get("featured"):
        head(d["h"]["feat"])
        for f in d["featured"]:
            rich(f["name"], f" · {f['role']}" + (f" | {f['dates']}" if f.get("dates") else ""))
            for b in f["bullets"]: para("• " + b)
    head(d["h"]["exp"])
    for role, co, city, dates, desc in d["exp"]:
        rich(role, f" — {co} ({city}) | {dates}")
        if desc: para(desc)
    head(d["h"]["edu"])
    for n, inst, dt in d["edu"]:
        rich(n, (f" — {inst}" if inst != "—" else "") + (f" | {dt}" if dt != "—" else ""))
    head(d["h"]["proj"]); para(d["proj_intro"], italic=True)
    for n, t in d["proj_prod"]: rich("• " + n + ": ", t)
    if d["proj_study"]:
        para(d["proj_study_label"], italic=True)
        for n, t in d["proj_study"]: rich("• " + n + ": ", t)
    if d["gaps"]:
        head(d["gaps_title"])
        for g in d["gaps"]: rich("• " + g["req"] + ": ", g["plan"])
    head(d["h"]["other"]); para(d["other"])
    doc.save(path)

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--variant"); ap.add_argument("--out", default=os.path.join(HERE, "out"))
    a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
    if a.variant:
        v = json.load(open(a.variant, encoding="utf-8")); d = prepare(v["lang"], v)
        stem = f'Currículo-{v["lang"]}-Lucas Muniz-{v.get("slug","vaga")}'
        build_pdf(d, os.path.join(a.out, stem + ".pdf")); build_docx(d, os.path.join(a.out, stem + ".docx"))
    else:
        for lang in M["langs"]:
            d = prepare(lang); stem = M["langs"][lang]["file"].replace(".pdf", "")
            build_pdf(d, os.path.join(a.out, stem + ".pdf")); build_docx(d, os.path.join(a.out, stem + ".docx"))
    print("ok")
