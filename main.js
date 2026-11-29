'use strict';
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const EMAIL = 'mehranssir06@gmail.com'; // TODO: replace with your real email
const API = 'http://localhost:3000/api/contact';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Project data (edit names/descriptions for projects 2-4) ---------- */
const PROJECTS = [
  { t: 'Transport Management System', cat: 'fullstack backend', g: 'linear-gradient(135deg,#e8b84a,#c98b2b)',
    d: 'End-to-end fleet, route, scheduling and operations platform. Dispatchers plan routes and assign vehicles while managers track operations from one dashboard.',
    tags: ['React', 'Node.js', 'MySQL'], shots: ['Fleet dashboard', 'Route planner', 'Schedule board'] },
  { t: 'College Management System', cat: 'fullstack backend', g: 'linear-gradient(135deg,#9db77a,#4f6b3a)',
    d: 'Database-driven web application with secure authentication, role-based access and RESTful APIs.',
    tags: ['Node.js', 'REST API', 'MySQL'], shots: ['Login & roles', 'Data views', 'API overview'] },
  { t: 'StockPilot Inventory and Buisness Application', cat: 'fullstack backend', g: 'linear-gradient(135deg,#d9a38a,#9c5b43)',
    d: 'Multi-user business workflow and management software on normalized MySQL tables.',
    tags: ['JavaScript', 'Node.js', 'SQL'], shots: ['Workflow queue', 'Reports', 'Schema diagram'] },
  { t: 'Hospital Management System', cat: 'frontend', g: 'linear-gradient(135deg,#8fb8c9,#44738a)',
    d: 'High-performance responsive web application with a component-driven interface.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React'], shots: ['Home', 'Mobile layout', 'Components'] }
];

/* ---------- Preloader + hero entrance ---------- */
const split = $('#name');
if (split) {
  split.innerHTML = split.innerHTML
    .split(/(<br>)/)
    .map(p =>
      p === '<br>'
        ? p
        : [...p]
            .map((c, i) => `<span class="ch" style="transition-delay:${i * 40}ms">${c}</span>`)
            .join('')
    )
    .join('');
}

let preloaderDone = false;
function finishPreloader() {
  if (preloaderDone) return;
  preloaderDone = true;

  $('#preloader')?.classList.add('done');
  document.body.classList.add('go');
  if (typeof typeLoop === 'function') typeLoop();
  if (typeof countUp === 'function') countUp();
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(finishPreloader, typeof reduce !== 'undefined' && reduce ? 0 : 250);
});

// Safety backup: agar kuch bhi slow ho to 2.5s baad zaroor khul jaye
setTimeout(finishPreloader, 2500);
/* ---------- Typewriter ---------- */
const ROLES = ['Full-Stack Software Engineer', 'React & Node.js Developer', 'MySQL Database Architect'];
function typeLoop() {
  const el = $('#type'); let r = 0, i = 0, del = false;
  (function tick() {
    const w = ROLES[r];
    el.textContent = w.slice(0, i += del ? -1 : 1);
    let wait = del ? 35 : 75;
    if (!del && i === w.length) { del = true; wait = 1400; }
    else if (del && i === 0) { del = false; r = (r + 1) % ROLES.length; wait = 350; }
    setTimeout(tick, wait);
  })();
}
function countUp() {
  const el = $('[data-count]'), n = +el.dataset.count; let v = 0;
  const id = setInterval(() => { el.textContent = ++v + '+'; if (v >= n) clearInterval(id); }, 220);
}

/* ---------- Theme ---------- */
const root = document.documentElement;
try { root.dataset.theme = localStorage.getItem('theme') || root.dataset.theme; } catch {}
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
};

/* ---------- Scroll progress ---------- */
addEventListener('scroll', () => {
  const h = document.documentElement;
  $('#progress').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
}, { passive: true });

/* ---------- Cursor ring with magnetic buttons ---------- */
const cur = $('#cursor'); let mx = 0, my = 0, cx = 0, cy = 0;
addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; cur.style.opacity = 1; });
(function follow() { cx += (mx - cx) * .18; cy += (my - cy) * .18; cur.style.left = cx + 'px'; cur.style.top = cy + 'px'; requestAnimationFrame(follow); })();
function magnet(root = document) {
  $$('[data-mag],.proj', root).forEach(el => {
    el.addEventListener('mouseenter', () => cur.classList.add('hot'));
    el.addEventListener('mouseleave', () => { cur.classList.remove('hot'); if (el.dataset.mag !== undefined) el.style.transform = ''; });
    if (el.dataset.mag !== undefined) el.addEventListener('mousemove', e => {
      const b = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .25}px,${(e.clientY - b.top - b.height / 2) * .35}px)`;
    });
  });
}

/* ---------- 3D tilt ---------- */
function tilt(root = document) {
  $$('.tilt,.proj', root).forEach(el => {
    el.addEventListener('mousemove', e => {
      const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
      el.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateZ(0)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });
}

/* ---------- Render projects ---------- */
const shot = (p, label) => `<div class="shot" style="--g:${p.g}"><div class="win"><div class="dots"><i></i><i></i><i></i></div><div class="body"><b></b><b></b></div></div></div>`;
$('#grid').innerHTML = PROJECTS.map((p, i) => `
  <article class="card proj reveal" data-cat="${p.cat}" data-i="${i}" style="--i:${i * .08}s" tabindex="0" role="button" aria-label="Open case study: ${p.t}">
    ${shot(p)}
    <div class="info"><h3>${p.t}</h3><p>${p.d}</p><ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul></div>
  </article>`).join('');

/* ---------- Filtering ---------- */
$$('.filters button').forEach(b => b.onclick = () => {
  $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
  $$('.proj').forEach(c => {
    const show = b.dataset.f === 'all' || c.dataset.cat.includes(b.dataset.f);
    c.style.opacity = 0;
    setTimeout(() => { c.classList.toggle('hide', !show); if (show) requestAnimationFrame(() => c.style.opacity = 1); }, 200);
  });
});

/* ---------- Case study modal + slider ---------- */
let slide = 0, total = 0;
const go = n => { slide = (n + total) % total; $('#slides').style.transform = `translateX(-${slide * 100}%)`; };
function openModal(i) {
  const p = PROJECTS[i];
  $('#slides').innerHTML = p.shots.map(s => shot(p, s)).join(''); total = p.shots.length; go(0);
  $('#mt').textContent = p.t; $('#md').textContent = p.d;
  $('#mp').innerHTML = p.tags.map(t => `<li>${t}</li>`).join('');
  $('#modal').hidden = false; document.body.style.overflow = 'hidden'; $('#close').focus();
}
const closeModal = () => { $('#modal').hidden = true; document.body.style.overflow = ''; };
$('#grid').addEventListener('click', e => { const c = e.target.closest('.proj'); if (c) openModal(+c.dataset.i); });
$('#grid').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.click(); });
$('#close').onclick = closeModal; $('#prev').onclick = () => go(slide - 1); $('#next').onclick = () => go(slide + 1);
$('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
addEventListener('keydown', e => { if ($('#modal').hidden) return; if (e.key === 'Escape') closeModal(); if (e.key === 'ArrowLeft') go(slide - 1); if (e.key === 'ArrowRight') go(slide + 1); });

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));

/* ---------- Toast + copy email ---------- */
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 2200); }
$('#copy').onclick = async () => { try { await navigator.clipboard.writeText(EMAIL); toast('Email copied'); } catch { toast(EMAIL); } };

/* ---------- Contact form ---------- */
const rules = {
  name: v => v.trim().length >= 2 || 'Enter your name',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email',
  message: v => v.trim().length >= 10 || 'Write at least 10 characters'
};
const form = $('#form');
const check = el => { const r = rules[el.name](el.value); $('em', el.parentNode).textContent = r === true ? '' : r; return r === true; };
$$('input,textarea', form).forEach(el => el.addEventListener('input', () => check(el)));
form.addEventListener('submit', async e => {
  e.preventDefault();
  const fields = $$('input,textarea', form);
  if (!fields.map(check).every(Boolean)) return;
  const data = Object.fromEntries(fields.map(f => [f.name, f.value.trim()]));
  const note = $('#note'); note.textContent = 'Sending…';
  try {
    const res = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error();
    note.textContent = 'Message sent. I will reply soon.'; form.reset(); toast('Message sent');
  } catch { // static fallback when the backend is not running (e.g. Live Server)
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Portfolio inquiry from ' + data.name)}&body=${encodeURIComponent(data.message + '\n\n' + data.email)}`;
    note.textContent = 'Backend is offline, so your email app opened instead.';
  }
});

/* ---------- Canvas: soft cream blobs that drift and lean toward the mouse ---------- */
const cv = $('#bg'), g = cv.getContext('2d'); let W, H;
const blobs = Array.from({ length: 5 }, (_, i) => ({ x: Math.random(), y: Math.random(), r: 220 + i * 40, a: Math.random() * 6.28, c: ['232,184,74', '159,183,122', '217,163,138', '143,184,201', '232,184,74'][i] }));
const size = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; }; size(); addEventListener('resize', size);
(function draw() {
  g.clearRect(0, 0, W, H);
  const dark = root.dataset.theme === 'dark';
  blobs.forEach(b => {
    b.a += .004;
    const x = (b.x * W + Math.cos(b.a) * 80) + (mx - W / 2) * .04, y = (b.y * H + Math.sin(b.a * 1.3) * 80) + (my - H / 2) * .04;
    const gr = g.createRadialGradient(x, y, 0, x, y, b.r);
    gr.addColorStop(0, `rgba(${b.c},${dark ? .16 : .32})`); gr.addColorStop(1, `rgba(${b.c},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
  });
  if (!reduce) requestAnimationFrame(draw);
})();

magnet(); tilt();
$('#yr').textContent = new Date().getFullYear();
