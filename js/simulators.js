/* SMS WALA — interactive message simulators (SMS, WhatsApp, RCS, Voice)
   Usage: <div class="studio" data-sims="sms,whatsapp,rcs,voice" data-preset="otp"></div> */
(function () {
  "use strict";
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ic = (k) => (window.SW_ICON ? window.SW_ICON(k) : "");
  const now = () => new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const otp = () => String(Math.floor(100000 + Math.random() * 900000));
  const statusBar = (dark) => `<div class="sb ${dark ? "sb--dark" : ""}"><b>${now()}</b><span><i class="sb__sig"></i><i class="sb__wifi"></i><i class="sb__bat"></i></span></div>`;

  /* =============================== SMS =============================== */
  const SMS_PRESETS = {
    otp: { label: "OTP", route: "T", text: () => `${otp()} is your OTP to log in to your account. Valid for 10 minutes. Do not share it with anyone. - SMSWLA` },
    offer: { label: "Offer", route: "P", text: () => `Festive Sale is LIVE! Flat 30% OFF on everything till Sunday. Shop now: smswala.in/sale T&C apply.` },
    order: { label: "Order update", route: "T", text: () => `Hi Rahul, your order #10${Math.floor(Math.random() * 900 + 100)} has been shipped and will be delivered tomorrow. Track: smswala.in/t/8KD2` },
    appt: { label: "Appointment", route: "T", text: () => `Reminder: Your appointment with Dr. Mehta is tomorrow at 11:30 AM. Reply 1 to confirm or call 9751597514.` },
    welcome: { label: "Welcome", route: "T", text: () => `Welcome to SMS Wala family, Priya! Your account is ready. Need help? Call us anytime on 8801388012.` },
  };
  const sms = {
    name: "SMS", icon: "sms", color: "var(--brand)",
    controls: (p) => `
      <div class="ctl"><label>Choose a message type</label>
        <div class="chips">${Object.entries(SMS_PRESETS).map(([k, v]) => `<button type="button" class="chip ${k === p ? "is-active" : ""}" data-preset="${k}">${v.label}</button>`).join("")}</div></div>
      <div class="ctl ctl--row">
        <div><label>Sender ID</label><input class="in" data-f="sender" maxlength="6" value="SMSWLA" /></div>
        <div><label>Route</label><select class="in" data-f="route"><option value="T">Transactional</option><option value="P">Promotional</option></select></div>
      </div>
      <div class="ctl"><label>Your message <small class="count" data-f="count"></small></label><textarea class="in" rows="4" data-f="text"></textarea></div>
      <button type="button" class="btn btn--primary btn--block" data-act="send">${ic("arrow")} Send SMS</button>
      <ol class="dlr" data-f="dlr"><li>Submitted</li><li>DLT verified</li><li>Sent to operator</li><li>Delivered</li></ol>`,
    screen: () => `<div class="scr scr--sms">${statusBar()}
      <div class="notif" data-f="notif"><i class="notif__ic">${ic("sms")}</i><div><b data-f="nname">SMSWLA</b><small>now</small><p data-f="ntext"></p></div></div>
      <div class="sms-head"><span class="back">‹</span><i class="av" data-f="av">S</i><div><b data-f="hname">SMSWLA</b><small>Business · DLT registered</small></div></div>
      <div class="thread" data-f="thread"><div class="thread__day">Today</div></div>
      <div class="sms-foot">This sender does not accept replies</div></div>`,
    init(root, p) {
      const f = (k) => $(`[data-f="${k}"]`, root);
      const load = (k) => { const pr = SMS_PRESETS[k] || SMS_PRESETS.otp; f("text").value = pr.text(); f("route").value = pr.route; upd(); };
      const upd = () => {
        const t = f("text").value, uni = /[^\x00-\x7F₹]/.test(t), per = uni ? 70 : 160, multi = uni ? 67 : 153;
        const parts = t.length <= per ? 1 : Math.ceil(t.length / multi);
        f("count").textContent = `${t.length} chars · ${parts} credit${parts > 1 ? "s" : ""}${uni ? " · Unicode" : ""}`;
        const s = (f("sender").value || "SMSWLA").toUpperCase().replace(/[^A-Z]/g, "");
        f("hname").textContent = f("nname").textContent = `VM-${s}-${f("route").value === "P" ? "P" : "T"}`;
        f("av").textContent = s[0] || "S";
      };
      $$(".chip", root).forEach((c) => c.addEventListener("click", () => { $$(".chip", root).forEach((x) => x.classList.toggle("is-active", x === c)); load(c.dataset.preset); }));
      ["text", "sender", "route"].forEach((k) => f(k).addEventListener("input", upd));
      load(p);
      this.send = async () => {
        const text = f("text").value.trim(); if (!text) return;
        const steps = $$("li", f("dlr")); steps.forEach((s) => s.className = "");
        for (let i = 0; i < steps.length; i++) { steps[i].className = "is-on"; await sleep(380); steps[i].className = "is-done"; }
        steps[3].dataset.t = (0.8 + Math.random() * 0.9).toFixed(1) + "s";
        f("ntext").textContent = text; const n = f("notif"); n.classList.remove("is-show"); void n.offsetWidth; n.classList.add("is-show");
        const th = f("thread"); th.insertAdjacentHTML("beforeend", `<div class="bub bub--in">${esc(text).replace(/(\b\d{6}\b)/, "<mark>$1</mark>").replace(/(smswala\.in\/\S+)/g, "<u>$1</u>")}<time>${now()}</time></div>`);
        th.scrollTop = th.scrollHeight;
        setTimeout(() => n.classList.remove("is-show"), 3200);
      };
    },
  };

  /* ============================= WHATSAPP ============================= */
  const WA_PRESETS = {
    order: { label: "Order update", media: null,
      text: "Hi Rahul 👋\nYour order *#10482* is out for delivery and will reach you today by 6 PM. 🚚",
      buttons: ["Track order", "Talk to support"],
      replies: { "Track order": "📍 Your parcel is 3.2 km away. Live tracking: smswala.in/t/8KD2", "Talk to support": "Sure! Connecting you to our support team. Average wait time: 1 min ⏱️" } },
    offer: { label: "Offer with image", media: "offer",
      text: "🎉 *Festive Mega Sale*\nFlat *30% OFF* on the entire collection. Only till Sunday!",
      buttons: ["Shop now", "Not interested"],
      replies: { "Shop now": "Great choice! 🛍️ Here is your 30% coupon: *FEST30*. Shop: smswala.in/sale", "Not interested": "No problem, we won't send more offers on this campaign. 🙏" } },
    appt: { label: "Appointment", media: null,
      text: "Hello Priya,\nReminder for your appointment at *City Care Clinic* tomorrow, 11:30 AM. 🩺",
      buttons: ["Confirm", "Reschedule"],
      replies: { "Confirm": "✅ Confirmed! See you tomorrow at 11:30 AM.", "Reschedule": "📅 Available slots: 2:00 PM, 4:30 PM, 6:00 PM. Reply with a time." } },
    bot: { label: "Chatbot", media: null,
      text: "Welcome to *SMS Wala* 🙏\nHow can we help you today?",
      buttons: ["Pricing", "Free demo", "Call me"],
      replies: { "Pricing": "Bulk SMS starts at just *8 paise* per message. 💰 Full pricing: smswala.in/pricing", "Free demo": "Awesome! 🎯 Our expert will set up a free demo for you within 1 hour.", "Call me": "📞 Done! Our team will call you within 10 minutes." } },
  };
  const whatsapp = {
    name: "WhatsApp", icon: "whatsapp", color: "#16A34A",
    controls: (p) => `
      <div class="ctl"><label>Choose a template</label>
        <div class="chips">${Object.entries(WA_PRESETS).map(([k, v]) => `<button type="button" class="chip ${k === p ? "is-active" : ""}" data-preset="${k}">${v.label}</button>`).join("")}</div></div>
      <div class="ctl"><label>Business name</label><input class="in" data-f="biz" maxlength="24" value="SMS Wala" /></div>
      <div class="ctl"><label>Message</label><textarea class="in" rows="4" data-f="text"></textarea></div>
      <button type="button" class="btn btn--wa btn--block" data-act="send">${ic("whatsapp")} Send on WhatsApp</button>
      <p class="ctl__hint">Tip: tap the buttons inside the phone to see automatic replies.</p>`,
    screen: () => `<div class="scr scr--wa">${statusBar(true)}
      <div class="wa-head"><span class="back">‹</span><i class="av av--wa" data-f="av">S</i><div><b><span data-f="hname">SMS Wala</span> <i class="vbadge">${ic("check")}</i></b><small>Business account</small></div></div>
      <div class="wa-body" data-f="thread"><div class="wa-sys">🔒 Messages from this business are secured</div></div>
      <div class="wa-input"><span>Message</span><i>${ic("voice")}</i></div></div>`,
    init(root, p) {
      const f = (k) => $(`[data-f="${k}"]`, root); let cur = WA_PRESETS[p] || WA_PRESETS.order;
      const load = (k) => { cur = WA_PRESETS[k] || WA_PRESETS.order; f("text").value = cur.text; };
      const upd = () => { const b = f("biz").value || "SMS Wala"; f("hname").textContent = b; f("av").textContent = b[0]; };
      $$(".chip", root).forEach((c) => c.addEventListener("click", () => { $$(".chip", root).forEach((x) => x.classList.toggle("is-active", x === c)); load(c.dataset.preset); }));
      f("biz").addEventListener("input", upd); load(p); upd();
      const fmt = (t) => esc(t).replace(/\*(.+?)\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
      const th = f("thread");
      const push = (h) => { th.insertAdjacentHTML("beforeend", h); th.scrollTo({ top: th.scrollHeight, behavior: "smooth" }); };
      this.send = async () => {
        const tpl = cur, text = f("text").value.trim(); if (!text) return;
        push(`<div class="wa-msg">${tpl.media ? `<div class="wa-media wa-media--${tpl.media}"><span>30%<small>OFF</small></span></div>` : ""}
          <p>${fmt(text)}</p><time>${now()}</time>
          <div class="wa-btns">${tpl.buttons.map((b) => `<button type="button" data-reply="${esc(b)}">↩ ${esc(b)}</button>`).join("")}</div></div>`);
      };
      th.addEventListener("click", async (e) => {
        const b = e.target.closest("[data-reply]"); if (!b || b.disabled) return;
        $$("button", b.parentElement).forEach((x) => (x.disabled = true));
        const lbl = b.dataset.reply; push(`<div class="wa-msg wa-msg--out"><p>${esc(lbl)}</p><time>${now()} <i class="ticks">✓✓</i></time></div>`);
        await sleep(400); push(`<div class="wa-msg wa-typing"><i></i><i></i><i></i></div>`);
        await sleep(1100); $(".wa-typing", th)?.remove();
        const rep = Object.values(WA_PRESETS).map((x) => x.replies[lbl]).find(Boolean) || "Thanks! Our team will get back to you shortly. 🙏";
        push(`<div class="wa-msg"><p>${fmt(rep)}</p><time>${now()}</time></div>`);
      });
    },
  };

  /* =============================== RCS =============================== */
  const RCS_PRESETS = {
    carousel: { label: "Product carousel", intro: "Hi! 👋 Our new collection just dropped. Swipe to explore:",
      cards: [["👟", "Run Pro Sneakers", "₹2,499 · 40% off today", "var(--brand-2)"], ["⌚", "Smart Watch X", "₹3,999 · Free delivery", "#7C3AED"], ["🎧", "Air Buds 2", "₹1,799 · Best seller", "#0EA5E9"]],
      chips: ["Shop now", "Call store", "Store location"] },
    event: { label: "Event invite", intro: "You're invited! 🎟️",
      cards: [["🎤", "Business Growth Summit", "Sat, 14 Dec · Rajpura · Free entry", "var(--brand)"]],
      chips: ["Register", "Add to calendar", "Get directions"] },
    loan: { label: "Rich card", intro: "Good news, Amit! 🎉",
      cards: [["🏦", "Pre-approved loan of ₹5,00,000", "Instant approval · Low interest from 10.5%", "#16A34A"]],
      chips: ["Check offer", "Talk to agent", "Not now"] },
  };
  const RCS_REPLY = { "Shop now": "🛍️ Opening the store… Use code RCS10 for an extra 10% off!", "Call store": "📞 Calling our store at +91 97515 97514", "Store location": "📍 SCO 1959, Rajpura, Patiala (Pb.) - 140401. Open 10 AM to 8 PM.", "Register": "✅ You're registered! Your entry pass has been sent.", "Add to calendar": "📅 Added to your calendar for Sat, 14 Dec.", "Get directions": "🗺️ Opening maps to the venue…", "Check offer": "💳 Your offer is ready. Complete KYC in 2 minutes.", "Talk to agent": "👩‍💼 An agent will call you in 5 minutes.", "Not now": "👍 No problem. We'll keep this offer for 7 days." };
  const rcs = {
    name: "RCS", icon: "rcs", color: "#7C3AED",
    controls: (p) => `
      <div class="ctl"><label>Choose a rich message</label>
        <div class="chips">${Object.entries(RCS_PRESETS).map(([k, v]) => `<button type="button" class="chip ${k === p ? "is-active" : ""}" data-preset="${k}">${v.label}</button>`).join("")}</div></div>
      <div class="ctl ctl--row">
        <div><label>Brand name</label><input class="in" data-f="brand" maxlength="22" value="Style Bazaar" /></div>
        <div><label>Brand colour</label><input class="in in--color" type="color" data-f="color" value="#A51E22" /></div>
      </div>
      <button type="button" class="btn btn--violet btn--block" data-act="send">${ic("rcs")} Send RCS message</button>
      <p class="ctl__hint">Swipe the cards and tap the suggestions inside the phone.</p>`,
    screen: () => `<div class="scr scr--rcs">${statusBar()}
      <div class="rcs-head"><span class="back">‹</span><i class="av" data-f="av">S</i><div><b><span data-f="bname">Style Bazaar</span> <i class="vbadge vbadge--blue">${ic("check")}</i></b><small>Verified business</small></div></div>
      <div class="rcs-body" data-f="thread"></div>
      <div class="rcs-chips" data-f="chips"></div>
      <div class="rcs-input"><span>RCS message</span></div></div>`,
    init(root, p) {
      const f = (k) => $(`[data-f="${k}"]`, root); let cur = RCS_PRESETS[p] || RCS_PRESETS.carousel;
      const rgb = getComputedStyle(document.documentElement).getPropertyValue("--brand-rgb").split(",").map((x) => (+x).toString(16).padStart(2, "0"));
      if (rgb.length === 3) f("color").value = "#" + rgb.join("");
      const upd = () => { const b = f("brand").value || "Brand"; f("bname").textContent = b; f("av").textContent = b[0]; root.style.setProperty("--rc", f("color").value); };
      $$(".chip", root).forEach((c) => c.addEventListener("click", () => { $$(".chip", root).forEach((x) => x.classList.toggle("is-active", x === c)); cur = RCS_PRESETS[c.dataset.preset]; }));
      f("brand").addEventListener("input", upd); f("color").addEventListener("input", upd); upd();
      const th = f("thread"); const push = (h) => { th.insertAdjacentHTML("beforeend", h); th.scrollTo({ top: th.scrollHeight, behavior: "smooth" }); };
      this.send = async () => {
        const c = cur; f("chips").innerHTML = "";
        push(`<div class="rb">${esc(c.intro)}</div>`); await sleep(350);
        push(`<div class="rcards ${c.cards.length === 1 ? "rcards--one" : ""}">${c.cards.map((k) => `<div class="rcard"><div class="rcard__img" style="--cc:${k[3]}"><span>${k[0]}</span></div><b>${esc(k[1])}</b><small>${esc(k[2])}</small><div class="rcard__btns"><button type="button" data-reply="${esc(c.chips[0])}">${esc(c.chips[0])}</button></div></div>`).join("")}</div>`);
        await sleep(300); f("chips").innerHTML = c.chips.map((x) => `<button type="button" data-reply="${esc(x)}">${esc(x)}</button>`).join("");
      };
      root.addEventListener("click", async (e) => {
        const b = e.target.closest(".scr--rcs [data-reply]"); if (!b) return;
        const l = b.dataset.reply; f("chips").innerHTML = "";
        push(`<div class="rb rb--out">${esc(l)}</div>`); await sleep(800);
        push(`<div class="rb">${esc(RCS_REPLY[l] || "Thanks! We'll be in touch.")}</div>`);
        await sleep(200); f("chips").innerHTML = cur.chips.filter((x) => x !== l).map((x) => `<button type="button" data-reply="${esc(x)}">${esc(x)}</button>`).join("");
      });
    },
  };

  /* =============================== VOICE =============================== */
  const VOICE_TEXT = {
    "en-IN": "Namaste! This is a message from S M S Wala. Our festive offer is live, with flat thirty percent off on all plans. Press 1 to talk to our sales team, or press 2 to get details on S M S.",
    "hi-IN": "नमस्ते! यह एस एम एस वाला की ओर से एक संदेश है। हमारा त्योहारी ऑफर शुरू हो गया है, सभी प्लान पर तीस प्रतिशत की छूट। सेल्स टीम से बात करने के लिए 1 दबाएँ, या एस एम एस पर जानकारी के लिए 2 दबाएँ।",
  };
  const voice = {
    name: "Voice call", icon: "voice", color: "#F59E0B",
    controls: () => `
      <div class="ctl ctl--row">
        <div><label>Language</label><select class="in" data-f="lang"><option value="en-IN">English</option><option value="hi-IN">हिन्दी Hindi</option></select></div>
        <div><label style="display:block">Call <b data-f="nlbl">10,000</b> people</label><input type="range" class="range" data-f="num" min="1000" max="100000" step="1000" value="10000" /></div>
      </div>
      <div class="ctl"><label>Voice message (text to speech)</label><textarea class="in" rows="4" data-f="text"></textarea></div>
      <button type="button" class="btn btn--amber btn--block" data-act="send">${ic("voice")} Start voice campaign</button>
      <div class="vstats"><div><b data-f="s1">0</b><small>Dialled</small></div><div><b data-f="s2">0</b><small>Answered</small></div><div><b data-f="s3">0</b><small>Pressed 1</small></div></div>
      <p class="ctl__hint">🔊 Turn your sound on and answer the call in the phone.</p>`,
    screen: () => `<div class="scr scr--voice" data-state="idle">${statusBar(true)}
      <div class="v-idle"><b class="v-clock">${new Date().toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true }).replace(/\s?[ap]m/i, "")}</b><small>${new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}</small></div>
      <div class="v-call">
        <div class="v-ava"><i></i><i></i><i></i><span>SW</span></div>
        <b class="v-name">SMSWLA Voice</b><small class="v-sub" data-f="vsub">Incoming voice call…</small>
        <div class="v-wave" data-f="wave">${"<i></i>".repeat(24)}</div>
        <p class="v-cap" data-f="cap"></p>
        <div class="v-keys" data-f="keys"><button type="button" data-k="1">1<small>Sales</small></button><button type="button" data-k="2">2<small>SMS info</small></button></div>
        <div class="v-btns"><button type="button" class="v-dec" data-act="decline">${ic("tollfree")}</button><button type="button" class="v-acc" data-act="accept">${ic("tollfree")}</button></div>
      </div></div>`,
    init(root) {
      const f = (k) => $(`[data-f="${k}"]`, root), scr = $(".scr--voice", root);
      const setText = () => (f("text").value = VOICE_TEXT[f("lang").value]);
      f("lang").addEventListener("change", setText); setText();
      const upn = () => (f("nlbl").textContent = (+f("num").value).toLocaleString("en-IN"));
      f("num").addEventListener("input", upn); upn();
      let timer, t0, anim;
      const state = (s) => (scr.dataset.state = s);
      const stopAll = () => { clearInterval(timer); if ("speechSynthesis" in window) speechSynthesis.cancel(); };
      const count = (el, end, ms) => { const s = performance.now(); const st = (t) => { const p = Math.min(1, (t - s) / ms); el.textContent = Math.round(end * p).toLocaleString("en-IN"); if (p < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); };
      this.send = () => {
        stopAll(); state("ring"); f("vsub").textContent = "Incoming voice call…"; f("cap").textContent = "";
        const N = +f("num").value; count(f("s1"), N, 2500); count(f("s2"), Math.round(N * 0.64), 4000); f("s3").textContent = "0";
        anim = () => count(f("s3"), Math.round(N * 0.64 * 0.21), 2500);
      };
      const end = (msg) => { stopAll(); f("vsub").textContent = msg || "Call ended"; state("ended"); setTimeout(() => state("idle"), 2200); };
      const speak = (text, lang) => new Promise((res) => {
        const words = text.split(/\s+/); let i = 0;
        const cap = () => { f("cap").innerHTML = words.map((w, j) => `<span class="${j < i ? "on" : ""}">${esc(w)}</span>`).join(" "); };
        if ("speechSynthesis" in window) {
          const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = 0.98;
          const v = speechSynthesis.getVoices().find((x) => x.lang === lang) || speechSynthesis.getVoices().find((x) => x.lang.startsWith(lang.slice(0, 2)));
          if (v) u.voice = v;
          u.onboundary = () => { i++; cap(); };
          let done = false; const fin = () => { if (!done) { done = true; i = words.length; cap(); res(); } };
          u.onend = fin; u.onerror = fin;
          speechSynthesis.speak(u);
          setTimeout(fin, words.length * 520 + 2500);
          const tick = setInterval(() => { if (done) return clearInterval(tick); if (!("onboundary" in u) || i === 0) { i = Math.min(words.length, i + 1); cap(); } }, 420);
        } else { const t = setInterval(() => { i++; cap(); if (i >= words.length) { clearInterval(t); res(); } }, 330); }
      });
      scr.addEventListener("click", async (e) => {
        const a = e.target.closest("[data-act]"), k = e.target.closest("[data-k]");
        if (a?.dataset.act === "decline") return end("Call declined");
        if (a?.dataset.act === "accept" && scr.dataset.state === "ring") {
          state("live"); t0 = Date.now();
          timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); f("vsub").textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }, 500);
          await speak(f("text").value, f("lang").value);
          if (scr.dataset.state === "live") state("keys");
        }
        if (k && scr.dataset.state === "keys") {
          f("cap").textContent = k.dataset.k === "1" ? "✅ Connecting you to our sales team…" : "📩 Details sent to you by SMS. Thank you!";
          anim && anim(); state("live"); setTimeout(() => end("Call completed"), 2200);
        }
      });
    },
  };

  const SIMS = { sms, whatsapp, rcs, voice };

  /* =============================== Mount =============================== */
  function mount(el) {
    const types = (el.dataset.sims || "sms").split(",").map((s) => s.trim()).filter((t) => SIMS[t]);
    const preset = el.dataset.preset || "";
    const multi = types.length > 1;
    el.innerHTML = `
      ${multi ? `<div class="studio__tabs" role="tablist">${types.map((t, i) => `<button type="button" role="tab" class="stab ${i ? "" : "is-active"}" data-t="${t}" style="--c:${SIMS[t].color}"><i>${ic(SIMS[t].icon)}</i>${SIMS[t].name}</button>`).join("")}</div>` : ""}
      <div class="studio__panes">${types.map((t, i) => {
        const pr = preset || { sms: "otp", whatsapp: "order", rcs: "carousel", voice: "" }[t];
        return `<div class="studio__pane ${i ? "" : "is-active"}" data-pane="${t}" data-pr="${pr}">
          <div class="studio__ctrl">${SIMS[t].controls(pr)}</div>
          <div class="studio__stage"><div class="device"><div class="device__island"></div>${SIMS[t].screen()}</div></div>
        </div>`;
      }).join("")}</div>`;
    const inst = {};
    $$(".studio__pane", el).forEach((pane) => {
      const t = pane.dataset.pane, o = Object.create(SIMS[t]); o.init(pane, pane.dataset.pr); inst[t] = o;
      $(`[data-act="send"]`, pane).addEventListener("click", () => { o.send(); if (innerWidth < 900) $(".device", pane).scrollIntoView({ behavior: "smooth", block: "center" }); });
    });
    const played = new Set();
    const autoplay = (t) => { if (played.has(t)) return; played.add(t); setTimeout(() => inst[t].send(), 500); };
    $$(".stab", el).forEach((b) => b.addEventListener("click", () => {
      $$(".stab", el).forEach((x) => x.classList.toggle("is-active", x === b));
      $$(".studio__pane", el).forEach((p) => p.classList.toggle("is-active", p.dataset.pane === b.dataset.t));
      autoplay(b.dataset.t);
    }));
    const io = new IntersectionObserver((en) => { if (en[0].isIntersecting) { autoplay(types[0]); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    if (location.hash && el.id && location.hash.slice(1) === el.id) autoplay(types[0]);
    el._sims = inst;
  }
  document.querySelectorAll(".studio").forEach(mount);
  if ("speechSynthesis" in window) speechSynthesis.getVoices();

  /* Hero test-SMS → also show it in the hero phone */
  document.addEventListener("sw:testsent", () => {});
})();
