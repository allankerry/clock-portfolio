(() => {
'use strict';
const EMAIL = 'allankerry100@gmail.com';   // one place to change the contact address
const $ = s => document.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- the ten shapes: P O R T F O L I O ★ ---------- */
const SH = [
 { k: 'sq',   f: '#ffd23f', s: '#c99a00', ft: 'c6', fc: '#111216', l: 'P' },
 { k: 'tri',  f: '#ff5fa8', s: '#c42d74', ft: 'c6', fc: '#ffffff', l: 'O' },
 { k: 'circ', f: '#3f6bff', s: '#2140b8', ft: 'i',  fc: '#ffffff', l: 'R' },
 { k: 'sq',   f: '#ffb21f', s: '#c47800', ft: 'c4', fc: '#111216', l: 'T' },
 { k: 'itri', f: '#22a06b', s: '#11683f', ft: 'i',  fc: '#ffd9ec', l: 'F' },
 { k: 'circ', f: '#ff6a1f', s: '#b93f00', ft: 'c6', fc: '#ffffff', l: 'O' },
 { k: 'para', f: '#c2361b', s: '#7c1a08', ft: 'c6', fc: '#ffd9ec', l: 'L' },
 { k: 'tri',  f: '#f2ec3c', s: '#b3a800', ft: 'i',  fc: '#111216', l: 'I' },
 { k: 'oval', f: '#8fd0ff', s: '#3f8fc9', ft: 'c6', fc: '#0f236e', l: 'O' },
 { k: 'sq',   f: '#ffa8d8', s: '#d1679f', ft: 'c6', fc: '#111216', l: '★' }
];
/* Allan's real content only: 5 concept demos, 3 "what I do" cards, hello, contact, process */
const CARDS = [
 { k: 'Hello', t: "Hi, I'm Allan.", d: 'A web designer and developer. I turn ideas into digital experiences: thoughtful, visually appealing and practical.' },
 { k: 'Concept 01', t: 'Hotel Website', d: 'A concept demo: a calm hotel site with room highlights and a booking-style enquiry flow.' },
 { k: 'Concept 02', t: 'Restaurant Website', d: 'A concept demo: a menu-led restaurant site with opening hours and reservation prompts.' },
 { k: 'Concept 03', t: 'Real Estate Website', d: 'A concept demo: a property listings layout with filters and enquiry forms.' },
 { k: 'Concept 04', t: 'Corporate Website', d: 'A concept demo: a clear business site presenting services, team and contact details.' },
 { k: 'Concept 05', t: 'School Website', d: 'A concept demo: an informative school site covering programmes, news and admissions.' },
 { k: 'What I do 01', t: 'Website Design', d: 'Thoughtful, visually appealing designs for websites and digital experiences.' },
 { k: 'What I do 02', t: 'Responsive Development', d: 'Websites that work well on phones, tablets and desktops.' },
 { k: 'What I do 03', t: 'Business Websites', d: 'Clear landing pages for businesses, plus refreshing and improving existing websites.' },
 { k: 'Contact', t: 'Say hello', d: "Got an idea? Let's create something thoughtful and effective.", mail: true }
];
const TAGC = { k: 'Process', t: 'How I build', d: 'Discover, plan, design, develop, refine. Concept demos on this clock are not client work.' };
const TAG_ANGLE = 233;

/* ---------- build the shapes ---------- */
const mix = (c, a) => { const n = parseInt(c.slice(1), 16), m = v => Math.round(v + (255 - v) * a); return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`; };
const FONT = { c6: ['Clash Display', 600, ''], c4: ['Clash Display', 400, ''], i: ['Instrument Serif', 400, 'italic'] };
const GEO = {
  sq: dy => `<rect x="6" y="${6 + dy}" width="88" height="88" rx="22"/>`,
  tri: dy => `<polygon points="50,${10 + dy} 93,${88 + dy} 7,${88 + dy}"/>`,
  circ: dy => `<circle cx="50" cy="${50 + dy}" r="44"/>`,
  itri: dy => `<polygon points="7,${12 + dy} 93,${12 + dy} 50,${90 + dy}"/>`,
  para: dy => `<polygon points="18,${22 + dy} 98,${22 + dy} 82,${78 + dy} 2,${78 + dy}"/>`,
  oval: dy => `<ellipse cx="50" cy="${50 + dy}" rx="48" ry="36"/>`
};
const TY = { sq: 50, tri: 66, circ: 50, itri: 40, para: 50, oval: 50 }, FS = { sq: 50, tri: 40, circ: 50, itri: 40, para: 40, oval: 44 };
function starPath() { let p = ''; for (let i = 0; i < 10; i++) { const r = i % 2 ? 11.5 : 28, a = Math.PI * i / 5 - Math.PI / 2; p += (i ? 'L' : 'M') + (50 + r * Math.cos(a)).toFixed(1) + ' ' + (50 + r * Math.sin(a)).toFixed(1); } return p + 'Z'; }
function svg(d, i, big) {
  const g = `g${i}${big ? 'm' : ''}`, [ff, fw, fs] = FONT[d.ft], sz = FS[d.k] * (fs ? 1.18 : 1);
  const txt = d.l === '★' ? `<path d="${starPath()}" fill="#111216" stroke="#111216" stroke-width="3" stroke-linejoin="round"/>`
    : `<text x="51.5" y="${TY[d.k] + 1.5}" text-anchor="middle" dominant-baseline="central" font-family="'${ff}',sans-serif" font-weight="${fw}" font-style="${fs || 'normal'}" font-size="${sz}" fill="rgba(0,0,0,.18)">${d.l}</text><text x="50" y="${TY[d.k]}" text-anchor="middle" dominant-baseline="central" font-family="'${ff}',sans-serif" font-weight="${fw}" font-style="${fs || 'normal'}" font-size="${sz}" fill="${d.fc}">${d.l}</text>`;
  return `<svg viewBox="0 0 100 108" aria-hidden="true"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(d.f, .3)}"/><stop offset="1" stop-color="${d.f}"/></linearGradient></defs>
  <g fill="${d.s}" stroke="${d.s}" stroke-width="9" stroke-linejoin="round">${GEO[d.k](7)}</g><g fill="url(#${g})" stroke="url(#${g})" stroke-width="9" stroke-linejoin="round">${GEO[d.k](0)}</g>${txt}</svg>`;
}
const face = $('#face'), btns = [];
SH.forEach((d, i) => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'shp'; b.style.setProperty('--a', i * 36 + 'deg');
  b.setAttribute('aria-label', (d.l === '★' ? 'Star' : 'Letter ' + d.l) + ': ' + CARDS[i].t); b.innerHTML = svg(d, i);
  b.addEventListener('click', () => pick(i)); face.appendChild(b); btns.push(b);
});
/* frame bars, ticks, progress */
for (let i = 0; i < 8; i++) { const b = document.createElement('i'); b.className = 'bar'; b.style.setProperty('--th', i * 45 + 'deg'); $('#frame').appendChild(b); }
{ let h = ''; for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, hr = i % 5 === 0, r1 = hr ? 84 : 89.5, r2 = 94, c = Math.cos(a), s = Math.sin(a), red = i === 0;
  h += `<line x1="${(r1 * s).toFixed(2)}" y1="${(-r1 * c).toFixed(2)}" x2="${(r2 * s).toFixed(2)}" y2="${(-r2 * c).toFixed(2)}" stroke="${red ? '#e8412c' : '#111216'}" stroke-width="${hr ? 2.4 : .9}" stroke-linecap="round" opacity="${hr ? 1 : .55}"/>`; } $('#ticks').innerHTML = h; }
const prog = $('#prog'); SH.forEach(() => prog.appendChild(document.createElement('i')));

/* ---------- state ---------- */
const hh = $('#hh'), mh = $('#mh'), sh = $('#sh'), tilt = $('#tilt'), detail = $('#detail');
const hr = { a: 0, v: 0 }, mn = { a: 0, v: 0 };
let mode = 'real', sel = null, pt = 0, idle = null, spinTimer = null, spinI = 0, dragging = false, secA = 0, lastSec = -1;
const visited = new Set();
const real = () => { const n = new Date(), m = n.getMinutes() + n.getSeconds() / 60; return [((n.getHours() % 12) + m / 60) * 30, m * 6]; };
{ const [h, m] = real(); hr.a = h; mn.a = m; }
const pad = n => String(n).padStart(2, '0');

/* ---------- card ---------- */
function paint(c, mini, shape) {
  $('#dk').textContent = c.k; $('#dt').textContent = c.t;
  $('#dd').innerHTML = c.d + (c.mail ? ` <a href="mailto:${EMAIL}" style="color:#c2361b;font-weight:800">${EMAIL}</a>` : '');
  $('#mini').innerHTML = mini || '';
  detail.classList.remove('in'); void detail.offsetWidth; detail.classList.add('in');
}
function showTime() { const n = new Date(); paint({ k: 'Now', t: `It's ${pad(n.getHours())}:${pad(n.getMinutes())}.`, d: 'Read the letters clockwise from the top. Click one, or drag the face to spin the time.' }, ''); }
function mark() {
  btns.forEach((b, i) => b.classList.toggle('on', sel === i)); $('#tag').classList.toggle('on', sel === 'tag');
  [...prog.children].forEach((e, i) => e.style.background = visited.has(i) ? SH[i].f : '');
  $('#done').hidden = visited.size < 10; $('#back').hidden = mode === 'real';
}
function select(i) {
  sel = i;
  if (i === 'tag') paint(TAGC, '<svg viewBox="0 0 100 40"><rect x="2" y="4" width="96" height="32" rx="6" fill="#111216"/><text x="50" y="21" text-anchor="middle" dominant-baseline="central" font-family="\'Clash Display\',sans-serif" font-weight="700" font-size="15" fill="#f7e04a">Time 2 build ✦</text></svg>');
  else { visited.add(i); paint(CARDS[i], svg(SH[i], i, true)); }
  mark();
}
const rest = () => { clearTimeout(idle); idle = setTimeout(toNow, 12000); };
function pick(i) { stopSpin(true); mode = 'point'; pt = i === 'tag' ? TAG_ANGLE : i * 36; select(i); rest(); }
function toNow() { clearTimeout(idle); stopSpin(true); mode = 'real'; sel = null; showTime(); mark(); }
$('#back').addEventListener('click', toNow);
addEventListener('keydown', e => { if (e.key === 'Escape') toNow(); });
document.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { const g = b.dataset.go; pick(g === 'tag' ? 'tag' : +g); }));

/* ---------- spin the clock ---------- */
function stopSpin(quiet) { if (spinTimer) { clearInterval(spinTimer); spinTimer = null; $('#spinT').textContent = 'Spin the clock'; } }
$('#spin').addEventListener('click', () => {
  if (spinTimer) { stopSpin(); return; }
  spinI = 0; $('#spinT').textContent = 'Stop';
  const go = () => { if (spinI >= 10) { stopSpin(); rest(); return; } mode = 'point'; pt = spinI * 36; select(spinI); spinI++; };
  go(); spinTimer = setInterval(go, 900);
});

/* ---------- drag the face ---------- */
const ang = e => { const r = $('#clock').getBoundingClientRect(); return (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180 / Math.PI + 360) % 360; };
const dif = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180);
face.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; dragging = true; face.classList.add('drag'); face.setPointerCapture(e.pointerId); stopSpin(true); mode = 'point'; pt = ang(e); rest(); mark(); });
face.addEventListener('pointermove', e => {
  if (!dragging) return; const a = ang(e); pt = a; rest();
  let hit = null; for (let i = 0; i < 10; i++) if (dif(a, i * 36) <= 11) hit = i; if (dif(a, TAG_ANGLE) <= 11) hit = 'tag';
  if (hit !== null && hit !== sel) select(hit);
});
const end = () => { dragging = false; face.classList.remove('drag'); };
face.addEventListener('pointerup', end); face.addEventListener('pointercancel', end);

/* ---------- tilt after the mouse ---------- */
let tx = 0, ty = 0, px = 0, py = 0, vx = 0, vy = 0;
addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; });

/* ---------- loop ---------- */
function step(h, target) { const d = ((target - h.a) % 360 + 540) % 360 - 180; if (RM) { h.a += d; h.v = 0; } else { h.v = (h.v + d * .07) * .76; h.a += h.v; } }
function frame() {
  const [rh, rm] = real(), th = mode === 'real' ? rh : pt, tm = mode === 'real' ? rm : pt;
  step(hr, th); step(mn, tm);
  hh.style.transform = `rotate(${hr.a.toFixed(2)}deg)`; mh.style.transform = `rotate(${mn.a.toFixed(2)}deg)`;
  const s = Math.floor(Date.now() / 1000);
  if (s !== lastSec) { if (lastSec < 0) secA = (new Date().getSeconds()) * 6; else secA += 6; lastSec = s; sh.style.transform = `rotate(${secA}deg)`; const n = new Date(); $('#digital').textContent = `${pad(n.getHours())}:${pad(n.getMinutes())}`; if (mode === 'real' && n.getSeconds() === 0) showTime(); }
  if (!RM) {
    vx = (vx + (tx - px) * .045) * .86; vy = (vy + (ty - py) * .045) * .86; px += vx; py += vy;
    tilt.style.transform = `perspective(1200px) rotateY(${(px * 9).toFixed(2)}deg) rotateX(${(4 - py * 6).toFixed(2)}deg) rotateZ(${(px * 1.2).toFixed(2)}deg)`;
  }
  requestAnimationFrame(frame);
}
showTime(); mark(); requestAnimationFrame(frame);
setTimeout(() => { if (mode === 'real' && sel === null) pick(0); }, 1400);
})();
