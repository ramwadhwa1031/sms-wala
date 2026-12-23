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
    send: '<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4z"/>',
    layers: '<path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    chevRight: '<path d="m9 18 6-6-6-6"/>',
    vote: '<rect x="3" y="10" width="18" height="11" rx="2"/><path d="M8 10V5l4-2 4 2v5"/><path d="m9.5 15.5 1.8 1.8 3.2-3.3"/>',
    cap: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 10.5a2 2 0 0 0 2 1.5h7.8a2 2 0 0 0 2-1.5L21 7H6"/>',
    smartphone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 18h4"/>',
    store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    post: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    ig: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>',
    li: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    yt: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>',
  };
  const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[k] || P.sms}</svg>`;
  window.SW_ICON = icon;

  /* ---------------- Layout ---------------- */
  const services = [
    ["transactional-sms.html", "Transactional SMS", "OTPs & alerts, 24/7", "otp", "var(--brand)"],
    ["promotional-sms.html", "Promotional SMS", "Offers to lakhs at once", "megaphone", "var(--brand-2)"],
    ["smpp-provider.html", "SMPP Provider (Bulk SMS)", "High-TPS gateway v3.4", "bolt", "#DC2626"],
    ["rcs-messaging.html", "RCS Messaging", "Rich, branded messages", "rcs", "#7C3AED"],
    ["whatsapp.html", "Business Whatsapp (Meta)", "Utility & Marketing · 50p", "whatsapp", "#16A34A"],
    ["whatsapp-business-api.html", "WhatsApp Business API", "25p Utility · ₹1 Marketing", "api", "#0F766E"],
    ["voice-call.html", "Voice Call & IVR", "Voice, IVR, toll-free", "voice", "#F59E0B"],
    ["dlt-priority-support.html", "DLT Priority Support", "Registration done for you", "shield", "#2563EB"],
    ["website-development.html", "Website Development", "E-Commerce, Portals & Apps", "laptop", "#0284C7"],
    ["google-my-business.html", "Google My Business (GMB)", "Local SEO, Phone Live & Posts", "store", "#EA580C"],
  ];
  window.SW_SERVICES = services;
  const panels = window.PANELS || [];
  const cur = (location.pathname.split("/").pop() || "index.html");
  const isSvc = services.some((s) => s[0] === cur) || cur === "services.html";
  const A = (href, label, extra = "") => `<a href="${href}" class="${cur === href ? "is-active" : ""} ${extra}">${label}</a>`;

  const marqueeRow = (dup = false) => {
    const ti = dup ? ' tabindex="-1"' : "";
    return `
      <span class="utility__item">${icon("layers")} Bulk SMS | WhatsApp | Voice Calls | RCS Messaging</span>
      <span class="utility__dot" aria-hidden="true">•</span>
      <a class="utility__item js-call"${ti}>${icon("tollfree")} Call us: <b class="js-sales"></b></a>
      <span class="utility__dot" aria-hidden="true">•</span>
      <span class="utility__item">${icon("bolt")} Welcome to SMS WALA – Business Communication Solutions</span>
      <span class="utility__dot" aria-hidden="true">•</span>
      <a class="utility__item js-mail"${ti}>${icon("mail")} <span class="js-email"></span></a>
      <span class="utility__dot" aria-hidden="true">•</span>`;
  };

  const header = `
  <div class="utility" aria-label="Announcements and contact bar">
    <div class="utility__track">
      <div class="utility__group">${marqueeRow(false)}</div>
      <div class="utility__group" aria-hidden="true">${marqueeRow(true)}</div>
    </div>
  </div>
  <header class="topbar" id="topbar"><div class="container topbar__in">
    <div class="topbar__bg" aria-hidden="true"></div>
    <a href="index.html" class="brand"><img src="assets/logo.png" alt="SMSWala India" /></a>
    <nav class="nav" aria-label="Main">
      ${A("index.html", "Home")}
      ${A("about.html", "About Us")}
      <div class="dd"><a href="services.html" class="${isSvc ? "is-active" : ""}">Services ${icon("chev")}</a>
        <div class="dd__menu dd__menu--wide">
          ${services.map((s) => `<a href="${s[0]}" class="dd__item" style="--c:${s[4]}"><i>${icon(s[3])}</i><span><b>${s[1]}</b><small>${s[2]}</small></span></a>`).join("")}
          <a href="services.html" class="dd__all">See all 15 services ${icon("arrow")}</a>
        </div></div>
      <div class="dd"><a href="client-area.html" class="${cur === "client-area.html" ? "is-active" : ""}">Client Area ${icon("chev")}</a>
        <div class="dd__menu">
          ${panels.map((p) => `<a href="${esc(p.url)}" class="dd__row" ${/^http/.test(p.url) ? 'target="_blank" rel="noopener"' : ""}><i style="background:${p.color}">${icon(p.icon)}</i>${esc(p.name)}</a>`).join("")}
        </div></div>
      ${A("pricing.html", "Pricing")}
      ${A("contact.html", "Contact")}
    </nav>
    <span class="topbar__sep" aria-hidden="true"></span>
    <div class="topbar__actions">
      <a class="btn topbar__phone js-call">${icon("tollfree")} <span class="js-sales"></span></a>
      <button type="button" class="btn topbar__quote js-quote">${icon("send")} Get a Quote ${icon("arrow")}</button>
    </div>
    <div class="appbar"><a class="icon-btn js-call" aria-label="Call">${icon("tollfree")}</a><button type="button" class="btn appbar__quote js-quote">${icon("send")} Get Quote</button><button class="icon-btn js-menu" aria-label="Menu">${icon("menu")}</button></div>
  </div></header>`;

  const megaphoneSvg = `<svg viewBox="0 0 160 130" class="cta-band__art" aria-hidden="true">
    <defs>
      <linearGradient id="mgBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E5E7EB"/></linearGradient>
      <linearGradient id="mgRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF5B50"/><stop offset="1" stop-color="#A51E22"/></linearGradient>
    </defs>
    <g fill="none" stroke="#fff" stroke-linecap="round" opacity=".9">
      <path d="M20 28 L40 42" stroke-width="5"/><path d="M10 56 L36 60" stroke-width="5"/><path d="M22 84 L42 74" stroke-width="5"/>
    </g>
    <g transform="rotate(-14 96 64)">
      <path d="M92 84 L106 114 C108 119 102 124 96 121 L82 90 Z" fill="#991B1B" stroke="none"/>
      <path d="M52 44 L122 24 L122 96 L52 76 Z" fill="url(#mgBody)" stroke="none"/>
      <ellipse cx="122" cy="60" rx="14" ry="36" fill="url(#mgRed)" stroke="#fff" stroke-width="2.5"/>
      <ellipse cx="122" cy="60" rx="6" ry="18" fill="#7F1416" stroke="none"/>
      <rect x="44" y="45" width="16" height="30" rx="8" fill="url(#mgRed)" stroke="none"/>
      <circle cx="44" cy="60" r="8" fill="#FCA5A5" stroke="none"/>
    </g>
  </svg>`;

  const footerPhoneSvg = `<svg viewBox="0 0 210 220" class="footer__artsvg" aria-hidden="true">
    <defs>
      <linearGradient id="fpBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2D2A32"/><stop offset="1" stop-color="#111015"/></linearGradient>
      <linearGradient id="fpRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EF4444"/><stop offset="1" stop-color="#A51E22"/></linearGradient>
      <linearGradient id="fpRing" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E03A2F" stop-opacity="0"/><stop offset=".35" stop-color="#E03A2F"/><stop offset=".85" stop-color="#FCA5A5"/><stop offset="1" stop-color="#E03A2F" stop-opacity="0"/></linearGradient>
    </defs>
    <ellipse cx="115" cy="188" rx="64" ry="11" fill="rgba(165,30,34,.12)" stroke="none"/>
    <g transform="rotate(11 115 112)">
      <rect x="74" y="28" width="84" height="156" rx="18" fill="url(#fpBody)" stroke="#4B4652" stroke-width="2"/>
      <rect x="80" y="34" width="72" height="144" rx="13" fill="#FFF8F8" stroke="none"/>
      <rect x="102" y="39" width="28" height="6" rx="3" fill="#1E1B24" stroke="none"/>
      <rect x="90" y="58" width="52" height="14" rx="5" fill="#FDE8E8" stroke="none"/>
      <rect x="90" y="78" width="40" height="8" rx="4" fill="#F3E5E5" stroke="none"/>
      <rect x="90" y="138" width="52" height="20" rx="7" fill="#FDE8E8" stroke="none"/>
    </g>
    <path d="M30 120 C24 152 72 178 134 166 C188 156 204 126 174 108" fill="none" stroke="url(#fpRing)" stroke-width="3.5" stroke-linecap="round"/>
    <g transform="translate(36 52) rotate(-8)">
      <rect width="58" height="40" rx="11" fill="url(#fpRed)" stroke="none"/>
      <path d="M14 40 L10 51 L26 40 Z" fill="#A51E22" stroke="none"/>
      <circle cx="17" cy="20" r="3.6" fill="#fff" stroke="none"/><circle cx="29" cy="20" r="3.6" fill="#fff" stroke="none"/><circle cx="41" cy="20" r="3.6" fill="#fff" stroke="none"/>
    </g>
    <g transform="translate(88 122) rotate(10)">
      <rect width="62" height="42" rx="9" fill="#FFF1F1" stroke="#F8B4B4" stroke-width="1.5"/>
      <path d="M4 5 L31 24 L58 5" fill="none" stroke="#E03A2F" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="56" cy="4" r="10" fill="#DC2626" stroke="#fff" stroke-width="2"/>
      <text x="56" y="8" text-anchor="middle" fill="#fff" font-size="11" font-weight="800" font-family="Plus Jakarta Sans,sans-serif" stroke="none">1</text>
    </g>
  </svg>`;

  const footer = `
  <section class="cta-band"><div class="container cta-band__wrap">
    <div class="cta-band__in" data-fx-stream>
      <div class="cta-band__copy"><h2>Ready to reach <span>your customers?</span></h2><p>Talk to our team and go live today. Free setup, no hidden charges.</p></div>
      <span class="cta-band__sep" aria-hidden="true"></span>
      <div class="cta-band__btns"><a class="btn btn--white btn--lg js-wa">${icon("whatsapp")} WhatsApp Us</a><a class="btn btn--outline-white btn--lg js-call">${icon("tollfree")} Call Sales</a></div>
    </div>
    ${megaphoneSvg}
  </div></section>
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <a href="index.html" class="footer__logo"><img src="assets/logo.png" alt="SMSWala India" /></a>
        <p>Trustworthy high-volume bulk SMS, WhatsApp, RCS and voice messaging for businesses and organisations across India.</p>
        <div class="social">
          <a class="js-fb" aria-label="Facebook">${icon("fb")}</a>
          <a class="js-ig" aria-label="Instagram">${icon("ig")}</a>
          <a class="js-wa" aria-label="WhatsApp">${icon("whatsapp")}</a>
        </div>
      </div>
      <div class="footer__col footer__col--svc">
        <h4>${icon("layers")} Our Services</h4>
        ${services.map((s) => `<a href="${s[0]}" class="footer__link"><i class="footer__lic">${icon(s[3])}</i><span>${s[1]}</span></a>`).join("")}
      </div>
      <div class="footer__col">
        <h4>${icon("link")} Quick Links</h4>
        ${[["about.html", "About Us"], ["pricing.html", "Pricing"], ["client-area.html", "Client Area"], ["contact.html", "Contact"], ["contact.html#pay", "Payment"], ["privacy-policy.html", "Privacy Policy"], ["terms-conditions.html", "Terms &amp; Conditions"]].map(([h, lbl]) => `<a href="${h}" class="footer__link"><span>${lbl}</span></a>`).join("")}
      </div>
      <div class="footer__col footer__reach">
        <h4>${icon("pin")} Reach Us</h4>
        <div class="footer__ritem"><i class="footer__lic">${icon("pin")}</i><span class="js-address"></span></div>
        <a class="footer__ritem js-call"><i class="footer__lic">${icon("tollfree")}</i><span>Sales: <b class="js-sales"></b></span></a>
        <a class="footer__ritem js-support"><i class="footer__lic">${icon("headset")}</i><span>Support: <b class="js-support-num"></b></span></a>
        <a class="footer__ritem js-mail"><i class="footer__lic">${icon("mail")}</i><span class="js-email"></span></a>
      </div>
      <div class="footer__art">${footerPhoneSvg}</div>
    </div>
    <div class="container">
      <div class="footer__trust">
        <div class="ftrust"><i>${icon("rocket")}</i><div><b>High Delivery Rate</b><small>Fast, reliable &amp; scalable platform</small></div></div>
        <div class="ftrust"><i>${icon("shield")}</i><div><b>Secure &amp; Compliant</b><small>DLT &amp; TRAI guidelines ready</small></div></div>
        <div class="ftrust"><i>${icon("users")}</i><div><b>Trusted by Businesses</b><small>Across multiple industries</small></div></div>
        <div class="ftrust"><i>${icon("headset")}</i><div><b>Dedicated Support</b><small>From setup to scale</small></div></div>
      </div>
    </div>
    <div class="footer__wave-wrap">
      <svg class="footer__wave" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="fwGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5C0A0D"/><stop offset=".5" stop-color="#A51E22"/><stop offset="1" stop-color="#E03A2F"/></linearGradient></defs>
        <path d="M0,10 C240,52 500,56 800,28 C1080,4 1280,-2 1440,4 L1440,64 L0,64 Z" fill="rgba(224,58,47,.16)" stroke="none"/>
        <path d="M0,20 C220,54 480,56 780,34 C1060,14 1260,2 1440,12 L1440,64 L0,64 Z" fill="url(#fwGrad)" stroke="none"/>
        <path d="M0,20 C220,54 480,56 780,34 C1060,14 1260,2 1440,12 C1260,8 1060,20 780,39 C480,60 220,58 0,24 Z" fill="rgba(255,255,255,.15)" stroke="none"/>
      </svg>
      <div class="container footer__bottom">
        <span>© <span class="js-year"></span> SMSWALA. All rights reserved.</span>
        <span class="footer__sep" aria-hidden="true">|</span>
        <span class="footer__company">A venture of <strong>KINGFINITY 7 MARKETING HUB PRIVATE LIMITED</strong></span>
        <nav class="footer__legal" aria-label="Legal">
          <a href="privacy-policy.html">Privacy Policy</a>
          <a href="terms-conditions.html">Terms &amp; Conditions</a>
          <a href="terms-conditions.html#refund">Refund Policy</a>
        </nav>
      </div>
    </div>
  </footer>`;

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
    <div class="menu-legal">
      <a href="privacy-policy.html">Privacy Policy</a>
      <a href="terms-conditions.html">Terms &amp; Conditions</a>
      <a href="terms-conditions.html#refund">Refund Policy</a>
    </div>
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
    $$(".js-fb").forEach((a) => { a.href = S.facebook || "#"; if (/^https?:/.test(a.href)) { a.target = "_blank"; a.rel = "noopener"; } });
    $$(".js-ig").forEach((a) => { a.href = S.instagram || "#"; if (/^https?:/.test(a.href)) { a.target = "_blank"; a.rel = "noopener"; } });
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
      if (a.channels && Array.isArray(a.channels)) {
        const waUrl = a.cta?.waText ? wa(a.cta.waText) : "contact.html";
        const ctaAttrs = a.cta?.waText ? 'target="_blank" rel="noopener"' : "";
        const ctaHtml = (cls) => a.cta ? `<a class="btn cmp-cta ${cls}" href="${esc(waUrl)}" ${ctaAttrs}>${esc(a.cta.label)} ${icon("arrow")}</a>` : "";
        return `<div class="slide cmp-slide cmp-slide--${esc(a.key || "election")}">
          <span class="cmp-corner cmp-corner--bl" aria-hidden="true"></span>
          <span class="cmp-corner cmp-corner--tr" aria-hidden="true"></span>
          <div class="cmp-copy">
            ${a.badge ? `<span class="cmp-badge">${icon(a.badgeIcon || "bolt")}<span>${esc(a.badge)}</span></span>` : ""}
            <h3>${a.title || ""}</h3>
            <p>${esc(a.text || "")}</p>
            ${ctaHtml("cmp-cta--desk")}
          </div>
          <div class="cmp-art">
            ${a.artImg ? `<img class="cmp-artimg" src="${esc(a.artImg)}" alt="${esc(a.badge || "Campaign 3D Visual")}" decoding="async" />` : ""}
          </div>
          <div class="cmp-suite">
            ${a.suiteTitle ? `<div class="cmp-suite__hdr">${icon("layers")}<span>${esc(a.suiteTitle)}</span></div>` : ""}
            <div class="cmp-grid">
              ${a.channels.map((ch) => `<div class="cmp-item">
                <i class="cmp-item__ic">${icon(ch.icon)}</i>
                <b>${esc(ch.title)}</b>
                <small>${esc(ch.sub)}</small>
              </div>`).join("")}
            </div>
            <div class="cmp-foot">
              <div class="cmp-checks">${(a.benefits || []).map((b) => `<span><i>${icon("check")}</i>${esc(b)}</span>`).join("")}</div>
              ${ctaHtml("cmp-cta--mob")}
            </div>
          </div>
        </div>`;
      }
      const img = `<img src="${esc(a.image)}" alt="${esc(a.title || "Announcement banner")}" decoding="async" />`;
      if (!a.text) {
        const href = a.waText ? wa(a.waText) : a.link;
        const attrs = a.waText ? 'target="_blank" rel="noopener"' : "";
        return href ? `<a class="slide slide--banner" href="${esc(href)}" ${attrs}>${img}</a>` : `<div class="slide slide--banner">${img}</div>`;
      }
      const bg = `<div class="slide__bg" style="background-image:url('${esc(a.image)}')"></div>`;
      return `<div class="slide">${bg}<div class="slide__media">${img}</div><div class="slide__text">
        ${a.tag ? `<span class="slide__tag">${esc(a.tag)}</span>` : ""}${a.title ? `<h3>${esc(a.title)}</h3>` : ""}${a.text ? `<p>${esc(a.text)}</p>` : ""}
        ${a.button ? `<a class="btn btn--primary" href="${esc(a.button.link)}">${esc(a.button.label)}</a>` : ""}</div></div>`;
    }).join("");
    const dots = $("#announceDots"); dots.innerHTML = ann.map((_, i) => `<button aria-label="Slide ${i + 1}"></button>`).join("");
    const slides = $$(".slide", track); let i0 = 0, timer;
    const go = (i) => { i0 = (i + slides.length) % slides.length; track.scrollTo({ left: slides[i0].offsetLeft - track.offsetLeft, behavior: "smooth" }); mark(); };
    const mark = () => $$("button", dots).forEach((d, i) => d.classList.toggle("is-active", i === i0));
    track.addEventListener("scroll", () => { i0 = Math.round(track.scrollLeft / (slides[0]?.offsetWidth || 1)); mark(); }, { passive: true });
    const restart = () => { clearInterval(timer); if (slides.length > 1) timer = setInterval(() => go(i0 + 1), 5000); };
    $$("button", dots).forEach((d, i) => d.addEventListener("click", () => { go(i); restart(); }));
    $(".announce .prev")?.addEventListener("click", () => { go(i0 - 1); restart(); });
    $(".announce .next")?.addEventListener("click", () => { go(i0 + 1); restart(); });
    track.addEventListener("pointerenter", () => clearInterval(timer)); track.addEventListener("pointerleave", restart);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches && matchMedia("(hover: hover)").matches) {
      const box = $(".announce");
      box?.addEventListener("pointermove", (e) => {
        const s = slides[i0]; if (!s || !(s.classList.contains("cmp-slide") || s.classList.contains("slide--banner"))) return;
        const r = box.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        s.style.setProperty("--rx", (-py * 4).toFixed(2) + "deg");
        s.style.setProperty("--ry", (px * 5).toFixed(2) + "deg");
      }, { passive: true });
      box?.addEventListener("pointerleave", () => slides.forEach((s) => { s.style.removeProperty("--rx"); s.style.removeProperty("--ry"); }));
    }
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
      if (vids[cur]) { try { vids[cur].currentTime = 0; } catch (e) { } }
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

  /* ---------------- Client logos marquee ---------------- */
  const cl = $("#clientLogos");
  if (cl && Array.isArray(window.CLIENT_LOGOS) && window.CLIENT_LOGOS.length) {
    const logos = window.CLIENT_LOGOS;
    const mid = Math.ceil(logos.length / 2);
    const rows = [logos.slice(0, mid), logos.slice(mid)].filter((r) => r.length);
    const makeCards = (items) => items.map((c) => `
      <div class="client-card">
        <div class="client-card__img"><img src="${esc(c.logo)}" alt="${esc(c.name)}" decoding="async" /></div>
        <span>${esc(c.name)}</span>
      </div>`).join("");
    cl.innerHTML = rows.map((row, idx) => {
      const cards = makeCards(row);
      return `<div class="marquee clients__marquee${idx % 2 ? " is-rev" : ""}">
        <div class="marquee__track">
          <div class="clients__group">${cards}</div>
          <div class="clients__group" aria-hidden="true">${cards}</div>
        </div>
      </div>`;
    }).join("");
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

  /* ---------------- Legal TOC scroll highlight ---------------- */
  const tocLinks = $$(".legal-toc a");
  if (tocLinks.length && "IntersectionObserver" in window) {
    const sections = tocLinks.map((a) => document.getElementById((a.getAttribute("href") || "").slice(1))).filter(Boolean);
    const setActive = (id) => tocLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
    const lio = new IntersectionObserver((entries) => {
      const hit = entries.filter((en) => en.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit) setActive(hit.target.id);
    }, { rootMargin: "-110px 0px -65% 0px", threshold: 0 });
    sections.forEach((sec) => lio.observe(sec));
  }

  /* ---------------- Google Sheets lead capture ---------------- */
  const saveToSheet = (data) => {
    const GS = window.GOOGLE_SHEET || {};
    const endpoint = (GS.webAppUrl || "").trim();
    if (!endpoint) return false;
    const payload = {
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      source: data.source || "Website",
      name: (data.name || "").trim(),
      phone: (data.phone || "").trim(),
      email: (data.email || "").trim(),
      service: (data.service || "").trim(),
      message: (data.message || "").trim(),
      page: cur || "index.html",
    };
    try {
      fetch(endpoint, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      }).catch(() => { });
      return true;
    } catch (_) {
      return false;
    }
  };

  /* ---------------- Test SMS ---------------- */
  $$(".testsms").forEach((form) => form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const T = window.TEST_SMS || {}, GS = window.GOOGLE_SHEET || {};
    const inp = $("input", form), btn = $("button", form), note = $(".testsms__note", form.parentElement) || $(".testsms__note");
    const num = inp.value.replace(/\D/g, "").slice(-10);
    const say = (m, ok) => { if (note) { note.textContent = m; note.className = "testsms__note " + (ok ? "is-ok" : "is-err"); } };
    if (!/^[6-9]\d{9}$/.test(num)) { say("Please enter a valid 10-digit Indian mobile number.", false); inp.focus(); return; }
    if (!T.url) {
      if (GS.logTestSms !== false) saveToSheet({ source: "Free Test SMS", phone: "+91 " + num, service: "Test SMS", message: "Requested free test SMS (WhatsApp)" });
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
      if (ok) {
        localStorage.setItem("sw_test", Date.now());
        if (GS.logTestSms !== false) saveToSheet({ source: "Free Test SMS", phone: "+91 " + num, service: "Test SMS", message: "Sent free test SMS" });
      }
      say(msg, ok);
      document.dispatchEvent(new CustomEvent("sw:testsent", { detail: num }));
    } catch (err) { say("Couldn't send right now. Please try again or WhatsApp us.", false); }
    btn.disabled = false; btn.classList.remove("is-loading");
  }));

  /* ---------------- Contact form → Google Sheet + WhatsApp ---------------- */
  $("#contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, v = (n) => (f.elements[n]?.value || "").trim();
    const saved = saveToSheet({
      source: "Contact Form",
      name: v("name"),
      phone: v("phone"),
      email: v("email"),
      service: v("service"),
      message: v("msg"),
    });
    const note = $(".form__note", f);
    if (note && saved) note.textContent = "Details saved! Opening WhatsApp with your details filled in.";
    window.open(wa(`Hi SMS Wala,\nName: ${v("name")}\nMobile: ${v("phone")}\nEmail: ${v("email")}\nService: ${v("service")}\n${v("msg")}`.trim()), "_blank", "noopener");
  });

  /* ---------------- Pricing calculator ---------------- */
  const pc = $("#pricing");
  if (pc) {
    const PR = window.PRICING; const names = Object.keys(PR.plans); let curP = names[0], curSub = 0;
    const MIN_QTY = 100000;
    let qty = MIN_QTY;
    const fmt = (n) => {
      const r = Math.round(n * 1000) / 1000;
      if (Math.abs(r - Math.round(r)) < 1e-6) return "₹" + Math.round(r).toLocaleString("en-IN");
      const dec = Math.abs(r * 100 - Math.round(r * 100)) < 1e-6 ? 2 : 3;
      return "₹" + r.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: dec });
    };
    const PRESETS = [
      [100000, "1 Lakh"], [200000, "2 Lakh"], [300000, "3 Lakh"],
      [500000, "5 Lakh"], [1000000, "10 Lakh"],
    ];
    $("#ptabs").innerHTML = names.map((n, i) => `<button class="seg__b ${i ? "" : "is-active"}" data-p="${esc(n)}">${esc(n)}</button>`).join("");
    $("#ppresets").innerHTML = PRESETS.map(([v, lbl]) => `<button type="button" class="chip" data-q="${v}">${lbl}</button>`).join("");
    const range = $("#pqty"), numIn = $("#pnum"), subEl = $("#psub"), out = (id) => $("#" + id);

    const getInfo = (idx = curSub) => {
      const list = PR.plans[curP];
      const t = list[idx] || list[0];
      const paise = t.perMsg ? t.paise : Math.round((t.price / t.qty) * 100);
      const rateRs = paise / 100;
      const unit = /Voice/.test(curP) ? "calls" : "messages";
      const unitOne = /Voice/.test(curP) ? "call" : "message";
      const rateLabel = paise >= 100 ? `${fmt(rateRs)} / ${unitOne}` : `${paise} paise / ${unitOne}`;
      return { key: t.key || "", label: t.label || "", multi: list.length > 1, perMsg: !!t.perMsg, paise, rateRs, rateLabel, unit, unitOne };
    };

    const renderSub = () => {
      if (!subEl) return;
      const list = PR.plans[curP];
      if (list.length <= 1) { subEl.hidden = true; subEl.innerHTML = ""; return; }
      subEl.hidden = false;
      subEl.innerHTML = `<span class="calc__sublbl">Message Type:</span><div class="chips">${list.map((v, i) => {
        const rateTxt = v.paise >= 100 ? fmt(v.paise / 100) : `${v.paise} paise`;
        return `<button type="button" class="chip ${i === curSub ? "is-active" : ""}" data-sub="${i}">${esc(v.label)} · ${rateTxt}/msg</button>`;
      }).join("")}</div>`;
    };

    const calc = (syncInput = true) => {
      const info = getInfo(curSub);
      const q = Math.max(MIN_QTY, Math.round(Number(qty) || MIN_QTY));
      const base = q * info.rateRs;
      const gst = base * PR.gst / 100;
      const total = base + gst;
      const min = +range.min || MIN_QTY, max = +range.max || 1000000;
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
      const planDesc = info.multi ? `${curP} (${info.label})` : curP;
      out("pbuy").href = wa(`Hi SMS Wala, I want to buy ${q.toLocaleString("en-IN")} ${planDesc} at ${fmt(base)} + ${PR.gst}% GST (Total ${fmt(total)}).`);
    };

    const cardFeatures = (info) => {
      if (/Business Whatsapp/i.test(curP)) return `<li>${icon("check")} Official Meta API</li><li>${icon("check")} Utility &amp; Marketing both (50p)</li><li>${icon("check")} Templates &amp; catalogs</li><li>${icon("check")} Green tick eligible</li>`;
      if (info.key === "utility") return `<li>${icon("check")} Official WhatsApp Business API</li><li>${icon("check")} Utility alerts, OTPs &amp; updates</li><li>${icon("check")} 25 paise / message + GST</li><li>${icon("check")} Green tick &amp; webhook ready</li>`;
      if (info.key === "marketing") return `<li>${icon("check")} Official WhatsApp Business API</li><li>${icon("check")} Marketing offers &amp; catalogs</li><li>${icon("check")} ₹1 / message + GST</li><li>${icon("check")} Click-to-WA ads &amp; analytics</li>`;
      if (/Voice/.test(curP)) return `<li>${icon("check")} Any language TTS</li><li>${icon("check")} Press 1 leads</li><li>${icon("check")} Delivery reports</li><li>${icon("check")} IVR compatible</li>`;
      if (/RCS/.test(curP)) return `<li>${icon("check")} Rich media &amp; buttons</li><li>${icon("check")} Verified brand</li><li>${icon("check")} No app download</li><li>${icon("check")} Delivery reports</li>`;
      if (/WhatsApp/.test(curP)) return `<li>${icon("check")} Media &amp; buttons</li><li>${icon("check")} Delivery reports</li><li>${icon("check")} Easy panel</li><li>${icon("check")} Lifetime validity</li>`;
      if (/OTP/.test(curP)) return `<li>${icon("check")} DND numbers allowed</li><li>${icon("check")} 24/7 delivery</li><li>${icon("check")} Sub-second latency</li><li>${icon("check")} Delivery reports</li>`;
      if (/Trans/.test(curP)) return `<li>${icon("check")} DND numbers allowed</li><li>${icon("check")} 24/7 delivery</li><li>${icon("check")} Free setup &amp; panel</li><li>${icon("check")} Delivery reports</li>`;
      return `<li>${icon("check")} Free setup &amp; panel</li><li>${icon("check")} Delivery reports</li><li>${icon("check")} Free DND scrubbing</li><li>${icon("check")} Lifetime validity</li>`;
    };

    const cards = () => {
      const list = PR.plans[curP];
      const tiers = [
        { q: 100000, badge: "1 Lakh Pack", hot: true },
        { q: 200000, badge: "2 Lakh Pack" },
        { q: 500000, badge: "5 Lakh Pack" },
        { q: 1000000, badge: "10 Lakh Pack" },
      ];
      const renderGrid = (info) => {
        const features = cardFeatures(info);
        const planTitle = info.multi ? `${curP} · ${info.label}` : curP;
        return `<div class="plans">${tiers.map((t) => {
          const base = t.q * info.rateRs;
          const gst = base * PR.gst / 100;
          const total = base + gst;
          const title = `${t.q.toLocaleString("en-IN")} <span>${info.unit}</span>`;
          return `<div class="plan${t.hot ? " plan--hot" : ""} reveal is-in"><span class="plan__badge">${t.badge}</span>
            <small>${esc(planTitle)}</small><h3>${title}</h3>
            <div class="plan__price">${fmt(base)}<small> + ${PR.gst}% GST</small></div>
            <div class="plan__rate">${info.rateLabel} · Total ${fmt(total)}</div>
            <ul>${features}</ul>
            <a class="btn ${t.hot ? "btn--primary" : "btn--ghost"} btn--block" target="_blank" rel="noopener" href="${wa(`Hi SMS Wala, I want ${t.q.toLocaleString("en-IN")} ${planTitle} at ${fmt(base)} + ${PR.gst}% GST (Total ${fmt(total)}).`)}">Buy now</a></div>`;
        }).join("")}</div>`;
      };

      if (list.length > 1) {
        const order = [curSub, ...list.map((_, i) => i).filter((i) => i !== curSub)];
        $("#pcards").innerHTML = order.map((i, pos) => {
          const info = getInfo(i);
          return `<div class="plans-grp${pos === 0 ? " is-selected" : ""}"><div class="plans-grp__h"><h3>${esc(info.label)}</h3><span>${esc(info.rateLabel)} + ${PR.gst}% GST</span></div>${renderGrid(info)}</div>`;
        }).join("");
      } else {
        $("#pcards").innerHTML = renderGrid(getInfo(0));
      }
    };

    range?.addEventListener("input", () => { qty = Math.max(MIN_QTY, +range.value); calc(true); });
    numIn?.addEventListener("input", () => {
      const val = parseInt(numIn.value, 10);
      if (!Number.isFinite(val)) return;
      qty = Math.min(10000000, Math.max(MIN_QTY, val));
      calc(false);
    });
    numIn?.addEventListener("blur", () => {
      const val = parseInt(numIn.value, 10);
      qty = Number.isFinite(val) ? Math.min(10000000, Math.max(MIN_QTY, val)) : MIN_QTY;
      calc(true);
    });
    $("#ppresets")?.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      qty = +b.dataset.q; calc(true);
    });
    subEl?.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      curSub = +b.dataset.sub || 0;
      $$("button", subEl).forEach((x) => x.classList.toggle("is-active", x === b));
      cards(); calc(true);
    });
    $("#ptabs").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      curP = b.dataset.p; curSub = 0;
      $$("#ptabs button").forEach((x) => x.classList.toggle("is-active", x === b));
      renderSub(); cards(); calc(true);
    });
    renderSub(); cards(); calc(true);
  }

  /* ---------------- DLT Pricing cards ---------------- */
  const dlt = $("#dltPlans");
  if (dlt && Array.isArray(window.DLT_PRICING)) {
    dlt.innerHTML = window.DLT_PRICING.map((p) => `
      <div class="plan${p.hot ? " plan--hot" : ""} reveal">
        ${p.badge ? `<span class="plan__badge">${esc(p.badge)}</span>` : ""}
        <small>${esc(p.kicker)}</small>
        <h3>${p.title}</h3>
        <div class="plan__price">₹${Number(p.price).toLocaleString("en-IN")}<small> Incl. GST</small></div>
        <div class="plan__rate">${esc(p.validity)}</div>
        <ul>${p.features.map((f) => `<li>${icon("check")} ${esc(f)}</li>`).join("")}</ul>
        <a class="btn ${p.hot ? "btn--primary" : "btn--ghost"} btn--block" target="_blank" rel="noopener" href="${wa(`Hi SMS Wala, I want ${p.name} at ₹${Number(p.price).toLocaleString("en-IN")} (Incl. GST).`)}">Buy Now</a>
      </div>`).join("");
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

  /* ---------------- Enquiry Popup (shows after 12 seconds or via Get a Quote) ---------------- */
  (function initEnquiryPopup() {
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
                <option>SMPP Provider (Bulk SMS)</option>
                <option>Business Whatsapp (Meta)</option>
                <option>WhatsApp Business API</option>
                <option>RCS Messaging</option>
                <option>Voice Call & IVR</option>
                <option>DLT Support</option>
                <option>Website Development</option>
                <option>Google My Business (GMB)</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div class="eq-field">
            <label>Your Message</label>
            <textarea name="msg" rows="2" placeholder="Tell us about your requirement..."></textarea>
          </div>
          <label class="eq-consent">
            <input type="checkbox" name="consent" required />
            <span>I authorise SMS Wala to contact me via SMS, RCS, WhatsApp or call, and agree to the <a href="privacy-policy.html" target="_blank" rel="noopener">Privacy Policy</a> &amp; <a href="terms-conditions.html" target="_blank" rel="noopener">Terms &amp; Conditions</a>.</span>
          </label>
          <button type="submit" class="enquiry-popup__submit">${icon("whatsapp")} Send Enquiry via WhatsApp</button>
          <div class="enquiry-popup__trust">
            <span>${icon("shield")} No spam</span>
            <span>${icon("bolt")} Reply in 5 min</span>
            <span>${icon("check")} Free consultation</span>
          </div>
        </form>
      </div>`;

    document.body.appendChild(overlay);

    const openPopup = (svc) => {
      const sheet = $("#menuSheet");
      if (sheet?.classList.contains("is-open")) closeSheet(sheet);
      const sel = overlay.querySelector('select[name="service"]');
      if (svc && sel && [...sel.options].some((o) => o.value === svc || o.text === svc)) sel.value = svc;
      overlay.classList.add("is-open");
      document.body.classList.add("no-scroll");
    };
    const closePopup = () => { overlay.classList.remove("is-open"); document.body.classList.remove("no-scroll"); sessionStorage.setItem("sw_eq_closed", "1"); };
    window.SW_QUOTE = openPopup;

    document.addEventListener("click", (e) => {
      const qBtn = e.target.closest(".js-quote");
      if (qBtn) { e.preventDefault(); openPopup(qBtn.dataset.service); }
      const cp = e.target.closest(".js-copy");
      if (cp) {
        const txt = cp.dataset.copy || "";
        if (!cp.dataset.orig) cp.dataset.orig = cp.textContent.trim();
        const done = () => {
          cp.textContent = "Copied!";
          cp.classList.add("is-copied");
          clearTimeout(cp._cpTimer);
          cp._cpTimer = setTimeout(() => {
            cp.textContent = cp.dataset.orig || "Copy";
            cp.classList.remove("is-copied");
          }, 1800);
        };
        const fallbackCopy = () => {
          const ta = document.createElement("textarea"); ta.value = txt; ta.style.cssText = "position:fixed;opacity:0";
          document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch { } ta.remove();
        };
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(txt).then(done).catch(fallbackCopy);
        else fallbackCopy();
      }
    });

    // Show automatically after 12 seconds if not dismissed in this session
    if (!sessionStorage.getItem("sw_eq_closed")) setTimeout(openPopup, 12000);

    // Close handlers
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.closest("[data-eq-close]")) closePopup();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && overlay.classList.contains("is-open")) closePopup(); });

    // Form submit → Google Sheet + WhatsApp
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
      const consentBox = form.elements["consent"];
      const consentWrap = consentBox?.closest(".eq-consent");
      consentWrap?.classList.remove("eq-err");
      if (consentBox && !consentBox.checked) { consentWrap?.classList.add("eq-err"); valid = false; }
      if (!valid) return;
      saveToSheet({
        source: "Consultation Popup",
        name: v("name"),
        phone: "+91 " + v("phone"),
        email: v("email"),
        service: v("service"),
        message: v("msg"),
      });
      const msg = [
        "Hi SMS Wala, I'd like a free consultation.",
        "Name: " + v("name"),
        "Mobile: +91 " + v("phone"),
        v("email") ? "Email: " + v("email") : "",
        "Service: " + v("service"),
        v("msg") ? "Message: " + v("msg") : "",
      ].filter(Boolean).join("\n");
      window.open(wa(msg), "_blank", "noopener");
      form.reset();
      closePopup();
    });
  })();
})();
