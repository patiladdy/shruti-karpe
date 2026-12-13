/* Project page — built from data.js */
(function () {
  const P = window.PROJECTS;
  const id = new URLSearchParams(location.search).get("p") || P[0].id;
  const pi = Math.max(0, P.findIndex((p) => p.id === id));
  const p = P[pi];
  const $ = (s) => document.getElementById(s);
  document.title = `${p.title} — Shruti Karpe, Architect`;
  document.querySelector('meta[name="description"]').content = p.lede;

  /* hero */
  $("pNo").textContent = p.no;
  $("pKind").textContent = p.kind;
  const words = p.title.split(" ");
  const last = words.pop();
  $("pTitle").innerHTML = (words.length ? words.join(" ") + "<br>" : "") + `<em>${last}</em>`;
  $("pTitle").classList.remove("split-done");
  splitLines(document);
  $("pLede").textContent = p.lede;
  const cover = $("pCover");
  cover.src = img(p.cover); cover.alt = `${p.title}, cover view`;
  $("pSpec").innerHTML = p.spec.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  $("pBody").innerHTML = p.body.map((t) => `<p class="rv">${t}</p>`).join("");
  document.querySelectorAll("[data-pno]").forEach((e) => (e.textContent = p.no));
  document.querySelectorAll("[data-ptitle]").forEach((e) => (e.textContent = p.title));
  document.querySelectorAll("[data-pstatus]").forEach((e) => (e.textContent = p.status));

  /* flat list for the lightbox */
  const all = [];
  p.groups.forEach((g) => g.items.forEach(([k, type, cap]) => all.push({ k, type, cap, project: `${p.title} · ${g.code} ${g.name}` })));

  /* compare section (drawing ↔ built) */
  const nav = [];
  let html = "";
  if (p.compare && p.compare.length) {
    nav.push(["s-compare", "L-00", "Line to built"]);
    html += `<section class="grp" id="s-compare">
      <div class="grp-head"><h2 class="display" data-split>Line to <em>built.</em></h2><span class="mono">L-00 · ${p.compare.length} pairs</span>
      <p class="note">Drag across each image to compare Shruti's drawing with the finished result.</p></div>
      <div class="compare-wrap">${p.compare.map((c) => `
        <div class="rv">
          <div class="cmp" data-cursor="DRAG">
            <div class="lay a dwg"><img src="${img(c.a)}" alt="${c.title}: drawing" loading="lazy"></div>
            <div class="lay b"><img src="${img(c.b)}" alt="${c.title}: ${(c.bl || "built").toLowerCase()}" loading="lazy"></div>
            <span class="tg l">Drawing</span><span class="tg r">${c.bl || "Built"}</span>
            <div class="bar"><button type="button" aria-label="Compare drawing and ${(c.bl || "built").toLowerCase()} for ${c.title}. Use the left and right arrow keys.">DRAG</button></div>
          </div>
          <div class="cmp-cap"><b>${c.title}</b><span class="mono">Drawing / ${c.bl || "Built"}</span></div>
        </div>`).join("")}</div></section>`;
  }

  /* groups → galleries with a simple editorial rhythm */
  let n = 0;
  html += p.groups.map((g, gi) => {
    const gid = "s-" + g.code.toLowerCase();
    nav.push([gid, g.code, g.name]);
    const figs = g.items.map(([k, type, cap], i) => {
      const [w, h] = size(k), land = w / h > 1.15, idx = all.findIndex((a) => a.k === k);
      let cls = "";
      if (g.items.length === 1 || (land && w / h > 1.9)) cls = "full";
      else if (!land && g.items.length >= 3) cls = "third";
      else if (g.items.length === 3 && land) cls = i === 0 ? "full" : "";
      n++;
      return `<figure class="${cls} rv ${type === "dwg" ? "dwg" : ""}" data-gi="${idx}" data-cursor="VIEW" tabindex="0" role="button" aria-label="Open ${cap}">
        <div class="imgbox"><img src="${img(k, 1)}" srcset="${img(k, 1)} 760w, ${img(k)} ${w}w" sizes="${cls === "full" ? "90vw" : "45vw"}" width="${w}" height="${h}" alt="${cap}" loading="lazy" decoding="async"></div>
        <figcaption><span class="mono">${g.code}.${String(i + 1).padStart(2, "0")}</span><span>${cap}</span></figcaption></figure>`;
    }).join("");
    return `<section class="grp" id="${gid}">
      <div class="grp-head"><h2 class="display" data-split>${g.name}</h2><span class="mono">${g.code} · ${String(gi + 1).padStart(2, "0")} / ${String(p.groups.length).padStart(2, "0")}</span><p class="note">${g.note}</p></div>
      <div class="gal">${figs}</div></section>`;
  }).join("");
  $("groups").innerHTML = html;
  $("sheetNav").innerHTML = nav.map(([gid, code, name]) => `<a href="#${gid}"><span>${code}</span>${name}</a>`).join("");
  splitLines($("groups"));
  document.querySelectorAll(".cmp").forEach(initCompare);

  const openFig = (f) => openLightbox(all, +f.dataset.gi);
  $("groups").addEventListener("click", (e) => { const f = e.target.closest(".gal figure"); if (f) openFig(f); });
  $("groups").addEventListener("keydown", (e) => { const f = e.target.closest(".gal figure"); if (f && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openFig(f); } });

  /* active chip in the sticky sheet nav */
  const links = [...$("sheetNav").querySelectorAll("a")];
  const sio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((l) => { const on = l.getAttribute("href") === "#" + e.target.id; l.classList.toggle("on", on); if (on) l.scrollIntoView({ block: "nearest", inline: "center" }); });
  }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll(".grp").forEach((s) => sio.observe(s));

  /* next project */
  const nx = P[(pi + 1) % P.length];
  $("nextProj").href = projectURL(nx.id);
  $("nextImg").src = img(nx.cover);
  $("nextTitle").textContent = nx.title;
  $("nextNo").textContent = `Next · ${nx.no}`;

  document.querySelectorAll(".sheet-now b").forEach((e) => (e.textContent = p.no + " · " + p.title));
  /* sheet index: highlight Projects */
  document.querySelectorAll('.index a[href$="#projects"]').forEach((a) => a.classList.add("on"));
  observeReveal(document.getElementById("main"));
  if (document.body.classList.contains("ready")) $("pTitle").classList.add("in");
  addEventListener("siteready", () => $("pTitle").classList.add("in"));
})();
