"""Builds index.html, project.html and 404.html from shared parts.
Run:  python _src/build.py   (only needed if you edit the header/index here)"""
import pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent

HEAD_T = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0F2A4A">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Fraunces:ital,opsz,wght,SOFT@0,9..144,200..500,50;1,9..144,200..500,50&family=JetBrains+Mono:wght@400&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
<script>(function(){var d=document.documentElement,t=null;try{t=localStorage.getItem('sk-theme')}catch(e){}if(!t){var h=new Date().getHours();t=(h>=19||h<6)?'night':'day'}d.setAttribute('data-theme',t);d.classList.add('js')})()</script>
<title>@@TITLE@@</title>
<meta name="description" content="@@DESC@@">
<meta property="og:title" content="@@TITLE@@">
<meta property="og:description" content="@@DESC@@">
<meta property="og:image" content="assets/img/kk-built.webp">
</head>
"""

def HEADF(title, desc):
    return HEAD_T.replace("@@TITLE@@", title).replace("@@DESC@@", desc)

MARK = '<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><rect x="1" y="1" width="38" height="38"/><path d="M8 31h24M10 31V17h20v14M10 17l10-8 10 8"/><path class="acc" d="M16 31v-6a4 4 0 0 1 8 0v6"/></svg>'

def top(prefix):
    return f"""<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="brand" href="{prefix}#cover" aria-label="Shruti Karpe — home">{MARK}<span><b>Shruti Karpe</b><small>Architect · Solapur</small></span></a>
  <div class="top-right">
    <span class="sheet-now">SHEET <b>A-00 · Cover</b></span>
    <button class="toggle" type="button" aria-label="Switch to blueprint (night) mode"><i></i><b>DAY</b></button>
    <a class="cta-mini" href="{prefix}#contact">Hire me</a>
  </div>
</header>
<nav class="index" aria-label="Sheet index">
  <span class="mono">Sheet index</span>
  <a href="{prefix}#cover"><span>A-00</span>Cover</a>
  <a href="{prefix}#about"><span>A-01</span>About</a>
  <a href="{prefix}#education"><span>A-02</span>Education</a>
  <a href="{prefix}#experience"><span>A-03</span>Experience</a>
  <a href="{prefix}#projects"><span>A-04</span>Projects</a>
  <a href="{prefix}#walk"><span>W-01</span>Site walk</a>
  <a href="{prefix}#method"><span>M-01</span>Method</a>
  <a href="{prefix}#drawings"><span>A-05</span>Drawings</a>
  <a href="{prefix}#contact"><span>A-06</span>Contact</a>
  <div class="foot">
    <svg class="north" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15"/><path class="f" d="M17 4l5 15h-10z"/><path d="M17 19v11"/></svg>
    <span class="mono">Scale · NTS</span>
    <span class="mono">Rev · <span data-date></span></span>
  </div>
</nav>
"""

def tb(sheet, title, scale="NTS"):
    return f'<div class="titleblock" aria-hidden="true"><div>Project<b>Shruti Karpe · Portfolio</b></div><div>Sheet<b>{sheet}</b></div><div>Scale<b>{scale}</b></div><div>Drawn<b>SK</b></div></div>'

FOOT = """<footer class="footer">
  <span>© <span data-year></span> Shruti Karpe · Architect</span>
  <span>Drawn in AutoCAD · built on site</span>
  <a href="#top" onclick="window.scrollTo({top:0,behavior:'smooth'});return false;">Back to top ↑</a>
</footer>
"""

COVER_SVG = """<svg class="cover-draw" viewBox="0 0 560 230" aria-hidden="true">
  <path class="ln" d="M10 196H550"/>
  <path class="ln" d="M40 196V70H330V196M30 70H340"/>
  <path class="ln" d="M330 196V100H520V196M322 100H528"/>
  <path class="ln" d="M150 70V36H220V70M150 36L185 14L220 36"/>
  <path class="ln acc" d="M60 196v-34a14 14 0 0 1 28 0v34M104 196v-34a14 14 0 0 1 28 0v34M148 196v-34a14 14 0 0 1 28 0v34M192 196v-34a14 14 0 0 1 28 0v34M236 196v-34a14 14 0 0 1 28 0v34M280 196v-34a14 14 0 0 1 28 0v34"/>
  <path class="ln" d="M58 86h24v20h-24zM104 86h24v20h-24zM150 86h24v20h-24zM196 86h24v20h-24zM242 86h24v20h-24zM288 86h24v20h-24zM58 116h24v20h-24zM104 116h24v20h-24zM150 116h24v20h-24zM196 116h24v20h-24zM242 116h24v20h-24zM288 116h24v20h-24z"/>
  <circle class="ln acc" cx="425" cy="148" r="30"/><path class="ln acc" d="M395 148h60M425 118v60"/>
  <path class="ln" d="M350 112h40v22h-40zM470 112h40v22h-40z"/>
  <path class="ln" d="M40 214H520M40 208v12M330 208v12M520 208v12"/>
  <text class="t" x="185" y="226" text-anchor="middle">PRIMARY · HIGH SCHOOL</text>
  <text class="t" x="425" y="226" text-anchor="middle">KINDERGARTEN</text>
  <text class="t" x="550" y="10" text-anchor="end">ELEVATION · 1:200</text>
</svg>"""

INDEX = HEADF("Shruti Karpe — Architect, Solapur | Portfolio", "Portfolio of Shruti Karpe, architect in Solapur: institutional and residential projects from concept and working drawings to built work.") + """<body id="top">
<div class="loader" aria-hidden="true">
  <svg viewBox="0 0 300 140"><path d="M10 130H290"/><path d="M30 130V60H180V130M180 130V80H270V130"/><path class="acc" d="M45 130v-22a10 10 0 0 1 20 0v22M80 130v-22a10 10 0 0 1 20 0v22M115 130v-22a10 10 0 0 1 20 0v22"/><circle class="acc" cx="225" cy="105" r="16"/><path d="M80 60V35h50v25M80 35l25-18 25 18"/></svg>
  <span class="ltxt mono">Plotting sheets…</span><span class="count">000</span>
</div>
""" + top("") + """
<main id="main">

<!-- ============ A-00 COVER ============ -->
<section class="sheet cover" id="cover" aria-label="Cover">
  <div>
    <span class="label"><b>A-00</b> Portfolio drawing set · <span data-date></span></span>
    <h1 class="display" data-split>Shruti<br>Karpe</h1>
    <div class="role">Architect, from line to built.</div>
    <div class="dim"><span>SOLAPUR</span><i></i><span><span data-years>4+</span> YRS</span></div>
    <p class="lead rv">I design schools, homes and public buildings, and I stay with them through every working drawing until they stand on site.</p>
    """ + COVER_SVG + """
    <div class="stats">
      <div class="stat rv"><b data-years>4+</b><span>Years in practice</span></div>
      <div class="stat rv"><b>14k</b><span>sq.m campus, built</span></div>
      <div class="stat rv"><b>03</b><span>Studios</span></div>
      <div class="stat rv"><b>04</b><span>Languages</span></div>
    </div>
  </div>
  <div class="cover-frame rv">
    <a href="project.html?p=kirtishree" data-cursor="OPEN" aria-label="Open Kirtishree Kabra Vidyalaya">
      <figure class="rv-mask"><img src="assets/img/kk-built.webp" alt="Kirtishree Kabra Vidyalaya, the completed school campus in Solapur" fetchpriority="high"><span class="tag">P-01 · Built</span></figure>
    </a>
    <div class="vdim"><span>BUILT-UP 14,387 SQ.M</span></div>
    <div class="hdim"><span>|</span><i></i><span>KIRTISHREE KABRA VIDYALAYA · SOLAPUR</span><i></i><span>|</span></div>
    <span class="hand note">drawn by me → built ✓</span>
  </div>
  """ + tb("A-00", "Cover") + """
</section>

<!-- ============ A-01 ABOUT ============ -->
<section class="sheet" id="about">
  <div class="sheet-head"><div><span class="label"><b>A-01</b> About</span><h2 class="display h-l" data-split>Hello,<br>I'm <em>Shruti.</em></h2><div class="dim"><span>BRIEF</span><i></i><span>SITE</span></div></div></div>
  <div class="about">
    <div class="portrait rv">
      <figure class="rv-mask"><img src="assets/img/shruti.webp" alt="Portrait of Shruti Karpe" loading="lazy"></figure>
      <div class="cap"><span class="mono">Ar. Shruti Karpe</span><span class="mono">Solapur</span></div>
    </div>
    <div>
      <blockquote class="rv">Good architecture starts with how people will <em>use</em> a space, and only works if every line can be <em>built.</em></blockquote>
      <p class="lead rv">I'm an architect with <span data-years>4+</span> years of experience across residential, commercial, institutional and hospital projects. I enjoy the whole journey: shaping a concept, drawing every working detail, coordinating with structural and MEP consultants, and walking the site until the building is handed over.</p>
      <p class="lead rv">I'm dedicated, hardworking and always learning, and I'm looking for a team where I can keep growing and add real value.</p>
      <div class="kv">
        <div class="rv"><h4>Software</h4><ul id="soft"></ul></div>
        <div class="rv"><h4>Strengths</h4><ul id="skills"></ul></div>
        <div class="rv"><h4>Languages</h4><ul id="langs"></ul></div>
      </div>
    </div>
  </div>
  """ + tb("A-01", "About") + """
</section>

<!-- ============ A-02 EDUCATION ============ -->
<section class="sheet" id="education">
  <div class="sheet-head"><div><span class="label"><b>A-02</b> Education · section through the years</span><h2 class="display h-l" data-split>Foundations,<br><em>level by level.</em></h2><div class="dim"><span>2005</span><i></i><span>2023</span></div></div></div>
  <div class="levels" id="edu"></div>
  """ + tb("A-02", "Education") + """
</section>

<!-- ============ A-03 EXPERIENCE ============ -->
<section class="sheet" id="experience">
  <div class="sheet-head"><div><span class="label"><b>A-03</b> Experience · read from the top floor down</span><h2 class="display h-l" data-split>Three studios,<br><em>one direction.</em></h2><div class="dim"><span>JUL 2022</span><i></i><span>TODAY</span></div></div></div>
  <div class="levels" id="exp"></div>
  """ + tb("A-03", "Experience") + """
</section>

<!-- ============ A-04 PROJECTS (drawing register) ============ -->
<section class="sheet" id="projects">
  <div class="sheet-head">
    <div><span class="label"><b>A-04</b> Drawing register</span><h2 class="display h-l" data-split>Selected<br><em>projects.</em></h2><div class="dim"><span>P-01</span><i></i><span>P-04</span></div></div>
    <p class="lead rv">Open a project to see its full set: plans, sections, details, 3D views and, where it's built, the real thing.</p>
  </div>
  <table class="register">
    <thead><tr><th>No.</th><th>Project</th><th>Type</th><th>Status</th><th></th></tr></thead>
    <tbody id="regBody"></tbody>
  </table>
  <div class="reg-preview" id="regPreview" aria-hidden="true"></div>
  """ + tb("A-04", "Projects") + """
</section>

<!-- ============ W-01 SITE WALK ============ -->
<section class="sheet walk" id="walk" aria-label="Site walk through Kirtishree Kabra Vidyalaya">
  <div class="walk-sticky">
    <div class="walk-head">
      <div>
        <span class="label"><b>W-01</b> Site walk · scroll to walk →</span>
        <h2 class="display">Walk the <em>campus.</em></h2>
        <span class="now" id="walkNow">01 — ENTRANCE</span>
      </div>
      <div class="minimap">
        <div class="mm-label"><span>Kirtishree · plan</span><span id="mmRoom">—</span></div>
        <svg id="mmSvg" viewBox="0 0 200 130" role="group" aria-label="Campus minimap — click a block to jump to it"></svg>
      </div>
    </div>
    <div class="walk-track" id="walkTrack"></div>
    <div class="tape" aria-hidden="true"><div class="tape-bg"></div><div class="tape-fill"></div><div class="tape-read">0.0 m</div></div>
  </div>
  """ + tb("W-01", "Site walk") + """
</section>

<!-- ============ M-01 METHOD ============ -->
<section class="sheet" id="method">
  <div class="sheet-head"><div><span class="label"><b>M-01</b> How I work</span><h2 class="display h-l" data-split>Sketch to site,<br><em>no gaps.</em></h2><div class="dim"><span>BRIEF</span><i></i><span>HANDOVER</span></div></div></div>
  <div class="process" id="processWrap">
    <div class="process-line"><i></i></div>
    <div class="step"><div class="dot">01</div><h3>Brief</h3><p>Site visit, client needs, budget and bye-laws, turned into planning options.</p></div>
    <div class="step"><div class="dot">02</div><h3>Concept</h3><p>Plans, massing and 3D views in SketchUp, Enscape and V-Ray, refined with the client.</p></div>
    <div class="step"><div class="dot">03</div><h3>Working drawings</h3><p>Centre-line, brickwork, slab, electrical, plumbing and detail sheets in AutoCAD.</p></div>
    <div class="step"><div class="dot">04</div><h3>On site</h3><p>Coordination with RCC and MEP consultants and site supervision through to handover.</p></div>
  </div>
  """ + tb("M-01", "Method") + """
</section>

<!-- ============ A-05 DRAWING BOARD ============ -->
<section class="sheet" id="drawings">
  <div class="sheet-head">
    <div><span class="label"><b>A-05</b> The drawing board</span><h2 class="display h-l" data-split>Every sheet,<br><em>on the table.</em></h2><div class="dim"><span>PLANS</span><i></i><span>BUILT</span></div></div>
    <p class="lead rv">Filter by drawing type. Switch to <b>Blueprint</b> mode at the top and every drawing turns into a blueprint.</p>
  </div>
  <div class="filters" id="filters" role="group" aria-label="Filter drawings"></div>
  <div class="board" id="board"></div>
  """ + tb("A-05", "Drawings") + """
</section>

<!-- ============ A-06 CONTACT ============ -->
<section class="sheet contact" id="contact">
  <span class="label"><b>A-06</b> Contact</span>
  <h2 class="display contact-big" data-split>Let's build<br><em>something.</em></h2>
  <div class="contact-grid">
    <div><h4>Email</h4><a href="mailto:shruti.s.karpe@gmail.com">shruti.s.karpe@gmail.com</a></div>
    <div><h4>Phone</h4><a href="tel:+918993712058">+91 89937 12058</a></div>
    <div><h4>LinkedIn</h4><a href="https://www.linkedin.com/in/shruti-karpe-55028426b/" target="_blank" rel="noopener">shruti-karpe ↗</a></div>
    <div><h4>Based in</h4><p>Solapur, Maharashtra<br>Open to new roles</p></div>
  </div>
  <div class="cta-row">
    <a class="btn solid" href="mailto:shruti.s.karpe@gmail.com?subject=Hello%20Shruti">Send an email <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
    <a class="btn" href="https://www.linkedin.com/in/shruti-karpe-55028426b/" target="_blank" rel="noopener">LinkedIn <svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg></a>
    <a class="btn" href="tel:+918993712058">Call <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
  </div>
  """ + tb("A-06", "Contact") + """
</section>
</main>
""" + FOOT + """<script src="assets/js/sizes.js"></script>
<script src="assets/js/data.js"></script>
<script src="assets/js/main.js"></script>
<script src="assets/js/home.js"></script>
</body>
</html>
"""

PROJECT = HEADF("Project — Shruti Karpe, Architect", "Project by Shruti Karpe, architect, Solapur.") + """<body id="top">
""" + top("index.html") + """
<main id="main">
  <section class="sheet p-hero" aria-label="Project overview">
    <div class="grid">
      <div>
        <a class="arrow-link" href="index.html#projects" style="margin-bottom:22px"><svg viewBox="0 0 34 12" style="transform:scaleX(-1)"><path d="M0 6h32M27 1l5 5-5 5"/></svg> Drawing register</a><br>
        <span class="label"><b id="pNo">P-01</b> <span id="pKind">Project</span></span>
        <h1 class="display" id="pTitle" data-split>Project</h1>
        <div class="dim"><span data-pno></span><i></i><span data-pstatus></span></div>
        <p class="lead rv" id="pLede"></p>
        <dl class="spec rv" id="pSpec"></dl>
      </div>
      <div class="cover-img rv-mask"><img id="pCover" alt="" fetchpriority="high"></div>
    </div>
    <div class="titleblock" aria-hidden="true"><div>Project<b data-ptitle></b></div><div>Sheet<b data-pno></b></div><div>Status<b data-pstatus></b></div><div>Drawn<b>SK</b></div></div>
  </section>
  <section class="sheet" style="padding-block:clamp(60px,8vw,110px)">
    <div class="p-body"><span class="label">Design note</span><div id="pBody"></div></div>
  </section>
  <nav class="sheet-nav" id="sheetNav" aria-label="Sheets in this project"></nav>
  <div id="groups"></div>
  <a class="next-proj" id="nextProj" href="#" data-cursor="NEXT">
    <img id="nextImg" alt="" loading="lazy">
    <div class="in-copy"><span class="label" id="nextNo">Next project</span><h2 class="display" id="nextTitle"></h2></div>
  </a>
</main>
""" + FOOT + """<script src="assets/js/sizes.js"></script>
<script src="assets/js/data.js"></script>
<script src="assets/js/main.js"></script>
<script src="assets/js/project.js"></script>
</body>
</html>
"""

NOTFOUND = HEADF("Sheet not found — Shruti Karpe", "Page not found.") + """<body style="min-height:100vh;display:grid;place-items:center;text-align:center;padding:40px">
<div><span class="label"><b>404</b> Sheet missing from the set</span>
<h1 class="display h-l" style="margin:20px 0 30px">This sheet<br><em>isn't drawn yet.</em></h1>
<a class="btn" href="index.html">Back to the drawing set</a></div>
</body>
</html>
"""

(ROOT / "index.html").write_text(INDEX, encoding="utf-8")
(ROOT / "project.html").write_text(PROJECT, encoding="utf-8")
(ROOT / "404.html").write_text(NOTFOUND, encoding="utf-8")
print("built index.html, project.html, 404.html")
