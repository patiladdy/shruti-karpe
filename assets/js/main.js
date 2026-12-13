/* =========================================================
   SHARED BEHAVIOUR — theme · loader · sheet index · cursor · reveals · lightbox
   Plain JavaScript, no libraries.
   ========================================================= */
(function () {
  const doc = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  window.REDUCE = reduce;
  const IMG = "assets/img/";
  window.img = (k, small) => IMG + k + (small ? "-s" : "") + ".webp";
  window.size = (k) => (window.SIZES && SIZES[k]) || [1200, 900];

  /* ---------- years of practice (from PROFILE.since) ---------- */
  if (window.PROFILE) {
    const yrs = Math.floor((Date.now() - new Date(PROFILE.since)) / (365.25 * 864e5));
    document.querySelectorAll("[data-years]").forEach((e) => (e.textContent = yrs + "+"));
  }

  /* ---------- theme: Day = paper, Night = blueprint ---------- */
  const setTheme = (t, save) => {
    doc.setAttribute("data-theme", t);
    if (save) try { localStorage.setItem("sk-theme", t); } catch (e) {}
    document.querySelectorAll(".toggle b").forEach((e) => (e.textContent = t === "night" ? "BLUEPRINT" : "DAY"));
    document.querySelectorAll(".toggle").forEach((e) => e.setAttribute("aria-label", t === "night" ? "Switch to day mode" : "Switch to blueprint (night) mode"));
  };
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".toggle")) return;
    setTheme(doc.getAttribute("data-theme") === "night" ? "day" : "night", true);
  });
  setTheme(doc.getAttribute("data-theme") || "day", false);

  /* ---------- loader (first visit per session) ---------- */
  const loader = document.querySelector(".loader");
  const finish = () => { document.body.classList.add("ready"); dispatchEvent(new Event("siteready")); };
  if (loader) {
    let seen = false; try { seen = sessionStorage.getItem("sk-seen"); } catch (e) {}
    if (seen || reduce) { loader.remove(); requestAnimationFrame(finish); }
    else {
      try { sessionStorage.setItem("sk-seen", "1"); } catch (e) {}
      const c = loader.querySelector(".count"), t0 = performance.now();
      const tick = (now) => {
        const n = Math.min(100, Math.round(((now - t0) / 2300) * 100));
        if (c) c.textContent = String(n).padStart(3, "0");
        if (n < 100) requestAnimationFrame(tick);
        else { loader.classList.add("done"); setTimeout(finish, 300); setTimeout(() => loader.remove(), 1300); }
      };
      requestAnimationFrame(tick);
    }
  } else requestAnimationFrame(finish);

  /* ---------- page curtain between pages ---------- */
  const curtain = document.createElement("div");
  curtain.className = "curtain"; document.body.appendChild(curtain);
  let trans = false; try { trans = sessionStorage.getItem("sk-trans"); sessionStorage.removeItem("sk-trans"); } catch (e) {}
  if (trans && !reduce) {
    curtain.style.transform = "translateY(0)";
    requestAnimationFrame(() => requestAnimationFrame(() => { curtain.style.transform = ""; curtain.classList.add("out"); }));
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || reduce || e.defaultPrevented) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || a.target === "_blank" || /^(mailto|tel|https?):/.test(href) || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (href.startsWith("index.html#") && /index\.html$|\/$/.test(location.pathname)) return;
    e.preventDefault();
    try { sessionStorage.setItem("sk-trans", "1"); } catch (err) {}
    curtain.classList.remove("out"); curtain.classList.add("in");
    setTimeout(() => (location.href = href), 560);
  });
  addEventListener("pageshow", (e) => { if (e.persisted) curtain.className = "curtain"; });

  /* ---------- split headings into lines ---------- */
  window.splitLines = (root = document) => root.querySelectorAll("[data-split]:not(.split-done)").forEach((el) => {
    el.classList.add("split-done");
    el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map((p, i) => `<span class="split-line"><span style="transition-delay:${i * 0.09}s">${p.trim()}</span></span>`).join("");
  });
  splitLines();

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  window.observeReveal = (root = document) => root.querySelectorAll(".rv, .rv-mask, [data-split], .dim").forEach((el) => io.observe(el));
  observeReveal();

  /* ---------- sheet index: highlight the sheet in view ---------- */
  const links = [...document.querySelectorAll(".index a[href*='#']")];
  const now = document.querySelector(".sheet-now b");
  const sheets = links.map((a) => document.getElementById(a.getAttribute("href").split("#")[1])).filter(Boolean);
  if (sheets.length) {
    const sio = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => {
        const on = a.getAttribute("href").endsWith("#" + e.target.id);
        a.classList.toggle("on", on);
        if (on) {
          if (now) now.textContent = a.querySelector("span").textContent + " · " + a.childNodes[1].textContent.trim();
          if (innerWidth <= 960) a.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce ? "auto" : "smooth" });
        }
      });
    }), { rootMargin: "-45% 0px -50% 0px" });
    sheets.forEach((s) => sio.observe(s));
  }

  /* ---------- crosshair cursor (mouse only) ---------- */
  if (fine && !reduce) {
    const xh = document.createElement("div");
    xh.className = "xh"; xh.setAttribute("aria-hidden", "true");
    xh.innerHTML = '<i class="h"></i><i class="v"></i><i class="c"><span></span></i><span class="rd"></span>';
    document.body.appendChild(xh);
    const [h, v, c] = xh.querySelectorAll("i"), lab = c.querySelector("span"), rd = xh.querySelector(".rd");
    let mx = -100, my = -100, cx = mx, cy = my;
    addEventListener("pointermove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    const loop = () => {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      h.style.transform = `translateY(${my}px)`; v.style.transform = `translateX(${mx}px)`;
      c.style.transform = `translate(${cx}px,${cy}px)`;
      rd.style.transform = `translate(${mx + 12}px,${my + 10}px)`;
      rd.textContent = `X ${String(Math.round(mx)).padStart(4, "0")}  Y ${String(Math.round(my)).padStart(4, "0")}`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener("pointerover", (e) => {
      const t = e.target.closest("[data-cursor]");
      xh.classList.toggle("lbl", !!t);
      lab.textContent = t ? t.dataset.cursor : "";
    });
    document.addEventListener("pointerleave", () => { mx = my = -100; });
  }

  /* ---------- title-block date + year ---------- */
  const d = new Date();
  document.querySelectorAll("[data-date]").forEach((e) => (e.textContent = d.toLocaleDateString("en-GB", { month: "short", year: "numeric" }).toUpperCase()));
  document.querySelectorAll("[data-year]").forEach((e) => (e.textContent = d.getFullYear()));

  /* =========================================================
     LIGHTBOX — openLightbox([{k, cap, type, project}], index)
     ========================================================= */
  const lb = document.createElement("div");
  lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Image viewer");
  lb.innerHTML = `
    <div class="lb-top"><span class="lb-count">01 / 01</span><span class="lb-proj"></span>
      <button class="lb-btn lb-close" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>
    <div class="lb-stage">
      <button class="lb-btn lb-prev" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
      <img alt="">
      <button class="lb-btn lb-next" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
    </div>
    <div class="lb-bot"><span class="lb-cap"></span><span class="mono lb-type"></span></div>`;
  document.body.appendChild(lb);
  const lbImg = lb.querySelector(".lb-stage img");
  let list = [], idx = 0, lastFocus = null;
  const show = (i) => {
    idx = (i + list.length) % list.length;
    const it = list[idx];
    lbImg.classList.add("swap");
    const pre = new Image();
    pre.onload = pre.onerror = () => { lbImg.src = img(it.k); lbImg.alt = it.cap || ""; lbImg.className = it.type === "dwg" ? "" : "photo"; };
    pre.src = img(it.k);
    lb.querySelector(".lb-count").textContent = `${String(idx + 1).padStart(2, "0")} / ${String(list.length).padStart(2, "0")}`;
    lb.querySelector(".lb-proj").textContent = it.project || "";
    lb.querySelector(".lb-cap").textContent = it.cap || "";
    lb.querySelector(".lb-type").textContent = { dwg: "Drawing", photo: "Built", render: "3D view" }[it.type] || "";
    [idx + 1, idx - 1].forEach((k) => { const n = list[(k + list.length) % list.length]; if (n) new Image().src = img(n.k); });
  };
  window.openLightbox = (l, i) => {
    list = l; lastFocus = document.activeElement;
    lb.classList.add("open"); document.body.style.overflow = "hidden";
    show(i); lb.querySelector(".lb-close").focus();
  };
  const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-prev").onclick = () => show(idx - 1);
  lb.querySelector(".lb-next").onclick = () => show(idx + 1);
  lb.querySelector(".lb-stage").addEventListener("click", (e) => { if (e.target.classList.contains("lb-stage")) close(); });
  addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(idx + 1);
    if (e.key === "ArrowLeft") show(idx - 1);
  });
  let sx = null;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    sx = null;
  });

  window.projectURL = (id) => `project.html?p=${encodeURIComponent(id)}`;
})();

/* =========================================================
   Drawing ↔ built compare slider
   ========================================================= */
window.initCompare = function (root) {
  let x = 50, target = 50, drag = false, intro = true;
  const set = (v) => root.style.setProperty("--x", v.toFixed(2) + "%");
  const pct = (cx) => { const r = root.getBoundingClientRect(); return Math.max(0, Math.min(100, ((cx - r.left) / r.width) * 100)); };
  root.addEventListener("pointerdown", (e) => { drag = true; intro = false; target = pct(e.clientX); try { root.setPointerCapture(e.pointerId); } catch (_) {} });
  root.addEventListener("pointermove", (e) => { if (drag) target = pct(e.clientX); });
  const end = () => (drag = false);
  root.addEventListener("pointerup", end); root.addEventListener("pointercancel", end);
  const btn = root.querySelector("button");
  btn && btn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); intro = false; target = Math.max(0, Math.min(100, target + (e.key === "ArrowLeft" ? -5 : 5))); }
  });
  // a gentle sweep the first time it scrolls into view
  const io = new IntersectionObserver((es) => {
    if (!es[0].isIntersecting) return; io.disconnect();
    if (window.REDUCE || !intro) return;
    const t0 = performance.now();
    const step = (n) => { if (!intro) return; const k = Math.min(1, (n - t0) / 1800); target = 50 + Math.sin(k * Math.PI * 2) * 30 * (1 - k); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }, { threshold: 0.5 });
  io.observe(root);
  const loop = () => { x += (target - x) * 0.18; set(x); requestAnimationFrame(loop); };
  set(50); loop();
};
