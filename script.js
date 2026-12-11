/* ============ CONFIG — replace with the agent's real details ============ */
const CONFIG = {
  brand: 'Aurelia Estates',
  phoneDisplay: '+91 XXXXX XXXXX',
  phoneDigits: '',        // e.g. '919876543210' (country code + number, no + or spaces)
  whatsappDigits: '',     // e.g. '919876543210' — leave '' to open WhatsApp without a number
  email: 'hello@yourdomain.com'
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
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.500 5.500 7 7M17 17l1.500 1.500M5.500 18.500 7 17M17 7l1.500-1.500"/>'
};
const ic = n => `<svg class="icn" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
function paintIcons(root = document) { $$('[data-ic]', root).forEach(e => { if (!e.dataset.done) { e.innerHTML = ic(e.dataset.ic); e.dataset.done = 1; } }); }

/* ============ SVG scene engine ============ */
const PAL = {
  dusk:  { sky: ['#1a1030', '#5a2a52', '#d9733f', '#f2b36b'], sun: '#ffd9a0', wall: '#e8dcc6', wall2: '#b9a98a', win: '#ffd27a', far: '#2a1a3a', mid: '#1a1226', ground: '#0e0a10', water: '#6c4a7a' },
  night: { sky: ['#04070f', '#0b1530', '#1c2e55', '#3c5a8a'], sun: '#dfe8ff', wall: '#cfd3dc', wall2: '#8e95a6', win: '#ffe3a3', far: '#0e1830', mid: '#08101f', ground: '#050810', water: '#24406e' },
  dawn:  { sky: ['#3b3358', '#a0627a', '#f0a07c', '#ffd9b0'], sun: '#fff0d0', wall: '#f3e9d8', wall2: '#c8b394', win: '#ffd89a', far: '#6a4a68', mid: '#3a2a44', ground: '#1a1218', water: '#c98a8a' },
  gold:  { sky: ['#140e06', '#4a3414', '#b8863a', '#f1d08a'], sun: '#fff1c4', wall: '#f1e6cf', wall2: '#bfa77a', win: '#fff0b8', far: '#3a2a10', mid: '#241808', ground: '#0d0904', water: '#9a7a3a' },
  teal:  { sky: ['#06141a', '#0f3a46', '#2e8a8a', '#a8e0d0'], sun: '#eafff6', wall: '#e6efe9', wall2: '#9fb5ab', win: '#ffe9a8', far: '#0e3038', mid: '#08202a', ground: '#04100f', water: '#2a8a8a' }
};

function sky(id, c, w, h, withStars, seed) {
  const r = rng(seed); let st = '';
  if (withStars) for (let i = 0; i < 46; i++) st += `<circle class="tw" cx="${(r() * w) | 0}" cy="${(r() * h * .5) | 0}" r="${(r() * 1.4 + .4).toFixed(1)}" fill="#fff" opacity="${(r() * .7 + .3).toFixed(2)}" style="animation-delay:${(r() * 3).toFixed(1)}s"/>`;
  return `<defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1">${c.sky.map((s, i) => `<stop offset="${(i / 3).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient>
  <radialGradient id="sg${id}"><stop offset="0" stop-color="${c.sun}" stop-opacity=".95"/><stop offset="1" stop-color="${c.sun}" stop-opacity="0"/></radialGradient>
  <linearGradient id="wt${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.water}"/><stop offset="1" stop-color="${c.mid}"/></linearGradient>
  <linearGradient id="gl${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fb8d0" stop-opacity=".55"/><stop offset="1" stop-color="#1a2a40" stop-opacity=".85"/></linearGradient></defs>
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
    o += `<rect x="${x + i * (w + gx)}" y="${y + j * (h + gy)}" width="${w}" height="${h}" rx="1" fill="${lit ? c.win : '#1c2230'}" opacity="${lit ? (.65 + r() * .35).toFixed(2) : .85}" ${lit && r() < .15 ? 'class="fl"' : ''}/>`;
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
  s += palm(W * .06, gy + 6, 1.1, '#0a1208') + palm(W * .9, gy + 10, 1.3, '#0a1208') + palm(W * .78, gy + 4, .8, '#0a1208');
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
    s += `<rect x="${x}" y="${y}" width="${(bw - 28) / 6 - 14}" height="${rh - 22}" fill="${lit ? c.win : '#1c2230'}" opacity="${lit ? .85 : .9}" ${lit && r() < .12 ? 'class="fl"' : ''}/><rect x="${x - 4}" y="${y + rh - 20}" width="${(bw - 28) / 6 - 6}" height="5" fill="${c.wall2}"/>`;
  }
  s += `<rect x="${bx + bw / 2 - 40}" y="${H - 100}" width="80" height="60" fill="${c.win}" opacity=".7"/>`;
  s += palm(bx - 30, H - 40, 1, '#0a1208') + palm(bx + bw + 40, H - 40, 1.1, '#0a1208');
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
  s += palm(W * .1, H * .78, 1.2, '#0a1208') + palm(W * .92, H * .76, 1, '#0a1208');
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
  { id: 'p1', t: 'Palm Crest Villa', type: 'Villa', city: 'Mumbai', area: 'Juhu', beds: 6, baths: 7, sq: 9200, for: 'Buy', pal: 'dusk', tag: 'Signature', am: ['pool', 'cinema', 'gym', 'spa', 'car', 'leaf', 'wifi', 'shield'], d: 'A six-bedroom contemporary estate with a double-height glass salon, infinity pool and private cinema, set behind a gated landscaped drive.' },
  { id: 'p2', t: 'The Skyline Penthouse', type: 'Penthouse', city: 'Mumbai', area: 'Worli', beds: 5, baths: 6, sq: 6800, for: 'Buy', pal: 'night', tag: 'New', am: ['sun', 'pool', 'concierge', 'gym', 'wifi', 'car', 'spa'], d: 'A full-floor sky residence with wraparound terraces, a private lift lobby and uninterrupted sea and skyline views.' },
  { id: 'p3', t: 'Marina Crown Villa', type: 'Villa', city: 'Dubai', area: 'Palm Jumeirah', beds: 7, baths: 8, sq: 11500, for: 'Buy', pal: 'gold', tag: 'Waterfront', am: ['pool', 'spa', 'cinema', 'gym', 'car', 'concierge', 'leaf', 'wifi'], d: 'A beachfront signature villa with private jetty access, a resort-style pool deck and a grand double-height entrance.' },
  { id: 'p4', t: 'Aravali Estate', type: 'Villa', city: 'Delhi NCR', area: 'Gurugram', beds: 5, baths: 6, sq: 8400, for: 'Buy', pal: 'dawn', tag: 'Gated', am: ['leaf', 'pool', 'gym', 'car', 'shield', 'home', 'sofa'], d: 'A sprawling farmhouse-style estate framed by the Aravali greens, with sunlit courtyards and entertainer\'s lawns.' },
  { id: 'p5', t: 'Downtown Sky Residence', type: 'Penthouse', city: 'Dubai', area: 'Downtown', beds: 4, baths: 5, sq: 5200, for: 'Buy', pal: 'night', tag: 'Iconic View', am: ['sun', 'concierge', 'gym', 'pool', 'wifi', 'spa'], d: 'A tower-top penthouse with floor-to-ceiling glazing, designer finishes and a ringside view of the skyline.' },
  { id: 'p6', t: 'Lutyens Garden Apartment', type: 'Apartment', city: 'Delhi NCR', area: 'New Delhi', beds: 4, baths: 4, sq: 3600, for: 'Buy', pal: 'dawn', tag: 'Prime', am: ['leaf', 'concierge', 'car', 'sofa', 'shield', 'wifi'], d: 'A refined residence in a tree-lined enclave with generous interiors, a private garden and quiet, dignified surroundings.' },
  { id: 'p7', t: 'Bay View Residences', type: 'Apartment', city: 'Mumbai', area: 'Bandra', beds: 3, baths: 4, sq: 2400, for: 'Rent', pal: 'teal', tag: 'Ready', am: ['gym', 'pool', 'concierge', 'car', 'wifi', 'shield'], d: 'A bright, move-in-ready sea-facing apartment in a premium tower with resort-grade amenities.' },
  { id: 'p8', t: 'Coastal Reserve Plot', type: 'Plot', city: 'Goa', area: 'North Goa', beds: 0, baths: 0, sq: 24000, for: 'Buy', pal: 'gold', tag: 'Investment', am: ['leaf', 'shield', 'sun'], d: 'A rare, clear-title freehold plot close to the coast, ideal for a private villa or a boutique hospitality project.' },
  { id: 'p9', t: 'Meridian Business Tower', type: 'Commercial', city: 'Delhi NCR', area: 'Golf Course Road', beds: 0, baths: 0, sq: 18000, for: 'Rent', pal: 'teal', tag: 'Grade A', am: ['concierge', 'car', 'wifi', 'shield', 'gym'], d: 'Grade-A office floors with column-free plates, premium lobbies and ample parking for landmark corporate occupiers.' }
];
const byId = id => PROPS.find(p => p.id === id);

/* ============ hero art ============ */
function heroArt() {
  const W = 1600, H = 900, c = PAL.dusk, r = rng(5), id = ++_uid;
  let layers = '';
  const L = (depth, inner) => `<g class="par" data-d="${depth}">${inner}</g>`;
  layers += L(0, `<defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1">${c.sky.map((s, i) => `<stop offset="${(i / 3).toFixed(2)}" stop-color="${s}"/>`).join('')}</linearGradient><radialGradient id="sg${id}"><stop offset="0" stop-color="${c.sun}" stop-opacity=".9"/><stop offset="1" stop-color="${c.sun}" stop-opacity="0"/></radialGradient><linearGradient id="wt${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a7a"/><stop offset="1" stop-color="#1a1226"/></linearGradient><linearGradient id="gl${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6c88a" stop-opacity=".7"/><stop offset="1" stop-color="#3a2438" stop-opacity=".9"/></linearGradient></defs><rect x="-60" y="-40" width="${W + 120}" height="${H + 80}" fill="url(#sk${id})"/>` +
    Array.from({ length: 80 }, () => `<circle class="tw" cx="${r() * W | 0}" cy="${r() * H * .5 | 0}" r="${(r() * 1.5 + .4).toFixed(1)}" fill="#fff" opacity="${(r() * .6 + .3).toFixed(2)}" style="animation-delay:${(r() * 3).toFixed(1)}s"/>`).join(''));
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
  layers += L(8, palm(300, gy + 80, 2.2, '#0a0710') + palm(1500, gy + 90, 2.6, '#0a0710') + palm(1380, gy + 60, 1.5, '#0a0710') + `<rect x="-60" y="${H - 40}" width="${W + 120}" height="100" fill="#07050a"/>`);
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${layers}</svg>`;
}

/* ============ panorama ============ */
function panorama() {
  const W = 2600, H = 620, c = PAL.gold, r = rng(77), id = ++_uid;
  let s = sky(id, c, W, H, true, 91);
  s += `<circle cx="2000" cy="230" r="150" fill="url(#sg${id})"/><circle cx="2000" cy="230" r="30" fill="${c.sun}"/>` + hills(c, W, 330, 4, c.far, 80) + hills(c, W, 400, 6, c.mid, 50);
  const gy = 470;
  s += `<rect y="${gy}" width="${W}" height="${H - gy}" fill="${c.ground}"/>`;
  s += `<rect x="260" y="${gy - 170}" width="780" height="170" fill="${c.wall}"/><rect x="460" y="${gy - 280}" width="420" height="120" fill="${c.wall2}"/><rect x="240" y="${gy - 180}" width="820" height="14" fill="#2b2418"/><rect x="442" y="${gy - 290}" width="456" height="12" fill="#2b2418"/>`;
  s += `<rect x="280" y="${gy - 154}" width="520" height="140" fill="url(#gl${id})" stroke="#2b2418" stroke-width="3"/>` + [1, 2, 3, 4, 5, 6].map(i => `<line x1="${280 + i * 74}" y1="${gy - 154}" x2="${280 + i * 74}" y2="${gy - 14}" stroke="#2b2418" stroke-width="3"/>`).join('');
  s += windows(480, gy - 266, 5, 1, 56, 80, 12, 0, c, r, .9) + `<rect x="820" y="${gy - 154}" width="200" height="140" fill="${c.win}" opacity=".9" class="fl"/>`;
  s += `<rect x="1180" y="${gy + 10}" width="640" height="130" rx="16" fill="url(#wt${id})"/><rect x="1180" y="${gy + 10}" width="640" height="130" rx="16" fill="none" stroke="${c.wall}" stroke-width="4" opacity=".6"/>` + [0, 1, 2, 3, 4].map(i => `<rect class="ripple" style="animation-delay:${i * .6}s" x="${1260 + i * 50}" y="${gy + 28 + i * 18}" width="${460 - i * 50}" height="4" rx="2" fill="${c.win}" opacity=".55"/>`).join('');
  s += `<g>${[0, 1, 2, 3, 4, 5].map(i => `<g transform="translate(${1880 + i * 90} ${gy + 20})"><path d="M0 0 Q-20 -40 0 -70 Q20 -40 0 0Z" fill="#0f2a12" opacity=".95"/><circle cx="0" cy="-84" r="22" fill="#143a18"/></g>`).join('')}</g>`;
  s += palm(150, gy + 30, 1.8, '#0a0904') + palm(1100, gy + 40, 1.5, '#0a0904') + palm(2400, gy + 30, 2, '#0a0904');
  s += `<rect x="2150" y="${gy - 140}" width="340" height="140" fill="${c.wall2}"/><rect x="2130" y="${gy - 150}" width="380" height="12" fill="#2b2418"/>` + windows(2170, gy - 120, 4, 1, 60, 100, 14, 0, c, r, 1);
  s += `<rect y="${H - 34}" width="${W}" height="34" fill="#070502"/>`;
  const hot = (x, y, key) => `<g class="hot" data-k="${key}" tabindex="0" role="button" aria-label="${key}" transform="translate(${x} ${y})"><circle class="p" r="14" fill="#E6CC8E"/><circle r="14" fill="#C9A45C" stroke="#fff" stroke-width="2"/><path d="M-5 0h10M0 -5v10" stroke="#16110a" stroke-width="2.2"/></g>`;
  s += hot(540, gy - 90, 'Double-height glass salon') + hot(1500, gy + 70, 'Infinity pool') + hot(2000, gy - 70, 'Landscaped garden') + hot(920, gy - 80, 'Private cinema wing') + hot(2320, gy - 80, 'Guest pavilion') + hot(660, gy - 240, 'Sky lounge terrace');
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="false">${s}</svg>`;
}

/* ============ advisor art ============ */
function advisorArt() {
  return `<svg viewBox="0 0 400 500"><defs><linearGradient id="av" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2012"/><stop offset="1" stop-color="#0b0a08"/></linearGradient><linearGradient id="avg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E6CC8E"/><stop offset="1" stop-color="#8A6A33"/></linearGradient></defs>
  <rect width="400" height="500" fill="url(#av)"/><path d="M60 500V210a140 140 0 0 1 280 0v290" fill="none" stroke="url(#avg)" stroke-width="2"/><path d="M80 500V215a120 120 0 0 1 240 0v285" fill="none" stroke="#C9A45C" stroke-opacity=".3"/>
  <circle cx="200" cy="200" r="58" fill="#3a2d1a" stroke="url(#avg)" stroke-width="2"/><path d="M80 500c0-90 50-140 120-140s120 50 120 140z" fill="#3a2d1a" stroke="url(#avg)" stroke-width="2"/><path d="M168 362l32 50 32-50" fill="none" stroke="#C9A45C" stroke-width="2"/>
  <text x="200" y="468" text-anchor="middle" font-family="Cinzel,serif" font-size="14" letter-spacing="6" fill="#C9A45C">YOUR ADVISOR</text><text x="200" y="40" text-anchor="middle" font-family="Josefin Sans,sans-serif" font-size="11" letter-spacing="4" fill="#B9AE98">PLACEHOLDER — ADD PHOTO</text></svg>`;
}

/* ============ state ============ */
let wish = store.get('aurelia_wish', []);
let filt = { type: 'all', loc: 'all', beds: 0, purpose: 'all' };
const fmtN = n => n.toLocaleString('en-IN');

/* ============ render: property cards ============ */
function cardHTML(p, i) {
  const saved = wish.includes(p.id);
  return `<article class="card" data-id="${p.id}" style="animation-delay:${i * .06}s" tabindex="0" aria-label="${p.t}, ${p.area}, ${p.city}">
    <div class="c-art">${scene(p.type, p.pal, i + 1)}<span class="badge">${p.tag} · ${p.for}</span>
    <button class="heart ${saved ? 'on' : ''}" data-heart="${p.id}" aria-label="${saved ? 'Remove from' : 'Save to'} saved properties" aria-pressed="${saved}">${ic('heart')}</button></div>
    <div class="c-b"><div class="c-loc">${ic('pin')}${p.area}, ${p.city}</div><h3>${p.t}</h3>
    <div class="c-s">${p.beds ? `<span>${ic('bed')}${p.beds} Beds</span><span>${ic('bath')}${p.baths} Baths</span>` : `<span>${ic('tag')}${p.type}</span>`}<span>${ic('area')}${fmtN(p.sq)} sq ft</span></div>
    <div class="c-p"><b>Price on Request</b><span>View →</span></div></div></article>`;
}
function renderTabs() {
  const types = ['all', 'Villa', 'Penthouse', 'Apartment', 'Plot', 'Commercial'];
  $('#tabs').innerHTML = types.map(t => `<button class="tab ${filt.type === t ? 'on' : ''}" role="tab" aria-selected="${filt.type === t}" data-t="${t}">${t === 'all' ? 'All' : t}</button>`).join('');
}
function renderCards() {
  const list = PROPS.filter(p => (filt.type === 'all' || p.type === filt.type) && (filt.loc === 'all' || p.city === filt.loc) && (!filt.beds || p.beds >= filt.beds) && (filt.purpose === 'all' || p.for === filt.purpose));
  $('#cards').innerHTML = list.map(cardHTML).join('');
  $('#none').hidden = list.length > 0;
  $('#resCount').textContent = `${list.length} ${list.length === 1 ? 'property' : 'properties'} shown`;
  renderTabs();
  $$('.card').forEach(tilt);
}
function tilt(el) {
  if (matchMedia('(hover:none)').matches || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  el.addEventListener('mousemove', e => { const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5; el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`; });
  el.addEventListener('mouseleave', () => el.style.transform = '');
}

/* ============ modal ============ */
let lastFocus = null, curProp = null;
function waLink(text) { return `https://wa.me/${CONFIG.whatsappDigits}?text=${encodeURIComponent(text)}`; }
function openModal(id) {
  const p = byId(id); if (!p) return; curProp = p; lastFocus = document.activeElement;
  $('#mArt').innerHTML = scene(p.type, p.pal, PROPS.indexOf(p) + 1);
  $('#mLoc').textContent = `${p.area} · ${p.city}`; $('#mTitle').textContent = p.t; $('#mPrice').textContent = `Price on Request · For ${p.for}`;
  $('#mSpecs').innerHTML = (p.beds ? `<div><b>${p.beds}</b><small>Bedrooms</small></div><div><b>${p.baths}</b><small>Baths</small></div>` : `<div><b>${p.type}</b><small>Type</small></div><div><b>${p.for}</b><small>Purpose</small></div>`) + `<div><b>${fmtN(p.sq)}</b><small>Sq Ft</small></div>`;
  $('#mDesc').textContent = p.d;
  $('#mAmen').innerHTML = p.am.map(a => `<li>${ic(a)}${AM[a]}</li>`).join('');
  $('#mWa').href = waLink(`Hello ${CONFIG.brand}, I would like to enquire about ${p.t} (${p.area}, ${p.city}).`);
  syncSave(); const m = $('#modal'); m.hidden = false; document.body.style.overflow = 'hidden'; $('.m-x', m).focus();
}
function closeModal() { $('#modal').hidden = true; document.body.style.overflow = ''; lastFocus && lastFocus.focus && lastFocus.focus(); }
function syncSave() { if (curProp) $('#mSave').textContent = wish.includes(curProp.id) ? 'Saved ✓' : 'Save'; }
function toggleWish(id) { wish = wish.includes(id) ? wish.filter(x => x !== id) : [...wish, id]; store.set('aurelia_wish', wish); $('#wishCount').textContent = wish.length; renderCardsKeep(); syncSave(); renderDrawer(); }
function renderCardsKeep() { $$('.heart').forEach(h => { const on = wish.includes(h.dataset.heart); h.classList.toggle('on', on); h.setAttribute('aria-pressed', on); }); }
function renderDrawer() {
  $('#dList').innerHTML = wish.length ? wish.map(id => { const p = byId(id); return `<div class="d-i" data-open="${p.id}"><div class="th">${scene(p.type, p.pal, PROPS.indexOf(p) + 1, 400, 300)}</div><div><b>${p.t}</b><small>${p.area}, ${p.city}</small></div></div>`; }).join('') : '<p class="d-e">No saved properties yet. Tap the heart on any listing.</p>';
}

/* ============ sections ============ */
function buildStatic() {
  $('#heroArt').innerHTML = heroArt();
  $('#sigArt').innerHTML = scene('Villa', 'gold', 4, 1000, 800);
  const sg = byId('p1'); $('#sigAmen').innerHTML = sg.am.slice(0, 6).map(a => `<li>${ic(a)}${AM[a]}</li>`).join('');
  $('#advArt').innerHTML = advisorArt();
  $('#panoTrack').innerHTML = panorama();
  const cats = [['Villa', 'Luxury Villas', 'Private estates', 'dusk'], ['Penthouse', 'Sky Penthouses', 'Above the city', 'night'], ['Apartment', 'Apartments', 'Premium living', 'dawn'], ['Plot', 'Plots & Land', 'Build your own', 'gold'], ['Commercial', 'Commercial', 'Landmark offices', 'teal']];
  $('#cats').innerHTML = cats.map((c, i) => `<button class="cat rv d${i % 4}" data-cat="${c[0]}">${scene(c[0], c[3], i + 20, 600, 800)}<div><small>${c[2]}</small><b>${c[1]}</b></div></button>`).join('');
  const locs = [['Mumbai', 'Juhu · Worli · Bandra', 'Sea-facing towers and legacy bungalows in the financial capital.'], ['Delhi NCR', 'Lutyens · Gurugram', 'Embassy-belt addresses, farmhouses and Grade-A offices.'], ['Dubai', 'Palm · Downtown', 'Waterfront villas and sky residences in a global hub.'], ['Goa', 'North Goa', 'Coastal plots and holiday homes for second-home buyers.']];
  $('#locGrid').innerHTML = locs.map((l, i) => `<button class="loc rv d${i}" data-loc="${l[0]}"><small>${l[1]}</small><h3>${l[0]}</h3><p>${l[2]}</p><span>${PROPS.filter(p => p.city === l[0]).length} listings →</span></button>`).join('');
  const sv = [['home', 'Buy & Sell', 'Guided purchase and strategic selling with accurate valuation and wide reach.'], ['key', 'Luxury Rentals', 'Furnished, move-in-ready homes for executives and families.'], ['doc', 'Legal & Documentation', 'Title checks, agreements and registration handled with care.'], ['calc', 'Home Loan Assistance', 'Tie-ups with leading lenders for fast, competitive approvals.'], ['sofa', 'Interior Design', 'Bespoke interiors from trusted studios, delivered turnkey.'], ['globe', 'NRI & Global Buyers', 'Remote viewings and end-to-end support for overseas clients.']];
  $('#svc').innerHTML = sv.map((s, i) => `<div class="sv rv d${i % 3}"><span data-ic="${s[0]}"></span><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');
  const st = [['Consult', 'Share your brief, budget and timeline in a private conversation.'], ['Curate', 'Receive a shortlist of verified homes, including off-market options.'], ['Visit', 'Tour your favourites with your advisor, at your pace.'], ['Close', 'We manage negotiation, paperwork and handover to the keys.']];
  $('#steps').innerHTML = st.map((s, i) => `<li class="st rv d${i}"><i>${i + 1}</i><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('');
  const fq = [['Are the prices listed?', 'Luxury properties are shown with price on request. Contact your advisor for the latest pricing and availability.'], ['Can I arrange a private viewing?', 'Yes. Viewings are by appointment and can be scheduled in person or as a live video walkthrough.'], ['Do you help NRI and international buyers?', 'Yes. We assist with remote viewings, documentation, power of attorney guidance and repatriation-related queries.'], ['Do you help with home loans?', 'We connect you with trusted lenders and guide you through eligibility and paperwork. Loan approval is subject to the lender.'], ['Are the properties legally verified?', 'We perform document checks on every listing, but we always recommend an independent legal opinion before purchase.'], ['Do you also list properties for sale or rent?', 'Yes. Owners can contact us for valuation, marketing and qualified buyer or tenant introductions.']];
  $('#faqList').innerHTML = fq.map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
  $('#yr').textContent = new Date().getFullYear();
  // contact links
  $('#telLink').textContent = CONFIG.phoneDisplay; $('#telLink').href = CONFIG.phoneDigits ? 'tel:+' + CONFIG.phoneDigits : '#contact';
  $('#waLink').href = $('#fabWa').href = waLink(`Hello ${CONFIG.brand}, I'd like to know more about your luxury properties.`);
  $('#mailLink').textContent = CONFIG.email; $('#mailLink').href = 'mailto:' + CONFIG.email;
  paintIcons();
}

/* ============ pano ============ */
function initPano() {
  const box = $('#pano'), tr = $('#panoTrack'); let x = 0, drag = false, sx = 0, ox = 0, vw = 0, tw = 2600;
  const clamp = v => { vw = box.clientWidth; const sc = box.clientHeight / 620; tw = 2600 * sc; return Math.min(0, Math.max(vw - tw, v)); };
  const set = v => { x = clamp(v); tr.style.transform = `translateX(${x}px)`; };
  const hint = () => $('.pano-hint', box).style.opacity = 0;
  set(-300);
  box.addEventListener('pointerdown', e => { if (e.target.closest('.hot')) return; drag = true; sx = e.clientX; ox = x; box.setPointerCapture(e.pointerId); hint(); });
  box.addEventListener('pointermove', e => { if (drag) set(ox + e.clientX - sx); });
  ['pointerup', 'pointercancel'].forEach(ev => box.addEventListener(ev, () => drag = false));
  box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') { set(x + 80); hint(); } if (e.key === 'ArrowRight') { set(x - 80); hint(); } });
  addEventListener('resize', () => set(x));
  const info = $('#panoInfo'), notes = { 'Double-height glass salon': 'A 20-ft glass salon flooding the home with golden-hour light.', 'Infinity pool': 'A 25-metre edge pool that melts into the skyline.', 'Landscaped garden': 'Manicured gardens with mature trees and ambient lighting.', 'Private cinema wing': 'Acoustically treated 12-seat screening room.', 'Guest pavilion': 'A self-contained pavilion for guests and family.', 'Sky lounge terrace': 'An upper terrace for sunset gatherings.' };
  const act = h => { info.innerHTML = `<b style="font-family:var(--serif);color:var(--gold2)">${h.dataset.k}</b><br>${notes[h.dataset.k]}`; };
  $$('.hot', box).forEach(h => { h.addEventListener('click', () => act(h)); h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(h); } }); });
}

/* ============ EMI ============ */
function initEmi() {
  const fmtL = l => l >= 100 ? '₹' + (l / 100).toFixed(2).replace(/\.?0+$/, '') + ' Cr' : '₹' + l + ' L';
  const money = v => v >= 1e7 ? '₹' + (v / 1e7).toFixed(2) + ' Cr' : '₹' + (v / 1e5).toFixed(2) + ' L';
  const upd = () => {
    const A = +$('#rAmt').value * 1e5, rate = +$('#rRate').value / 1200, n = +$('#rYr').value * 12;
    const emi = A * rate * Math.pow(1 + rate, n) / (Math.pow(1 + rate, n) - 1), tot = emi * n;
    $('#oAmt').textContent = fmtL(+$('#rAmt').value); $('#oRate').textContent = (+$('#rRate').value).toFixed(1) + '%'; $('#oYr').textContent = $('#rYr').value + ' yrs';
    $('#emi').textContent = '₹' + Math.round(emi).toLocaleString('en-IN'); $('#tint').textContent = money(tot - A); $('#ttot').textContent = money(tot);
    $('#barP').style.width = (A / tot * 100).toFixed(1) + '%';
  };
  ['rAmt', 'rRate', 'rYr'].forEach(i => $('#' + i).addEventListener('input', upd)); upd();
}

/* ============ events ============ */
function bind() {
  // filters
  $('#tabs').addEventListener('click', e => { const t = e.target.closest('[data-t]'); if (t) { filt.type = t.dataset.t; renderCards(); } });
  $('#finder').addEventListener('submit', e => {
    e.preventDefault(); filt = { type: $('#fType').value, loc: $('#fLoc').value, beds: +$('#fBeds').value, purpose: $('#fFor').value }; renderCards();
    $('#properties').scrollIntoView({ behavior: 'smooth' });
  });
  $('#resetF').addEventListener('click', () => { filt = { type: 'all', loc: 'all', beds: 0, purpose: 'all' }; $('#finder').reset(); renderCards(); });
  document.addEventListener('click', e => {
    const h = e.target.closest('[data-heart]'); if (h) { e.stopPropagation(); toggleWish(h.dataset.heart); return; }
    const o = e.target.closest('[data-open]'); if (o) { if ($('#drawer') && !$('#drawer').hidden) closeDrawer(); openModal(o.dataset.open); return; }
    const c = e.target.closest('.card'); if (c) { openModal(c.dataset.id); return; }
    const ct = e.target.closest('[data-cat]'); if (ct) { filt = { type: ct.dataset.cat, loc: 'all', beds: 0, purpose: 'all' }; renderCards(); $('#properties').scrollIntoView({ behavior: 'smooth' }); return; }
    const lc = e.target.closest('[data-loc]'); if (lc) { filt = { type: 'all', loc: lc.dataset.loc, beds: 0, purpose: 'all' }; renderCards(); $('#properties').scrollIntoView({ behavior: 'smooth' }); return; }
    if (e.target.closest('[data-close]')) closeModal();
    if (e.target.closest('[data-dclose]')) closeDrawer();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (!$('#modal').hidden) closeModal(); if (!$('#drawer').hidden) closeDrawer(); }
    if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('card')) openModal(e.target.dataset.id);
  });
  $('#mSave').addEventListener('click', () => curProp && toggleWish(curProp.id));
  $('#mView').addEventListener('click', () => { $('#eProp').value = curProp.t; closeModal(); $('#contact').scrollIntoView({ behavior: 'smooth' }); });
  // drawer
  const dr = $('#drawer'); window.closeDrawer = () => { dr.hidden = true; document.body.style.overflow = ''; };
  $('#wishBtn').addEventListener('click', () => { renderDrawer(); dr.hidden = false; document.body.style.overflow = 'hidden'; });
  // nav
  const nav = $('#nav'), top = $('#toTop'), burger = $('#burger'), links = $('#links');
  burger.addEventListener('click', () => { const o = links.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  links.addEventListener('click', e => { if (e.target.closest('a')) { links.classList.remove('open'); burger.setAttribute('aria-expanded', false); } });
  top.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
  const par = $$('.par'); const cur = $('#cur');
  let ticking = false;
  addEventListener('scroll', () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { const y = scrollY; nav.classList.toggle('sc', y > 40); top.classList.toggle('show', y > 700); if (y < innerHeight * 1.2 && !matchMedia('(prefers-reduced-motion:reduce)').matches) par.forEach(p => p.style.transform = `translate3d(${p.dataset.mx || 0}px,${y * (p.dataset.d * .03) + (p.dataset.my || 0) * 1}px,0)`); ticking = false; }); }, { passive: true });
  if (!matchMedia('(hover:none)').matches) addEventListener('mousemove', e => {
    cur.style.opacity = 1; cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px';
    if (scrollY < innerHeight) { const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5; par.forEach(p => { p.dataset.mx = (-nx * p.dataset.d * 4).toFixed(1); p.dataset.my = (-ny * p.dataset.d * 3).toFixed(1); p.style.transform = `translate3d(${p.dataset.mx}px,${scrollY * p.dataset.d * .03 + +p.dataset.my}px,0)`; }); }
  });
  // active link
  const secs = $$('main section[id]'); const lk = id => $(`.links a[href="#${id}"]`);
  const so = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { $$('.links a').forEach(a => a.classList.remove('on')); const l = lk(en.target.id); l && l.classList.add('on'); } }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => so.observe(s));
  // reveal
  const ro = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); } }), { threshold: .12 });
  $$('.rv').forEach(el => ro.observe(el));
  // form
  $('#enq').addEventListener('submit', e => {
    e.preventDefault(); const n = $('#eName'), m = $('#eMail'); let ok = true;
    [n, m].forEach(i => i.classList.remove('bad'));
    if (!n.value.trim()) { n.classList.add('bad'); ok = false; }
    if (!/^\S+@\S+\.\S+$/.test(m.value)) { m.classList.add('bad'); ok = false; }
    const note = $('#formNote'); if (!ok) { note.textContent = 'Please enter your name and a valid email.'; return; }
    const body = `Name: ${n.value}\nEmail: ${m.value}\nPhone: ${$('#ePhone').value}\nInterested in: ${$('#eType').value}\nProperty: ${$('#eProp').value}\n\n${$('#eMsg').value}`;
    note.textContent = 'Opening your email app… (or reach us on WhatsApp).';
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('Enquiry — ' + $('#eType').value)}&body=${encodeURIComponent(body)}`;
  });
}

/* ============ init ============ */
buildStatic(); renderCards(); renderDrawer(); initPano(); initEmi(); bind();
$('#wishCount').textContent = wish.length;
addEventListener('load', () => setTimeout(() => $('#pre').classList.add('off'), 900));
setTimeout(() => $('#pre').classList.add('off'), 2500);
