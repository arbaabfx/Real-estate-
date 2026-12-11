/* ============ CONFIG — replace with the agent's real details ============ */
const CONFIG = {
  brand: 'Aurelia Estates',
  phoneDisplay: '+91 XXXXX XXXXX',
  phoneDigits: '',        // e.g. '919876543210' (country code + number, no + or spaces)
  whatsappDigits: '',     // e.g. '919876543210' — leave '' to open WhatsApp without a number
  email: 'hello@yourdomain.com',
  autoImages: true,       // looks for img/p1-1.jpg … img/p9-4.jpg, img/hero.jpg, img/signature.jpg, img/advisor.jpg automatically
  formEndpoint: ''        // optional: Formspree / Make / Zapier / your API URL. Requests are POSTed as JSON when set.
};

/* ============ helpers ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
let _uid = 0;
const rng = seed => () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;

/* ============ icons ============ */
const P = {
  heart: '<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3"/>',
  handshake: '<path d="m3 12 4-4 4 2 3-2 4 3 3-1M3 12l5 6 2-1 2 2 3-1 1-1 4-5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  bed: '<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.5"/>',
  bath: '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM6 12V6a2 2 0 0 1 4 0M7 19l-1 2M17 19l1 2"/>',
  area: '<path d="M4 4h16v16H4zM4 9h5M9 4v5M15 20v-5h5"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  whatsapp: '<path d="M3 21l1.6-4.8A9 9 0 1 1 8 19.5z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
  arrowup: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  pool: '<path d="M3 18c2 0 2-1.5 4.5-1.5S10 18 12 18s2.500-1.500 4.500-1.500S19 18 21 18M3 13c2 0 2-1.500 4.500-1.500S10 13 12 13s2.500-1.500 4.500-1.500S19 13 21 13M8 11V5a2 2 0 0 1 4 0M14 11V5a2 2 0 0 1 4 0"/>',
  gym: '<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
  spa: '<path d="M12 21c-4 0-7-3-7-7 4 0 7 3 7 7zM12 21c4 0 7-3 7-7-4 0-7 3-7 7zM12 14c-2.500-2-2.500-6 0-9 2.500 3 2.500 7 0 9z"/>',
  car: '<path d="M4 16v-4l2-5h12l2 5v4zM4 16v2M20 16v2M7 12h10"/><circle cx="8" cy="15" r=".6"/><circle cx="16" cy="15" r=".6"/>',
  cinema: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
  leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l8-8"/>',
  wifi: '<path d="M3 9a14 14 0 0 1 18 0M6 12.500a9 9 0 0 1 12 0M9 16a4 4 0 0 1 6 0"/><circle cx="12" cy="19" r=".8"/>',
  concierge: '<path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 10V7M10 7h4"/>',
  home: '<path d="M3 11 12 3l9 8M5 9.500V21h14V9.500M10 21v-6h4v6"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8.500" r="1.200"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2M16 16h0"/>',
  doc: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>',
  sofa: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3zM5 18v2M19 18v2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.500"/><circle cx="17" cy="7" r=".6"/>',
  youtube: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="m10 9.500 5 2.500-5 2.500z"/>',
  linkedin: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.500 2.500 0 0 1 5 0v3"/>',
  compare: '<rect x="3" y="4" width="7" height="16" rx="1.500"/><rect x="14" y="4" width="7" height="16" rx="1.500"/><path d="M12 9v6"/>',
  plane: '<path d="M2 13l8-2 5-8 2 1-2 7 5 2-1 2-6-1-4 5-2-1 1-6z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/>',
  school: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.500 3 3 6 3s6-1.500 6-3v-5"/>',
  hospital: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 8v8M8 12h8"/>',
  rail: '<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 21l2-4M15 21l-2-4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  trend: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.500 5.500 7 7M17 17l1.500 1.500M5.500 18.500 7 17M17 7l1.500-1.500"/>'
};
const ic = n => `<svg class="icn" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
function paintIcons(root = document) { $$('[data-ic]', root).forEach(e => { if (!e.dataset.done) { e.innerHTML = ic(e.dataset.ic); e.dataset.done = 1; } }); }

/* ============ SVG scene engine ============ */
const PAL = {
  day:    { sky: ['#bcd9ea', '#d9ebf1', '#f3efe2', '#fbf1d8'], sun: '#fffbe6', wall: '#fbf8f2', wall2: '#d9cdb6', win: '#cfe6f0', unlit: '#8fb0c4', far: '#b7cbc2', mid: '#8db39a', ground: '#d8cdb2', water: '#7fd0dc', wb: '#4fa3b5', palm: '#3c5a40', g0: '#e4f2f8', g1: '#86aec4', day: true },
  golden: { sky: ['#6fa3c4', '#c8d8d6', '#f2d9a6', '#f7b970'], sun: '#fff1c4', wall: '#f7efe0', wall2: '#d3bf9a', win: '#ffe6a8', unlit: '#7d93a3', far: '#9fb2a3', mid: '#6f9479', ground: '#cdbd98', water: '#6fc4cf', wb: '#3f93a3', palm: '#35513a', g0: '#f6e2bd', g1: '#7a96a8', day: true },
  mist:   { sky: ['#9db9cf', '#c7d6df', '#e6e9e6', '#f2efe6'], sun: '#ffffff', wall: '#eef0ee', wall2: '#b9c3c5', win: '#d6e8f2', unlit: '#7b97aa', far: '#a9b9bb', mid: '#86a0a0', ground: '#c9c7b8', water: '#8bc3cf', wb: '#5c97a8', palm: '#44594a', g0: '#e8f3f8', g1: '#6f93aa', day: true },
  sand:   { sky: ['#e3c9a5', '#f1dcbb', '#f8ead0', '#fcf3e0'], sun: '#fffaf0', wall: '#fbf5ea', wall2: '#d9c3a0', win: '#f5e2b8', unlit: '#9a9f9c', far: '#c9b894', mid: '#a9b58e', ground: '#dccdab', water: '#8fcfcf', wb: '#5aa5aa', palm: '#4b6140', g0: '#f8ebd0', g1: '#8ba0a8', day: true },
  dusk:  { sky: ['#1a1030', '#5a2a52', '#d9733f', '#f2b36b'], sun: '#ffd9a0', wall: '#e8dcc6', wall2: '#b9a98a', win: '#ffd27a', far: '#2a1a3a', mid: '#1a1226', ground: '#0e0a10', water: '#6c4a7a' },
  night: { sky: ['#04070f', '#0b1530', '#1c2e55', '#3c5a8a'], sun: '#dfe8ff', wall: '#cfd3dc', wall2: '#8e95a6', win: '#ffe3a3', far: '#0e1830', mid: '#08101f', ground: '#050810', water: '#24406e' },
  dawn:  { sky: ['#3b3358', '#a0627a', '#f0a07c', '#ffd9b0'], sun: '#fff0d0', wall: '#f3e9d8', wall2: '#c8b394', win: '#ffd89a', far: '#6a4a68', mid: '#3a2a44', ground: '#1a1218', water: '#c98a8a' },
  gold:  { sky: ['#140e06', '#4a3414', '#b8863a', '#f1d08a'], sun: '#fff1c4', wall: '#f1e6cf', wall2: '#bfa77a', win: '#fff0b8', far: '#3a2a10', mid: '#241808', ground: '#0d0904', water: '#9a7a3a' },
  teal:  { sky: ['#06141a', '#0f3a46', '#2e8a8a', '#a8e0d0'], sun: '#eafff6', wall: '#e6efe9', wall2: '#9fb5ab', win: '#ffe9a8', far: '#0e3038', mid: '#08202a', ground: '#04100f', water: '#2a8a8a' }
};

function sky(id, c, w, h, withStars, seed) {
  const r = rng(seed); let st = '';
  if (withStars && !c.day) for (let i = 0; i < 46; i++) st += `<circle class="tw" cx="${(r() * w) | 0}" cy="${(r() * h * .5) | 0}" r="${(r() * 1.4 + .4).toFixed(1)}" fill="#fff" opacity="${(r() * .7 + .3).toFixed(2)}" style="animation-delay:${(r() * 3).toFixed(1)}s"/>`;
  return `<defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1">${c.sky.map((s, i) => `<stop offset="${(i / 3).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>
  <radialGradient id="sg${id}"><stop offset="0" stop-color="${c.sun}" stop-opacity=".95"/><stop offset="1" stop-color="${c.sun}" stop-opacity="0"/></radialGradient>
  <linearGradient id="wt${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.water}"/><stop offset="1" stop-color="${c.wb || c.mid}"/></linearGradient>
  <linearGradient id="gl${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.g0 || '#9fb8d0'}" stop-opacity=".6"/><stop offset="1" stop-color="${c.g1 || '#1a2a40'}" stop-opacity=".85"/></linearGradient></defs>
  <rect width="${w}" height="${h}" fill="url(#sk${id})"/>${st}`;
}
function hills(c, w, y, seed, col, amp = 60) {
  const r = rng(seed); let d = `M0 ${y + 200} L0 ${y}`;
  for (let x = 0; x <= w; x += 80) d += ` Q${x + 40} ${(y - r() * amp).toFixed(0)} ${x + 80} ${(y + (r() - .5) * 20).toFixed(0)}`;
  return `<path d="${d} L${w} ${y + 200}Z" fill="${col}"/>`;
}
function palm(x, y, s, col) {
  let f = '';
  for (let i = 0; i < 7; i++) { const a = -150 + i * 50; f += `<path d="M0 0 Q${Math.cos(a * Math.PI / 180) * 30 * s} ${Math.sin(a * Math.PI / 180) * 30 * s - 10 * s} ${Math.cos(a * Math.PI / 180) * 56 * s} ${Math.sin(a * Math.PI / 180) * 56 * s + 14 * s}" stroke="${col}" stroke-width="${3 * s}" fill="none" stroke-linecap="round"/>`; }
  return `<g transform="translate(${x} ${y})"><path d="M0 0 Q${6 * s} ${-60 * s} ${2 * s} ${-110 * s}" stroke="${col}" stroke-width="${5 * s}" fill="none" stroke-linecap="round" transform="translate(0 0)"/><g transform="translate(${2 * s} ${-110 * s})">${f}</g></g>`;
}
function windows(x, y, cols, rows, w, h, gx, gy, c, r, litP = .6) {
  let o = '';
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const lit = r() < litP;
    o += `<rect x="${x + i * (w + gx)}" y="${y + j * (h + gy)}" width="${w}" height="${h}" rx="1" fill="${lit ? c.win : (c.unlit || '#1c2230')}" opacity="${lit ? (.65 + r() * .35).toFixed(2) : .85}" ${lit && r() < .15 ? 'class="fl"' : ''}/>`;
  }
  return o;
}

function villa(id, c, r, W = 800, H = 600) {
  const gy = H * .72;
  let s = sky(id, c, W, H, true, 7 + id);
  s += `<circle cx="${W * .78}" cy="${H * .3}" r="120" fill="url(#sg${id})"/><circle cx="${W * .78}" cy="${H * .3}" r="26" fill="${c.sun}"/>`;
  s += hills(c, W, H * .52, 3 + id, c.far, 70) + hills(c, W, H * .6, 9 + id, c.mid, 40);
  s += `<rect y="${gy}" width="${W}" height="${H - gy}" fill="${c.ground}"/>`;
  // main volumes
  const x0 = W * .14;
  s += `<rect x="${x0}" y="${gy - 140}" width="${W * .46}" height="140" fill="${c.wall}"/>`;
  s += `<rect x="${x0 + W * .12}" y="${gy - 240}" width="${W * .3}" height="100" fill="${c.wall2}"/>`;
  s += `<rect x="${x0 - 20}" y="${gy - 150}" width="${W * .5}" height="14" fill="#2b2418"/><rect x="${x0 + W * .12 - 18}" y="${gy - 250}" width="${W * .3 + 36}" height="12" fill="#2b2418"/>`;
  s += `<rect x="${x0 + W * .5}" y="${gy - 100}" width="${W * .2}" height="100" fill="${c.wall2}"/><rect x="${x0 + W * .5 - 8}" y="${gy - 108}" width="${W * .2 + 16}" height="10" fill="#2b2418"/>`;
  // glazing
  s += `<rect x="${x0 + 16}" y="${gy - 126}" width="${W * .3}" height="112" fill="url(#gl${id})" stroke="#2b2418" stroke-width="2"/>`;
  for (let i = 1; i < 6; i++) s += `<line x1="${x0 + 16 + i * (W * .3 / 6)}" y1="${gy - 126}" x2="${x0 + 16 + i * (W * .3 / 6)}" y2="${gy - 14}" stroke="#2b2418" stroke-width="2"/>`;
  s += windows(x0 + W * .12 + 20, gy - 228, 6, 1, W * .3 / 7, 64, 6, 0, c, r, .8);
  s += `<rect x="${x0 + W * .31}" y="${gy - 126}" width="${W * .13}" height="112" fill="${c.win}" opacity=".85"/>`;
  s += windows(x0 + W * .52, gy - 84, 3, 1, 28, 56, 14, 0, c, r, .9);
  // pool
  s += `<rect x="${W * .1}" y="${gy + 18}" width="${W * .62}" height="${H * .1}" rx="10" fill="url(#wt${id})"/>`;
  s += `<rect x="${W * .1}" y="${gy + 18}" width="${W * .62}" height="${H * .1}" rx="10" fill="none" stroke="${c.wall}" stroke-width="3" opacity=".6"/>`;
  s += `<g opacity=".5">${[0, 1, 2, 3].map(i => `<rect class="ripple" style="animation-delay:${i * .6}s" x="${W * .16 + i * 60}" y="${gy + 26 + i * 8}" width="${W * .26 - i * 20}" height="3" rx="1.5" fill="${c.win}"/>`).join('')}</g>`;
  s += `<rect x="${x0 + 16}" y="${gy + 14}" width="${W * .3}" height="6" fill="${c.win}" opacity=".35"/>`;
  s += palm(W * .06, gy + 6, 1.1, (c.palm || '#0a1208')) + palm(W * .9, gy + 10, 1.3, (c.palm || '#0a1208')) + palm(W * .78, gy + 4, .8, (c.palm || '#0a1208'));
  s += `<rect y="${H - 36}" width="${W}" height="36" fill="${c.ground}"/>`;
  return s;
}
function tower(id, c, r, W = 800, H = 600, kind = 'pent') {
  let s = sky(id, c, W, H, true, 21 + id);
  s += `<circle cx="${W * .2}" cy="${H * .24}" r="90" fill="url(#sg${id})"/><circle cx="${W * .2}" cy="${H * .24}" r="20" fill="${c.sun}"/>`;
  s += hills(c, W, H * .7, 5 + id, c.far, 30);
  for (let i = 0; i < 9; i++) { const bw = 40 + r() * 50, bh = 90 + r() * 200, bx = i * 95 - 20; s += `<rect x="${bx}" y="${H - bh - 40}" width="${bw}" height="${bh}" fill="${c.mid}" opacity=".9"/>` + windows(bx + 6, H - bh - 30, 3, Math.floor(bh / 24), 8, 10, 6, 12, c, r, .35); }
  const tw = kind === 'comm' ? 200 : 170, tx = W * .5 - tw / 2, th = kind === 'comm' ? 420 : 460;
  s += `<rect x="${tx}" y="${H - th - 40}" width="${tw}" height="${th}" fill="url(#gl${id})" stroke="${c.wall2}" stroke-width="2"/>`;
  s += `<rect x="${tx - 10}" y="${H - th - 52}" width="${tw + 20}" height="14" fill="${c.wall}"/>`;
  for (let i = 1; i < 6; i++) s += `<line x1="${tx + i * tw / 6}" y1="${H - th - 40}" x2="${tx + i * tw / 6}" y2="${H - 40}" stroke="${c.wall2}" stroke-width="1" opacity=".5"/>`;
  for (let j = 0; j < 14; j++) s += `<rect x="${tx - 6}" y="${H - th - 40 + j * (th / 14)}" width="${tw + 12}" height="3" fill="${c.wall}" opacity=".75"/>`;
  s += windows(tx + 8, H - th - 30, 5, 13, 22, 14, 9, 17, c, r, .45);
  if (kind === 'pent') { s += `<rect x="${tx - 24}" y="${H - th - 70}" width="${tw + 48}" height="22" fill="${c.wall}"/><rect x="${tx - 6}" y="${H - th - 80}" width="${tw + 12}" height="14" fill="${c.win}" opacity=".9"/><rect x="${tx + 20}" y="${H - th - 118}" width="${tw - 40}" height="40" fill="${c.win}" opacity=".35"/>`; }
  s += `<rect y="${H - 40}" width="${W}" height="40" fill="${c.ground}"/>`;
  return s;
}
function apartment(id, c, r, W = 800, H = 600) {
  let s = sky(id, c, W, H, true, 33 + id);
  s += `<circle cx="${W * .8}" cy="${H * .26}" r="100" fill="url(#sg${id})"/><circle cx="${W * .8}" cy="${H * .26}" r="22" fill="${c.sun}"/>`;
  s += hills(c, W, H * .6, 4 + id, c.far, 40);
  const bx = W * .2, bw = W * .6, rows = 7, rh = 50, by = H - 60 - rows * rh;
  s += `<rect x="${bx}" y="${by}" width="${bw}" height="${rows * rh}" fill="${c.wall}"/>`;
  s += `<rect x="${bx - 12}" y="${by - 14}" width="${bw + 24}" height="14" fill="#2b2418"/>`;
  for (let j = 0; j < rows; j++) for (let i = 0; i < 6; i++) {
    const x = bx + 14 + i * (bw - 28) / 6, y = by + 8 + j * rh, lit = r() < .62;
    s += `<rect x="${x}" y="${y}" width="${(bw - 28) / 6 - 14}" height="${rh - 22}" fill="${lit ? c.win : (c.unlit || '#1c2230')}" opacity="${lit ? .85 : .9}" ${lit && r() < .12 ? 'class="fl"' : ''}/><rect x="${x - 4}" y="${y + rh - 20}" width="${(bw - 28) / 6 - 6}" height="5" fill="${c.wall2}"/>`;
  }
  s += `<rect x="${bx + bw / 2 - 40}" y="${H - 100}" width="80" height="60" fill="${c.win}" opacity=".7"/>`;
  s += palm(bx - 30, H - 40, 1, (c.palm || '#0a1208')) + palm(bx + bw + 40, H - 40, 1.1, (c.palm || '#0a1208'));
  s += `<rect y="${H - 40}" width="${W}" height="40" fill="${c.ground}"/>`;
  return s;
}
function plot(id, c, r, W = 800, H = 600) {
  let s = sky(id, c, W, H, false, 44 + id);
  s += `<circle cx="${W * .5}" cy="${H * .44}" r="170" fill="url(#sg${id})"/><circle cx="${W * .5}" cy="${H * .44}" r="34" fill="${c.sun}"/>`;
  s += hills(c, W, H * .5, 2 + id, c.far, 60) + hills(c, W, H * .58, 8 + id, c.mid, 36);
  s += `<path d="M0 ${H} L0 ${H * .68} L${W} ${H * .68} L${W} ${H}Z" fill="${c.ground}"/>`;
  s += `<path d="M${W * .22} ${H * .94} L${W * .38} ${H * .7} L${W * .64} ${H * .7} L${W * .86} ${H * .94}Z" fill="none" stroke="${c.win}" stroke-width="2.5" stroke-dasharray="10 8"/>`;
  s += `<path d="M${W * .5} ${H * .7} L${W * .54} ${H * .94} M${W * .30} ${H * .82} L${W * .78} ${H * .82}" stroke="${c.win}" stroke-width="1.2" opacity=".5" stroke-dasharray="6 6"/>`;
  [[.22, .94], [.38, .7], [.64, .7], [.86, .94]].forEach(([a, b]) => s += `<g transform="translate(${W * a} ${H * b})"><line y2="-46" stroke="${c.wall}" stroke-width="3"/><path d="M0 -46 L26 -38 L0 -30Z" fill="${c.win}"/></g>`);
  s += palm(W * .1, H * .78, 1.2, (c.palm || '#0a1208')) + palm(W * .92, H * .76, 1, (c.palm || '#0a1208'));
  return s;
}
function commercial(id, c, r, W = 800, H = 600) { return tower(id, c, r, W, H, 'comm'); }

function scene(type, pal, seed, W = 800, H = 600) {
  const id = ++_uid, c = PAL[pal] || PAL.dusk, r = rng(seed * 97 + 13);
  const fn = { Villa: villa, Penthouse: tower, Apartment: apartment, Plot: plot, Commercial: commercial }[type] || villa;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a ${type.toLowerCase()}">${fn(id, c, r, W, H)}</svg>`;
}

/* ============ data (SAMPLE — replace with real listings) ============ */
const AM = { pool: 'Infinity Pool', gym: 'Private Gym', spa: 'Spa & Sauna', car: 'Multi-Car Garage', cinema: 'Home Cinema', leaf: 'Landscaped Garden', wifi: 'Smart Home', concierge: '24×7 Concierge', sofa: 'Designer Interiors', sun: 'Sky Terrace', shield: 'Gated Security', home: 'Staff Quarters' };
const PROPS = [
  { id: 'p1', images: [], t: 'Palm Crest Villa', type: 'Villa', city: 'Mumbai', area: 'Juhu', beds: 6, baths: 7, sq: 9200, for: 'Buy', pal: 'golden', tag: 'Signature', am: ['pool', 'cinema', 'gym', 'spa', 'car', 'leaf', 'wifi', 'shield'], d: 'A six-bedroom contemporary estate with a double-height glass salon, infinity pool and private cinema, set behind a gated landscaped drive.' },
  { id: 'p2', images: [], t: 'The Skyline Penthouse', type: 'Penthouse', city: 'Mumbai', area: 'Worli', beds: 5, baths: 6, sq: 6800, for: 'Buy', pal: 'mist', tag: 'New', am: ['sun', 'pool', 'concierge', 'gym', 'wifi', 'car', 'spa'], d: 'A full-floor sky residence with wraparound terraces, a private lift lobby and uninterrupted sea and skyline views.' },
  { id: 'p3', images: [], t: 'Marina Crown Villa', type: 'Villa', city: 'Dubai', area: 'Palm Jumeirah', beds: 7, baths: 8, sq: 11500, for: 'Buy', pal: 'day', tag: 'Waterfront', am: ['pool', 'spa', 'cinema', 'gym', 'car', 'concierge', 'leaf', 'wifi'], d: 'A beachfront signature villa with private jetty access, a resort-style pool deck and a grand double-height entrance.' },
  { id: 'p4', images: [], t: 'Aravali Estate', type: 'Villa', city: 'Delhi NCR', area: 'Gurugram', beds: 5, baths: 6, sq: 8400, for: 'Buy', pal: 'sand', tag: 'Gated', am: ['leaf', 'pool', 'gym', 'car', 'shield', 'home', 'sofa'], d: 'A sprawling farmhouse-style estate framed by the Aravali greens, with sunlit courtyards and entertainer\'s lawns.' },
  { id: 'p5', images: [], t: 'Downtown Sky Residence', type: 'Penthouse', city: 'Dubai', area: 'Downtown', beds: 4, baths: 5, sq: 5200, for: 'Buy', pal: 'mist', tag: 'Iconic View', am: ['sun', 'concierge', 'gym', 'pool', 'wifi', 'spa'], d: 'A tower-top penthouse with floor-to-ceiling glazing, designer finishes and a ringside view of the skyline.' },
  { id: 'p6', images: [], t: 'Lutyens Garden Apartment', type: 'Apartment', city: 'Delhi NCR', area: 'New Delhi', beds: 4, baths: 4, sq: 3600, for: 'Buy', pal: 'sand', tag: 'Prime', am: ['leaf', 'concierge', 'car', 'sofa', 'shield', 'wifi'], d: 'A refined residence in a tree-lined enclave with generous interiors, a private garden and quiet, dignified surroundings.' },
  { id: 'p7', images: [], t: 'Bay View Residences', type: 'Apartment', city: 'Mumbai', area: 'Bandra', beds: 3, baths: 4, sq: 2400, for: 'Rent', pal: 'day', tag: 'Ready', am: ['gym', 'pool', 'concierge', 'car', 'wifi', 'shield'], d: 'A bright, move-in-ready sea-facing apartment in a premium tower with resort-grade amenities.' },
  { id: 'p8', images: [], t: 'Coastal Reserve Plot', type: 'Plot', city: 'Goa', area: 'North Goa', beds: 0, baths: 0, sq: 24000, for: 'Buy', pal: 'golden', tag: 'Investment', am: ['leaf', 'shield', 'sun'], d: 'A rare, clear-title freehold plot close to the coast, ideal for a private villa or a boutique hospitality project.' },
  { id: 'p9', images: [], t: 'Meridian Business Tower', type: 'Commercial', city: 'Delhi NCR', area: 'Golf Course Road', beds: 0, baths: 0, sq: 18000, for: 'Rent', pal: 'mist', tag: 'Grade A', am: ['concierge', 'car', 'wifi', 'shield', 'gym'], d: 'Grade-A office floors with column-free plates, premium lobbies and ample parking for landmark corporate occupiers.' }
];
const byId = id => PROPS.find(p => p.id === id);

/* ============ hero art ============ */
function heroArt(pal = 'golden') {
  const W = 1600, H = 900, c = PAL[pal] || PAL.golden, r = rng(5), id = ++_uid;
  let layers = '';
  const L = (depth, inner) => `<g class="par" data-d="${depth}">${inner}</g>`;
  layers += L(0, `<defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1">${c.sky.map((s, i) => `<stop offset="${(i / 3).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient><radialGradient id="sg${id}"><stop offset="0" stop-color="${c.sun}" stop-opacity=".9"/><stop offset="1" stop-color="${c.sun}" stop-opacity="0"/></radialGradient><linearGradient id="wt${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.water}"/><stop offset="1" stop-color="${c.mid}"/></linearGradient><linearGradient id="gl${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.win}" stop-opacity=".7"/><stop offset="1" stop-color="${c.far}" stop-opacity=".9"/></linearGradient></defs><rect x="-60" y="-40" width="${W + 120}" height="${H + 80}" fill="url(#sk${id})"/>` +
    Array.from({ length: c.day ? 0 : 80 }, () => `<circle class="tw" cx="${r() * W | 0}" cy="${r() * H * .5 | 0}" r="${(r() * 1.5 + .4).toFixed(1)}" fill="#fff" opacity="${(r() * .6 + .3).toFixed(2)}" style="animation-delay:${(r() * 3).toFixed(1)}s"/>`).join(''));
  layers += L(1, `<circle cx="1180" cy="430" r="260" fill="url(#sg${id})"/><circle cx="1180" cy="430" r="46" fill="${c.sun}"/>`);
  layers += L(2, hills(c, W + 200, 520, 3, c.far, 100).replace('M0', 'M-100'));
  layers += L(3, hills(c, W + 200, 600, 11, c.mid, 60));
  const gy = 690;
  let v = `<rect x="-60" y="${gy}" width="${W + 120}" height="${H - gy + 60}" fill="${c.ground}"/>`;
  v += `<rect x="520" y="${gy - 190}" width="700" height="190" fill="${c.wall}"/><rect x="700" y="${gy - 330}" width="460" height="150" fill="${c.wall2}"/><rect x="500" y="${gy - 202}" width="740" height="16" fill="#2b2418"/><rect x="682" y="${gy - 342}" width="496" height="14" fill="#2b2418"/><rect x="1220" y="${gy - 130}" width="240" height="130" fill="${c.wall2}"/><rect x="1208" y="${gy - 140}" width="264" height="12" fill="#2b2418"/>`;
  v += `<rect x="540" y="${gy - 172}" width="500" height="156" fill="url(#gl${id})" stroke="#2b2418" stroke-width="3"/>`;
  for (let i = 1; i < 8; i++) v += `<line x1="${540 + i * 62.5}" y1="${gy - 172}" x2="${540 + i * 62.5}" y2="${gy - 16}" stroke="#2b2418" stroke-width="3"/>`;
  v += `<rect x="1060" y="${gy - 172}" width="140" height="156" fill="${c.win}" opacity=".9" class="fl"/>`;
  v += windows(722, gy - 308, 7, 1, 52, 92, 10, 0, c, r, .85) + windows(1250, gy - 110, 4, 1, 40, 80, 14, 0, c, r, .9);
  v += `<rect x="440" y="${gy + 20}" width="880" height="110" rx="14" fill="url(#wt${id})"/><rect x="440" y="${gy + 20}" width="880" height="110" rx="14" fill="none" stroke="${c.wall}" stroke-width="3" opacity=".5"/>`;
  v += [0, 1, 2, 3, 4].map(i => `<rect class="ripple" style="animation-delay:${i * .7}s" x="${600 + i * 40}" y="${gy + 34 + i * 16}" width="${360 - i * 36}" height="4" rx="2" fill="${c.win}" opacity=".55"/>`).join('');
  v += `<rect x="540" y="${gy + 12}" width="500" height="8" fill="${c.win}" opacity=".35"/>`;
  layers += L(5, `<g transform="translate(240 -40)">${v}</g>`);
  layers += L(8, palm(300, gy + 80, 2.2, (c.palm || '#0a0710')) + palm(1500, gy + 90, 2.6, (c.palm || '#0a0710')) + palm(1380, gy + 60, 1.5, (c.palm || '#0a0710')) + `<rect x="-60" y="${H - 40}" width="${W + 120}" height="100" fill="${c.ground}"/>`);
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${layers}</svg>`;
}

/* ============ panorama ============ */
function panorama() {
  const W = 2600, H = 620, c = PAL.golden, r = rng(77), id = ++_uid;
  let s = sky(id, c, W, H, true, 91);
  s += `<circle cx="2000" cy="230" r="150" fill="url(#sg${id})"/><circle cx="2000" cy="230" r="30" fill="${c.sun}"/>` + hills(c, W, 330, 4, c.far, 80) + hills(c, W, 400, 6, c.mid, 50);
  const gy = 470;
  s += `<rect y="${gy}" width="${W}" height="${H - gy}" fill="${c.ground}"/>`;
  s += `<rect x="260" y="${gy - 170}" width="780" height="170" fill="${c.wall}"/><rect x="460" y="${gy - 280}" width="420" height="120" fill="${c.wall2}"/><rect x="240" y="${gy - 180}" width="820" height="14" fill="#2b2418"/><rect x="442" y="${gy - 290}" width="456" height="12" fill="#2b2418"/>`;
  s += `<rect x="280" y="${gy - 154}" width="520" height="140" fill="url(#gl${id})" stroke="#2b2418" stroke-width="3"/>` + [1, 2, 3, 4, 5, 6].map(i => `<line x1="${280 + i * 74}" y1="${gy - 154}" x2="${280 + i * 74}" y2="${gy - 14}" stroke="#2b2418" stroke-width="3"/>`).join('');
  s += windows(480, gy - 266, 5, 1, 56, 80, 12, 0, c, r, .9) + `<rect x="820" y="${gy - 154}" width="200" height="140" fill="${c.win}" opacity=".9" class="fl"/>`;
  s += `<rect x="1180" y="${gy + 10}" width="640" height="130" rx="16" fill="url(#wt${id})"/><rect x="1180" y="${gy + 10}" width="640" height="130" rx="16" fill="none" stroke="${c.wall}" stroke-width="4" opacity=".6"/>` + [0, 1, 2, 3, 4].map(i => `<rect class="ripple" style="animation-delay:${i * .6}s" x="${1260 + i * 50}" y="${gy + 28 + i * 18}" width="${460 - i * 50}" height="4" rx="2" fill="${c.win}" opacity=".55"/>`).join('');
  s += `<g>${[0, 1, 2, 3, 4, 5].map(i => `<g transform="translate(${1880 + i * 90} ${gy + 20})"><path d="M0 0 Q-20 -40 0 -70 Q20 -40 0 0Z" fill="#3f6b45" opacity=".95"/><circle cx="0" cy="-84" r="22" fill="#4f8052"/></g>`).join('')}</g>`;
  s += palm(150, gy + 30, 1.8, (c.palm || '#0a0904')) + palm(1100, gy + 40, 1.5, (c.palm || '#0a0904')) + palm(2400, gy + 30, 2, (c.palm || '#0a0904'));
  s += `<rect x="2150" y="${gy - 140}" width="340" height="140" fill="${c.wall2}"/><rect x="2130" y="${gy - 150}" width="380" height="12" fill="#2b2418"/>` + windows(2170, gy - 120, 4, 1, 60, 100, 14, 0, c, r, 1);
  s += `<rect y="${H - 34}" width="${W}" height="34" fill="${c.ground}"/>`;
  const hot = (x, y, key) => `<g class="hot" data-k="${key}" tabindex="0" role="button" aria-label="${key}" transform="translate(${x} ${y})"><circle class="p" r="14" fill="#E6CC8E"/><circle r="14" fill="#C9A45C" stroke="#fff" stroke-width="2"/><path d="M-5 0h10M0 -5v10" stroke="#16110a" stroke-width="2.2"/></g>`;
  s += hot(540, gy - 90, 'Double-height glass salon') + hot(1500, gy + 70, 'Infinity pool') + hot(2000, gy - 70, 'Landscaped garden') + hot(920, gy - 80, 'Private cinema wing') + hot(2320, gy - 80, 'Guest pavilion') + hot(660, gy - 240, 'Sky lounge terrace');
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="false">${s}</svg>`;
}

/* ============ advisor art ============ */
function advisorArt() {
  return `<svg viewBox="0 0 400 500"><defs><linearGradient id="av" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6eedd"/><stop offset="1" stop-color="#d9c7a1"/></linearGradient><linearGradient id="avg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C9A45C"/><stop offset="1" stop-color="#8C6724"/></linearGradient></defs>
  <rect width="400" height="500" fill="url(#av)"/><path d="M60 500V210a140 140 0 0 1 280 0v290" fill="none" stroke="url(#avg)" stroke-width="2"/><path d="M80 500V215a120 120 0 0 1 240 0v285" fill="none" stroke="#8C6724" stroke-opacity=".3"/>
  <circle cx="200" cy="200" r="58" fill="#ead9b4" stroke="url(#avg)" stroke-width="2"/><path d="M80 500c0-90 50-140 120-140s120 50 120 140z" fill="#ead9b4" stroke="url(#avg)" stroke-width="2"/><path d="M168 362l32 50 32-50" fill="none" stroke="#8C6724" stroke-width="2"/>
  <text x="200" y="468" text-anchor="middle" font-family="Cinzel,serif" font-size="14" letter-spacing="6" fill="#8C6724">YOUR ADVISOR</text><text x="200" y="40" text-anchor="middle" font-family="Josefin Sans,sans-serif" font-size="11" letter-spacing="4" fill="#5E564A">PLACEHOLDER — ADD PHOTO</text></svg>`;
}

/* ============ data enrichment (SAMPLE values — replace with real data) ============ */
PROPS.forEach(p => {
  p._auto = !(p.images && p.images.length); if (p._auto && CONFIG.autoImages) p.images = [1, 2, 3, 4].map(n => `img/${p.id}-${n}.jpg`); else p.images = p.images || [];                       // add real photo URLs: images: ['img/p1-1.jpg', 'img/p1-2.jpg']
  p.priceCr = p.priceCr ?? null;                   // add a number in Crore (e.g. 42.5) to show price + price per sq ft
  p.carpet = p.type === 'Plot' ? null : Math.round(p.sq * (p.type === 'Commercial' ? .72 : .78) / 10) * 10;  // indicative estimate
  p.rera = p.rera || 'XXXXXXXX';
});
const POI = [['plane', 'Airport'], ['briefcase', 'Business District'], ['school', 'International Schools'], ['hospital', 'Hospitals'], ['rail', 'Upcoming Infrastructure']];
const MARKET = {   // drive minutes: [airport, business, schools, hospitals, infra] · areas: [avg price per sq ft, YoY %, rental demand]
  'Mumbai':    { cur: '₹', poi: [25, 20, 15, 10, 12], infra: 'Coastal Road · Metro Line 3', areas: { Juhu: [72000, 9, 'High'], Worli: [95000, 11, 'Very High'], Bandra: [88000, 10, 'High'] } },
  'Delhi NCR': { cur: '₹', poi: [30, 25, 18, 12, 20], infra: 'Dwarka Expressway · Metro Extension', areas: { Gurugram: [14500, 8, 'High'], 'New Delhi': [42000, 6, 'Medium'], 'Golf Course Road': [21000, 9, 'High'] } },
  'Dubai':     { cur: 'AED ', poi: [20, 12, 15, 10, 14], infra: 'Metro Blue Line · Al Maktoum Airport', areas: { 'Palm Jumeirah': [3200, 14, 'Very High'], Downtown: [2800, 12, 'Very High'] } },
  'Goa':       { cur: '₹', poi: [45, 50, 30, 25, 35], infra: 'Mopa Airport Link', areas: { 'North Goa': [16000, 7, 'Medium'] } }
};
const DEMAND = { Medium: 50, High: 76, 'Very High': 94 };
const FP_RECT = [[20, 20, 200, 200], [220, 20, 220, 200], [440, 20, 140, 110], [440, 130, 140, 90], [20, 230, 330, 130], [350, 230, 230, 130]];
const FP = {
  Villa: [['Master Suite', '24 × 18 ft', 'South-West · Vastu-aligned', 'Soft morning light through full-height glazing; private dressing and spa bath.'], ['Living Salon', '32 × 24 ft · double height', 'North-East · Vastu-friendly', 'Bright all day under a skylit volume; opens onto the pool deck.'], ['Kitchen', '16 × 14 ft', 'South-East · Vastu-aligned', 'East light for the cooking zone; island plus discreet service pantry.'], ['Terrace Deck', '18 × 12 ft', 'West · sunset-facing', 'Golden-hour light, ideal for evening gatherings.'], ['Pool', '40 × 14 ft infinity edge', 'North · garden view', 'Sun until late afternoon; the edge melts into the landscape.'], ['Entrance Foyer', '16 × 12 ft', 'East · auspicious entry', 'Welcoming east light; formal arrival with an art niche.']],
  Penthouse: [['Master Suite', '22 × 18 ft', 'South-West · Vastu-aligned', 'Skyline views at sunrise and dusk; walk-in wardrobe and spa bath.'], ['Living Salon', '34 × 22 ft', 'North-East · Vastu-friendly', 'Floor-to-ceiling glass with wraparound city light.'], ['Kitchen', '18 × 12 ft', 'South-East · Vastu-aligned', 'Open show-kitchen with a separate wet kitchen.'], ['Sky Deck', '30 × 12 ft', 'West · sunset-facing', 'Private terrace with a sunset lounge and outdoor dining.'], ['Plunge Pool', '16 × 10 ft', 'North · open sky', 'Heated plunge pool with uninterrupted views.'], ['Private Lift Lobby', '14 × 12 ft', 'East · auspicious entry', 'Exclusive arrival — no shared corridor.']],
  Apartment: [['Master Suite', '18 × 15 ft', 'South-West · Vastu-aligned', 'Morning light and a private balcony; walk-in wardrobe.'], ['Living Salon', '24 × 18 ft', 'North-East · Vastu-friendly', 'Generous natural light and cross-ventilation.'], ['Kitchen', '14 × 11 ft', 'South-East · Vastu-aligned', 'Modular kitchen with utility and service access.'], ['Balcony', '16 × 6 ft', 'West · sunset-facing', 'A calm spot for evening tea with open views.'], ['Guest Bedroom', '14 × 12 ft', 'North-West', 'Comfortable guest suite with attached bath.'], ['Entrance Foyer', '10 × 8 ft', 'East · auspicious entry', 'Compact foyer with shoe and console storage.']],
  Plot: [['Building Envelope', '60 × 40 ft buildable', 'East-facing plot', 'Flexible footprint for a villa or boutique project.'], ['Main Garden', '45 × 40 ft', 'North-East open', 'Open frontage ideal for landscaping and a pool.'], ['Service Corner', '20 × 15 ft', 'South-East', 'Utilities, staff access and parking turn-around.'], ['Side Setback', '12 × 40 ft', 'West', 'Privacy buffer and planting strip.'], ['Rear Open Space', '45 × 20 ft', 'South', 'Rear court or pool zone with privacy from the road.'], ['Road Frontage', '60 × 15 ft', 'East · main approach', 'Wide frontage with a gated entry.']],
  Commercial: [['Executive Cabins', '12 × 10 ft each', 'North-East', 'Glazed cabins along the façade with daylight.'], ['Open Workfloor', '90 × 50 ft', 'Column-free plate', 'Flexible desking with abundant daylight.'], ['Pantry & Café', '24 × 16 ft', 'South-East', 'Breakout zone with a café counter.'], ['Terrace', '30 × 14 ft', 'West', 'Private terrace for events and breaks.'], ['Conference Wing', '36 × 20 ft', 'North', 'Boardroom and three meeting rooms.'], ['Reception Lobby', '28 × 20 ft', 'East · main entry', 'Double-height lobby with a concierge desk.']]
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtN = n => n.toLocaleString('en-IN');
const priceText = p => p.priceCr ? '₹' + p.priceCr + ' Cr' : 'Price on Request';
const ppsf = p => p.priceCr ? '₹' + fmtN(Math.round(p.priceCr * 1e7 / p.sq)) : 'On Request';
const BASE = location.href.split(/[?#]/)[0];
const reduceMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ============ SEO: JSON-LD ============ */
function injectLD() {
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'RealEstateAgent', '@id': BASE + '#agent', name: CONFIG.brand, url: BASE, email: CONFIG.email, ...(CONFIG.phoneDigits ? { telephone: '+' + CONFIG.phoneDigits } : {}), description: 'Luxury villas, penthouses, apartments, plots and commercial properties in Mumbai, Delhi NCR, Dubai and Goa.', areaServed: ['Mumbai', 'Delhi NCR', 'Dubai', 'Goa'].map(n => ({ '@type': 'City', name: n })) },
    { '@type': 'ItemList', name: 'Featured Luxury Properties', itemListElement: PROPS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: BASE + '?property=' + p.id, item: { '@type': 'RealEstateListing', name: p.t, url: BASE + '?property=' + p.id, description: p.d, about: { '@type': 'Place', name: p.t, address: { '@type': 'PostalAddress', addressLocality: p.area, addressRegion: p.city }, floorSize: { '@type': 'QuantitativeValue', value: p.sq, unitCode: 'FTK' } }, ...(!p._auto && p.images[0] ? { image: p.images } : {}), provider: { '@id': BASE + '#agent' } } })) }
  ] };
  const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
}

/* ============ state ============ */
let wish = store.get('aurelia_wish', []);
let cmp = store.get('aurelia_cmp', []).filter(id => byId(id)).slice(0, 3);
let filt = { type: 'all', loc: 'all', beds: 0, purpose: 'all' };
let curProp = null; const gal = { i: 0 }; const lbS = { i: 0 }; const bad = new Set();

/* ---- deep linking ---- */
function readURL() {
  const q = new URLSearchParams(location.search);
  const ok = (v, list) => list.includes(v) ? v : null;
  filt.type = ok(q.get('type'), ['Villa', 'Penthouse', 'Apartment', 'Plot', 'Commercial']) || 'all';
  filt.loc = ok(q.get('city'), ['Mumbai', 'Delhi NCR', 'Dubai', 'Goa']) || 'all';
  filt.beds = ok(q.get('beds'), ['3', '4', '5']) ? +q.get('beds') : 0;
  filt.purpose = ok(q.get('for'), ['Buy', 'Rent']) || 'all';
  return byId(q.get('property')) ? q.get('property') : null;
}
function syncURL() {
  try {
    const q = new URLSearchParams();
    if (filt.type !== 'all') q.set('type', filt.type); if (filt.loc !== 'all') q.set('city', filt.loc);
    if (filt.beds) q.set('beds', filt.beds); if (filt.purpose !== 'all') q.set('for', filt.purpose);
    if (curProp && !$('#modal').hidden) q.set('property', curProp.id);
    const s = q.toString(); history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + location.hash);
  } catch (e) { /* file:// or sandboxed — ignore */ }
}
function syncFinder() { $('#fType').value = filt.type; $('#fLoc').value = filt.loc; $('#fBeds').value = String(filt.beds); $('#fFor').value = filt.purpose; }
function propLink(id) { return BASE + '?property=' + id; }

/* ---- toast / clipboard ---- */
let toastT; function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }
async function copyText(txt) {
  try { await navigator.clipboard.writeText(txt); return true; } catch (e) {
    try { const a = document.createElement('textarea'); a.value = txt; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e2) { return false; }
  }
}

/* ============ dialog manager (focus trap, inert background, focus restore) ============ */
const Dlg = {
  stack: [],
  bg: ['#nav', '#main', '#foot', '#fabWa', '#toTop', '#cbar', '#mbar', '#cur'],
  sel: 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',
  focusables(el) { return $$(this.sel, el).filter(e => !e.closest('[hidden]') && e.getClientRects().length); },
  setBg(v) { this.bg.forEach(s => $$(s).forEach(e => { v ? e.setAttribute('inert', '') : e.removeAttribute('inert'); })); },
  open(el, focusSel) {
    if (this.stack.some(s => s.el === el)) return;
    const prev = this.stack.length ? this.stack[this.stack.length - 1].el : null; if (prev) prev.setAttribute('inert', '');
    this.stack.push({ el, opener: document.activeElement }); el.hidden = false; el.removeAttribute('inert');
    document.body.style.overflow = 'hidden'; this.setBg(true);
    requestAnimationFrame(() => { const f = (focusSel && $(focusSel, el)) || this.focusables(el)[0]; f && f.focus(); });
  },
  close(el) {
    const i = this.stack.findIndex(s => s.el === el); if (i < 0) return;
    const [s] = this.stack.splice(i, 1); el.hidden = true;
    const top = this.stack[this.stack.length - 1]; if (top) top.el.removeAttribute('inert');
    else { document.body.style.overflow = ''; this.setBg(false); }
    if (s.opener && document.contains(s.opener) && s.opener.focus) s.opener.focus();
    if (el._cb) el._cb();
  },
  top() { return this.stack[this.stack.length - 1]; }
};
document.addEventListener('keydown', e => {
  const t = Dlg.top(); if (!t) return;
  if (e.key === 'Escape') { e.preventDefault(); Dlg.close(t.el); return; }
  if (e.key !== 'Tab') return;
  const f = Dlg.focusables(t.el); if (!f.length) { e.preventDefault(); return; }
  const first = f[0], last = f[f.length - 1], a = document.activeElement;
  if (!t.el.contains(a)) { e.preventDefault(); first.focus(); }
  else if (e.shiftKey && a === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && a === last) { e.preventDefault(); first.focus(); }
});

/* ============ generic UI helpers ============ */
function segKeys(box) {   // roving-tabindex tablist keyboard support
  box.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const tabs = $$('[role=tab]', box), i = tabs.indexOf(document.activeElement); if (i < 0) return; e.preventDefault();
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    tabs[n].focus(); tabs[n].click();
  });
}
function setSeg(box, btn) { $$('[role=tab]', box).forEach(b => { const on = b === btn; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; }); }
function chipGroup(box, cb) {
  box.addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; $$('.chip', box).forEach(x => { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', x === c); }); cb && cb(c); });
}
function need(inputs) { let ok = true; inputs.forEach(i => { const v = i.value.trim(); const bad_ = !v || (i.type === 'email' && v && !/^\S+@\S+\.\S+$/.test(v)); i.classList.toggle('bad', bad_); i.setAttribute('aria-invalid', bad_); if (bad_) ok = false; }); return ok; }
const refId = pre => { const d = new Date(); return `${pre}-${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`; };
function waLink(text) { return `https://wa.me/${CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`; }
function observeRv(root = document) { $$('.rv:not(.in)', root).forEach(el => ro.observe(el)); }
const ro = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); } }), { threshold: .1 });

/* ============ cards ============ */
function cardHTML(p, i) {
  const saved = wish.includes(p.id), cm = cmp.includes(p.id), img = p.images[0] && !bad.has(p.images[0]);
  return `<article class="card" data-id="${p.id}" style="animation-delay:${i * .06}s">
    <div class="c-art">${scene(p.type, p.pal, PROPS.indexOf(p) + 1)}${img ? `<img class="c-img" src="${esc(p.images[0])}" alt="${esc(p.t)}" loading="lazy" decoding="async" data-fb="card">` : ''}<span class="badge">${p.tag} · ${p.for}</span>
    <button class="heart ${saved ? 'on' : ''}" data-heart="${p.id}" aria-label="Save ${esc(p.t)}" aria-pressed="${saved}">${ic('heart')}</button>
    <button class="cmp-btn ${cm ? 'on' : ''}" data-cmp="${p.id}" aria-pressed="${cm}" aria-label="Compare ${esc(p.t)}">${ic('compare')}<span>${cm ? 'Added' : 'Compare'}</span></button></div>
    <div class="c-b"><div class="c-loc">${ic('pin')}${p.area}, ${p.city}</div><h3><a class="c-link" href="?property=${p.id}" data-open="${p.id}">${p.t}</a></h3>
    <div class="c-s">${p.beds ? `<span>${ic('bed')}${p.beds} Beds</span><span>${ic('bath')}${p.baths} Baths</span>` : `<span>${ic('tag')}${p.type}</span>`}<span>${ic('area')}${fmtN(p.sq)} sq ft</span></div>
    <div class="c-p"><b>${priceText(p)}</b><span>View →</span></div></div></article>`;
}
function renderTabs() {
  const types = ['all', 'Villa', 'Penthouse', 'Apartment', 'Plot', 'Commercial'];
  $('#tabs').innerHTML = types.map(t => `<button class="tab ${filt.type === t ? 'on' : ''}" role="tab" aria-selected="${filt.type === t}" tabindex="${filt.type === t ? 0 : -1}" data-t="${t}">${t === 'all' ? 'All' : t}</button>`).join('');
}
function renderCards() {
  const list = PROPS.filter(p => (filt.type === 'all' || p.type === filt.type) && (filt.loc === 'all' || p.city === filt.loc) && (!filt.beds || p.beds >= filt.beds) && (filt.purpose === 'all' || p.for === filt.purpose));
  $('#cards').innerHTML = list.map(cardHTML).join('');
  $('#none').hidden = list.length > 0;
  $('#resCount').textContent = `${list.length} ${list.length === 1 ? 'property' : 'properties'} shown`;
  renderTabs(); syncURL(); $$('.card').forEach(tilt);
}
function tilt(el) {
  if (matchMedia('(hover:none)').matches || reduceMotion) return;
  el.addEventListener('mousemove', e => { const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; el.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg) translateY(-6px)`; });
  el.addEventListener('mouseleave', () => el.style.transform = '');
}
function setFilter(patch, scroll) { filt = Object.assign({ type: 'all', loc: 'all', beds: 0, purpose: 'all' }, patch); syncFinder(); renderCards(); if (scroll) $('#properties').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }

/* ============ gallery + lightbox ============ */
const slides = p => [...p.images.filter(u => !bad.has(u)).map(u => ({ u })), { scene: true }];
function renderGallery(anim) {
  const p = curProp, sl = slides(p), idx = PROPS.indexOf(p) + 1; gal.i = Math.min(gal.i, sl.length - 1);
  const s = sl[gal.i], main = $('#gMain');
  main.innerHTML = s.u ? `<img src="${esc(s.u)}" alt="${esc(p.t)} — photo ${gal.i + 1}" decoding="async" data-fb="gal">` : scene(p.type, p.pal, idx);
  if (anim && !reduceMotion) { main.classList.remove('fade'); void main.offsetWidth; main.classList.add('fade'); }
  const th = $('#gThumbs'); th.hidden = sl.length < 2;
  th.innerHTML = sl.map((x, i) => `<button class="gt ${i === gal.i ? 'on' : ''}" data-gi="${i}" aria-label="${x.u ? 'Photo ' + (i + 1) : 'Architectural view'}" aria-pressed="${i === gal.i}">${x.u ? `<img src="${esc(x.u)}" alt="" loading="lazy" data-fb="gal">` : scene(p.type, p.pal, idx, 400, 300)}</button>`).join('');
}
function openLB() { lbS.i = gal.i; renderLB(); Dlg.open($('#lb'), '.lb-x'); }
function renderLB() {
  const p = curProp, sl = slides(p), s = sl[lbS.i = Math.max(0, Math.min(lbS.i, sl.length - 1))], st = $('#lbStage');
  st.classList.remove('zoom'); st.innerHTML = s.u ? `<img src="${esc(s.u)}" alt="${esc(p.t)}" data-fb="lb">` : scene(p.type, p.pal, PROPS.indexOf(p) + 1, 1600, 1000);
  $('#lbCap').textContent = `${p.t} · ${lbS.i + 1} / ${sl.length} · click image to zoom`;
  $('#lbPrev').hidden = $('#lbNext').hidden = sl.length < 2;
}
const lbStep = d => { const n = slides(curProp).length; lbS.i = (lbS.i + d + n) % n; renderLB(); };
document.addEventListener('error', e => {          // graceful fallback: failed photos drop out, SVG scene remains
  const t = e.target; if (!t || t.tagName !== 'IMG' || !t.dataset.fb) return;
  if (t.dataset.fb === 'ph') { t.remove(); return; }
  if (t.dataset.fb === 'card') { bad.add(t.getAttribute('src')); t.remove(); return; }
  bad.add(t.getAttribute('src')); if (curProp) { renderGallery(); if (!$('#lb').hidden) renderLB(); }
}, true);

/* ============ floor plan ============ */
function floorplan(p) {
  const set = FP[p.type] || FP.Villa, water = (p.type === 'Villa' || p.type === 'Penthouse');
  const deco = (i, [x, y, w, h]) => {
    const c = 'stroke="#C9A45C" stroke-opacity=".45" fill="none"';
    if (i === 0) return `<rect x="${x + w * .2}" y="${y + h * .22}" width="${w * .6}" height="${h * .34}" rx="4" ${c}/><rect x="${x + w * .24}" y="${y + h * .26}" width="${w * .22}" height="${h * .1}" rx="3" ${c}/><rect x="${x + w * .54}" y="${y + h * .26}" width="${w * .22}" height="${h * .1}" rx="3" ${c}/>`;
    if (i === 1) return `<rect x="${x + w * .12}" y="${y + h * .55}" width="${w * .5}" height="${h * .16}" rx="5" ${c}/><rect x="${x + w * .12}" y="${y + h * .72}" width="${w * .16}" height="${h * .12}" rx="4" ${c}/><circle cx="${x + w * .78}" cy="${y + h * .66}" r="${h * .1}" ${c}/>`;
    if (i === 2) return `<rect x="${x + w * .15}" y="${y + h * .48}" width="${w * .7}" height="${h * .18}" rx="3" ${c}/><path d="M${x + 8} ${y + h * .25}H${x + w - 8}" ${c}/>`;
    if (i === 3) return [0, 1, 2].map(k => `<rect x="${x + w * .14 + k * w * .27}" y="${y + h * .5}" width="${w * .2}" height="${h * .22}" rx="3" ${c}/>`).join('');
    if (i === 4 && water) return [0, 1, 2].map(k => `<path d="M${x + 24} ${y + 40 + k * 22}q18 -10 36 0t36 0t36 0t36 0t36 0t36 0" stroke="#E6CC8E" stroke-opacity=".5" fill="none"/>`).join('');
    if (i === 5) return `<path d="M${x + w * .5 - 20} ${y + h}v-6a20 20 0 0 1 40 0v6" ${c}/>`;
    return `<path d="M${x + 14} ${y + h - 14}h${w - 28}" ${c} stroke-dasharray="4 6"/>`;
  };
  let g = '';
  FP_RECT.forEach((r, i) => { g += `<g class="room" data-i="${i}" tabindex="0" role="button" aria-label="${esc(set[i][0])}: ${esc(set[i][1])}"><rect class="rm ${i === 4 && water ? 'water' : ''}" x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" rx="4"/>${deco(i, r)}<text class="rl" x="${r[0] + r[2] / 2}" y="${r[1] + 22}" text-anchor="middle">${esc(set[i][0])}</text></g>`; });
  return `<div class="fp"><svg viewBox="0 0 600 395" role="group" aria-label="Interactive floor plan"><rect width="600" height="395" fill="#fbf8f1"/>${g}<g transform="translate(556 372)" fill="#C9A45C" font-family="Josefin Sans,sans-serif" font-size="11" text-anchor="middle"><path d="M0 -12l5 14-5-4-5 4z"/><text y="12">N</text></g></svg>
  <div class="fp-info glass" id="fpInfo" aria-live="polite"></div><p class="fine">Indicative layout and dimensions — replace with the architect's plan.</p></div>`;
}
function selectRoom(i) {
  const p = curProp, set = FP[p.type] || FP.Villa, r = set[i]; if (!r) return;
  $$('#fpWrap .room').forEach(g => g.classList.toggle('on', +g.dataset.i === i));
  $('#fpInfo').innerHTML = `<b>${esc(r[0])}</b><dl><div><dt>Dimensions</dt><dd>${esc(r[1])}</dd></div><div><dt>Facing / Vastu</dt><dd>${esc(r[2])}</dd></div><div class="w"><dt>Natural light</dt><dd>${esc(r[3])}</dd></div></dl>`;
}

/* ============ neighbourhood map ============ */
function nbMap(city, off, label) {
  const m = MARKET[city] || MARKET['Mumbai'], ang = [-148, -34, 22, 158, 90], cx = 300, cy = 205;
  const mins = m.poi.map((v, i) => Math.max(5, v + (((off * 7 + i * 3) % 5) - 2)));
  let s = `<svg viewBox="0 0 600 410" class="nbmap" role="img" aria-label="Drive times from ${esc(label)}: ${mins.map((v, i) => POI[i][1] + ' ' + v + ' minutes').join(', ')}"><defs><radialGradient id="nbg${off}${city.length}" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#fbf8f1"/><stop offset="1" stop-color="#ece4d4"/></radialGradient></defs><rect width="600" height="410" fill="url(#nbg${off}${city.length})"/>`;
  for (let i = 1; i < 12; i++) s += `<path d="M${i * 50} 0V410M0 ${i * 38}H600" stroke="#8C6724" stroke-opacity=".06"/>`;
  s += `<path d="M0 330C120 280 220 330 330 260S520 180 600 210" stroke="#8C6724" stroke-opacity=".18" stroke-width="10" fill="none"/><path d="M80 0C140 120 230 160 300 205S420 340 470 410" stroke="#8C6724" stroke-opacity=".12" stroke-width="7" fill="none"/>`;
  [15, 30, 45].forEach(mn => { const r = 60 + mn * 3.2; s += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .72}" fill="none" stroke="#8C6724" stroke-opacity=".22" stroke-dasharray="3 7"/><text x="${cx + r * .7 + 4}" y="${cy - r * .5 - 2}" fill="#6E5220" font-size="10" font-family="Josefin Sans,sans-serif">${mn} min</text>`; });
  mins.forEach((v, i) => {
    const a = ang[i] * Math.PI / 180, r = Math.min(60 + v * 3.2, 178), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * .72;
    const ly = i === 4 ? y - 32 : y + 36;
    s += `<line class="route" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#8C6724" stroke-opacity=".6" stroke-dasharray="5 6"/>
    <g><circle cx="${x}" cy="${y}" r="20" fill="#ffffff" stroke="#8C6724" stroke-width="1.5"/><svg x="${x - 11}" y="${y - 11}" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6E5220" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${P[POI[i][0]]}</svg>
    <text x="${x}" y="${ly}" text-anchor="middle" fill="#1F1B15" font-size="13" font-weight="600" font-family="Josefin Sans,sans-serif">${v} min</text><text x="${x}" y="${ly + 14}" text-anchor="middle" fill="#5E564A" font-size="10.5" font-family="Josefin Sans,sans-serif">${POI[i][1]}</text></g>`;
  });
  s += `<circle class="hub" cx="${cx}" cy="${cy}" r="26" fill="#8C6724" fill-opacity=".25"/><circle cx="${cx}" cy="${cy}" r="18" fill="#8C6724"/><svg x="${cx - 11}" y="${cy - 11}" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${P.home}</svg><text x="${cx}" y="${cy + 40}" text-anchor="middle" fill="#6E5220" font-size="11" letter-spacing="2" font-family="Josefin Sans,sans-serif">${esc(label.toUpperCase())}</text></svg>`;
  return s;
}
function statsHTML(city, area) {
  const m = MARKET[city]; if (!m) return '';
  const a = m.areas[area] || Object.values(m.areas)[0];
  return `<div class="nb-stats"><div><small>Avg ${m.cur.trim()}/sq ft</small><b>${m.cur}${fmtN(a[0])}</b></div><div><small>YoY Growth</small><b class="up">▲ ${a[1]}%</b></div><div><small>Rental Demand</small><b>${a[2]}</b><i class="meter"><u style="width:${DEMAND[a[2]]}%"></u></i></div></div>`;
}
function nbHTML(p) {
  const m = MARKET[p.city]; if (!m) return '<p>Neighbourhood data unavailable.</p>';
  const off = PROPS.indexOf(p) + 1;
  return `${nbMap(p.city, off, p.area)}<ul class="poi">${m.poi.map((v, i) => `<li>${ic(POI[i][0])}<span>${POI[i][1]}</span><b>${Math.max(5, v + (((off * 7 + i * 3) % 5) - 2))} min</b></li>`).join('')}</ul>${statsHTML(p.city, p.area)}<p class="fine">Upcoming: ${esc(m.infra)}. Illustrative sample data; drive times are indicative.</p>`;
}

/* ============ property modal ============ */
function openModal(id) {
  const p = byId(id); if (!p) return; curProp = p; gal.i = 0;
  $('#mLoc').textContent = `${p.area} · ${p.city}`; $('#mTitle').textContent = p.t; $('#mPrice').textContent = `${priceText(p)} · For ${p.for}`;
  $('#mSpecs').innerHTML = (p.beds ? `<div><b>${p.beds}</b><small>Bedrooms</small></div><div><b>${p.baths}</b><small>Baths</small></div>` : `<div><b>${p.type}</b><small>Type</small></div><div><b>${p.for}</b><small>Purpose</small></div>`) + `<div><b>${fmtN(p.sq)}</b><small>Sq Ft</small></div>`;
  $('#mDesc').textContent = p.d; $('#mAmen').innerHTML = p.am.map(a => `<li>${ic(a)}${AM[a]}</li>`).join('');
  $('#mWa').href = waLink(`Hello ${CONFIG.brand}, I would like to enquire about ${p.t} (${p.area}, ${p.city}).\n${propLink(p.id)}`);
  $('#fpWrap').innerHTML = floorplan(p); selectRoom(0); $('#nbWrap').innerHTML = nbHTML(p);
  modalTab(1); renderGallery(); syncSave(); syncCmpBtns();
  $('.m-box', $('#modal')).scrollTop = 0; Dlg.open($('#modal'), '.m-x'); syncURL();
}
function modalTab(n) {
  $$('#mTabs [role=tab]').forEach(b => { const on = +b.dataset.t === n; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('#mp' + b.dataset.t).hidden = !on; });
}
function syncSave() { if (curProp) { const on = wish.includes(curProp.id); $('#mSave').textContent = on ? 'Saved ✓' : 'Save'; $('#mSave').setAttribute('aria-pressed', on); } }
function toggleWish(id) { wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id]; store.set('aurelia_wish', wish); $('#wishCount').textContent = wish.length; $$('.heart').forEach(h => { const on = wish.includes(h.dataset.heart); h.classList.toggle('on', on); h.setAttribute('aria-pressed', on); }); syncSave(); renderDrawer(); }
function renderDrawer() {
  $('#dList').innerHTML = wish.length ? wish.map(id => { const p = byId(id); return `<button class="d-i" data-open="${p.id}"><span class="th">${scene(p.type, p.pal, PROPS.indexOf(p) + 1, 400, 300)}</span><span><b>${p.t}</b><small>${p.area}, ${p.city}</small></span></button>`; }).join('') : '<p class="d-e">No saved properties yet. Tap the heart on any listing.</p>';
}

/* ============ compare ============ */
function toggleCmp(id) {
  if (cmp.includes(id)) cmp = cmp.filter(x => x !== id);
  else { if (cmp.length >= 3) { toast('You can compare up to 3 properties — remove one first.'); return; } cmp.push(id); }
  store.set('aurelia_cmp', cmp); cmpUI();
}
function syncCmpBtns() {
  $$('.cmp-btn').forEach(b => { const on = cmp.includes(b.dataset.cmp); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Added' : 'Compare'; });
  if (curProp) { const on = cmp.includes(curProp.id); $('#mCmp').textContent = on ? 'In Compare ✓' : 'Compare'; $('#mCmp').setAttribute('aria-pressed', on); }
}
function cmpUI() {
  $('#cmpCount').textContent = $('#mbCmpCount').textContent = cmp.length;
  const bar = $('#cbar'); bar.hidden = !cmp.length; document.body.classList.toggle('has-cbar', cmp.length > 0);
  $('#cbItems').innerHTML = cmp.map(id => { const p = byId(id); return `<span class="cb-i"><span class="th">${scene(p.type, p.pal, PROPS.indexOf(p) + 1, 400, 300)}</span><span class="cb-n">${p.t}</span><button data-cmprm="${id}" aria-label="Remove ${esc(p.t)} from comparison">&times;</button></span>`; }).join('') + (cmp.length < 3 ? `<span class="cb-add">+ Add ${3 - cmp.length} more</span>` : '');
  $('#cbGo').textContent = cmp.length > 1 ? `Compare ${cmp.length}` : 'Add 1 more';
  syncCmpBtns();
  if (!$('#cmpModal').hidden) { if (cmp.length < 2) Dlg.close($('#cmpModal')); else $('#cmpTable').innerHTML = cmpTable(); }
}
function openCompare() {
  if (cmp.length < 2) { toast(cmp.length ? 'Select at least one more property to compare.' : 'Tap “Compare” on 2–3 properties first.'); if (!cmp.length) $('#properties').scrollIntoView({ behavior: 'smooth' }); return; }
  $('#cmpTable').innerHTML = cmpTable(); Dlg.open($('#cmpModal'), '.m-x');
}
function cmpTable() {
  const L = cmp.map(byId);
  const best = f => { const v = L.map(f); const mx = Math.max(...v); return v.map(x => x > 0 && x === mx && v.some(y => y !== mx)); };
  const rows = [
    ['Price / Guidance', p => priceText(p)], ['Price per sq ft', ppsf],
    ['Carpet Area', p => p.carpet ? fmtN(p.carpet) + ' sq ft' : '—', best(p => p.carpet || 0)],
    ['Built-up Area', p => fmtN(p.sq) + ' sq ft', best(p => p.sq)],
    ['Bedrooms', p => p.beds || '—', best(p => p.beds)],
    ['City / Micro-market', p => `${p.city}<br><small>${p.area}</small>`], ['Purpose', p => p.for],
    ['RERA / Verification', p => `RERA: ${esc(p.rera)}<br><small class="ok">✓ Documents verified</small>`],
    ['Key Amenities', p => p.am.slice(0, 5).map(a => AM[a]).join(' · ')]
  ];
  return `<table class="cmp"><thead><tr><th scope="col"><span class="sr">Feature</span></th>${L.map(p => `<th scope="col"><div class="cmp-h"><span class="th">${scene(p.type, p.pal, PROPS.indexOf(p) + 1, 400, 300)}</span><b>${p.t}</b><button class="btn btn-ghost sm" data-open="${p.id}">View</button><button class="lnk" data-cmprm="${p.id}">Remove</button></div></th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${L.map((p, i) => `<td class="${r[2] && r[2][i] ? 'best' : ''}">${r[1](p)}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="fine">Carpet area is an indicative estimate. Highlighted cells show the largest value in the row.</p>`;
}

/* ============ micro-market section ============ */
let mkCity = 'Mumbai';
function buildMarket() {
  $('#mkTabs').innerHTML = Object.keys(MARKET).map(c => `<button role="tab" aria-selected="${c === mkCity}" tabindex="${c === mkCity ? 0 : -1}" data-c="${c}">${c}</button>`).join('');
  const m = MARKET[mkCity];
  $('#mkBody').innerHTML = `<div class="mk-grid"><div class="mk-map glass">${nbMap(mkCity, 0, 'Prime ' + mkCity)}</div><div class="mk-side"><h3>${mkCity}</h3><p class="fine">Upcoming infrastructure: ${esc(m.infra)}</p>
  <div class="mk-areas">${Object.entries(m.areas).map(([n, a]) => `<div class="mk-a"><div><b>${n}</b><small>${m.cur}${fmtN(a[0])} / sq ft</small></div><div class="up">▲ ${a[1]}% YoY</div><div><small>Rental demand · ${a[2]}</small><i class="meter"><u style="width:${DEMAND[a[2]]}%"></u></i></div></div>`).join('')}</div>
  <button class="btn btn-ghost" data-loc="${mkCity}">View ${PROPS.filter(p => p.city === mkCity).length} listings in ${mkCity}</button></div></div>`;
}

/* ============ calculator ============ */
function initCalc() {
  const L = l => l >= 100 ? '₹' + (l / 100).toFixed(2).replace(/\.?0+$/, '') + ' Cr' : '₹' + l + ' L';
  const M = v => { const s = v < 0 ? '−' : ''; v = Math.abs(v); return s + (v >= 1e7 ? '₹' + (v / 1e7).toFixed(2) + ' Cr' : v >= 1e5 ? '₹' + (v / 1e5).toFixed(2) + ' L' : '₹' + Math.round(v).toLocaleString('en-IN')); };
  const emiOf = (P, r, n) => P <= 0 ? 0 : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  let mode = 'emi'; const v = id => +$('#' + id).value, set = (id, t) => $('#' + id).textContent = t;
  const upd = () => {
    const rate = v('rRate') / 1200, n = v('rYr') * 12; set('oRate', v('rRate').toFixed(1) + '%'); set('oYr', v('rYr') + ' yrs');
    if (mode === 'emi') {
      const A = v('rAmt') * 1e5, emi = emiOf(A, rate, n), tot = emi * n; set('oAmt', L(v('rAmt')));
      set('emi', '₹' + Math.round(emi).toLocaleString('en-IN')); set('tint', M(tot - A)); set('ttot', M(tot)); $('#barP').style.width = (A / tot * 100).toFixed(1) + '%';
    } else {
      const V = v('rVal') * 1e5, dp = v('rDp'), down = V * dp / 100, loan = V - down, sd = V * v('rSd') / 100, emi = emiOf(loan, rate, n), rent = V * v('rYld') / 1200, net = rent - emi, up = down + sd, fut = V * (1 + v('rApp') / 100), gain = fut - V, roe = (gain + 60 * net) / up * 100;
      set('oVal', L(v('rVal'))); set('oDp', dp + '%'); set('oSd', v('rSd').toFixed(1) + '%'); set('oYld', v('rYld').toFixed(1) + '%'); set('oApp', v('rApp') + '%');
      set('rLoan', M(loan)); set('rEmi', M(emi)); set('rRent', M(rent)); set('rNet', M(net)); set('rUp', M(up)); set('rSdAmt', M(sd)); set('rFut', M(fut)); set('rGain', M(gain)); set('rRoe', roe.toFixed(1) + '%');
      $('#rNet').classList.toggle('neg', net < 0); $('#rRoe').classList.toggle('neg', roe < 0);
    }
  };
  $$('#calc input').forEach(i => i.addEventListener('input', upd));
  const tabs = $('#calcMode'); segKeys(tabs);
  tabs.addEventListener('click', e => { const b = e.target.closest('[data-m]'); if (!b) return; mode = b.dataset.m; setSeg(tabs, b); $$('#calc [data-only]').forEach(el => el.hidden = el.dataset.only !== mode); upd(); });
  upd();
}

/* ============ receipts, booking, seller, vault ============ */
const ICS = {};
function sendLead(payload) {
  const all = store.get('aurelia_leads', []); all.unshift(payload); store.set('aurelia_leads', all.slice(0, 20));
  if (CONFIG.formEndpoint) { try { fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload), keepalive: true }).catch(() => { }); } catch (e) { } }
}
function showReceipt(box, form, o) {
  form.hidden = true; box._form = form; box._reset = o.reset; if (o.ics) ICS[o.ref] = o.ics;
  box.hidden = false; box.tabIndex = -1;
  box.innerHTML = `<div class="rc-ok"><svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" class="rc-c"/><path d="m14 27 8 8 16-17" class="rc-t"/></svg></div><h3>${esc(o.title)}</h3><p class="fine">${esc(o.sub)}</p>
  <div class="rc-ref"><small>Reference ID</small><b>${esc(o.ref)}</b></div><dl class="rc-rows">${o.rows.filter(r => r[1]).map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join('')}</dl>
  <div class="hero-cta"><a class="btn btn-gold" target="_blank" rel="noopener" href="${waLink(o.wa)}">${ic('whatsapp')} Send Brief on WhatsApp</a>${o.ics ? `<button class="btn btn-ghost" data-ics="${esc(o.ref)}">${ic('calendar')} Add to Calendar</button>` : ''}<button class="btn btn-ghost" data-again>New Request</button></div>
  <p class="fine">Tap “Send Brief on WhatsApp” to deliver this to your advisor instantly.</p>`;
  box.focus(); box.scrollIntoView({ block: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
}
function buildICS(title, dateISO, timeLbl, desc) {
  const m = /(\d+):(\d+)\s*(AM|PM)/.exec(timeLbl); if (!m) return null; let h = +m[1] % 12 + (m[3] === 'PM' ? 12 : 0);
  const d = dateISO.replace(/-/g, ''), pad = n => String(n).padStart(2, '0');
  return `BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Aurelia Estates//EN\r\nBEGIN:VEVENT\r\nUID:${Date.now()}@aurelia\r\nDTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z\r\nDTSTART;TZID=Asia/Kolkata:${d}T${pad(h)}${m[2]}00\r\nDTEND;TZID=Asia/Kolkata:${d}T${pad(h + 1)}${m[2]}00\r\nSUMMARY:${title}\r\nDESCRIPTION:${desc.replace(/\n/g, '\\n')}\r\nEND:VEVENT\r\nEND:VCALENDAR`;
}
/* --- booking --- */
const bk = { visit: 'In-Person Site Visit', date: '', dateLbl: '', time: '', step: 1 };
const TIMES = { inp: ['10:00 AM', '11:30 AM', '2:00 PM', '4:30 PM', '6:00 PM'], vid: ['8:00 AM', '11:00 AM', '6:00 PM', '8:30 PM', '10:00 PM'] };
function buildDates() {
  const box = $('#dateChips'); let h = '';
  for (let i = 1; i <= 8; i++) { const d = new Date(); d.setDate(d.getDate() + i); const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; const l = d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }); h += `<button type="button" class="chip" aria-pressed="false" data-d="${iso}" data-l="${l}">${l}</button>`; }
  box.innerHTML = h;
}
function buildTimes() {
  const vid = bk.visit.startsWith('Live'), arr = vid ? TIMES.vid : TIMES.inp;
  $('#timeChips').innerHTML = arr.map(t => `<button type="button" class="chip ${t === bk.time ? 'on' : ''}" aria-pressed="${t === bk.time}">${t} IST</button>`).join('');
  if (!arr.includes(bk.time)) bk.time = '';
  $('#tzNote').textContent = vid ? 'Times are in IST (India Standard Time). Overseas? Add your country on the next step and we will confirm your local time.' : 'Times shown in IST.';
  $('#bCountryL').hidden = !vid;
}
function goStep(n) {
  bk.step = n; $$('#bkForm .bk-p').forEach(p => p.classList.toggle('on', +p.dataset.s === n));
  $$('#bkSteps li').forEach((li, i) => { li.classList.toggle('on', i + 1 === n); li.classList.toggle('done', i + 1 < n); });
  const f = $('#bkForm .bk-p.on input,#bkForm .bk-p.on select,#bkForm .bk-p.on .chip'); f && f.focus({ preventScroll: true });
}
function resetBooking() { bk.date = bk.dateLbl = bk.time = ''; $('#bkForm').reset(); buildDates(); buildTimes(); goStep(1); $('#bkNote2').textContent = $('#bkNote3').textContent = ''; }
function initBooking() {
  $('#bProp').innerHTML = '<option value="">Any / not decided yet</option>' + PROPS.map(p => `<option value="${p.id}">${p.t} — ${p.city}</option>`).join('');
  buildDates(); buildTimes();
  const vt = $('#visitType');
  vt.addEventListener('click', e => { const b = e.target.closest('.vt-b'); if (!b) return; bk.visit = b.dataset.v; $$('.vt-b', vt).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); buildTimes(); });
  chipGroup($('#dateChips'), c => { bk.date = c.dataset.d; bk.dateLbl = c.dataset.l; });
  chipGroup($('#timeChips'), c => { bk.time = c.textContent.replace(' IST', ''); });
  $('#bkForm').addEventListener('click', e => {
    if (e.target.closest('[data-prev]')) goStep(bk.step - 1);
    if (e.target.closest('[data-next]')) { if (bk.step === 2 && (!bk.date || !bk.time)) { $('#bkNote2').textContent = 'Please choose a date and a time slot.'; return; } $('#bkNote2').textContent = ''; goStep(bk.step + 1); }
  });
  $('#bkForm').addEventListener('submit', e => {
    e.preventDefault(); if (!need([$('#bName'), $('#bPhone')]) || ($('#bMail').value && !need([$('#bMail')]))) { $('#bkNote3').textContent = 'Please enter your name and a valid phone number.'; return; }
    const prop = byId($('#bProp').value), vid = bk.visit.startsWith('Live'), ref = refId('AUR');
    const o = { ref, type: 'viewing', visit: bk.visit, property: prop ? prop.t : 'Any', date: bk.date, time: bk.time + ' IST', name: $('#bName').value.trim(), phone: $('#bPhone').value.trim(), email: $('#bMail').value.trim(), country: vid ? $('#bCountry').value.trim() : '', notes: $('#bMsg').value.trim(), at: new Date().toISOString() };
    sendLead(o);
    const wa = `Hello ${CONFIG.brand}, I would like to book a ${o.visit}.\nRef: ${ref}\nProperty: ${o.property}${prop ? ' — ' + propLink(prop.id) : ''}\nDate: ${bk.dateLbl}\nTime: ${o.time}\nName: ${o.name}\nPhone: ${o.phone}${o.country ? '\nCountry: ' + o.country : ''}${o.notes ? '\nNotes: ' + o.notes : ''}`;
    showReceipt($('#receipt'), $('#bkForm'), { title: 'Viewing Request Logged', sub: 'Your advisor will confirm this slot shortly.', ref, reset: resetBooking, wa, ics: buildICS(`${o.visit} — ${o.property}`, bk.date, bk.time, wa),
      rows: [['Visit', o.visit], ['Property', o.property], ['Date', bk.dateLbl], ['Time', o.time], ['Name', o.name], ['Phone', o.phone], ['Country', o.country]] });
    $('#bkSteps').hidden = true;
  });
}
/* --- seller --- */
function initSeller() {
  let kind = 'Sell', when = 'Immediately'; const tabs = $('#sellTabs'); segKeys(tabs);
  tabs.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { kind = b.dataset.v; setSeg(tabs, b); } });
  chipGroup($('#sTime'), c => when = c.textContent);
  $('#sellForm').addEventListener('submit', e => {
    e.preventDefault(); if (!need([$('#sArea'), $('#sName'), $('#sPhone')])) { $('#sNote').textContent = 'Please add the approx. area, your name and phone.'; return; }
    const ref = refId('VAL'), o = { ref, type: 'valuation', intent: kind, city: $('#sCity').value, property: $('#sType').value, area: $('#sArea').value + ' sq ft', timeline: when, name: $('#sName').value.trim(), phone: $('#sPhone').value.trim(), at: new Date().toISOString() };
    sendLead(o);
    const wa = `Hello ${CONFIG.brand}, I would like a confidential valuation.\nRef: ${ref}\nIntent: ${kind}\n${o.property} in ${o.city}\nApprox. area: ${o.area}\nTimeline: ${when}\nName: ${o.name}\nPhone: ${o.phone}`;
    showReceipt($('#sellReceipt'), $('#sellForm'), { title: 'Valuation Request Logged', sub: 'A confidential market valuation will be prepared for you.', ref, wa, reset: () => { $('#sellForm').reset(); $('#sNote').textContent = ''; },
      rows: [['Intent', kind], ['Property', `${o.property} · ${o.city}`], ['Approx. area', o.area], ['Timeline', when], ['Name', o.name], ['Phone', o.phone]] });
  });
}
/* --- vault --- */
function initVault() {
  $('#vForm').addEventListener('submit', e => {
    e.preventDefault(); if (!need([$('#vName'), $('#vPhone')])) { $('#vNote').textContent = 'Please enter your name and phone number.'; return; }
    const ref = refId('VLT'), o = { ref, type: 'off-market', city: $('#vCity').value, budget: $('#vBudget').value, property: $('#vType').value, name: $('#vName').value.trim(), phone: $('#vPhone').value.trim(), at: new Date().toISOString() };
    sendLead(o);
    const wa = `Hello ${CONFIG.brand}, please share the off-market dossier.\nRef: ${ref}\nCity: ${o.city}\nBudget: ${o.budget}\nType: ${o.property}\nName: ${o.name}\nPhone: ${o.phone}`;
    showReceipt($('#vReceipt'), $('#vForm'), { title: 'Dossier Request Logged', sub: 'Qualified requests receive private listings under NDA.', ref, wa, reset: () => { $('#vForm').reset(); $('#vNote').textContent = ''; },
      rows: [['City', o.city], ['Budget', o.budget], ['Type', o.property], ['Name', o.name], ['Phone', o.phone]] });
  });
}

/* ============ static sections ============ */
function buildStatic() {
  $('#heroArt').innerHTML = heroArt();
  $('#sigArt').innerHTML = scene('Villa', 'golden', 4, 1000, 800);
  $('#sigAmen').innerHTML = byId('p1').am.slice(0, 6).map(a => `<li>${ic(a)}${AM[a]}</li>`).join('');
  $('#advArt').innerHTML = advisorArt(); $('#panoTrack').innerHTML = panorama();
  const cats = [['Villa', 'Luxury Villas', 'Private estates', 'golden'], ['Penthouse', 'Sky Penthouses', 'Above the city', 'mist'], ['Apartment', 'Apartments', 'Premium living', 'sand'], ['Plot', 'Plots & Land', 'Build your own', 'day'], ['Commercial', 'Commercial', 'Landmark offices', 'mist']];
  $('#cats').innerHTML = cats.map((c, i) => `<button class="cat rv d${i % 4}" data-cat="${c[0]}" aria-label="Browse ${c[1]}">${scene(c[0], c[3], i + 20, 600, 800)}<div><small>${c[2]}</small><b>${c[1]}</b></div></button>`).join('');
  const locs = [['Mumbai', 'Juhu · Worli · Bandra', 'Sea-facing towers and legacy bungalows in the financial capital.'], ['Delhi NCR', 'Lutyens · Gurugram', 'Embassy-belt addresses, farmhouses and Grade-A offices.'], ['Dubai', 'Palm · Downtown', 'Waterfront villas and sky residences in a global hub.'], ['Goa', 'North Goa', 'Coastal plots and holiday homes for second-home buyers.']];
  $('#locGrid').innerHTML = locs.map((l, i) => `<button class="loc rv d${i}" data-loc="${l[0]}"><small>${l[1]}</small><h3>${l[0]}</h3><p>${l[2]}</p><span>${PROPS.filter(p => p.city === l[0]).length} listings →</span></button>`).join('');
  const sv = [['home', 'Buy & Sell', 'Guided purchase and strategic selling with accurate valuation and wide reach.'], ['key', 'Luxury Rentals', 'Furnished, move-in-ready homes for executives and families.'], ['doc', 'Legal & Documentation', 'Title checks, agreements and registration handled with care.'], ['calc', 'Home Loan Assistance', 'Tie-ups with leading lenders for fast, competitive approvals.'], ['sofa', 'Interior Design', 'Bespoke interiors from trusted studios, delivered turnkey.'], ['globe', 'NRI & Global Buyers', 'Live video walkthroughs and end-to-end support for overseas clients.']];
  $('#svc').innerHTML = sv.map((s, i) => `<div class="sv rv d${i % 3}"><span data-ic="${s[0]}"></span><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');
  const st = [['Consult', 'Share your brief, budget and timeline in a private conversation.'], ['Curate', 'Receive a shortlist of verified homes, including off-market options.'], ['Visit', 'Tour your favourites with your advisor — in person or live on video.'], ['Close', 'We manage negotiation, paperwork and handover to the keys.']];
  $('#steps').innerHTML = st.map((s, i) => `<li class="st rv d${i}"><i>${i + 1}</i><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('');
  const fq = [['Are the prices listed?', 'Luxury properties are shown with price on request. Contact your advisor for the latest pricing and availability.'], ['Can I view a home from overseas?', 'Yes. Choose “Live Video Walkthrough” when booking — your advisor tours the property live and answers questions in real time.'], ['What is the Off-Market Vault?', 'A private set of pocket listings shared only with qualified buyers, under NDA, before they ever reach a portal.'], ['Do you help with home loans?', 'We connect you with trusted lenders and guide you through eligibility and paperwork. Loan approval is subject to the lender.'], ['Are the properties legally verified?', 'We perform document checks on every listing, but we always recommend an independent legal opinion before purchase.'], ['I own a property. Can you value it?', 'Yes — use the Free Valuation form. Your details stay confidential and you receive a market-backed estimate and plan.']];
  $('#faqList').innerHTML = fq.map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
  $('#yr').textContent = new Date().getFullYear();
  $('#telLink').textContent = CONFIG.phoneDisplay; $('#telLink').href = CONFIG.phoneDigits ? 'tel:+' + CONFIG.phoneDigits : '#contact';
  const wa = waLink(`Hello ${CONFIG.brand}, I'd like to know more about your luxury properties.`); $('#waLink').href = $('#fabWa').href = $('#mbWa').href = wa;
  $('#mailLink').textContent = CONFIG.email; $('#mailLink').href = 'mailto:' + CONFIG.email;
  paintIcons();
}

/* ============ panorama ============ */
function initPano() {
  const box = $('#pano'), tr = $('#panoTrack'); let x = 0, drag = false, sx = 0, ox = 0;
  const clamp = v => { const vw = box.clientWidth, tw = 2600 * (box.clientHeight / 620); return Math.min(0, Math.max(vw - tw, v)); };
  const set = v => { x = clamp(v); tr.style.transform = `translateX(${x}px)`; };
  const hint = () => $('.pano-hint', box).style.opacity = 0; set(-300);
  box.addEventListener('pointerdown', e => { if (e.target.closest('.hot')) return; drag = true; sx = e.clientX; ox = x; box.setPointerCapture(e.pointerId); hint(); });
  box.addEventListener('pointermove', e => { if (drag) set(ox + e.clientX - sx); });
  ['pointerup', 'pointercancel'].forEach(ev => box.addEventListener(ev, () => drag = false));
  box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { set(x + 80); hint(); } if (e.key === 'ArrowRight') { set(x - 80); hint(); } });
  addEventListener('resize', () => set(x));
  const info = $('#panoInfo'), notes = { 'Double-height glass salon': 'A 20-ft glass salon flooding the home with golden-hour light.', 'Infinity pool': 'A 25-metre edge pool that melts into the skyline.', 'Landscaped garden': 'Manicured gardens with mature trees and ambient lighting.', 'Private cinema wing': 'Acoustically treated 12-seat screening room.', 'Guest pavilion': 'A self-contained pavilion for guests and family.', 'Sky lounge terrace': 'An upper terrace for sunset gatherings.' };
  const act = h => { info.innerHTML = `<b style="font-family:var(--serif);color:var(--gold2)">${h.dataset.k}</b><br>${notes[h.dataset.k]}`; };
  $$('.hot', box).forEach(h => { h.addEventListener('click', () => act(h)); h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(h); } }); });
}

/* ============ events ============ */
function closeFor(el) { Dlg.close(el); }
function bind() {
  const modal = $('#modal'); modal._cb = syncURL;
  // filters
  const tabs = $('#tabs'); segKeys(tabs);
  tabs.addEventListener('click', e => { const t = e.target.closest('[data-t]'); if (t) setFilter({ ...filt, type: t.dataset.t }); });
  $('#finder').addEventListener('submit', e => { e.preventDefault(); setFilter({ type: $('#fType').value, loc: $('#fLoc').value, beds: +$('#fBeds').value, purpose: $('#fFor').value }, true); });
  $('#resetF').addEventListener('click', () => setFilter({}));
  // global click delegation
  document.addEventListener('click', e => {
    const T = e.target;
    let b;
    if ((b = T.closest('[data-heart]'))) { toggleWish(b.dataset.heart); return; }
    if ((b = T.closest('[data-cmp]'))) { toggleCmp(b.dataset.cmp); return; }
    if ((b = T.closest('[data-cmprm]'))) { toggleCmp(b.dataset.cmprm); return; }
    if ((b = T.closest('[data-open]'))) { e.preventDefault(); [$('#drawer'), $('#cmpModal')].forEach(d => !d.hidden && Dlg.close(d)); openModal(b.dataset.open); return; }
    if ((b = T.closest('[data-vault]'))) { Dlg.open($('#vaultModal')); return; }
    if ((b = T.closest('[data-ics]'))) { const blob = new Blob([ICS[b.dataset.ics]], { type: 'text/calendar' }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'aurelia-viewing.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); return; }
    if ((b = T.closest('[data-again]'))) { const box = b.closest('.receipt'); box.hidden = true; box._form.hidden = false; box._reset && box._reset(); if (box.id === 'receipt') $('#bkSteps').hidden = false; return; }
    if (T.closest('[data-close]')) { Dlg.close(modal); return; }
    if (T.closest('[data-cclose]')) { Dlg.close($('#cmpModal')); return; }
    if (T.closest('[data-vclose]')) { Dlg.close($('#vaultModal')); return; }
    if (T.closest('[data-dclose]')) { Dlg.close($('#drawer')); return; }
    if (T.closest('[data-lbclose]')) { Dlg.close($('#lb')); return; }
    if ((b = T.closest('[data-cat]'))) { setFilter({ type: b.dataset.cat }, true); return; }
    if ((b = T.closest('[data-loc]'))) { setFilter({ loc: b.dataset.loc }, true); return; }
    if ((b = T.closest('[data-gi]'))) { gal.i = +b.dataset.gi; renderGallery(true); return; }
    if ((b = T.closest('.room'))) { selectRoom(+b.dataset.i); return; }
    if (T.closest('#gMain')) { openLB(); return; }
    if ((b = T.closest('.card'))) { openModal(b.dataset.id); return; }
  });
  document.addEventListener('keydown', e => { const r = e.target.closest && e.target.closest('.room'); if (r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); selectRoom(+r.dataset.i); } });
  // modal controls
  const mt = $('#mTabs'); segKeys(mt); mt.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) modalTab(+b.dataset.t); });
  $('#mSave').addEventListener('click', () => curProp && toggleWish(curProp.id));
  $('#mCmp').addEventListener('click', () => curProp && toggleCmp(curProp.id));
  $('#mCopy').addEventListener('click', async () => { if (!curProp) return; const ok = await copyText(propLink(curProp.id)); toast(ok ? 'Property link copied ✓' : 'Could not copy — link: ' + propLink(curProp.id)); });
  $('#mView').addEventListener('click', () => { $('#bProp').value = curProp.id; Dlg.close(modal); $('#contact').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); });
  // lightbox
  const lb = $('#lb'), st = $('#lbStage');
  $('#lbPrev').addEventListener('click', () => lbStep(-1)); $('#lbNext').addEventListener('click', () => lbStep(1));
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') lbStep(-1); if (e.key === 'ArrowRight') lbStep(1); });
  st.addEventListener('click', e => { const r = st.getBoundingClientRect(); st.style.setProperty('--ox', ((e.clientX - r.left) / r.width * 100) + '%'); st.style.setProperty('--oy', ((e.clientY - r.top) / r.height * 100) + '%'); st.classList.toggle('zoom'); });
  st.addEventListener('mousemove', e => { if (!st.classList.contains('zoom')) return; const r = st.getBoundingClientRect(); st.style.setProperty('--ox', ((e.clientX - r.left) / r.width * 100) + '%'); st.style.setProperty('--oy', ((e.clientY - r.top) / r.height * 100) + '%'); });
  // compare / drawer
  $('#cbClear').addEventListener('click', () => { cmp = []; store.set('aurelia_cmp', cmp); cmpUI(); });
  $('#cbGo').addEventListener('click', openCompare); $('#cmpBtn').addEventListener('click', openCompare); $('#mbCmp').addEventListener('click', openCompare);
  $('#wishBtn').addEventListener('click', () => { renderDrawer(); Dlg.open($('#drawer')); });
  // market tabs
  const mk = $('#mkTabs'); segKeys(mk); mk.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { mkCity = b.dataset.c; buildMarket(); const t = $(`#mkTabs [data-c="${mkCity}"]`); t && t.focus(); } });
  // nav
  const nav = $('#nav'), top = $('#toTop'), burger = $('#burger'), links = $('#links'), cur = $('#cur');
  burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  let ticking = false, lastY = 0;
  addEventListener('scroll', () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { const y = scrollY; nav.classList.toggle('sc', y > 40); $('#prog').style.transform = `scaleX(${(y / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4)})`; nav.classList.toggle('hide', y > lastY && y > 480 && !links.classList.contains('open') && !Dlg.stack.length); lastY = y; top.classList.toggle('show', y > 700); if (y < innerHeight * 1.2 && !reduceMotion) $$('.par').forEach(p => p.style.transform = `translate3d(${p.dataset.mx || 0}px,${y * p.dataset.d * .03 + +(p.dataset.my || 0)}px,0)`); ticking = false; }); }, { passive: true });
  if (!matchMedia('(hover:none)').matches) addEventListener('mousemove', e => {
    cur.style.opacity = 1; cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px';
    if (scrollY < innerHeight && !reduceMotion) { const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; $$('.par').forEach(p => { p.dataset.mx = (-nx * p.dataset.d * 4).toFixed(1); p.dataset.my = (-ny * p.dataset.d * 3).toFixed(1); p.style.transform = `translate3d(${p.dataset.mx}px,${scrollY * p.dataset.d * .03 + +p.dataset.my}px,0)`; }); }
  });
  const so = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { $$('.links a').forEach(a => a.classList.remove('on')); const l = $(`.links a[href="#${en.target.id}"]`); l && l.classList.add('on'); } }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => so.observe(s));
  observeRv();
}


/* ============ ultra polish ============ */
function photo(sel, url) { const el = $(sel); if (!el || !url) return; const im = document.createElement('img'); im.className = 'ph'; im.src = url; im.alt = ''; im.decoding = 'async'; im.dataset.fb = 'ph'; el.appendChild(im); }
function ultra() {
  if (CONFIG.autoImages) { photo('#heroArt', 'img/hero.jpg'); photo('#sigArt', 'img/signature.jpg'); photo('#advArt', 'img/advisor.jpg'); }
  // split headline into masked lines
  const h1 = $('.hero h1.split');
  if (h1) { h1.innerHTML = h1.innerHTML.split(/<br\s*\/?>/i).map((l, i) => `<span class="ln"><span style="--i:${i}">${l}</span></span>`).join(''); }
  // time-of-day switcher re-paints the hero scene
  const tod = $('.tod'), art = $('#heroArt');
  tod.addEventListener('click', e => {
    const b = e.target.closest('[data-tod]'); if (!b) return;
    $$('button', tod).forEach(x => x.setAttribute('aria-pressed', x === b));
    art.classList.add('swap'); setTimeout(() => { art.innerHTML = heroArt(b.dataset.tod); art.classList.remove('swap'); }, reduceMotion ? 0 : 350);
  });
  if (matchMedia('(hover:hover)').matches && !reduceMotion) {
    // magnetic gold buttons
    document.addEventListener('pointermove', e => {
      const b = e.target.closest && e.target.closest('.btn-gold,.btn-ghost'); if (!b) return;
      const r = b.getBoundingClientRect(); b.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 8}px,${((e.clientY - r.top) / r.height - .5) * 6 - 2}px)`;
    });
    document.addEventListener('pointerout', e => { const b = e.target.closest && e.target.closest('.btn'); if (b && !b.contains(e.relatedTarget)) b.style.transform = ''; });
    // card spotlight
    document.addEventListener('pointermove', e => { const c = e.target.closest && e.target.closest('.card,.sv,.loc,.tr'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
  }
  // pause heavy looping animation when offscreen
  const po = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle('paused', !en.isIntersecting)));
  [$('.hero'), $('.marquee')].forEach(el => el && po.observe(el));
}

/* ============ init ============ */
injectLD();
const deepProp = readURL();
buildStatic(); syncFinder(); renderCards(); renderDrawer(); initPano(); initCalc(); buildMarket(); initBooking(); initSeller(); initVault(); bind(); cmpUI(); ultra();
$('#wishCount').textContent = wish.length;
addEventListener('load', () => setTimeout(() => { $('#pre').classList.add('off'); document.body.classList.add('ready'); if (deepProp) openModal(deepProp); }, 900));
setTimeout(() => { $('#pre').classList.add('off'); document.body.classList.add('ready'); }, 2500);
