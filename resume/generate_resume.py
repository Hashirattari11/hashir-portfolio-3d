# resume/generate_resume.py
# Editable source for Hashir's Mobile / Flutter-track resume.
# Run:  python resume/generate_resume.py
# Output: public/resume/Hashir_Mobile_Developer_Resume.pdf
#
# TRUTH RULES (verified 12 Dec 2026):
#  - Flutter / Dart: no production code found on this machine -> listed under
#    "Learning" only. Do not move them into the mobile stack until real
#    Flutter projects exist.
#  - Firebase: not found in any project -> not listed.
#  - No Play Store / App Store / APK links -> none are printed.
#  - Tevrox mobile app is React Native + Expo (apps/mobile/package.json).
#  - FounderHub is a web platform (founderhub.site) with no verified mobile build.

from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor, black
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

OUT = "public/resume/Hashir_Mobile_Developer_Resume.pdf"

INK = HexColor("#111111")
MUTED = HexColor("#444444")
RULE = HexColor("#999999")

PAGE_W, PAGE_H = A4
MARGIN = 13 * mm

name_style = ParagraphStyle(
    "name", fontName="Helvetica-Bold", fontSize=17, leading=20,
    textColor=INK, spaceAfter=2,
)
headline_style = ParagraphStyle(
    "headline", fontName="Helvetica-Bold", fontSize=9.6, leading=12,
    textColor=INK, spaceAfter=2,
)
contact_style = ParagraphStyle(
    "contact", fontName="Helvetica", fontSize=8.4, leading=10.5,
    textColor=MUTED, spaceAfter=0,
)
section_style = ParagraphStyle(
    "section", fontName="Helvetica-Bold", fontSize=9.6, leading=12,
    textColor=INK, spaceBefore=6, spaceAfter=2,
)
body_style = ParagraphStyle(
    "body", fontName="Helvetica", fontSize=8.6, leading=11.2,
    textColor=INK, spaceAfter=1.5,
)
job_style = ParagraphStyle(
    "job", fontName="Helvetica-Bold", fontSize=9.2, leading=11.5,
    textColor=INK, spaceBefore=2, spaceAfter=0,
)
sub_style = ParagraphStyle(
    "sub", fontName="Helvetica-Oblique", fontSize=8.4, leading=10.5,
    textColor=MUTED, spaceAfter=1.5,
)
bullet_style = ParagraphStyle(
    "bullet", fontName="Helvetica", fontSize=8.5, leading=10.8,
    textColor=INK, leftIndent=9, bulletIndent=1, spaceAfter=1,
)
proj_style = ParagraphStyle(
    "proj", fontName="Helvetica-Bold", fontSize=8.8, leading=11,
    textColor=INK, spaceBefore=1.5, spaceAfter=0,
)
proj_tech_style = ParagraphStyle(
    "projtech", fontName="Helvetica-Oblique", fontSize=8.2, leading=10.2,
    textColor=MUTED, spaceAfter=0.5,
)


def link(href, text):
    return f'<link href="{href}" color="#111111">{text}</link>'


def section(title):
    t = Table(
        [[Paragraph(title, section_style)]],
        colWidths=[PAGE_W - 2 * MARGIN],
    )
    t.setStyle(TableStyle([
        ("LINEBELOW", (0, 0), (-1, -1), 0.6, RULE),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 1),
    ]))
    return [Spacer(1, 5), t, Spacer(1, 2)]


def bullet(text):
    return Paragraph(text, bullet_style, bulletText="•")


def build():
    story = []

    # ---------- Header ----------
    story.append(Paragraph("MUHAMMAD HASHIR ATTARI", name_style))
    story.append(Paragraph(
        "Mobile Application Developer  |  AI &amp; Full-Stack Developer",
        headline_style,
    ))
    story.append(Paragraph(
        "Karachi, Pakistan &nbsp;|&nbsp; +92 323 3638817 &nbsp;|&nbsp; "
        + link("mailto:hashirattari73@gmail.com", "hashirattari73@gmail.com"),
        contact_style,
    ))
    story.append(Paragraph(
        "Portfolio: "
        + link("https://hashir-portfolio-3d.vercel.app", "hashir-portfolio-3d.vercel.app")
        + " &nbsp;|&nbsp; GitHub: "
        + link("https://github.com/Hashirattari11", "github.com/Hashirattari11"),
        contact_style,
    ))

    # ---------- Summary ----------
    story += section("PROFESSIONAL SUMMARY")
    story.append(Paragraph(
        "Mobile and AI application developer building cross-platform mobile apps with "
        "React Native (Expo) and Supabase, and AI-powered full-stack products with Python, "
        "FastAPI and Next.js. Delivered the Tevrox skincare mobile app and the FounderHub "
        "startup collaboration platform. Comfortable across the stack: mobile UI, REST API "
        "integration, authentication, PostgreSQL data modelling and LLM integration.",
        body_style,
    ))

    # ---------- Skills ----------
    story += section("TECHNICAL SKILLS")
    skills = [
        ("Mobile", "React Native, Expo, Expo Router, Mobile UI Development, EAS Build"),
        ("Frontend", "React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS"),
        ("Backend &amp; APIs", "FastAPI, Django, Node.js, REST API Integration, Authentication, JSON"),
        ("Databases", "Supabase, PostgreSQL, ChromaDB"),
        ("AI &amp; LLM", "LLM Integration, Gemini API, OpenAI API, LangChain, RAG, Prompt Engineering, AI Agents, NLP"),
        ("ML &amp; Data", "Python, TensorFlow, Keras, Scikit-learn, Pandas, NumPy"),
        ("Tools &amp; DevOps", "Git, GitHub, GitHub Actions, Docker, AWS EC2, Vercel"),
        ("Learning", "Flutter, Dart (no production Flutter projects yet)"),
    ]
    for label, items in skills:
        story.append(Paragraph(f"<b>{label}:</b> {items}", body_style))

    # ---------- Experience ----------
    story += section("PROFESSIONAL EXPERIENCE")
    story.append(Paragraph("Founder &amp; AI Engineer — Hashir.ai Agency", job_style))
    story.append(Paragraph("Karachi, Pakistan &nbsp;|&nbsp; 2024 – Present", sub_style))
    for b in [
        "Built the Tevrox mobile app (React Native, Expo, Supabase): camera and gallery image capture, secure session storage, authentication, and API-driven skin analysis, routines, product information and comparison.",
        "Built FounderHub, a startup collaboration platform (React, FastAPI, Supabase/PostgreSQL) with Google OAuth, role-based access, messaging, meetings, notifications, startup management and an admin dashboard.",
        "Developed AI Health Doctor (Python, FastAPI, GPT-4, LangChain, ChromaDB) and validated it across 200+ self-created conversations.",
        "Created SONIC, a voice assistant (Whisper speech recognition, LLM responses, text-to-speech), and a stock-market dashboard (Pandas, Plotly, Docker, GitHub Actions).",
    ]:
        story.append(bullet(b))

    # ---------- Projects ----------
    story += section("FEATURED MOBILE &amp; FULL-STACK PROJECTS")
    projects = [
        (
            "Tevrox — AI Skincare Platform &amp; Mobile App",
            "tevrox.store",
            "https://tevrox.store",
            "React Native, Expo, Supabase, PostgreSQL, Gemini API, Next.js",
            "Cross-platform mobile app for AI-assisted skin analysis, personalised morning/evening routines, ingredient and product information, and product comparison. Supabase authentication and PostgreSQL, served through a REST API; web platform at tevrox.store.",
        ),
        (
            "FounderHub — Startup Collaboration Platform",
            "founderhub.site",
            "https://founderhub.site",
            "React, Vite, FastAPI, Supabase, PostgreSQL",
            "Startup and team management, messaging, meetings, notifications, role-based access and an admin dashboard for founders and collaborators. Delivered as a responsive web platform; no public mobile store build is claimed.",
        ),
        (
            "Breaklytix — API Change Impact Platform",
            "breaklytix.site",
            "https://breaklytix.site",
            "React/Next.js, Python, GitHub integration",
            "Identifies API breaking changes and the areas of connected code repositories that may be affected before teams ship.",
        ),
    ]
    for title, label, href, tech, desc in projects:
        story.append(Paragraph(
            f"{title} &nbsp;|&nbsp; {link(href, label)}", proj_style
        ))
        story.append(Paragraph(tech, proj_tech_style))
        story.append(Paragraph(desc, body_style))

    story.append(Paragraph(
        "<b>AI Health Doctor</b> — Python, FastAPI, GPT-4, LangChain, ChromaDB, AWS",
        proj_style,
    ))
    story.append(Paragraph(
        "<b>Stock Market Dashboard</b> — Python, Pandas, NumPy, Plotly, REST APIs, Docker, GitHub Actions",
        proj_style,
    ))
    story.append(Paragraph(
        "<b>SONIC Voice Assistant</b> — Python, Whisper, GPT-4, pyttsx3",
        proj_style,
    ))

    # ---------- Education ----------
    story += section("EDUCATION")
    story.append(Paragraph(
        "Intermediate (Computer Science), 1st Year — In Progress (2026), expected 2028",
        body_style,
    ))
    story.append(Paragraph("Matriculation — Completed 2025", body_style))

    # ---------- Interests ----------
    story += section("AREAS OF INTEREST")
    story.append(Paragraph(
        "Mobile App Development · AI Agents · RAG Systems · Computer Vision · NLP",
        body_style,
    ))

    doc = BaseDocTemplate(
        OUT,
        pagesize=A4,
        leftMargin=MARGIN,
        rightMargin=MARGIN,
        topMargin=MARGIN,
        bottomMargin=MARGIN,
        title="Muhammad Hashir Attari - Mobile Application Developer Resume",
        author="Muhammad Hashir Attari",
        subject="Mobile Application Developer | AI & Full-Stack Developer",
    )
    frame = Frame(
        MARGIN, MARGIN, PAGE_W - 2 * MARGIN, PAGE_H - 2 * MARGIN,
        id="main", leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0,
    )
    doc.addPageTemplates([PageTemplate(id="page", frames=[frame])])
    doc.build(story)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    build()
