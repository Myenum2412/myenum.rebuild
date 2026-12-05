/* Kit fragments (assets/ui/<name>/fragment.html) rewritten to MyEnum's own work.
   Every name, number and app is the client's subject: The Doctor Pro, the websites, apps,
   stores and campaigns the agency builds. */

const check = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.2 2.3 2.3 4.7-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ico = (id: string) => `<img data-icon="${id}" src="/assets/icons/${id}.svg" alt="">`;

/* The Doctor Pro: the clinic's month (the app-frame open pane). November 2026 starts on a Sunday. */
export function clinicCalendar() {
  const out = [26, 27, 28, 29, 30, 31].map((d) => `<span class="ui-cal__d is-out"><b>${d}</b></span>`);
  const days: string[] = [];
  for (let d = 1; d <= 30; d++) {
    const cls = d === 25 ? " is-today" : d === 23 ? " is-start" : d === 27 ? " is-end" : d > 23 && d < 27 ? " is-in" : d === 30 ? " is-mark" : "";
    days.push(`<span class="ui-cal__d${cls}" data-d="${d}"><b>${d}</b></span>`);
  }
  const tail = [1, 2, 3, 4, 5, 6].map((d) => `<span class="ui-cal__d is-out"><b>${d}</b></span>`);
  return `<div class="ui ui-panel ui-calendar" data-ui="calendar" data-start="23" data-end="27" data-month="Nov">
  <div class="ui-cal__head">
    <div class="ui-cal__month">November <span>2026</span></div>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-chip--ink" data-cal-range>Nov 23 – 27</span>
    <span class="ui-cal__nav" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M10 4 6 8l4 4"/></svg></span>
    <span class="ui-cal__nav" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m6 4 4 4-4 4"/></svg></span>
  </div>
  <div class="ui-cal__dow" aria-hidden="true"><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span></div>
  <div class="ui-cal__days">${[...out, ...days, ...tail].join("")}</div>
  <div class="ui-cal__events">
    <div class="ui-cal__ev" data-ev="24"><span class="ui-cal__date"><b>24</b><i>Nov</i></span><span class="ui-cal__evtext"><span class="ui-cal__evtitle">Diabetes follow-ups</span><span class="ui-cal__evsub">12 patients booked with Dr. Kavitha</span></span></div>
    <div class="ui-cal__ev" data-ev="25"><span class="ui-cal__date"><b>25</b><i>Nov</i></span><span class="ui-cal__evtext"><span class="ui-cal__evtitle">31 appointments</span><span class="ui-cal__evsub">Two doctors on shift</span></span></div>
    <div class="ui-cal__ev" data-ev="27"><span class="ui-cal__date"><b>27</b><i>Nov</i></span><span class="ui-cal__evtext"><span class="ui-cal__evtitle">Weekly report</span><span class="ui-cal__evsub">Visits and income, sent at 18:00</span></span></div>
    <div class="ui-cal__ev" data-ev="30"><span class="ui-cal__date"><b>30</b><i>Nov</i></span><span class="ui-cal__evtext"><span class="ui-cal__evtitle">Medicine stock check</span><span class="ui-cal__evsub">Paracetamol and insulin running low</span></span></div>
  </div>
</div>`;
}

/* a custom software project's delivered files, with the real marks of the tools they were made in */
export function projectFiles() {
  const f: [string, string, string][] = [
    ["figma", "Clinic app screens", "Figma"],
    ["typescript", "Booking API", "TypeScript"],
    ["postgres", "Patients schema", "PostgreSQL"],
    ["flutter", "Android and iOS app", "Flutter"],
    ["nodejs", "Billing service", "Node.js"],
    ["docker", "Server setup", "Docker"],
  ];
  return `<div class="ui ui-files" data-ui="files" data-reading="Checking {n} of {total}">
  <div class="ui-files__status"><span class="ui-dot"></span><span data-files-status>6 files handed over</span></div>
  <ul class="ui-files__grid">
${f.map(([id, name, kind]) => `    <li class="ui-file is-done"><span class="ui-file__icon">${ico(id)}</span><span class="ui-file__name">${name}</span><span class="ui-file__kind">${kind}</span><span class="ui-file__bar"><i></i></span><span class="ui-file__check">${check}</span></li>`).join("\n")}
  </ul>
</div>`;
}

export function launchChecklist() {
  const items: [string, boolean][] = [
    ["Pages load in under 2 seconds", true],
    ["SSL certificate switched on", true],
    ["Sitemap sent to Google", true],
    ["Razorpay checkout tested", false],
    ["Admin training for your team", false],
  ];
  return `<div class="ui ui-panel ui-checks" data-ui="checklist">
  <div class="ui-checks__head"><div class="ui-title">Website launch</div><span class="ui-spacer"></span><div class="ui-meta" data-checks-count>3 of 5</div></div>
  <div class="ui-checks__bar"><i data-checks-bar style="--k:0.6"></i></div>
  <ul class="ui-checks__list">
${items.map(([l, d]) => `    <li class="ui-check${d ? " is-done" : ""}"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">${l}</span></li>`).join("\n")}
  </ul>
</div>`;
}

export function appNotify() {
  return `<div class="ui ui-notify" data-ui="notify">
  <ul class="ui-notify__list" data-notify-list>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 5.5h7v6h-7zM9.5 7.5h2.5l1.5 2v2h-4"/><circle cx="5" cy="12" r="1.2"/><circle cx="11.5" cy="12" r="1.2"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Order #2318 is on its way<time>now</time></span><span class="ui-note__body">Arrives today before 7 pm</span></span><span class="ui-btn ui-btn--sm ui-note__btn">Track</span></li>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Appointment tomorrow, 10:30<time>1h</time></span><span class="ui-note__body">Dr. Kavitha, Fairlands clinic</span></span></li>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Version 2.4 is live<time>3h</time></span><span class="ui-note__body">On Google Play and the App Store</span></span></li>
  </ul>
</div>`;
}

export function storeStat() {
  const bars = [52, 61, 58, 70, 66, 74, 69, 81, 77, 88, 84, 93, 90, 104];
  return `<div class="ui ui-panel ui-stat" data-ui="stat" data-from="142" data-to="186" data-suffix="">
  <div class="ui-stat__head">
    <div class="ui-stat__top"><span class="ui-stat__label">Orders paid by UPI</span><span class="ui-stat__range">Last 14 days<svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 6.5 3.5 3.5 3.5-3.5"/></svg></span></div>
    <div class="ui-stat__line"><span class="ui-stat__num" data-stat-num>186</span><span class="ui-chip ui-chip--plain ui-stat__delta"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 9.5v-7M3 5.5l3-3 3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>44</span><span class="ui-stat__sub">vs. the 14 days before</span></div>
  </div>
  <div class="ui-stat__chart">
    <svg class="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
      <path class="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400"/>
      <path class="ui-stat__cover" fill-rule="evenodd" d=""/>
      <g class="ui-stat__bars">${bars.map((h, i) => `<rect rx="3" x="${(i * 29.14).toFixed(2)}" y="${(120 - h).toFixed(2)}" width="21.14" height="${h}"/>`).join("")}</g>
    </svg>
    <div class="ui-stat__axis" aria-hidden="true"><span>Nov 11</span><span>Nov 18</span><span>Today</span></div>
  </div>
</div>`;
}

export function keywordSearch() {
  const rows: [string, string, string][] = [
    ["<b>web design</b> chennai", "590 a month", "SEO"],
    ["<b>clinic software</b> tamil nadu", "320 a month", "Ads"],
    ["<b>erp</b> for textile mills", "140 a month", "SEO"],
  ];
  return `<div class="ui ui-panel ui-search" data-ui="search">
  <div class="ui-search__field"><svg class="ui-icon" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-search__q"><span data-search-q>chennai</span><i class="ui-search__caret"></i></span><kbd class="ui-search__kbd">Ctrl K</kbd></div>
  <div class="ui-search__group">Keywords</div>
  <ul class="ui-search__list" data-search-list>
${rows.map(([t, n, m], i) => `    <li class="ui-search__row${i === 0 ? " is-sel" : ""}"><span class="ui-search__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg></span><span class="ui-search__t">${t} · ${n}</span><span class="ui-search__m">${m}</span></li>`).join("\n")}
  </ul>
  <div class="ui-search__foot"><span><kbd>&uarr;</kbd><kbd>&darr;</kbd> to move</span><span><kbd>Enter</kbd> to plan</span></div>
</div>`;
}

/* Freshworks at the centre of the channels MyEnum connects to it */
export const freshworksHub = JSON.stringify({
  layout: "hub",
  alt: "Freshworks connected to Gmail, WhatsApp, Instagram, Facebook, Shopify and a website chat.",
  center: { label: "Freshworks", icon: "freshworks" },
  spokes: [
    { label: "Gmail", icon: "gmail" },
    { label: "WhatsApp", icon: "whatsapp" },
    { label: "Instagram", icon: "logos:instagram-icon" },
    { label: "Facebook", icon: "facebook" },
    { label: "Shopify", icon: "shopify" },
    { label: "Website chat", icon: "ui:message-circle" },
  ],
});

export function terminalRun(repo = "clinic", app = "booking-api", files: [string, number, string][] = [
  ["appointments.test.ts", 24, "388ms"], ["prescriptions.test.ts", 31, "702ms"], ["billing.test.ts", 19, "455ms"], ["reminders.test.ts", 12, "290ms"],
]) {
  const total = files.reduce((a, f) => a + f[1], 0);
  const tick = `<svg class="ui-term__tick" viewBox="0 0 16 16" aria-hidden="true"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>`;
  return `<div class="ui ui-panel ui-term" data-ui="terminal-run">
  <div class="ui-term__head"><span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="ui-term__title">${repo}/${app}</span><span class="ui-meta">zsh</span><span class="ui-spacer"></span><span class="ui-chip ui-chip--plain ui-term__branch"><svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="3.5" r="1.5"/><circle cx="5" cy="12.5" r="1.5"/><circle cx="11" cy="5.5" r="1.5"/><path d="M5 5v6M11 7c0 2.6-6 1.8-6 4"/></svg>main</span></div>
  <div class="ui-term__screen" data-term-screen><div class="ui-term__track" data-term-track>
    <div class="ui-term__ln ui-term__cmd"><span class="ui-term__cwd">~/<span class="ui-term__up">${repo}/</span>${app}</span><span class="ui-term__sig">$</span><span class="ui-term__typed" data-term-cmd>npm test</span></div>
    <div class="ui-term__ln ui-term__meter" data-term-out data-term-meter><span class="ui-term__bar" style="--p:1"><i></i></span><span class="ui-term__count" data-term-count>${files.length} of ${files.length} files</span></div>
${files.map(([p, n, t]) => `    <div class="ui-term__ln ui-term__log" data-term-out data-term-step>${tick}<span class="ui-term__path">${p}</span><span class="ui-term__n">${n} tests</span><span class="ui-term__t">${t}</span></div>`).join("\n")}
    <div class="ui-term__ln ui-term__gap" data-term-out aria-hidden="true"></div>
    <div class="ui-term__ln ui-term__sum" data-term-out><span class="ui-term__key">Tests</span><span class="ui-term__val">${total} passed</span><span class="ui-term__dim">(${total})</span></div>
    <div class="ui-term__ln ui-term__done" data-term-out data-term-done><span class="ui-term__ok"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4.5 8.3 2.4 2.4 4.6-5"/></svg></span><b>Done</b><span class="ui-term__dim">in 1.84s</span></div>
    <div class="ui-term__ln ui-term__cmd" data-term-next><span class="ui-term__cwd">~/<span class="ui-term__up">${repo}/</span>${app}</span><span class="ui-term__sig">$</span><span class="ui-term__typed"></span><i class="ui-term__caret" aria-hidden="true"></i></div>
  </div></div>
</div>`;
}

export function toggles(title: string, items: [label: string, sub: string, on: boolean][]) {
  const n = items.filter((i) => i[2]).length;
  return `<div class="ui ui-panel ui-toggles" data-ui="toggles">
  <div class="ui-head"><svg class="ui-icon ui-toggles__ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.8 13 4v3.6c0 3-2.1 5.4-5 6.6-2.9-1.2-5-3.6-5-6.6V4z"/><path d="m5.8 8 1.6 1.6 3-3.2"/></svg><div class="ui-title">${title}</div><span class="ui-spacer"></span><div class="ui-meta" data-tg-count>${n} of ${items.length} on</div></div>
  <ul class="ui-toggles__list">
${items.map(([l, s, on]) => `    <li class="ui-tg"><span class="ui-tg__text"><span class="ui-tg__label">${l}</span><span class="ui-tg__sub">${s}</span></span><span class="ui-switch${on ? " is-on" : ""}" aria-hidden="true"><i></i></span></li>`).join("\n")}
  </ul>
</div>`;
}

export function checklist(title: string, items: [string, boolean][]) {
  const n = items.filter((i) => i[1]).length;
  return `<div class="ui ui-panel ui-checks" data-ui="checklist">
  <div class="ui-checks__head"><div class="ui-title">${title}</div><span class="ui-spacer"></span><div class="ui-meta" data-checks-count>${n} of ${items.length}</div></div>
  <div class="ui-checks__bar"><i data-checks-bar style="--k:${(n / items.length).toFixed(2)}"></i></div>
  <ul class="ui-checks__list">
${items.map(([l, d]) => `    <li class="ui-check${d ? " is-done" : ""}"><span class="ui-check__box"><svg viewBox="0 0 16 16"><path d="m4.5 8.2 2.3 2.3 4.7-5"/></svg></span><span class="ui-check__label">${l}</span></li>`).join("\n")}
  </ul>
</div>`;
}

/* the cities of a region on an orbit round the office that serves them */
export function regionRing(centre: string, cities: string[]) {
  return JSON.stringify({
    layout: "hub",
    alt: `${centre} serving ${cities.join(", ")}.`,
    center: { label: centre },
    spokes: cities.map((c) => ({ label: c, icon: "ui:map-pin" })),
  });
}

/* a Freshworks data migration: the sources MyEnum moves across */
export function migrationFiles() {
  const glyph = `<svg class="ui-file__glyph" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.25 2.75h8L18.75 7.25v14H6.25z"/><path d="M14 2.75v4.75h4.75M9 12.5h6.5M9 15.5h6.5M9 18.5h4"/></svg>`;
  const f: [string, string, string][] = [
    [ico("gmail"), "Support inbox", "Gmail"],
    [ico("whatsapp"), "Customer chats", "WhatsApp"],
    [ico("shopify"), "Orders and customers", "Shopify"],
    [glyph, "Contacts.csv", "CSV"],
    [glyph, "Old tickets, 2023 to 2026", "Export"],
    [glyph, "Price list.xlsx", "Excel"],
  ];
  return `<div class="ui ui-files" data-ui="files" data-reading="Moving {n} of {total}">
  <div class="ui-files__status"><span class="ui-dot"></span><span data-files-status>6 sources moved</span></div>
  <ul class="ui-files__grid">
${f.map(([i, name, kind]) => `    <li class="ui-file is-done"><span class="ui-file__icon">${i}</span><span class="ui-file__name">${name}</span><span class="ui-file__kind">${kind}</span><span class="ui-file__bar"><i></i></span><span class="ui-file__check">${check}</span></li>`).join("\n")}
  </ul>
</div>`;
}

export function freshNotify() {
  return `<div class="ui ui-notify" data-ui="notify">
  <ul class="ui-notify__list" data-notify-list>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 13V8M7 13V4M11 13V6"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Weekly Freshdesk report<time>now</time></span><span class="ui-note__body">Sent to the support lead</span></span><span class="ui-btn ui-btn--sm ui-note__btn">Open</span></li>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Routing rule updated<time>2h</time></span><span class="ui-note__body">Refunds now go to the billing team</span></span></li>
    <li class="ui-note"><span class="ui-note__ico"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg></span><span class="ui-note__text"><span class="ui-note__title">Training booked<time>1d</time></span><span class="ui-note__body">Thursday, for three new agents</span></span></li>
  </ul>
</div>`;
}
