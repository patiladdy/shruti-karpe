/* Home page — register, site walk, process, drawing board */
(function () {
  const P = window.PROJECTS, reduce = window.REDUCE;
  const byKey = {};
  P.forEach((p) => p.groups.forEach((g) => g.items.forEach(([k, type, cap]) => (byKey[k] = { k, type, cap, project: p.title, pid: p.id, group: g.name, code: g.code }))));

  /* ---------- profile bits ---------- */
  document.getElementById("langs").innerHTML = PROFILE.languages.map((l) => `<li>${l}</li>`).join("");
  document.getElementById("soft").innerHTML = PROFILE.software.map((l) => `<li>${l}</li>`).join("");
  document.getElementById("skills").innerHTML = PROFILE.skills.map((l) => `<li>${l}</li>`).join("");

  /* ---------- education & experience as building levels ---------- */
  document.getElementById("edu").innerHTML = EDUCATION.map((e) => `
    <div class="lv rv" data-lvl="LVL ${e.lvl}">
      <div><span class="yr">${e.years}</span></div>
      <div><h3>${e.title}</h3><p class="pl" style="margin:6px 0 0">${e.place}</p></div>
    </div>`).join("");
  document.getElementById("exp").innerHTML = EXPERIENCE.map((e, i) => `
    <div class="lv rv ${i === 0 ? "now" : ""}" data-lvl="FL ${e.lvl}">
      <div><span class="yr">${e.years}</span><span class="role">${e.role}</span></div>
      <div><h3>${e.firm}</h3><p class="pl" style="margin:6px 0 0">${e.city}</p><ul>${e.points.map((p) => `<li>${p}</li>`).join("")}</ul></div>
    </div>`).join("");

  /* ---------- A-04 drawing register ---------- */
  const reg = document.getElementById("regBody");
  const rows = P.map((p, i) => `
    <tr class="link rv" data-i="${i}" data-href="${projectURL(p.id)}" data-cursor="OPEN">
      <td class="thumb"><img src="${img(p.cover, 1)}" alt="" loading="lazy"></td>
      <td class="no">${p.no}</td>
      <td><a class="t" href="${projectURL(p.id)}">${p.title}</a></td>
      <td class="k">${p.kind}</td>
      <td class="s"><span class="${p.status === "Completed" ? "done" : ""}">${p.status}</span></td>
      <td class="go" aria-hidden="true"><svg viewBox="0 0 34 12"><path d="M0 6h32M27 1l5 5-5 5"/></svg></td>
    </tr>`);
  const q = window.PERSONAL;
  if (q) rows.push(`<tr class="soon rv"><td class="no">${q.no}</td><td><span class="t">${q.title}</span></td><td class="k">${q.kind}</td><td class="s"><span>${q.status}</span></td><td></td></tr>`);
  reg.innerHTML = rows.join("");
  reg.querySelectorAll("tr.link").forEach((tr) => tr.addEventListener("click", (e) => { if (!e.target.closest("a")) tr.querySelector("a").click(); }));
  const prev = document.getElementById("regPreview");
  prev.innerHTML = P.map((p) => `<img src="${img(p.cover, 1)}" alt="">`).join("");
  let px = 0, py = 0, cx = 0, cy = 0, run = false;
  const pv = () => { cx += (px - cx) * 0.15; cy += (py - cy) * 0.15; prev.style.left = cx + 30 + "px"; prev.style.top = cy - 120 + "px"; if (run) requestAnimationFrame(pv); };
  const table = document.querySelector(".register");
  table.addEventListener("pointerenter", (e) => { if (e.pointerType !== "mouse") return; cx = px = e.clientX; cy = py = e.clientY; run = true; pv(); });
  table.addEventListener("pointerleave", () => { prev.classList.remove("show"); run = false; });
  table.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    px = e.clientX; py = e.clientY;
    const tr = e.target.closest("tr.link");
    prev.classList.toggle("show", !!tr);
    if (tr) prev.querySelectorAll("img").forEach((im, i) => im.classList.toggle("on", i === +tr.dataset.i));
  });

  /* ---------- SITE WALK (Kirtishree) ---------- */
  const W = window.WALK;
  const track = document.getElementById("walkTrack");
  track.innerHTML = W.map((s, i) => {
    const [w, h] = size(s.views[0][0]);
    const ratio = Math.min(1.6, Math.max(0.75, w / h));
    return `
    <figure class="stop" data-i="${i}" style="width:calc(48vh * ${ratio.toFixed(3)})">
      <span class="no">${String(i + 1).padStart(2, "0")} — ${s.name.toUpperCase()}</span>
      <div class="ph" data-cursor="VIEW">
        ${s.views.map(([k, l], j) => `<img src="${img(k, 1)}" srcset="${img(k, 1)} 760w, ${img(k)} ${size(k)[0]}w" sizes="60vw" alt="${s.name}: ${l.toLowerCase()}" loading="lazy" class="${j === 0 ? "on" : ""} ${byKey[k] && byKey[k].type === "dwg" ? "dwgv" : ""}">`).join("")}
        <div class="flip" role="group" aria-label="Choose view">${s.views.map(([, l], j) => `<button type="button" class="${j === 0 ? "on" : ""}" data-j="${j}" aria-pressed="${j === 0}">${l}</button>`).join("")}</div>
      </div>
      <figcaption><b>${s.name}</b><span>${s.cap}</span></figcaption>
    </figure>`;
  }).join("");
  track.querySelectorAll(".stop").forEach((st) => {
    const s = W[+st.dataset.i];
    let cur = 0;
    const flip = (j) => {
      cur = j;
      st.querySelectorAll(".ph img").forEach((im, k) => im.classList.toggle("on", k === j));
      st.querySelectorAll(".flip button").forEach((b, k) => { b.classList.toggle("on", k === j); b.setAttribute("aria-pressed", k === j); });
    };
    st.querySelectorAll(".flip button").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); flip(+b.dataset.j); }));
    st.querySelector(".ph").addEventListener("click", () => {
      const l = s.views.map(([k, lab]) => ({ k, cap: `${s.name}: ${(byKey[k] && byKey[k].cap) || lab}`, type: (byKey[k] && byKey[k].type) || "render", project: "Kirtishree Kabra Vidyalaya" }));
      openLightbox(l, cur);
    });
  });
  // minimap: blocks clustered around the common heart
  const cells = [
    ["rect", 6, 92, 50, 22, "ENTRY"], ["rect", 6, 6, 50, 80, "MAIN"], ["rect", 62, 6, 76, 20, "ARCHES"], ["rect", 144, 6, 50, 34, "ROUND"],
    ["circle", 100, 56, 20, 0, "COURT"], ["rect", 62, 82, 76, 14, "AMPHI"], ["rect", 6, 116, 50, 10, "PORCH"], ["rect", 144, 46, 50, 80, "SPORTS"],
  ];
  const svg = document.getElementById("mmSvg");
  svg.innerHTML = cells.map((c, i) => c[0] === "circle"
    ? `<circle class="cell" data-i="${i}" cx="${c[1]}" cy="${c[2]}" r="${c[3]}"/><text x="${c[1] - 11}" y="${c[2] + 2}">${c[5]}</text>`
    : `<rect data-i="${i}" x="${c[1]}" y="${c[2]}" width="${c[3]}" height="${c[4]}"/><text x="${c[1] + 3}" y="${c[2] + 9}">${c[5]}</text>`).join("");
  const walk = document.getElementById("walk");
  const tape = walk.querySelector(".tape");
  const nowEl = document.getElementById("walkNow");
  const mmRoom = document.getElementById("mmRoom");
  const stops = [...track.querySelectorAll(".stop")];
  const isMobile = () => matchMedia("(max-width: 860px)").matches;
  let dist = 0;
  const sizeWalk = () => {
    if (isMobile()) { walk.style.height = ""; return; }
    dist = Math.max(0, track.scrollWidth - innerWidth + parseFloat(getComputedStyle(document.body).getPropertyValue("--rail") || 0));
    walk.style.height = innerHeight + dist + "px";
  };
  const setActive = (best, p) => {
    svg.querySelectorAll("[data-i]").forEach((r) => r.classList.toggle("on", +r.dataset.i === W[best].cell));
    nowEl.textContent = `${String(best + 1).padStart(2, "0")} — ${W[best].name.toUpperCase()}`;
    mmRoom.textContent = W[best].name.toUpperCase();
    tape.style.setProperty("--p", p);
    tape.querySelector(".tape-read").textContent = (p * 186).toFixed(1) + " m";
  };
  const nearest = (ref) => { let best = 0, bd = 1e9; stops.forEach((el, i) => { const d = Math.abs(el.getBoundingClientRect().left - ref); if (d < bd) { bd = d; best = i; } }); return best; };
  const onWalk = () => {
    if (isMobile()) return;
    const r = walk.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (64 - r.top) / (dist || 1)));
    track.style.transform = `translate3d(${-p * dist}px,0,0)`;
    setActive(p > 0.985 ? stops.length - 1 : nearest(track.parentElement.getBoundingClientRect().left + innerWidth * 0.12), p);
  };
  track.addEventListener("scroll", () => {
    if (!isMobile()) return;
    const max = track.scrollWidth - track.clientWidth;
    const p = max > 0 ? track.scrollLeft / max : 0;
    setActive(p > 0.98 ? stops.length - 1 : nearest(track.getBoundingClientRect().left + 10), p);
  }, { passive: true });
  svg.addEventListener("click", (e) => {
    const c = e.target.closest("[data-i]"); if (!c) return;
    const i = W.findIndex((s) => s.cell === +c.dataset.i); if (i < 0) return;
    const el = stops[i];
    if (isMobile()) { track.scrollTo({ left: el.offsetLeft - 18, behavior: reduce ? "auto" : "smooth" }); return; }
    const off = el.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft);
    const p = Math.min(1, Math.max(0, off / (dist || 1)));
    scrollTo({ top: walk.offsetTop - 64 + p * dist + 2, behavior: reduce ? "auto" : "smooth" });
  });
  addEventListener("resize", () => { sizeWalk(); onWalk(); });
  addEventListener("scroll", () => requestAnimationFrame(onWalk), { passive: true });
  addEventListener("load", () => { sizeWalk(); onWalk(); });
  sizeWalk(); onWalk(); setActive(0, 0);

  /* ---------- process line ---------- */
  const pw = document.getElementById("processWrap");
  const steps = pw.querySelectorAll(".step");
  const onProc = () => {
    const r = pw.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3)));
    pw.querySelector(".process-line").style.setProperty("--p", reduce ? 1 : p);
    steps.forEach((s, i) => s.classList.toggle("on", reduce || p >= i / steps.length + 0.05));
  };
  addEventListener("scroll", onProc, { passive: true }); onProc();

  /* ---------- A-05 drawing board ---------- */
  const CATS = [
    ["all", "All"], ["plan", "Plans"], ["section", "Sections & elevations"], ["detail", "Details"], ["services", "Structure & services"], ["render", "3D views"], ["photo", "Built"],
  ];
  const catOf = (it) => {
    if (it.type === "photo") return "photo";
    if (it.type === "render") return "render";
    const g = it.group.toLowerCase();
    if (/section|elevation/.test(g)) return "section";
    if (/detail|flooring/.test(g)) return "detail";
    if (/slab|plumbing/.test(g)) return "services";
    return "plan";
  };
  const all = Object.values(byKey).map((it, i) => ({ ...it, cat: catOf(it), sheet: `${it.code}.${String(i + 1).padStart(2, "0")}` }));
  // interleave projects so the board feels mixed
  const order = all.slice().sort((a, b) => ((a.k.length * 7 + a.cap.length * 3) % 11) - ((b.k.length * 7 + b.cap.length * 3) % 11));
  const board = document.getElementById("board");
  board.innerHTML = order.map((it, i) => {
    const [w, h] = size(it.k);
    return `<figure class="pin rv ${it.type === "dwg" ? "dwg" : ""}" data-i="${i}" data-cat="${it.cat}" data-cursor="VIEW" tabindex="0" role="button" aria-label="Open ${it.cap}">
      <div class="imgbox"><img src="${img(it.k, 1)}" width="${w}" height="${h}" alt="${it.cap}" loading="lazy" decoding="async"></div>
      <div class="cap"><b>${it.sheet}</b><span>${it.project.replace(/^Kirtishree Kabra Vidyalaya$/, "Kirtishree")}</span></div>
      <p>${it.cap}</p></figure>`;
  }).join("");
  const count = (c) => (c === "all" ? order.length : order.filter((o) => o.cat === c).length);
  const fw = document.getElementById("filters");
  fw.innerHTML = CATS.map(([c, l], i) => `<button type="button" class="${i ? "" : "on"}" data-c="${c}" aria-pressed="${!i}">${l}<sup>${count(c)}</sup></button>`).join("");
  let visible = order;
  fw.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const c = b.dataset.c;
    fw.querySelectorAll("button").forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    board.querySelectorAll(".pin").forEach((p) => { const show = c === "all" || p.dataset.cat === c; p.classList.toggle("hide", !show); if (show) p.classList.add("in"); });
    visible = order.filter((o) => c === "all" || o.cat === c);
  });
  const openPin = (pin) => { const it = order[+pin.dataset.i]; openLightbox(visible, visible.indexOf(it)); };
  board.addEventListener("click", (e) => { const p = e.target.closest(".pin"); if (p) openPin(p); });
  board.addEventListener("keydown", (e) => { const p = e.target.closest(".pin"); if (p && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openPin(p); } });

  observeReveal(document.getElementById("main"));
})();
