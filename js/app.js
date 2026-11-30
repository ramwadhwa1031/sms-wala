/* SMS WALA — shared layout + page behaviour. Content lives in js/content.js */
(function () {
  "use strict";
  const S = window.SITE || {};
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tel = (n) => "tel:" + String(n).replace(/[^\d+]/g, "");
  const wa = (msg) => "https://wa.me/" + S.whatsapp + (msg ? "?text=" + encodeURIComponent(msg) : "");
  const page = document.body.dataset.page || "";

  /* ---------------- Icons ---------------- */
  const P = {
    sms: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
    otp: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.5"/>',
    megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15 8a5 5 0 0 1 0 8M18 5a9 9 0 0 1 0 14"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    rcs: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-5-5-7 7"/>',
    whatsapp: '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 10c.3 2.6 2.2 4.6 5 5l1.2-1.2-2-1-.8.7a4 4 0 0 1-1.9-1.9l.7-.8-1-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    voice: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>',
    ivr: '<rect x="5" y="2" width="14" height="20" rx="3"/><path d="M9 7h.01M12 7h.01M15 7h.01M9 11h.01M12 11h.01M15 11h.01M9 15h.01M12 15h.01M15 15h.01"/>',
    tollfree: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    missedcall: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8"/><path d="m15 3 6 6M21 3l-6 6"/>',
    api: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
    chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    wallet: '<rect x="2" y="6" width="20" height="14" rx="3"/><path d="M2 10h20M16 15h2"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    play: '<path d="M6 4l14 8-14 8z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    arrow: '<path d="M5 12h14M13 5l7 7-7 7"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    headset: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[k] || P.sms}</svg>`;
  window.SW_ICON = icon;

  /* ---------------- Layout ---------------- */
  const services = [
    ["transactional-sms.html", "Transactional SMS", "OTPs & alerts, 24/7", "otp", "var(--brand)"],
    ["promotional-sms.html", "Promotional SMS", "Offers to lakhs at once", "megaphone", "var(--brand-2)"],
    ["rcs-messaging.html", "RCS Messaging", "Rich, branded messages", "rcs", "#7C3AED"],
    ["whatsapp.html", "Meta WhatsApp Business", "Meta WA Business API", "whatsapp", "#16A34A"],
    ["voice-call.html", "Voice Call & IVR", "Voice, IVR, toll-free", "voice", "#F59E0B"],
    ["dlt-priority-support.html", "DLT Priority Support", "Registration done for you", "shield", "#2563EB"],
  ];
  window.SW_SERVICES = services;
  const panels = window.PANELS || [];
  const cur = (location.pathname.split("/").pop() || "index.html");
  const isSvc = services.some((s) => s[0] === cur) || cur === "services.html";
  const A = (href, label, extra = "") => `<a href="${href}" class="${cur === href ? "is-active" : ""} ${extra}">${label}</a>`;

  const header = `
  <div class="utility"><div class="container utility__in">
    <a class="js-call"><svg viewBox="0 0 24 24">${P.tollfree}</svg> Sales: <b class="js-sales"></b></a>
    <a class="js-mail"><svg viewBox="0 0 24 24">${P.mail}</svg> <span class="js-email"></span></a>
    <span class="utility__sp"></span>
    <a class="js-support"><svg viewBox="0 0 24 24">${P.headset}</svg> Support: <b class="js-support-num"></b></a>
  </div></div>
  <header class="topbar" id="topbar"><div class="container topbar__in">
    <a href="index.html" class="brand"><img src="assets/logo.png" alt="SMSWala.in" /></a>
    <nav class="nav" aria-label="Main">
      ${A("index.html", "Home")}
      ${A("about.html", "About Us")}
      <div class="dd"><a href="services.html" class="${isSvc ? "is-active" : ""}">Services ${icon("chev")}</a>
        <div class="dd__menu dd__menu--wide">
          ${services.map((s) => `<a href="${s[0]}" class="dd__item" style="--c:${s[4]}"><i>${icon(s[3])}</i><span><b>${s[1]}</b><small>${s[2]}</small></span></a>`).join("")}
          <a href="services.html" class="dd__all">See all 12 services ${icon("arrow")}</a>
        </div></div>
      <div class="dd"><a href="client-area.html" class="${cur === "client-area.html" ? "is-active" : ""}">Client Area ${icon("chev")}</a>
        <div class="dd__menu">
          ${panels.map((p) => `<a href="${esc(p.url)}" class="dd__row" ${/^http/.test(p.url) ? 'target="_blank" rel="noopener"' : ""}><i style="background:${p.color}">${icon(p.icon)}</i>${esc(p.name)}</a>`).join("")}
        </div></div>
      ${A("pricing.html", "Pricing")}
      ${A("contact.html", "Contact")}
    </nav>
    <a href="index.html#studio" class="btn btn--primary topbar__cta">${icon("play")} Live demo</a>
    <div class="appbar"><a class="icon-btn js-call" aria-label="Call">${icon("tollfree")}</a><button class="icon-btn js-menu" aria-label="Menu">${icon("menu")}</button></div>
  </div></header>`;

  const footer = `
  <section class="cta-band"><div class="container cta-band__in" data-fx-stream>
    <div><h2>Ready to reach your customers?</h2><p>Talk to our team and go live today. Free setup, no hidden charges.</p></div>
    <div class="cta-band__btns"><a class="btn btn--white btn--lg js-wa">${icon("whatsapp")} WhatsApp us</a><a class="btn btn--outline-white btn--lg js-call">Call sales</a></div>
  </div></section>
  <footer class="footer"><div class="container footer__grid">
    <div><span class="footer__logo"><img src="assets/logo.png" alt="SMSWala.in" /></span>
      <p>Trustworthy high-volume bulk SMS, WhatsApp, RCS and voice messaging for businesses and organisations across India.</p>
      <div class="social"><a class="js-fb" aria-label="Facebook">f</a><a class="js-ig" aria-label="Instagram">◎</a><a class="js-wa" aria-label="WhatsApp">${icon("whatsapp")}</a></div></div>
    <div><h4>Services</h4>${services.map((s) => `<a href="${s[0]}">${s[1]}</a>`).join("")}</div>
    <div><h4>Company</h4><a href="about.html">About Us</a><a href="pricing.html">Pricing</a><a href="client-area.html">Client Area</a><a href="contact.html">Contact</a><a href="contact.html#pay">Payment</a></div>
    <div><h4>Reach us</h4><p class="js-address"></p><a class="js-call js-sales"></a><a class="js-support js-support-num"></a><a class="js-mail js-email"></a></div>
  </div>
  <div class="container footer__bottom"><span>© <span class="js-year"></span> SMSWALA. All rights reserved.</span><span class="footer__company">A venture of <strong>KINGFINITY 7 MARKETING HUB PRIVATE LIMITED</strong></span></div></footer>`;

  const tab = (href, ic, label, key) => `<a href="${href}" class="${key ? "is-active" : ""}">${icon(ic)}<span>${label}</span></a>`;
  const tabbar = `<nav class="tabbar" aria-label="App navigation">
    ${tab("index.html", "home", "Home", cur === "index.html" || cur === "")}
    ${tab("services.html", "grid", "Services", isSvc)}
    <a href="index.html#studio" class="tabbar__fab" aria-label="Live demo">${icon("play")}</a>
    ${tab("pricing.html", "tag", "Pricing", cur === "pricing.html")}
    ${tab("client-area.html", "user", "Login", cur === "client-area.html")}
  </nav>
  <div class="sheet" id="menuSheet" aria-hidden="true"><div class="sheet__bg" data-close></div><div class="sheet__panel"><div class="sheet__grab"></div>
    <div class="menu-grid">
      ${[["index.html", "Home", "home"], ["about.html", "About Us", "user"], ["services.html", "Services", "grid"], ["pricing.html", "Pricing", "tag"], ["client-area.html", "Client Area", "wallet"], ["contact.html", "Contact", "mail"]]
        .map((m) => `<a href="${m[0]}" class="${cur === m[0] ? "is-active" : ""}"><i>${icon(m[2])}</i>${m[1]}</a>`).join("")}
    </div>
    <h5 class="menu-h">Services</h5>
    <div class="menu-list">${services.map((s) => `<a href="${s[0]}" style="--c:${s[4]}"><i>${icon(s[3])}</i>${s[1]}</a>`).join("")}</div>
    <div class="menu-cta"><a class="btn btn--primary btn--block js-wa">${icon("whatsapp")} Chat on WhatsApp</a></div>
  </div></div>
  <a class="wa-float js-wa" aria-label="Chat on WhatsApp">${icon("whatsapp")}</a>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer + tabbar);

  /* ---------------- Bindings ---------------- */
  const bind = () => {
    $$(".js-call").forEach((a) => (a.href = tel(S.phoneSales)));
    $$(".js-support").forEach((a) => (a.href = tel(S.phoneSupport)));
    $$(".js-wa").forEach((a) => { a.href = wa("Hi SMS Wala, I'd like to know more."); a.target = "_blank"; a.rel = "noopener"; });
    $$(".js-mail").forEach((a) => (a.href = "mailto:" + S.email));
    $$(".js-sales").forEach((e) => (e.textContent = S.phoneSales));
    $$(".js-support-num").forEach((e) => (e.textContent = S.phoneSupport));
    $$(".js-email").forEach((e) => (e.textContent = S.email));
    $$(".js-address").forEach((e) => (e.textContent = S.address));
    $$(".js-fb").forEach((a) => (a.href = S.facebook || "#"));
    $$(".js-ig").forEach((a) => (a.href = S.instagram || "#"));
    $$(".js-year").forEach((e) => (e.textContent = new Date().getFullYear()));
    $$(".js-map").forEach((f) => (f.src = S.mapEmbed));
  };

  /* ---------------- Sheets ---------------- */
  const openSheet = (el) => { el.classList.add("is-open"); el.setAttribute("aria-hidden", "false"); document.body.classList.add("no-scroll"); };
  const closeSheet = (el) => { el.classList.remove("is-open"); el.setAttribute("aria-hidden", "true"); document.body.classList.remove("no-scroll"); };
  window.SW_SHEET = { open: openSheet, close: closeSheet };
  $(".js-menu")?.addEventListener("click", () => openSheet($("#menuSheet")));
  document.addEventListener("click", (e) => { const c = e.target.closest("[data-close]"); if (c) closeSheet(c.closest(".sheet")); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") $$(".sheet.is-open").forEach(closeSheet); });
  $$(".sheet__panel").forEach((panel) => {
    let y0 = null, dy = 0;
    panel.addEventListener("touchstart", (e) => { if (panel.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
    panel.addEventListener("touchmove", (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); panel.style.transform = `translateY(${dy}px)`; }, { passive: true });
    panel.addEventListener("touchend", () => { panel.style.transform = ""; if (dy > 100) closeSheet(panel.closest(".sheet")); y0 = null; dy = 0; });
  });

  /* ---------------- Topbar ---------------- */
  const tb = $("#topbar");
  const onScroll = () => tb.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------------- Announcements ---------------- */
  const track = $("#announceTrack");
  if (track) {
    const ann = window.ANNOUNCEMENTS || [];
    if (!ann.length) $("#offers")?.remove();
    track.innerHTML = ann.map((a) => {
      const img = `<img src="${esc(a.image)}" alt="${esc(a.title || "Announcement")}" loading="lazy" />`;
      const bg = `<div class="slide__bg" style="background-image:url('${esc(a.image)}')"></div>`;
      if (!a.title && !a.text) return `<div class="slide slide--image">${bg}${a.link ? `<a class="slide__media" href="${esc(a.link)}">${img}</a>` : `<div class="slide__media">${img}</div>`}</div>`;
      return `<div class="slide">${bg}<div class="slide__media">${img}</div><div class="slide__text">
        ${a.tag ? `<span class="slide__tag">${esc(a.tag)}</span>` : ""}${a.title ? `<h3>${esc(a.title)}</h3>` : ""}${a.text ? `<p>${esc(a.text)}</p>` : ""}
        ${a.button ? `<a class="btn btn--primary" href="${esc(a.button.link)}">${esc(a.button.label)}</a>` : ""}</div></div>`;
    }).join("");
    const dots = $("#announceDots"); dots.innerHTML = ann.map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join("");
    const slides = $$(".slide", track); let i0 = 0, timer;
    const go = (i) => { i0 = (i + slides.length) % slides.length; track.scrollTo({ left: slides[i0].offsetLeft - track.offsetLeft, behavior: "smooth" }); mark(); };
    const mark = () => $$("button", dots).forEach((d, i) => d.classList.toggle("is-active", i === i0));
    track.addEventListener("scroll", () => { i0 = Math.round(track.scrollLeft / (slides[0]?.offsetWidth || 1)); mark(); }, { passive: true });
    const restart = () => { clearInterval(timer); if (slides.length > 1) timer = setInterval(() => go(i0 + 1), 6000); };
    $$("button", dots).forEach((d, i) => d.addEventListener("click", () => { go(i); restart(); }));
    $(".announce .prev")?.addEventListener("click", () => { go(i0 - 1); restart(); });
    $(".announce .next")?.addEventListener("click", () => { go(i0 + 1); restart(); });
    track.addEventListener("pointerenter", () => clearInterval(timer)); track.addEventListener("pointerleave", restart);
    mark(); restart();
  }

  /* ---------------- Home hero video slider ---------------- */
  const vh = $(".vhero"), vs = $("#vheroSlides");
  if (vh && vs) {
    const slides = window.HERO_SLIDES || [];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = matchMedia("(max-width: 760px)").matches;
    const src = (v) => `<source src="${esc(v)}.webm" type="video/webm" /><source src="${esc(v)}.mp4" type="video/mp4" />`;
    vs.innerHTML = slides.map((sl, i) => `
      <article class="vslide${i ? "" : " is-on"}${sl.color ? "" : " vslide--theme"}" style="--c:${esc(sl.color || "var(--brand-2)")}" aria-roledescription="slide" aria-label="${i + 1} of ${slides.length}: ${esc(sl.tab)}"${i ? ' aria-hidden="true"' : ""}>
        <div class="vslide__bg" style="background-image:url('${esc(sl.video)}.jpg')"></div>
        <div class="container vslide__in">
          <div class="vslide__copy">
            <span class="vslide__eye"><i>${icon(sl.icon || "sms")}</i>${esc(sl.eyebrow || sl.tab)}</span>
            <${i ? "h2" : "h1"} class="vslide__h">${sl.title || ""}</${i ? "h2" : "h1"}>
            <p class="vslide__p">${esc(sl.text || "")}</p>
            ${(sl.points || []).length ? `<ul class="vslide__pts">${sl.points.map((x) => `<li>${icon("check")}${esc(x)}</li>`).join("")}</ul>` : ""}
            <div class="vslide__cta"><a href="${esc(sl.link || "services.html")}" class="btn btn--lg vslide__go">Explore ${esc(sl.tab)} ${icon("arrow")}</a><a href="#test" class="btn btn--lg vslide__ghost">Free test SMS</a></div>
            ${sl.price ? `<p class="vslide__price">${esc(sl.price)}</p>` : ""}
          </div>
          <div class="vslide__stage">
            <div class="vslide__ghostcard" style="background-image:url('${esc(slides[(i + 1) % slides.length].video)}.jpg')"></div>
            <a class="vslide__card" href="${esc(sl.link || "#")}" aria-label="Open ${esc(sl.tab)}">
              <video muted playsinline preload="${i ? "none" : "auto"}" poster="${esc(sl.video)}.jpg">${src(sl.video)}</video>
            </a>
            ${(sl.chips || []).map((c, k) => `<span class="vslide__chip vslide__chip--${k}"><i>${icon("check")}</i>${esc(c)}</span>`).join("")}
          </div>
        </div>
      </article>`).join("");
    const tabs = $("#vheroTabs");
    tabs.innerHTML = slides.map((sl, i) => `<button role="tab" class="vtab${i ? "" : " is-on"}" style="--c:${esc(sl.color || "var(--brand-2)")}" aria-selected="${!i}"><span class="vtab__bar"><i></i></span><b>${String(i + 1).padStart(2, "0")}</b><span class="vtab__t">${esc(sl.tab)}</span></button>`).join("");
    const arts = $$(".vslide", vs), tbs = $$(".vtab", tabs), vids = arts.map((a) => $("video", a));
    let cur = 0, paused = still, visible = true, clock = 0, last = 0, useClock = false;
    const DUR = 10000;
    const playCur = () => {
      const v = vids[cur]; if (!v) return;
      if (paused || !visible) { v.pause(); return; }
      if (v.preload === "none") { v.preload = "auto"; v.load(); }
      v.play().then(() => (useClock = false)).catch(() => (useClock = true));
    };
    const go = (n) => {
      n = (n + slides.length) % slides.length;
      vids[cur]?.pause();
      arts[cur].classList.remove("is-on"); arts[cur].setAttribute("aria-hidden", "true");
      tbs[cur].classList.remove("is-on"); tbs[cur].setAttribute("aria-selected", "false");
      $("i", tbs[cur].firstChild).style.width = "0";
      cur = n; clock = 0; useClock = false;
      arts[cur].classList.add("is-on"); arts[cur].removeAttribute("aria-hidden");
      tbs[cur].classList.add("is-on"); tbs[cur].setAttribute("aria-selected", "true");
      tabs.scrollTo({ left: tbs[cur].offsetLeft - tabs.clientWidth / 2 + tbs[cur].clientWidth / 2, behavior: "smooth" });
      if (vids[cur]) { try { vids[cur].currentTime = 0; } catch (e) {} }
      playCur();
      const nx = vids[(cur + 1) % slides.length]; if (nx && nx.preload === "none" && !small) { nx.preload = "auto"; nx.load(); }
    };
    vids.forEach((v, i) => v.addEventListener("ended", () => { if (i === cur && !paused) go(cur + 1); }));
    const tick = (t) => {
      const dt = last ? t - last : 0; last = t;
      if (!paused && visible) {
        const v = vids[cur];
        let p;
        if (!useClock && v && v.duration && !v.paused) p = v.currentTime / v.duration;
        else { clock += dt; p = clock / DUR; if (p >= 1) go(cur + 1); }
        $("i", tbs[cur].firstChild).style.width = Math.min(p, 1) * 100 + "%";
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    tbs.forEach((b, i) => b.addEventListener("click", () => go(i)));
    $("#vheroPrev").addEventListener("click", () => go(cur - 1));
    $("#vheroNext").addEventListener("click", () => go(cur + 1));
    const pb = $("#vheroPlay");
    const setPaused = (x) => { paused = x; vh.classList.toggle("is-paused", x); pb.setAttribute("aria-label", x ? "Play slideshow" : "Pause slideshow"); playCur(); };
    pb.addEventListener("click", () => setPaused(!paused));
    if (still) setPaused(true);
    $$(".vslide__ghostcard", vs).forEach((g) => g.addEventListener("click", () => go(cur + 1)));
    vh.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") go(cur + 1); if (e.key === "ArrowLeft") go(cur - 1); });
    // swipe
    let sx = null, sy = 0;
    vh.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    vh.addEventListener("touchend", (e) => {
      if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
    // tilt + parallax (desktop pointer)
    if (!still && matchMedia("(hover: hover)").matches) vh.addEventListener("pointermove", (e) => {
      const r = vh.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      vh.style.setProperty("--px", x.toFixed(3)); vh.style.setProperty("--py", y.toFixed(3));
    });
    new IntersectionObserver((en) => { visible = en[0].isIntersecting; playCur(); }, { threshold: 0.25 }).observe(vh);
    document.addEventListener("visibilitychange", () => { visible = !document.hidden; playCur(); });
    playCur();
  }

  /* ---------------- Reviews ---------------- */
  const rl = $("#reviewsList");
  if (rl) rl.innerHTML = (window.TESTIMONIALS || []).map((t) => `
    <figure class="review reveal"><div class="stars">★★★★★</div><blockquote>“${esc(t.text)}”</blockquote>
    <figcaption><span class="review__av">${esc(t.name.replace(/^(Mr|Mrs|Ms|Dr)\.?\s*/i, "")[0])}</span><div><b>${esc(t.name)}</b><small>${esc(t.role)}</small></div></figcaption></figure>`).join("");

  /* ---------------- Client panels ---------------- */
  const pg = $("#panelGrid");
  if (pg) pg.innerHTML = panels.map((p) => `
    <a class="app-ic reveal" href="${esc(p.url)}" ${/^http/.test(p.url) ? 'target="_blank" rel="noopener"' : ""} style="--c:${p.color}">
      <i>${icon(p.icon)}</i><b>${esc(p.name)}</b><small>${/^http/.test(p.url) ? esc(p.url.replace(/^https?:\/\//, "").replace(/\/.*$/, "")) : "Bank / UPI details"}</small></a>`).join("");

  /* ---------------- Services grid (services.html, home) ---------------- */
  $$("[data-icon]").forEach((el) => (el.innerHTML = icon(el.dataset.icon)));

  /* ---------------- FAQ ---------------- */
  $$(".faq details").forEach((d) => d.addEventListener("toggle", () => {
    if (d.open) $$(".faq details").forEach((o) => o !== d && (o.open = false));
  }));

  /* ---------------- Test SMS ---------------- */
  $$(".testsms").forEach((form) => form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const T = window.TEST_SMS || {};
    const inp = $("input", form), btn = $("button", form), note = $(".testsms__note", form.parentElement) || $(".testsms__note");
    const num = inp.value.replace(/\D/g, "").slice(-10);
    const say = (m, ok) => { if (note) { note.textContent = m; note.className = "testsms__note " + (ok ? "is-ok" : "is-err"); } };
    if (!/^[6-9]\d{9}$/.test(num)) { say("Please enter a valid 10-digit Indian mobile number.", false); inp.focus(); return; }
    if (!T.url) {
      window.open(wa(`Hi SMS Wala, please send a test SMS to +91 ${num}.`), "_blank", "noopener");
      say("Opening WhatsApp. Our team will send your test SMS right away.", true); return;
    }
    const last = +localStorage.getItem("sw_test") || 0, wait = (T.cooldownMinutes || 10) * 60000;
    if (Date.now() - last < wait) { say(`You've already sent a test. Try again in ${Math.ceil((wait - (Date.now() - last)) / 60000)} min.`, false); return; }
    btn.disabled = true; btn.classList.add("is-loading");
    try {
      const fill = (v) => String(v).replace(/\{mobile\}/g, num);
      const url = T.method === "POST" ? T.url : fill(T.url).replace(/\{mobile\}/g, encodeURIComponent(num));
      const opts = { method: T.method || "GET" };
      if (T.body) opts.body = new URLSearchParams(Object.fromEntries(Object.entries(T.body).map(([k, v]) => [k, fill(v)])));
      let msg = `Test SMS sent to +91 ${num}. It should arrive in a few seconds.`, ok = true;
      try {                                   // read the reply if the server allows it
        const r = await fetch(url, opts); const j = await r.json();
        if (j && typeof j.data === "string") msg = j.data; ok = j.success !== false;
      } catch (_) { /* browser hides the reply from other sites, but the request was still delivered */ }
      if (ok) localStorage.setItem("sw_test", Date.now());
      say(msg, ok);
      document.dispatchEvent(new CustomEvent("sw:testsent", { detail: num }));
    } catch (err) { say("Couldn't send right now. Please try again or WhatsApp us.", false); }
    btn.disabled = false; btn.classList.remove("is-loading");
  }));

  /* ---------------- Contact form → WhatsApp ---------------- */
  $("#contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, v = (n) => f.elements[n]?.value || "";
    window.open(wa(`Hi SMS Wala,\nName: ${v("name")}\nMobile: ${v("phone")}\nEmail: ${v("email")}\nService: ${v("service")}\n${v("msg")}`.trim()), "_blank", "noopener");
  });

  /* ---------------- Pricing calculator ---------------- */
  const pc = $("#pricing");
  if (pc) {
    const PR = window.PRICING; const names = Object.keys(PR.plans); let curP = names[0];
    let qty = 100000;
    const fmt = (n) => {
      const r = Math.round(n * 1000) / 1000;
      if (Math.abs(r - Math.round(r)) < 1e-6) return "₹" + Math.round(r).toLocaleString("en-IN");
      const dec = Math.abs(r * 100 - Math.round(r * 100)) < 1e-6 ? 2 : 3;
      return "₹" + r.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: dec });
    };
    const PRESETS = [
      [10000, "10,000"], [25000, "25,000"], [50000, "50,000"],
      [100000, "1 Lakh"], [200000, "2 Lakh"], [500000, "5 Lakh"], [1000000, "10 Lakh"],
    ];
    $("#ptabs").innerHTML = names.map((n, i) => `<button class="seg__b ${i ? "" : "is-active"}" data-p="${esc(n)}">${esc(n)}</button>`).join("");
    $("#ppresets").innerHTML = PRESETS.map(([v, lbl]) => `<button type="button" class="chip" data-q="${v}">${lbl}</button>`).join("");
    const range = $("#pqty"), numIn = $("#pnum"), out = (id) => $("#" + id);

    const getInfo = () => {
      const t = PR.plans[curP][0];
      const paise = t.perMsg ? t.paise : Math.round((t.price / t.qty) * 100);
      const rateRs = paise / 100;
      const unit = /Voice/.test(curP) ? "calls" : "messages";
      const unitOne = /Voice/.test(curP) ? "call" : "message";
      const rateLabel = paise >= 100 ? `${fmt(rateRs)} / ${unitOne}` : `${paise} paise / ${unitOne}`;
      return { perMsg: !!t.perMsg, paise, rateRs, rateLabel, unit, unitOne };
    };

    const calc = (syncInput = true) => {
      const info = getInfo();
      const q = Math.max(1, Math.round(Number(qty) || 100000));
      const base = q * info.rateRs;
      const gst = base * PR.gst / 100;
      const total = base + gst;
      const min = +range.min || 1000, max = +range.max || 500000;
      const clamped = Math.min(max, Math.max(min, q));
      const pct = ((clamped - min) / (max - min)) * 100;

      out("pkind").textContent = info.unit;
      out("pq").textContent = q.toLocaleString("en-IN");
      out("punit").textContent = q === 1 ? info.unitOne : info.unit;
      out("pqr").textContent = q.toLocaleString("en-IN");
      out("pr").textContent = info.rateLabel;
      out("pb").textContent = fmt(base);
      out("pg").textContent = fmt(gst);
      out("pt").textContent = fmt(total);

      range.value = clamped;
      range.style.setProperty("--p", pct.toFixed(1) + "%");
      if (syncInput && numIn) numIn.value = q;
      $$("#ppresets .chip").forEach((c) => c.classList.toggle("is-active", +c.dataset.q === q));
      out("pbuy").href = wa(`Hi SMS Wala, I want to buy ${q.toLocaleString("en-IN")} ${curP} at ${fmt(base)} + ${PR.gst}% GST (Total ${fmt(total)}).`);
    };

    const cards = () => {
      const info = getInfo();
      let features;
      if (info.perMsg) features = `<li>${icon("check")} Official Meta API</li><li>${icon("check")} Green tick eligible</li><li>${icon("check")} Templates &amp; catalogs</li><li>${icon("check")} Real-time analytics</li>`;
      else if (/Voice/.test(curP)) features = `<li>${icon("check")} Any language TTS</li><li>${icon("check")} Press 1 leads</li><li>${icon("check")} Delivery reports</li><li>${icon("check")} IVR compatible</li>`;
      else if (/RCS/.test(curP)) features = `<li>${icon("check")} Rich media &amp; buttons</li><li>${icon("check")} Verified brand</li><li>${icon("check")} No app download</li><li>${icon("check")} Delivery reports</li>`;
      else if (/WhatsApp/.test(curP)) features = `<li>${icon("check")} Media &amp; buttons</li><li>${icon("check")} Delivery reports</li><li>${icon("check")} Easy panel</li><li>${icon("check")} Lifetime validity</li>`;
      else if (/OTP/.test(curP)) features = `<li>${icon("check")} DND numbers allowed</li><li>${icon("check")} 24/7 delivery</li><li>${icon("check")} Sub-second latency</li><li>${icon("check")} Delivery reports</li>`;
      else if (/Trans/.test(curP)) features = `<li>${icon("check")} DND numbers allowed</li><li>${icon("check")} 24/7 delivery</li><li>${icon("check")} Free setup &amp; panel</li><li>${icon("check")} Delivery reports</li>`;
      else features = `<li>${icon("check")} Free setup &amp; panel</li><li>${icon("check")} Delivery reports</li><li>${icon("check")} Free DND scrubbing</li><li>${icon("check")} Lifetime validity</li>`;

      const tiers = info.perMsg
        ? [{ q: 1, badge: "Per Message" }, { q: 10000, badge: "Starter" }, { q: 100000, badge: "1 Lakh Pack", hot: true }, { q: 500000, badge: "Bulk Pack" }]
        : [{ q: 25000, badge: "Starter" }, { q: 50000, badge: "Growth" }, { q: 100000, badge: "1 Lakh Pack", hot: true }, { q: 500000, badge: "5 Lakh Pack" }];

      $("#pcards").innerHTML = tiers.map((t) => {
        const base = t.q * info.rateRs;
        const gst = base * PR.gst / 100;
        const total = base + gst;
        const title = t.q === 1 ? `Per ${info.unitOne === "call" ? "Call" : "Message"}` : `${t.q.toLocaleString("en-IN")} <span>${info.unit}</span>`;
        return `<div class="plan${t.hot ? " plan--hot" : ""} reveal is-in"><span class="plan__badge">${t.badge}</span>
          <small>${esc(curP)}</small><h3>${title}</h3>
          <div class="plan__price">${fmt(base)}<small> + ${PR.gst}% GST</small></div>
          <div class="plan__rate">${info.rateLabel} · Total ${fmt(total)}</div>
          <ul>${features}</ul>
          <a class="btn ${t.hot ? "btn--primary" : "btn--ghost"} btn--block" target="_blank" rel="noopener" href="${wa(`Hi SMS Wala, I want ${t.q.toLocaleString("en-IN")} ${curP} at ${fmt(base)} + ${PR.gst}% GST (Total ${fmt(total)}).`)}">Buy now</a></div>`;
      }).join("");
    };

    range?.addEventListener("input", () => { qty = +range.value; calc(true); });
    numIn?.addEventListener("input", () => {
      const val = parseInt(numIn.value, 10);
      if (!Number.isFinite(val) || val < 1) return;
      qty = Math.min(10000000, val);
      calc(false);
    });
    numIn?.addEventListener("blur", () => {
      if (!numIn.value || +numIn.value < 1) qty = 1;
      calc(true);
    });
    $("#ppresets")?.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      qty = +b.dataset.q; calc(true);
    });
    $("#ptabs").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      curP = b.dataset.p;
      $$("#ptabs button").forEach((x) => x.classList.toggle("is-active", x === b));
      cards(); calc(true);
    });
    cards(); calc(true);
  }

  /* ---------------- Reveal + counters ---------------- */
  const startObservers = () => {
    const rv = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("is-in"); rv.unobserve(x.target); } }), { threshold: 0.1 });
    $$(".reveal:not(.is-in)").forEach((el) => rv.observe(el));
    const cn = new IntersectionObserver((en) => en.forEach((x) => {
      if (!x.isIntersecting) return; const el = x.target, end = +el.dataset.count, t0 = performance.now();
      const st = (t) => { const p = Math.min(1, (t - t0) / 1500); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN"); if (p < 1) requestAnimationFrame(st); };
      requestAnimationFrame(st); cn.unobserve(el);
    }), { threshold: 0.5 });
    $$("[data-count]").forEach((el) => cn.observe(el));
  };

  bind(); startObservers();
  window.SW = { wa, tel, esc, icon, rebind: bind };

  /* ---------------- Enquiry Popup (shows after 12 seconds) ---------------- */
  (function initEnquiryPopup() {
    // Don't show if already dismissed in this session
    if (sessionStorage.getItem("sw_eq_closed")) return;

    const overlay = document.createElement("div");
    overlay.className = "enquiry-overlay";
    overlay.id = "enquiryOverlay";
    overlay.innerHTML = `
      <div class="enquiry-popup">
        <div class="enquiry-popup__header">
          <button class="enquiry-popup__close" aria-label="Close" data-eq-close>&times;</button>
          <h3><i>📩</i> Get a Free Consultation</h3>
          <p>Share your details and our messaging expert will call you back within 5 minutes.</p>
        </div>
        <form class="enquiry-popup__body" id="enquiryForm" novalidate>
          <div class="eq-row">
            <div class="eq-field">
              <label>Full Name <span>*</span></label>
              <input type="text" name="name" placeholder="Your name" required />
            </div>
            <div class="eq-field">
              <label>Mobile Number <span>*</span></label>
              <input type="tel" name="phone" inputmode="numeric" maxlength="10" placeholder="10-digit mobile" required />
            </div>
          </div>
          <div class="eq-row">
            <div class="eq-field">
              <label>Email</label>
              <input type="email" name="email" placeholder="you@company.com" />
            </div>
            <div class="eq-field">
              <label>Service Interested In <span>*</span></label>
              <select name="service" required>
                <option value="">Select a service</option>
                <option>Bulk SMS</option>
                <option>Promotional SMS</option>
                <option>Transactional SMS</option>
                <option>Meta WhatsApp Business</option>
                <option>RCS Messaging</option>
                <option>Voice Call & IVR</option>
                <option>DLT Support</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div class="eq-field">
            <label>Your Message</label>
            <textarea name="msg" rows="2" placeholder="Tell us about your requirement..."></textarea>
          </div>
          <button type="submit" class="enquiry-popup__submit">${icon("whatsapp")} Send Enquiry via WhatsApp</button>
          <div class="enquiry-popup__trust">
            <span>${icon("shield")} No spam</span>
            <span>${icon("bolt")} Reply in 5 min</span>
            <span>${icon("check")} Free consultation</span>
          </div>
        </form>
      </div>`;

    document.body.appendChild(overlay);

    const openPopup = () => { overlay.classList.add("is-open"); document.body.classList.add("no-scroll"); };
    const closePopup = () => { overlay.classList.remove("is-open"); document.body.classList.remove("no-scroll"); sessionStorage.setItem("sw_eq_closed", "1"); };

    // Show after 12 seconds
    setTimeout(openPopup, 12000);

    // Close handlers
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.closest("[data-eq-close]")) closePopup();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && overlay.classList.contains("is-open")) closePopup(); });

    // Form submit → WhatsApp
    const form = overlay.querySelector("#enquiryForm");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = (n) => form.elements[n]?.value?.trim() || "";
      let valid = true;
      // Validate required fields
      ["name", "phone", "service"].forEach((n) => {
        const f = form.elements[n].closest(".eq-field");
        f.classList.remove("eq-err");
        if (!v(n) || (n === "phone" && !/^[6-9]\d{9}$/.test(v(n)))) { f.classList.add("eq-err"); valid = false; }
      });
      if (!valid) return;
      const msg = [
        "Hi SMS Wala, I'd like a free consultation.",
        "Name: " + v("name"),
        "Mobile: +91 " + v("phone"),
        v("email") ? "Email: " + v("email") : "",
        "Service: " + v("service"),
        v("msg") ? "Message: " + v("msg") : "",
      ].filter(Boolean).join("\n");
      window.open(wa(msg), "_blank", "noopener");
      closePopup();
    });
  })();
})();
