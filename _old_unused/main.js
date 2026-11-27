(function () {
  "use strict";
  const S = window.SITE || {};
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const tel = (n) => "tel:" + String(n).replace(/[^\d+]/g, "");
  const waLink = (msg) => "https://wa.me/" + S.whatsapp + (msg ? "?text=" + encodeURIComponent(msg) : "");
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Contact details ---------- */
  $$(".js-call").forEach((a) => (a.href = tel(S.phoneSales)));
  $$(".js-support").forEach((a) => (a.href = tel(S.phoneSupport)));
  $$(".js-wa").forEach((a) => { a.href = waLink("Hi SMS Wala, I'd like to know more."); a.target = "_blank"; a.rel = "noopener"; });
  $$(".js-mail").forEach((a) => (a.href = "mailto:" + S.email));
  $$(".js-sales").forEach((e) => (e.textContent = S.phoneSales));
  $$(".js-support-num").forEach((e) => (e.textContent = S.phoneSupport));
  $$(".js-email").forEach((e) => (e.textContent = S.email));
  $$(".js-address").forEach((e) => (e.textContent = S.address));
  $$(".js-login").forEach((a) => (a.href = S.clientLoginUrl || "#contact"));
  $$(".js-fb").forEach((a) => (a.href = S.facebook || "#"));
  $$(".js-ig").forEach((a) => (a.href = S.instagram || "#"));
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Icons ---------- */
  const ICON = {
    sms: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    rcs: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5-7 7M7 20h10"/>',
    whatsapp: '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 10c.3 2.6 2.2 4.6 5 5l1.2-1.2-2-1-.8.7a4 4 0 0 1-1.9-1.9l.7-.8-1-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    voice: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>',
    ivr: '<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M9 7h.01M12 7h.01M15 7h.01M9 11h.01M12 11h.01M15 11h.01M9 15h.01M12 15h.01M15 15h.01"/>',
    tollfree: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    missedcall: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8"/><path d="m15 3 6 6M21 3l-6 6"/>',
    api: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k] || ICON.sms}</svg>`;
  const CAT = { sms: "msg", megaphone: "msg", rcs: "msg", whatsapp: "msg", mail: "msg",
    voice: "call", ivr: "call", tollfree: "call", missedcall: "call",
    shield: "tech", api: "tech", chart: "tech" };

  /* ---------- Services ---------- */
  const services = window.SERVICES || [];
  const grid = $("#servicesGrid");
  grid.innerHTML = services.map((s, i) => `
    <button class="svc reveal" data-i="${i}" data-cat="${CAT[s.icon] || "msg"}" style="--c:${s.color}">
      <span class="svc__ic">${svg(s.icon)}</span>
      <span class="svc__body">
        <b>${esc(s.name)}</b>
        <span class="svc__short">${esc(s.short)}</span>
        <span class="svc__tags">${(s.tags || []).map((t) => `<i>${esc(t)}</i>`).join("")}</span>
      </span>
      <span class="svc__go"><svg viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg></span>
    </button>`).join("");

  const sel = $("#f-service");
  services.forEach((s) => sel.insertAdjacentHTML("beforeend", `<option>${esc(s.name)}</option>`));
  sel.insertAdjacentHTML("beforeend", "<option>Not sure, help me choose</option>");

  $$(".chip", $("#serviceFilter")).forEach((c) => c.addEventListener("click", () => {
    $$(".chip").forEach((x) => x.classList.toggle("is-active", x === c));
    const f = c.dataset.f;
    $$(".svc", grid).forEach((el) => el.classList.toggle("is-hidden", f !== "all" && el.dataset.cat !== f));
  }));

  /* ---------- Sheet (bottom sheet on mobile, modal on desktop) ---------- */
  const sheet = $("#sheet");
  function openService(i) {
    const s = services[i]; if (!s) return;
    $("#sheetBody").innerHTML = `
      <div class="sd" style="--c:${s.color}">
        <span class="svc__ic svc__ic--lg">${svg(s.icon)}</span>
        <h3 id="sheetTitle">${esc(s.name)}</h3>
        <p>${esc(s.short)}</p>
        <ul>${(s.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
        <div class="sd__cta">
          <a class="btn btn--primary btn--block" target="_blank" rel="noopener"
             href="${waLink(`Hi SMS Wala, I'm interested in ${s.name}. Please share pricing.`)}">Get pricing on WhatsApp</a>
          <a class="btn btn--ghost btn--block" href="${tel(S.phoneSales)}">Call sales</a>
        </div>
      </div>`;
    sheet.classList.add("is-open");
    sheet.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }
  function closeSheet() {
    sheet.classList.remove("is-open");
    sheet.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }
  grid.addEventListener("click", (e) => { const b = e.target.closest(".svc"); if (b) openService(+b.dataset.i); });
  sheet.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeSheet(); });
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeSheet());
  $$("[data-open]").forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    const i = services.findIndex((s) => s.name === a.dataset.open);
    if (i > -1) openService(i);
  }));
  // swipe-down to close on mobile
  (() => {
    const panel = $(".sheet__panel"); let y0 = null, dy = 0;
    panel.addEventListener("touchstart", (e) => { if (panel.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
    panel.addEventListener("touchmove", (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); panel.style.transform = `translateY(${dy}px)`; }, { passive: true });
    panel.addEventListener("touchend", () => { panel.style.transform = ""; if (dy > 110) closeSheet(); y0 = null; dy = 0; });
  })();

  /* ---------- Announcements ---------- */
  const ann = window.ANNOUNCEMENTS || [];
  const track = $("#announceTrack"), dots = $("#announceDots");
  if (!ann.length) { $("#offers").remove(); $$('[data-tab="offers"], [data-nav="offers"]').forEach((e) => e.remove()); }
  track.innerHTML = ann.map((a) => {
    const hasText = a.title || a.text;
    const img = `<img src="${esc(a.image)}" alt="${esc(a.title || "Announcement")}" loading="lazy" />`;
    if (!hasText) {
      return `<div class="slide slide--image">${a.link ? `<a href="${esc(a.link)}">${img}</a>` : img}</div>`;
    }
    return `<div class="slide">
        <div class="slide__media">${img}</div>
        <div class="slide__text">
          ${a.tag ? `<span class="slide__tag">${esc(a.tag)}</span>` : ""}
          ${a.title ? `<h3>${esc(a.title)}</h3>` : ""}
          ${a.text ? `<p>${esc(a.text)}</p>` : ""}
          ${a.button ? `<a class="btn btn--primary" href="${esc(a.button.link)}">${esc(a.button.label)}</a>` : ""}
        </div>
      </div>`;
  }).join("");
  dots.innerHTML = ann.map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join("");
  const slides = $$(".slide", track);
  let cur = 0, timer;
  const go = (i) => { cur = (i + slides.length) % slides.length; track.scrollTo({ left: slides[cur].offsetLeft - track.offsetLeft, behavior: "smooth" }); };
  const mark = () => $$("button", dots).forEach((d, i) => d.classList.toggle("is-active", i === cur));
  track.addEventListener("scroll", () => {
    const i = Math.round(track.scrollLeft / (slides[0]?.offsetWidth || 1));
    if (i !== cur) { cur = i; } mark();
  }, { passive: true });
  $$("button", dots).forEach((d, i) => d.addEventListener("click", () => { go(i); restart(); }));
  $(".announce .prev")?.addEventListener("click", () => { go(cur - 1); restart(); });
  $(".announce .next")?.addEventListener("click", () => { go(cur + 1); restart(); });
  const restart = () => { clearInterval(timer); if (slides.length > 1) timer = setInterval(() => go(cur + 1), 5500); };
  mark(); restart();
  track.addEventListener("pointerenter", () => clearInterval(timer));
  track.addEventListener("pointerleave", restart);

  /* ---------- Testimonials ---------- */
  $("#reviews-list").innerHTML = (window.TESTIMONIALS || []).map((t) => `
    <figure class="review reveal">
      <div class="stars">★★★★★</div>
      <blockquote>“${esc(t.text)}”</blockquote>
      <figcaption><span class="review__av">${esc(t.name.replace(/^(Mr|Mrs|Ms|Dr)\.?\s*/i, "")[0])}</span>
        <div><b>${esc(t.name)}</b><small>${esc(t.role || "")}</small></div></figcaption>
    </figure>`).join("");

  /* ---------- Contact form → WhatsApp ---------- */
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = `Hi SMS Wala,\nName: ${$("#f-name").value}\nMobile: ${$("#f-phone").value}\nService: ${sel.value}\n${$("#f-msg").value}`;
    window.open(waLink(msg.trim()), "_blank", "noopener");
  });

  /* ---------- Topbar shadow, active tab ---------- */
  const topbar = $("#topbar");
  const onScroll = () => topbar.classList.toggle("is-scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const tabs = $$(".tabbar [data-tab]"), navs = $$(".nav [data-nav]");
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const id = en.target.id;
    const map = { why: "home", reviews: "contact" };
    tabs.forEach((t) => t.classList.toggle("is-active", t.dataset.tab === (map[id] || id)));
    navs.forEach((n) => n.classList.toggle("is-active", n.dataset.nav === id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  ["home", "offers", "services", "why", "reviews", "contact"].forEach((id) => { const el = document.getElementById(id); el && io.observe(el); });

  /* ---------- Reveal on scroll + counters ---------- */
  const rv = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("is-in"); rv.unobserve(en.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach((el) => rv.observe(el));

  const cn = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now();
    const step = (t) => { const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN"); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); cn.unobserve(el);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((el) => cn.observe(el));
})();
