/* SMS WALA — premium motion layer: animated backgrounds + interactions.
   Everything here is decoration; the site works fully without it. */
(function () {
  "use strict";
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const mobile = innerWidth < 760;

  /* ---------- 1. Message network canvas (hero + page heroes) ---------- */
  function network(host) {
    const cv = document.createElement("canvas");
    cv.className = "fx-net";
    host.prepend(cv);
    const ctx = cv.getContext("2d");
    const dpr = Math.min(devicePixelRatio || 1, 2);
    let W = 0, H = 0, nodes = [], packets = [], rings = [], running = false, raf = 0, last = 0, spawnT = 0;
    const mouse = { x: -999, y: -999 };
    const cs = getComputedStyle(document.documentElement);
    const RED = cs.getPropertyValue("--brand-rgb").trim() || "165,30,34", HOT = cs.getPropertyValue("--brand2-rgb").trim() || "224,58,47";
    const dense = host.classList.contains("hero");

    function resize() {
      const r = host.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(mobile ? 34 : 78, (W * H) / (mobile ? 9000 : 15000)) * (dense ? 1 : 0.7));
      nodes = Array.from({ length: n }, (_, i) => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
        r: i % 7 === 0 ? 3.2 : 1.6 + Math.random() * 1.2, hub: i % 7 === 0, glow: 0,
      }));
    }
    const D = () => (mobile ? 120 : 150);

    function spawn(from, to) {
      packets.push({ a: from, b: to, t: 0, sp: 0.006 + Math.random() * 0.006, kind: Math.random() < 0.25 ? "env" : "dot" });
    }
    function randomEdge() {
      const a = nodes[(Math.random() * nodes.length) | 0];
      let best = null, bd = 1e9;
      for (const b of nodes) {
        if (b === a) continue;
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < D() && d > 30 && Math.random() < 0.5 && d < bd) { bd = d; best = b; }
      }
      if (best) spawn(a, best);
    }
    function burst(x, y) {
      rings.push({ x, y, r: 0, a: 1 });
      const src = { x, y, r: 0, glow: 0 };
      nodes.map((n) => [n, Math.hypot(n.x - x, n.y - y)]).sort((p, q) => p[1] - q[1]).slice(0, 7)
        .forEach(([n]) => packets.push({ a: src, b: n, t: 0, sp: 0.02 + Math.random() * 0.01, kind: "env" }));
    }

    function env(x, y, s, alpha) {
      ctx.save(); ctx.translate(x, y); ctx.globalAlpha = alpha;
      ctx.fillStyle = `rgb(${HOT})`; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-s, -s * 0.7, s * 2, s * 1.4, 2) : ctx.rect(-s, -s * 0.7, s * 2, s * 1.4); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-s, -s * 0.7); ctx.lineTo(0, s * 0.1); ctx.lineTo(s, -s * 0.7); ctx.stroke();
      ctx.restore();
    }

    function frame(t) {
      const dt = Math.min(50, t - (last || t)); last = t;
      ctx.clearRect(0, 0, W, H);
      const d = D();
      // move
      for (const n of nodes) {
        n.x += n.vx * dt * 0.06 * 16 / 16; n.y += n.vy * dt * 0.06;
        if (n.x < -20) n.x = W + 20; if (n.x > W + 20) n.x = -20; if (n.y < -20) n.y = H + 20; if (n.y > H + 20) n.y = -20;
        const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (md < 120) { n.x += (n.x - mouse.x) / md * 0.6; n.y += (n.y - mouse.y) / md * 0.6; }
        n.glow *= 0.94;
      }
      // edges
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], dd = Math.hypot(a.x - b.x, a.y - b.y);
          if (dd < d) { ctx.strokeStyle = `rgba(${RED},${(1 - dd / d) * 0.16})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 180) { ctx.strokeStyle = `rgba(${HOT},${(1 - md / 180) * 0.45})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
      // nodes
      for (const n of nodes) {
        if (n.glow > 0.05) { ctx.fillStyle = `rgba(${HOT},${n.glow * 0.25})`; ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 10 * n.glow, 0, 7); ctx.fill(); }
        ctx.fillStyle = n.hub ? `rgba(${RED},.55)` : `rgba(${RED},.3)`;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 7); ctx.fill();
      }
      // packets
      spawnT += dt;
      if (spawnT > (mobile ? 420 : 240)) { spawnT = 0; randomEdge(); }
      packets = packets.filter((p) => {
        p.t += p.sp * dt / 16;
        if (p.t >= 1) { p.b.glow = 1; return false; }
        const e = p.t < 0.5 ? 2 * p.t * p.t : 1 - Math.pow(-2 * p.t + 2, 2) / 2;
        const x = p.a.x + (p.b.x - p.a.x) * e, y = p.a.y + (p.b.y - p.a.y) * e;
        const tx = p.a.x + (p.b.x - p.a.x) * Math.max(0, e - 0.12), ty = p.a.y + (p.b.y - p.a.y) * Math.max(0, e - 0.12);
        const g = ctx.createLinearGradient(tx, ty, x, y); g.addColorStop(0, `rgba(${HOT},0)`); g.addColorStop(1, `rgba(${HOT},.7)`);
        ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
        if (p.kind === "env") env(x, y, 5, 0.95);
        else { ctx.fillStyle = `rgb(${HOT})`; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); }
        return true;
      });
      // click rings
      rings = rings.filter((r) => { r.r += dt * 0.25; r.a -= dt * 0.0016; if (r.a <= 0) return false; ctx.strokeStyle = `rgba(${HOT},${r.a * 0.6})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 7); ctx.stroke(); return true; });
      if (running) raf = requestAnimationFrame(frame);
    }

    resize();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 200); });
    if (reduce) { running = false; frame(16); return; }
    const start = () => { if (!running) { running = true; last = 0; raf = requestAnimationFrame(frame); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    new IntersectionObserver((en) => (en[0].isIntersecting && !document.hidden ? start() : stop())).observe(host);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    host.addEventListener("pointermove", (e) => { const r = host.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    host.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
    host.addEventListener("pointerdown", (e) => {
      if (e.target.closest("a,button,input,textarea,select,.studio,.orbit")) return;
      const r = host.getBoundingClientRect(); burst(e.clientX - r.left, e.clientY - r.top);
    });
  }
  $$(".hero, .phero").forEach(network);

  /* ---------- 2. Floating chat bubbles ---------- */
  const BUBBLES = ["✓✓ Delivered", "OTP 482913", "🎉 30% OFF", "📞 Press 1", "Hi Rahul 👋", "📦 Shipped", "✨ RCS", "₹ Payment received", "🗓️ Reminder", "💬 Reply YES", "🚀 Campaign live", "🔔 Alert"];
  $$("[data-fx-bubbles]").forEach((sec) => {
    const n = mobile ? 6 : +(sec.dataset.fxBubbles || 10);
    const box = document.createElement("div"); box.className = "fx-bubbles"; box.setAttribute("aria-hidden", "true");
    for (let i = 0; i < n; i++) {
      const b = document.createElement("span");
      const depth = Math.random();
      b.className = "fx-b" + (i % 3 === 0 ? " fx-b--in" : i % 3 === 1 ? " fx-b--out" : " fx-b--wa");
      b.textContent = BUBBLES[(Math.random() * BUBBLES.length) | 0];
      b.style.cssText = `left:${(i / n) * 100 + Math.random() * (100 / n) - 4}%;--d:${16 + Math.random() * 16}s;--delay:${-Math.random() * 30}s;--s:${0.7 + depth * 0.5};--o:${0.35 + depth * 0.45};--blur:${depth < 0.3 ? 2 : 0}px;--sway:${(Math.random() - 0.5) * 80}px`;
      box.appendChild(b);
    }
    sec.prepend(box);
  });

  /* ---------- 3. Radar / signal waves ---------- */
  $$("[data-fx-radar], .section--dark").forEach((sec) => {
    sec.insertAdjacentHTML("afterbegin", `<div class="fx-radar" aria-hidden="true"><i></i><i></i><i></i><i></i><span class="fx-radar__sweep"></span>
      ${Array.from({ length: 9 }, (_, i) => `<b style="--a:${i * 40 + Math.random() * 30}deg;--r:${30 + Math.random() * 60}%;--dl:${(i * 0.45).toFixed(2)}s"></b>`).join("")}</div>`);
  });

  /* ---------- 4. Packet stream (test band, CTA) ---------- */
  $$("[data-fx-stream]").forEach((sec) => {
    const box = document.createElement("div"); box.className = "fx-stream"; box.setAttribute("aria-hidden", "true");
    const n = mobile ? 7 : 14;
    for (let i = 0; i < n; i++) {
      const e = document.createElement("i");
      e.style.cssText = `top:${8 + Math.random() * 84}%;--d:${5 + Math.random() * 6}s;--delay:${-Math.random() * 10}s;--s:${0.6 + Math.random() * 0.8}`;
      box.appendChild(e);
    }
    sec.prepend(box);
  });

  /* ---------- 5. Scroll progress ---------- */
  const bar = document.createElement("div"); bar.className = "fx-progress"; document.body.appendChild(bar);
  const prog = () => { const h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
  addEventListener("scroll", prog, { passive: true }); prog();

  /* ---------- 6. Rotating headline word ---------- */
  $$("[data-rotate]").forEach((el) => {
    const words = el.dataset.rotate.split("|"); if (reduce || words.length < 2) return;
    let wi = 0, ci = words[0].length, del = true;
    el.classList.add("fx-type");
    const tick = () => {
      const w = words[wi];
      if (del) { ci--; if (ci <= 0) { del = false; wi = (wi + 1) % words.length; } }
      else { ci++; if (ci >= words[wi].length) { del = true; el.textContent = words[wi]; return setTimeout(tick, 2200); } }
      el.textContent = words[wi].slice(0, Math.max(0, ci)) || "​";
      setTimeout(tick, del ? 45 : 85);
    };
    setTimeout(tick, 2600);
  });

  if (reduce) return;

  /* ---------- 7. Spotlight + tilt cards (desktop) ---------- */
  if (finePointer) {
    const cards = ".svc, .feat, .plan, .step, .review, .app-ic, .ccard, .tl__card";
    document.addEventListener("pointermove", (e) => {
      const c = e.target.closest(cards); if (!c) return;
      const r = c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty("--mx", x + "px"); c.style.setProperty("--my", y + "px");
      if (c.matches(".svc, .plan, .feat, .app-ic")) {
        const rx = ((y / r.height) - 0.5) * -7, ry = ((x / r.width) - 0.5) * 9;
        c.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
        c.classList.add("is-tilt");
      }
    }, { passive: true });
    document.addEventListener("pointerout", (e) => {
      const c = e.target.closest(cards); if (!c || c.contains(e.relatedTarget)) return;
      c.style.transform = ""; c.classList.remove("is-tilt");
    });

    /* Magnetic buttons */
    $$(".btn--lg, .topbar__cta").forEach((b) => {
      b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`; });
      b.addEventListener("pointerleave", () => (b.style.transform = ""));
    });

    /* Section spotlight on dark areas */
    $$(".section--dark, .footer").forEach((s) => s.addEventListener("pointermove", (e) => {
      const r = s.getBoundingClientRect(); s.style.setProperty("--sx", e.clientX - r.left + "px"); s.style.setProperty("--sy", e.clientY - r.top + "px");
    }, { passive: true }));

    /* Orbit parallax */
    const orb = document.querySelector(".orbit");
    if (orb) document.querySelector(".hero").addEventListener("pointermove", (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      orb.style.transform = `translate(${x * -18}px, ${y * -14}px)`;
    });
  }

  /* ---------- 8. Tap ripple on buttons/tiles (all devices) ---------- */
  document.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".btn, .chip, .stab, .svc, .app-ic, .tabbar a, .seg__b"); if (!t) return;
    const r = t.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2;
    const rp = document.createElement("span"); rp.className = "fx-ripple";
    rp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
    if (getComputedStyle(t).position === "static") t.style.position = "relative";
    t.style.overflow = t.classList.contains("tabbar__fab") ? "" : "hidden";
    t.appendChild(rp); setTimeout(() => rp.remove(), 650);
  });

  /* ---------- 9. Stagger reveal inside grids ---------- */
  $$(".svc-grid, .feats, .steps, .reviews, .launcher, .plans, .uses, .tl").forEach((g) =>
    [...g.children].forEach((c, i) => {
      c.style.transitionDelay = Math.min(i, 8) * 70 + "ms";
      c.addEventListener("transitionend", () => (c.style.transitionDelay = ""), { once: true });
    }));
})();
