/* Enterprise dashboard visuals (the .dx panels in app/site.css). They replace the kit's list
   windows of made-up people: each one shows a programme, a product or a market as figures,
   progress, timelines and statuses, the way a client's steering report reads. */

type Tone = "live" | "build" | "plan" | "risk";
const TONE_LABEL: Record<Tone, string> = { live: "Live", build: "In build", plan: "Planned", risk: "At risk" };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pill = (t: Tone, label = TONE_LABEL[t]) => `<span class="dx-pill dx-pill--${t}">${esc(label)}</span>`;

function head(eyebrow: string, title: string, right = `<span class="dx-live"><i></i>Live</span>`) {
  return `<div class="dx__head"><div><span class="dx__eyebrow">${esc(eyebrow)}</span><span class="dx__title">${esc(title)}</span></div>${right}</div>`;
}

function kpis(items: [label: string, value: string, note: string][]) {
  return `<div class="dx-kpis">${items.map(([l, val, n]) =>
    `<div class="dx-kpi"><span class="dx-kpi__label">${esc(l)}</span><span class="dx-kpi__value">${val}</span><span class="dx-kpi__note">${esc(n)}</span></div>`).join("")}</div>`;
}

function bars(values: number[], labels: [string, string, string], max = Math.max(...values)) {
  const w = 100 / values.length;
  return `<div class="dx-chart"><svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${values.map((n, i) => {
    const h = Math.max(2, (n / max) * 36);
    return `<rect x="${(i * w + w * 0.18).toFixed(2)}" y="${(40 - h).toFixed(2)}" width="${(w * 0.64).toFixed(2)}" height="${h.toFixed(2)}" rx="1" style="--i:${i}"${i === values.length - 1 ? ' class="is-now"' : ""}/>`;
  }).join("")}</svg><div class="dx-chart__axis">${labels.map((l) => `<span>${esc(l)}</span>`).join("")}</div></div>`;
}

/* Home and about: the delivery overview of a client programme */
export function deliveryDashboard() {
  const streams: [string, string, number, Tone][] = [
    ["Enterprise platform", "ERP integration · Next.js, Node.js", 72, "build"],
    ["Mobile product", "Android and iOS · Flutter", 88, "build"],
    ["Customer platform", "Freshdesk rollout · 4 channels", 100, "live"],
    ["Data and reporting", "Executive dashboards · PostgreSQL", 34, "plan"],
  ];
  return `<div class="dx" role="presentation">
  ${head("Programme overview", "Digital transformation · Q4")}
  ${kpis([["Releases on schedule", "96<small>%</small>", "Last 12 sprints"], ["Platform uptime", "99.9<small>%</small>", "Rolling 90 days"], ["Open defects", "7", "None critical"]])}
  <div class="dx__sec"><span class="dx__label">Workstreams</span><span class="dx__meta">Progress to milestone</span></div>
  <ul class="dx-streams">
${streams.map(([n, s, p, t], i) => `    <li class="dx-stream"><div class="dx-stream__txt"><b>${esc(n)}</b><span>${esc(s)}</span></div><div class="dx-bar"><i style="--p:${p / 100};--i:${i}"></i></div><span class="dx-stream__pc">${p}%</span>${pill(t)}</li>`).join("\n")}
  </ul>
  <div class="dx__sec"><span class="dx__label">Deployments per week</span><span class="dx__meta">Automated, zero downtime</span></div>
  ${bars([4, 6, 5, 7, 6, 9, 8, 11, 9, 12, 10, 14], ["Sep", "Oct", "This week"])}
</div>`;
}

/* About: how an engagement runs, as a phase timeline */
export function engagementTimeline() {
  const weeks = 12;
  const phases: [string, string, number, number, Tone][] = [
    ["Discovery", "Workshops, requirements, architecture", 0, 2, "live"],
    ["Experience design", "Journeys, prototypes, design system", 1, 4, "live"],
    ["Engineering", "Two-week sprints with demos", 3, 9, "build"],
    ["Quality assurance", "Automated and user acceptance tests", 5, 10, "build"],
    ["Launch", "Cut-over, monitoring, handover", 10, 11, "plan"],
    ["Support", "30-day warranty, then managed service", 11, 12, "plan"],
  ];
  const now = 7.4;
  return `<div class="dx" role="presentation">
  ${head("Engagement plan", "From discovery to support", `<span class="dx-chipx">12 weeks</span>`)}
  <div class="dx-gantt" style="--weeks:${weeks}">
    <div class="dx-gantt__scale"><span></span>${Array.from({ length: weeks }, (_, i) => `<span>W${i + 1}</span>`).join("")}</div>
${phases.map(([n, s, a, b, t], i) => `    <div class="dx-gantt__row"><div class="dx-gantt__name"><b>${esc(n)}</b><span>${esc(s)}</span></div><div class="dx-gantt__track"><i class="dx-gantt__bar dx-gantt__bar--${t}" style="--a:${a};--b:${b};--i:${i}"></i></div></div>`).join("\n")}
    <div class="dx-gantt__now" style="--at:${now}"><span>Today</span></div>
  </div>
  <div class="dx-legend">${(["live", "build", "plan"] as Tone[]).map((t) => `<span><i class="dx-dot dx-dot--${t}"></i>${t === "live" ? "Complete" : TONE_LABEL[t]}</span>`).join("")}</div>
</div>`;
}

/* The Doctor Pro: the clinic's day at a glance (home and product) */
export function clinicDashboard() {
  const queue: [string, string, string, Tone][] = [
    ["Token 18", "Follow-up · Dr. Kavitha", "10:45", "build"],
    ["Token 19", "New patient · Dr. Arun", "11:00", "plan"],
    ["Token 20", "Lab review · Dr. Kavitha", "11:15", "plan"],
    ["Token 17", "Consultation · Dr. Arun", "10:30", "live"],
  ];
  const qLabel: Record<Tone, string> = { build: "With doctor", plan: "Waiting", live: "Completed", risk: "Delayed" };
  return `<div class="dx" role="presentation">
  ${head("The Doctor Pro", "Today at the clinic")}
  ${kpis([["Appointments", "31", "Two doctors on shift"], ["Average wait", "12<small>min</small>", "Down from 21"], ["Prescriptions", "17", "Sent digitally"]])}
  <div class="dx__sec"><span class="dx__label">Bookings by hour</span><span class="dx__meta">Online and front desk</span></div>
  ${bars([3, 5, 6, 4, 2, 1, 3, 5, 4, 2], ["09:00", "13:00", "18:00"])}
  <div class="dx__sec"><span class="dx__label">Queue</span><span class="dx__meta">Updated as patients arrive</span></div>
  <ul class="dx-rows">
${queue.map(([a, b, c, t]) => `    <li class="dx-row"><span class="dx-row__tag">${esc(a)}</span><span class="dx-row__txt">${esc(b)}</span><span class="dx-row__time">${c}</span>${pill(t, qLabel[t])}</li>`).join("\n")}
  </ul>
</div>`;
}

/* Freshworks: the service performance a client sees after rollout */
export function serviceDashboard() {
  const channels: [string, number][] = [["Email", 38], ["WhatsApp", 27], ["Web chat", 21], ["Social", 14]];
  return `<div class="dx" role="presentation">
  ${head("Freshdesk · Service performance", "Support operations · last 30 days")}
  ${kpis([["First response", "18<small>min</small>", "Target 30 min"], ["Resolved within SLA", "94<small>%</small>", "Up 11 points"], ["Customer satisfaction", "4.7<small>/5</small>", "1,240 ratings"]])}
  <div class="dx__sec"><span class="dx__label">Tickets by channel</span><span class="dx__meta">One unified queue</span></div>
  <div class="dx-split">${channels.map(([, p], i) => `<i class="dx-split__seg dx-split__seg--${i}" style="--p:${p}"></i>`).join("")}</div>
  <ul class="dx-keys">${channels.map(([n, p], i) => `<li><i class="dx-split__seg--${i}"></i>${esc(n)}<b>${p}%</b></li>`).join("")}</ul>
  <div class="dx__sec"><span class="dx__label">Tickets resolved per week</span><span class="dx__meta">After automation rules</span></div>
  ${bars([210, 236, 228, 264, 281, 274, 302, 318], ["Week 1", "Week 4", "Week 8"])}
</div>`;
}

/* Careers: open positions by team */
export function hiringBoard(groups: [team: string, roles: [title: string, place: string][]][]) {
  const total = groups.reduce((a, g) => a + g[1].length, 0);
  return `<div class="dx" role="presentation">
  ${head("Careers at MyEnum", "Open positions by team", `<span class="dx-chipx">${total} open</span>`)}
  <div class="dx-teams">
${groups.map(([t, rs]) => `    <div class="dx-team"><div class="dx-team__head"><b>${esc(t)}</b><span>${rs.length} ${rs.length === 1 ? "role" : "roles"}</span></div><ul>${rs.map(([r, w]) => `<li><span>${esc(r)}</span><em>${esc(w)}</em></li>`).join("")}</ul></div>`).join("\n")}
  </div>
</div>`;
}

/* UK and Germany: the shared working day between the client's office and the team in India.
   ahead: the hours India is ahead of the client's city (the figure the page's copy states). */
export function timezonePanel(o: { market: string; city: string; ahead: number; cities: string[]; mode: string }) {
  /* the day drawn in IST, 06:00 to 24:00; the client works 09:00-18:00 their time */
  const from = 6, to = 24, span = to - from;
  const pct = (h: number) => (((h - from) / span) * 100).toFixed(2);
  const ist: [number, number] = [9, 18];
  const cl: [number, number] = [9 + o.ahead, 18 + o.ahead];
  const ov: [number, number] = [Math.max(ist[0], cl[0]), Math.min(ist[1], cl[1])];
  const fmt = (h: number) => { const H = ((Math.floor(h) % 24) + 24) % 24, m = Math.round((h % 1) * 60); return `${String(H).padStart(2, "0")}:${String(m).padStart(2, "0")}`; };
  const lane = (name: string, sub: string, a: number, b: number, cls: string) =>
    `<div class="dx-tz__row"><div class="dx-tz__name"><b>${esc(name)}</b><span>${esc(sub)}</span></div><div class="dx-tz__track"><i class="${cls}" style="--a:${pct(a)}%;--b:${pct(b)}%"></i></div></div>`;
  return `<div class="dx" role="presentation">
  ${head(`MyEnum in ${o.market}`, "One working day, two time zones", `<span class="dx-chipx">${esc(o.mode)} meetings</span>`)}
  <div class="dx-tz">
    <div class="dx-tz__scale"><span></span><div>${[6, 9, 12, 15, 18, 21, 24].map((h) => `<span style="left:${pct(h)}%">${String(h % 24).padStart(2, "0")}:00</span>`).join("")}</div></div>
    ${lane(`${o.city} office`, `${fmt(cl[0] - o.ahead)} – ${fmt(cl[1] - o.ahead)} local`, cl[0], cl[1], "dx-tz__bar dx-tz__bar--client")}
    ${lane("MyEnum, India", "09:00 – 18:00 IST", ist[0], ist[1], "dx-tz__bar dx-tz__bar--team")}
    ${lane("Shared hours", `${fmt(ov[0] - o.ahead)} – ${fmt(ov[1] - o.ahead)} ${o.city} time`, ov[0], ov[1], "dx-tz__bar dx-tz__bar--both")}
  </div>
  ${kpis([["Live overlap", `${(ov[1] - ov[0]).toFixed(1).replace(/\.0$/, "")}<small>h</small>`, "Calls and reviews"], ["India ahead of " + o.city, `${o.ahead.toFixed(1).replace(/\.0$/, "")}<small>h</small>`, "Work ready by morning"], ["Cities served", String(o.cities.length), o.cities.slice(0, 3).join(", ")]])}
</div>`;
}
