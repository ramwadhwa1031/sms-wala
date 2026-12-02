/* ==========================================================================
   SMS WALA — EDIT YOUR CONTENT HERE
   Contact details, test-SMS API, client panels, announcements, pricing, reviews.
   ========================================================================== */

window.SITE = {
  /* WEBSITE COLOUR THEME — choose one:
     "whatsapp"  green & white (like WhatsApp)
     "gradient"  colourful purple → pink → orange
     "red"       original SMS Wala logo red                                   */
  theme: "red",

  phoneSales: "+91 97515 97514",
  phoneSupport: "+91 88013 88012",
  whatsapp: "919751597514",            // country code + number, no spaces or +
  email: "office@smswala.in",
  address: "SCO 1959, Rajpura, Patiala (Pb.) - 140401",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6877.706507786352!2d76.57881081104277!3d30.468594316894922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fdd00179752d9%3A0xc2f592df9aced73e!2sSMSWala%20India!5e0!3m2!1sen!2sin!4v1796189563473!5m2!1sen!2sin",
  facebook: "https://www.facebook.com/share/1BjtsowYGq/?mibextid=wwXIfr",
  instagram: "https://www.instagram.com/smswala.in?gwpx=MWJxbnk1bjlremJrcA==",
};

/* --------------------------------------------------------------------------
   "TEST OUR SERVICE" — sends a real test SMS
   Uses the same API as your current WordPress site (the SMS API key stays
   safely on your WordPress server, never in this public code).
   IMPORTANT: this keeps working only while WordPress is reachable at this
   address. If you point smswala.in to GitHub Pages, move WordPress to a
   subdomain (e.g. wp.smswala.in) and update the url below.
   Set url to "" to send test requests to WhatsApp instead.
   -------------------------------------------------------------------------- */
window.TEST_SMS = {
  url: "https://smswala.in/wp-admin/admin-ajax.php",
  method: "POST",
  body: { action: "send_sms", phone_number: "{mobile}", send_sms: "true" },
  cooldownMinutes: 10,    // one test per visitor in this time
};

/* --------------------------------------------------------------------------
   CLIENT AREA — your login panels
   icon: sms, whatsapp, rcs, voice, ivr, tollfree, missedcall, mail, wallet
   -------------------------------------------------------------------------- */
window.PANELS = [
  { name: "Bulk SMS", url: "http://sms.smswala.in", icon: "sms", color: "var(--brand)" },
  { name: "Bulk WhatsApp", url: "http://sms.smswala.in", icon: "whatsapp", color: "#16A34A" },
  { name: "Meta WhatsApp", url: "http://sms.smswala.in", icon: "whatsapp", color: "#0F766E" },
  { name: "RCS Messages", url: "http://sms.smswala.in", icon: "rcs", color: "#7C3AED" },
  { name: "Business WhatsApp", url: "https://app.wabasms.in", icon: "whatsapp", color: "#128C7E" },
  { name: "Voice Call (OBD)", url: "http://vcall.smswala.in", icon: "voice", color: "#F59E0B" },
  { name: "Bulk Email", url: "http://email.smswala.in", icon: "mail", color: "#0891B2" },
  { name: "Miss Call Services", url: "http://misscall.smswala.in", icon: "missedcall", color: "var(--brand-2)" },
  { name: "IVR Service", url: "http://ivr.smswala.in", icon: "ivr", color: "#DB2777" },
  { name: "Toll-Free Services", url: "http://tollfree.smswala.in", icon: "tollfree", color: "#2563EB" },
  { name: "Payment", url: "contact.html#pay", icon: "wallet", color: "#334155" },
];

/* --------------------------------------------------------------------------
   ANNOUNCEMENTS (Home page slider)
   - Image + text: image, title, text, optional tag and button.
   - Image only:   just image (and optional link).
   Images go in assets/announcements/ (1600 x 900 works best).
   Remove all items to hide the section.
   -------------------------------------------------------------------------- */
window.ANNOUNCEMENTS = [
  {
    key: "election",
    badge: "Election Campaign",
    badgeIcon: "vote",
    artImg: "assets/announcements/election-3d.png",
    title: "Run a Smarter & More Effective <em>Election Campaign</em>",
    text: "Reach every voter, build awareness, share your manifesto and drive higher engagement with our multi-channel election communication suite.",
    suiteTitle: "Complete Election Campaign Suite",
    channels: [
      { icon: "sms", title: "Bulk SMS", sub: "High Reach & Immediate" },
      { icon: "whatsapp", title: "Bulk WhatsApp", sub: "Rich Media & Updates" },
      { icon: "rcs", title: "RCS Messaging", sub: "Branded, Rich & Interactive" },
      { icon: "voice", title: "Voice Call (IVR)", sub: "Mass Outreach & Appeals" },
      { icon: "headset", title: "Other Services", sub: "Missed Call, Short URL, Reports & More" },
    ],
    benefits: ["Wider Voter Reach", "Higher Engagement", "Customized Support"],
    cta: {
      label: "Get Election Campaign Pack",
      waText: "Hi SMS Wala, I want the Election Campaign Pack (Bulk SMS, WhatsApp, RCS & Voice Call).",
    },
  },
  {
    key: "admission",
    badge: "Admission Campaign",
    badgeIcon: "cap",
    artImg: "assets/announcements/admission-3d.png",
    title: "Boost Your <em>Admissions</em> with Targeted Outreach",
    text: "Attract more students, promote your courses, share admission updates and keep applicants & parents informed with our multi-channel communication suite.",
    suiteTitle: "Complete Admission Promotion Suite",
    channels: [
      { icon: "sms", title: "Bulk SMS", sub: "Admission alerts & reminders" },
      { icon: "whatsapp", title: "Bulk WhatsApp", sub: "Brochures, forms & updates" },
      { icon: "rcs", title: "RCS Messaging", sub: "Branded admission promotions" },
      { icon: "bell", title: "Notification & Alerts", sub: "Application, fee & result updates" },
      { icon: "headset", title: "Other Services", sub: "Missed call, IVR, short URL, reports & more" },
    ],
    benefits: ["Reach More Students", "Higher Enquiries", "Better Conversions"],
    cta: {
      label: "Get Admission Campaign Pack",
      waText: "Hi SMS Wala, I want the Admission Campaign Pack for my school/college/university.",
    },
  },
  {
    key: "business",
    badge: "Festive & Growth Pack",
    badgeIcon: "rocket",
    artImg: "assets/announcements/business-3d.png",
    title: "Supercharge Your <em>Sales &amp; Growth</em> Campaigns",
    text: "Launch seasonal offers, OTP alerts, DLT-ready campaigns and automated WhatsApp funnels with 20% bonus credits on qualifying packs.",
    suiteTitle: "Complete Business Messaging Suite",
    channels: [
      { icon: "otp", title: "Transactional SMS", sub: "24/7 OTPs & Instant Alerts" },
      { icon: "whatsapp", title: "Business Whatsapp", sub: "Catalogs & Flows (50p + GST)" },
      { icon: "api", title: "WhatsApp API", sub: "25p Utility & ₹1 Marketing" },
      { icon: "bolt", title: "SMPP Gateway", sub: "High-TPS Bulk Termination" },
      { icon: "shield", title: "DLT Support", sub: "Entity, Headers & Templates" },
    ],
    benefits: ["20% Extra Credits", "Direct Operator Routes", "Same-Day Go-Live"],
    cta: {
      label: "Get Business Campaign Pack",
      waText: "Hi SMS Wala, I'd like details on the Business Campaign Pack & festive extra credits.",
    },
  },
];

/* --------------------------------------------------------------------------
   HOME HERO VIDEO SLIDER (top of the Home page)
   One slide per service. Each plays its 10-second clip from assets/videos/
   and then moves to the next. Wrap the words to highlight in <em></em>.
   To add your own clip: put name.mp4 (+ optional name.webm and name.jpg
   poster, 540 x 960 vertical) in assets/videos/ and add a slide here.
   -------------------------------------------------------------------------- */
window.HERO_SLIDES = [
  {
    tab: "Bulk SMS", icon: "sms", color: "",
    video: "assets/videos/sms",
    eyebrow: "Transactional & promotional SMS",
    title: "Reach every phone in India in <em>seconds</em>",
    text: "OTPs, alerts and offers delivered to lakhs of customers, even on DND numbers, from one simple panel.",
    points: ["DLT ready", "Free setup", "Live delivery reports"],
    price: "From 8 paise / SMS",
    link: "transactional-sms.html",
    chips: ["OTP delivered in 1.2s", "48,520 sent today"],
  },
  {
    tab: "WhatsApp", icon: "whatsapp", color: "#25D366",
    video: "assets/videos/whatsapp",
    eyebrow: "Meta WhatsApp Business Marketing",
    title: "Market where your customers <em>chat</em>",
    text: "Official Meta WhatsApp Business API with templates, catalogs, click-to-WhatsApp ads, automated flows and verified green tick.",
    points: ["Meta Cloud API", "Catalogs & Flows", "Click-to-WA Ads"],
    price: "From 6 paise / message",
    link: "whatsapp.html",
    chips: ["Auto-reply in 1 sec", "Coupon claimed"],
  },
  {
    tab: "RCS", icon: "rcs", color: "#A78BFA",
    video: "assets/videos/rcs",
    eyebrow: "RCS Business Messaging",
    title: "Turn every SMS into a <em>branded store</em>",
    text: "Your logo, product cards and tap-to-buy buttons, right inside your customer's messages app.",
    points: ["Verified sender", "Carousels", "No app needed"],
    price: "Rich messages, no app download",
    link: "rcs-messaging.html",
    chips: ["Verified business", "Tap to buy"],
  },
  {
    tab: "Voice Call", icon: "voice", color: "#FBBF24",
    video: "assets/videos/voice-call",
    eyebrow: "Bulk voice call & IVR",
    title: "Your voice in <em>thousands of phones</em> at once",
    text: "Recorded or text-to-speech calls in any language. Customers press 1 and you get a hot lead.",
    points: ["Any language", "Press 1 leads", "IVR & toll-free"],
    price: "Election & campaign ready",
    link: "voice-call.html",
    chips: ["Call answered", "Pressed 1 for sales"],
  },
  {
    tab: "DLT Support", icon: "shield", color: "#38BDF8",
    video: "assets/videos/dlt",
    eyebrow: "DLT priority support",
    title: "DLT registration, <em>done for you</em>",
    text: "Our experts register your entity, sender IDs and templates, and fix rejections, so you go live faster.",
    points: ["Entity & sender ID", "Template approvals", "Priority help"],
    price: "Go live the same week",
    link: "dlt-priority-support.html",
    chips: ["Template approved", "Ready to send"],
  },
];

/* --------------------------------------------------------------------------
   PRICING (from your current pricing page). Rates in paise, GST extra.
   -------------------------------------------------------------------------- */
window.PRICING = {
  gst: 18,
  plans: {
    "SMS OTP": [{ qty: 100000, price: 12000 }],
    "SMS Marketing": [{ qty: 100000, price: 8000 }],
    "SMS Transactional": [{ qty: 100000, price: 10000 }],
    "Virtual WhatsApp Marketing": [{ qty: 100000, price: 6000 }],
    "Business Whatsapp (Meta)": [{ qty: 1, paise: 50, perMsg: true }],
    "WhatsApp Business API": [
      { key: "utility", label: "Utility Messages", qty: 1, paise: 25, perMsg: true },
      { key: "marketing", label: "Marketing Messages", qty: 1, paise: 100, perMsg: true },
    ],
    "Voice (OBD)": [{ qty: 100000, price: 17000 }],
    "RCS Messaging": [{ qty: 100000, price: 25000 }],
  },
};

window.DLT_PRICING = [
  {
    kicker: "DLT SUPPORT",
    title: "DLT <span>(Template)</span>",
    name: "DLT (Template)",
    price: 3999,
    validity: "Validity: ONE TIME",
    features: ["DLT Registration", "Sender ID", "Template Registration", "One Time", "We accept Online/Offline Payment"],
  },
  {
    kicker: "DLT SUPPORT",
    title: "DLT Registration <span>(Complete)</span>",
    name: "DLT Registration (Complete - 1 Month)",
    price: 5999,
    validity: "Validity: ONE MONTH",
    badge: "Most popular",
    hot: true,
    features: ["DLT Registration", "Sender ID", "Template Registration", "One Month", "We accept Online/Offline Payment"],
  },
  {
    kicker: "DLT PRIORITY SUPPORT",
    title: "DLT <span>(Complete)</span>",
    name: "DLT (Complete - 1 Year)",
    price: 9999,
    validity: "Validity: ONE YEAR",
    features: ["DLT Registration", "Sender ID", "Template Registration", "One Year", "We accept Online/Offline Payment"],
  },
];

window.CLIENT_LOGOS = [
  { name: "Marwadi University", logo: "assets/clients/marwadi-university.svg" },
  { name: "RIMT University", logo: "assets/clients/rimt-university.jpg" },
  { name: "Punjabi University", logo: "assets/clients/punjabi-university.avif" },
  { name: "Amity University", logo: "assets/clients/amity-university.png" },
  { name: "JK Business School", logo: "assets/clients/jk-business-school.png" },
  { name: "Genesis Classes", logo: "assets/clients/genesis-classes.png" },
  { name: "Adesh University", logo: "assets/clients/adesh-university.png" },
  { name: "Sportking", logo: "assets/clients/sportking.png" },
  { name: "AECC Global", logo: "assets/clients/aecc-global.png" },
  { name: "Tallento.ai", logo: "assets/clients/tallento-ai.png" },
  { name: "Kidzee School", logo: "assets/clients/kidzee-school.svg" },
  { name: "Jaipuria School", logo: "assets/clients/jaipuria-school.png" },
  { name: "Uttarakhand Sports Board", logo: "assets/clients/uttarakhand-sports-board.png" },
  { name: "OPJS University", logo: "assets/clients/opjs-university.png" },
  { name: "Sanfort Schools", logo: "assets/clients/sanfort-schools.png" },
  { name: "Studd Muffyn", logo: "assets/clients/studd-muffyn.avif" },
  { name: "Nuskhe By Paras", logo: "assets/clients/nuskhe-by-paras.avif" },
  { name: "Adhunik Crop Care", logo: "assets/clients/adhunik-crop-care.avif" },
  { name: "Avantika University", logo: "assets/clients/avantika-university.svg" },
  { name: "Duratech Cement", logo: "assets/clients/duratech-cement.png" },
  { name: "Headmasters", logo: "assets/clients/headmasters.webp" },
  { name: "Octave Clothing", logo: "assets/clients/octave-clothing.webp" },
];

window.TESTIMONIALS = [
  {
    name: "Mr. Ramesh", role: "Retail business owner",
    text: "Our engagement and sales went up after we started targeted promotions with SMS Wala. Simple, fast and reliable."
  },
  {
    name: "Mr. Sumit", role: "Education institute",
    text: "Quick response from the team every time and a great return on what we spend. Highly recommended."
  },
  {
    name: "Mrs. Kavita", role: "Healthcare",
    text: "Messages go out fast and the panel is very easy to use. Reliable service we can count on."
  },
];

/* Apply the chosen theme straight away (before the page paints) */
document.documentElement.dataset.theme = window.SITE.theme || "whatsapp";
(function () {
  const c = { whatsapp: "#0F8A6C", gradient: "#6D28D9", red: "#A51E22" }[window.SITE.theme] || "#0F8A6C";
  const m = document.createElement("meta"); m.name = "theme-color"; m.content = c; document.head.appendChild(m);
})();
