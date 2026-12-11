/* المحكمة الافتراضية — إعداد محمد الزمو */
(function () {
'use strict';
const L = window.LESSONS, Q = window.QUIZ, CARDS = window.CARDS;
const IS_APP = /MahkamaApp/.test(navigator.userAgent);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $('#app'), nav = $('#nav');
const AR = n => String(n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LET = ['أ', 'ب', 'ج', 'د', 'هـ'];
const DAY = 864e5;
const today = () => new Date().toISOString().slice(0, 10);

/* ---------- icons ---------- */
const P = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M4 19V5a2 2 0 0 1 2-2h13v14H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13"/><path d="M8 7h7M8 11h5"/>',
  quiz: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  cards: '<path d="M8 3h10a2 2 0 0 1 2 2v12"/><rect x="4" y="7" width="12" height="14" rx="2"/>',
  set: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  back: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  fwd: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  text: '<path d="M3 18 8 6l5 12M5 14h6M15 18l3-7 3 7M16 16h4"/>',
  flame: '<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.8 2-5.5 1 1 1.8 1.6 2.8 1.8C12.3 7.5 11.3 5.4 12 3z"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  loop: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
  exam: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  trophy: '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 6h3a3 3 0 0 1-3 4M7 6H4a3 3 0 0 0 3 4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  mark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5v.5"/>',
  brain: '<path d="M9 3a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 2V5a2 2 0 0 0-3-2zM15 3a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 2"/>',
  scale: '<path d="M12 3v17M7 20h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  play: '<path d="M8 5v14l11-7z"/>',
};
const I = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24">${P[n]}</svg>`;

/* ---------- state ---------- */
const KEY = 'mahkama.v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S = Object.assign({ read: {}, scroll: {}, last: 0, marks: [], qs: {}, best: {}, log: [], days: [], cards: {}, settings: { theme: 'auto', fs: 1 } }, S);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const touchDay = () => { const d = today(); if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-120); save(); } };
function streak() {
  const set = new Set(S.days); let n = 0, t = Date.now();
  if (!set.has(today())) t -= DAY;
  while (set.has(new Date(t).toISOString().slice(0, 10))) { n++; t -= DAY; }
  return n;
}

/* ---------- structure ---------- */
const BABS = [];
L.forEach(l => {
  let b = BABS[BABS.length - 1];
  if (!b || b.key !== l.bab) { const [a, t] = l.bab.split(' — '); b = { key: l.bab, name: a, title: t || a, ls: [] }; BABS.push(b); }
  b.ls.push(l);
});
const ORD = { 'الباب الأول': 'الأول', 'الباب الثاني': 'الثاني', 'الباب الثالث': 'الثالث', 'الباب الرابع': 'الرابع', 'الباب الخامس': 'الخامس', 'الباب السادس': 'السادس' };
const babOf = n => BABS.find(b => b.ls.some(l => l.n === n));
const shortName = l => l.name.replace(/^\s*/, '');
const clip = (t, n) => t.length <= n ? t : t.slice(0, t.lastIndexOf(' ', n)) + '…';
const qOf = n => Q.filter(q => q.l === n);
const byId = Object.fromEntries(Q.map(q => [q.id, q]));
const babPct = b => Math.round(100 * b.ls.filter(l => S.read[l.n]).length / b.ls.length);
const readCount = () => L.filter(l => S.read[l.n]).length;
function accuracy() { let a = 0, c = 0; Object.values(S.qs).forEach(s => { a += s.a; c += s.c; }); return a ? Math.round(100 * c / a) : 0; }
const mastered = () => Object.values(S.qs).filter(s => s.box >= 3).length;
const answered = () => Object.keys(S.qs).length;

/* ---------- UI helpers ---------- */
function toast(t) { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); } el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 1800); }
const buzz = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };
function ring(pct, size = 112, sw = 10, c1 = '#F5D78E', c2 = '#E2B857', track = 'rgba(255,255,255,.12)') {
  const r = (size - sw) / 2, C = 2 * Math.PI * r, id = 'g' + Math.random().toString(36).slice(2, 7);
  return `<svg viewBox="0 0 ${size} ${size}"><defs><linearGradient id="${id}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="${track}" stroke-width="${sw}" fill="none"/>
  <circle cx="${size / 2}" cy="${size / 2}" r="${r}" stroke="url(#${id})" stroke-width="${sw}" fill="none" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-off="${C * (1 - pct / 100)}" style="transition:stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)"/></svg>`;
}
const animateRings = () => requestAnimationFrame(() => requestAnimationFrame(() => $$('circle[data-off]').forEach(c => c.style.strokeDashoffset = c.dataset.off)));

function sheet(html, cls = '') {
  closeSheet();
  const sc = document.createElement('div'); sc.className = 'scrim';
  const sh = document.createElement('div'); sh.className = 'sheet ' + cls; sh.innerHTML = '<div class="grab"></div>' + html;
  document.body.append(sc, sh);
  requestAnimationFrame(() => { sc.classList.add('on'); sh.classList.add('on'); });
  sc.onclick = closeSheet;
  return sh;
}
function closeSheet() {
  const sh = $('.sheet'), sc = $('.scrim'); if (!sh) return false;
  sh.classList.remove('on'); sc.classList.remove('on');
  setTimeout(() => { sh.remove(); sc.remove(); }, 300);
  return true;
}

function setNav(on) {
  const tabs = [['home', 'الرئيسية', 'home'], ['lessons', 'الدروس', 'book'], ['quiz', 'الاختبارات', 'quiz'], ['cards', 'البطاقات', 'cards']];
  nav.innerHTML = tabs.map(([r, t, i]) => `<a href="#${r}" class="${on === r ? 'on' : ''}">${I(i)}<span>${t}</span></a>`).join('');
}
function immersive(v) { document.body.classList.toggle('immersive', v); }

/* ---------- theme / settings ---------- */
function applyTheme() {
  let t = S.settings.theme; if (t === 'auto') t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  document.documentElement.style.setProperty('--fs', S.settings.fs);
  const m = $('meta[name=theme-color]'); if (m) m.content = t === 'light' ? '#F6F2EA' : '#100A1C';
  try { window.MahkamaNative && MahkamaNative.setTheme(t); } catch (e) {}
}
function openSettings() {
  const sh = sheet(`<h3>الإعدادات</h3>
  <div class="row"><div class="l">المظهر</div><div class="seg" id="th">${[['auto', 'تلقائي'], ['light', 'فاتح'], ['dark', 'داكن']].map(([k, t]) => `<button data-k="${k}" class="${S.settings.theme === k ? 'on' : ''}">${t}</button>`).join('')}</div></div>
  <div class="row"><div class="l">حجم الخط</div><div class="seg" id="fsz">${[[0.9, 'صغير'], [1, 'متوسط'], [1.12, 'كبير'], [1.25, 'أكبر']].map(([k, t]) => `<button data-k="${k}" class="${S.settings.fs == k ? 'on' : ''}">${t}</button>`).join('')}</div></div>
  <div class="row"><div class="l">تصفير التقدم<small>يحذف الدروس المقروءة ونتائج الأسئلة والبطاقات</small></div><button class="chip c-bad" id="rst" style="padding:7px 14px">تصفير</button></div>
  <div class="credit" style="margin-top:18px">المحكمة الافتراضية المدنية والجزائية<br>إعداد: <b>محمد الزمو</b><br>${AR(L.length)} درساً · ${AR(Q.length)} سؤالاً · ${AR(CARDS.length)} بطاقة</div>`);
  $$('#th button', sh).forEach(b => b.onclick = () => { S.settings.theme = b.dataset.k; save(); applyTheme(); $$('#th button', sh).forEach(x => x.classList.toggle('on', x === b)); });
  $$('#fsz button', sh).forEach(b => b.onclick = () => { S.settings.fs = +b.dataset.k; save(); applyTheme(); $$('#fsz button', sh).forEach(x => x.classList.toggle('on', x === b)); });
  $('#rst', sh).onclick = () => {
    const b = $('#rst', sh); if (b.dataset.c) { const st = S.settings; S = { read: {}, scroll: {}, last: 0, marks: [], qs: {}, best: {}, log: [], days: [], cards: {}, settings: st }; save(); closeSheet(); route(); toast('تم تصفير التقدم'); }
    else { b.dataset.c = 1; b.textContent = 'اضغط للتأكيد'; }
  };
}

/* ---------- router ---------- */
let RUN = null; // active quiz
window.addEventListener('hashchange', route);
const STS = window.STORIES || [];
function storyCard() {
  if (!STS.length) return '';
  const d = Math.floor(Date.now() / DAY), s = STS[d % STS.length];
  return `<div class="sec-h"><h2>قصة اليوم</h2><a href="#stories">كل القصص</a></div>
  <a class="story-card press" href="#lesson-${s.l}" data-story="1"><div class="k">${I('book')} الدرس ${AR(s.l)}</div><h3>${esc(s.t)}</h3><p>${esc(s.x)}</p><div class="go">اقرأ القصة وحكمها القانوني ←</div></a>`;
}
function viewStories() {
  setNav('lessons');
  app.innerHTML = `<div class="view">
  <div class="top"><button class="ibtn press" id="bk">${I('back')}</button><h1 style="flex:1">القصص الواقعية</h1><span class="chip c-gold">${AR(STS.length)}</span></div>
  <p style="color:var(--tx2);margin:-4px 0 12px;font-size:13.5px">كل درس يبدأ بقصة من الحياة العراقية، وينتهي بحكمها في ميزان القانون.</p>
  <div class="stories">${STS.map(s => `<a class="st-item press" href="#lesson-${s.l}" data-story="1"><div class="n">${AR(s.l)}</div><div><b>${esc(s.t)}</b><small>${esc(s.x)}</small></div></a>`).join('')}</div>
  <div class="credit">إعداد: <b>محمد الزمو</b></div></div>`;
  $('#bk').onclick = () => (location.hash = 'lessons');
}
document.addEventListener('click', e => { const a = e.target.closest('[data-story]'); if (a) window.__toStory = 1; }, true);
function route() {
  closeSheet();
  const [r, a] = (location.hash.slice(1) || 'home').split('-');
  if (r !== 'run' && RUN && RUN.timer) { clearInterval(RUN.timer); }
  window.scrollTo(0, 0);
  immersive(r === 'lesson' || r === 'run');
  if (r === 'lesson') return viewLesson(+a);
  if (r === 'run') return RUN ? viewRun() : (location.hash = 'quiz');
  if (r === 'result') return RUN ? viewResult() : (location.hash = 'quiz');
  if (r === 'lessons') return viewLessons();
  if (r === 'quiz') return viewQuiz();
  if (r === 'cards') return viewCards(a);
  if (r === 'stories') return viewStories();
  return viewHome();
}
window.appBack = function () {
  if (closeSheet()) return true;
  const r = (location.hash.slice(1) || 'home').split('-')[0];
  if (r === 'home') return false;
  if (r === 'run') { location.hash = 'quiz'; return true; }
  history.length > 1 ? history.back() : (location.hash = 'home');
  return true;
};

/* ---------- HOME ---------- */
function viewHome() {
  setNav('home'); touchDay();
  const rc = readCount(), pct = Math.round(100 * rc / L.length);
  const last = L.find(l => l.n === S.last) || L.find(l => !S.read[l.n]) || L[0];
  const hr = new Date().getHours();
  const greet = hr < 12 ? 'صباح الخير' : hr < 18 ? 'مساء النور' : 'مساء الخير';
  const due = dueQuestions().length;
  const days = []; for (let i = 6; i >= 0; i--) { const d = new Date(Date.now() - i * DAY); days.push([d.toISOString().slice(0, 10), d.toLocaleDateString('ar-IQ', { weekday: 'short' })]); }
  app.innerHTML = `<div class="view">
  <div class="top"><div style="flex:1"><div class="sub">${greet} 👋</div><h1>المحكمة الافتراضية</h1></div><button class="ibtn press" id="st">${I('set')}</button></div>
  <div class="hero">
    <div class="hero-row">
      <div class="ring">${ring(pct)}<div class="rv"><div><b>${AR(pct)}%</b><span>من المادة</span></div></div></div>
      <div class="hstats">
        <div class="hstat"><b>${AR(rc)}/${AR(L.length)}</b><span>درس مقروء</span></div>
        <div class="hstat"><b>${AR(streak())}</b><span>أيام متتالية 🔥</span></div>
        <div class="hstat"><b>${AR(accuracy())}%</b><span>دقة الإجابات</span></div>
        <div class="hstat"><b>${AR(mastered())}</b><span>سؤال متقَن</span></div>
      </div>
    </div>
    <a class="cont press" href="#lesson-${last.n}"><div class="n">${AR(last.n)}</div><div class="t"><small>${S.last ? 'أكمل من حيث توقفت' : 'ابدأ رحلتك'}</small><div>${esc(shortName(last))}</div></div>${I('fwd')}</a>
  </div>
  ${storyCard()}
  <div class="sec-h"><h2>تدرّب الآن</h2></div>
  <div class="tiles">
    <button class="tile press" data-go="daily"><div class="ic c-gold">${I('cal')}</div><b>تحدي اليوم</b><span>${S.daily && S.daily.d === today() ? 'أنجزته اليوم: ' + AR(S.daily.s) + '/' + AR(10) : '10 أسئلة جديدة كل يوم'}</span></button>
    <button class="tile press" data-go="review"><div class="ic c-pur">${I('loop')}</div><b>المراجعة الذكية</b><span>${due ? AR(due) + ' سؤالاً حان موعد مراجعته' : 'تعيد عليك ما أخطأت فيه في الوقت المناسب'}</span></button>
    <button class="tile press" data-go="speed"><div class="ic c-amb">${I('bolt')}</div><b>تحدي الدقيقة</b><span>أجب عن أكبر عدد في 60 ثانية</span></button>
    <a class="tile press" href="#cards"><div class="ic c-blu">${I('cards')}</div><b>بطاقات الفخاخ</b><span>${AR(CARDS.length)} بطاقة للفخاخ وطرق الحفظ</span></a>
  </div>
  <div class="sec-h"><h2>تقدّمك في الأبواب</h2><a href="#lessons">كل الدروس</a></div>
  <div class="card babbar">${BABS.map(b => `<div class="bb"><span class="nm">${esc(b.name === 'مقدمة عامة' ? 'المقدمة' : b.name)}</span><div class="bar"><i style="width:${babPct(b)}%"></i></div><span class="pc">${AR(babPct(b))}%</span></div>`).join('')}
  </div>
  <div class="sec-h"><h2>نشاط الأسبوع</h2></div>
  <div class="card"><div class="stat3"><div><b>${AR(answered())}</b><span>سؤالاً جرّبته</span></div><div><b>${AR(S.log.length)}</b><span>اختباراً أنهيته</span></div><div><b>${AR(Object.values(S.cards).filter(c => c.box >= 2).length)}</b><span>بطاقة حفظتها</span></div></div>
  <div class="week">${days.map(([d, w]) => `<div><i class="${S.days.includes(d) ? 'on' : ''}"></i>${w}</div>`).join('')}</div></div>
  <div class="credit">إعداد: <b>محمد الزمو</b></div>
  </div>`;
  $('#st').onclick = openSettings;
  $$('[data-go]').forEach(b => b.onclick = () => startMode(b.dataset.go));
  animateRings();
}

/* ---------- LESSONS ---------- */
let PLAIN = null;
const plain = () => PLAIN || (PLAIN = L.map(l => ({ n: l.n, t: l.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ') })));
const DIA = /[\u064B-\u0652\u0640]/g;
const norm = s => s.replace(DIA, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
function normMap(s) { let n = '', m = []; for (let i = 0; i < s.length; i++) { const c = s[i]; if (/[\u064B-\u0652\u0640]/.test(c)) continue; n += norm(c); m.push(i); } m.push(s.length); return { n, m }; }
function viewLessons() {
  setNav('lessons');
  const cur = S.last || (L.find(l => !S.read[l.n]) || {}).n;
  const openBab = (babOf(cur) || BABS[0]).key;
  app.innerHTML = `<div class="view">
  <div class="top"><h1 style="flex:1">مسار الدروس</h1><a class="chip c-gold press" href="#stories" style="margin-left:6px">${I('book')} القصص</a><span class="chip c-gold">${AR(readCount())}/${AR(L.length)}</span></div>
  <label class="search">${I('search')}<input id="q" type="search" placeholder="ابحث في الشرح: مادة، مصطلح، مثال…"></label>
  <div id="sr" class="sres hide"></div>
  <div id="map">${BABS.map(b => {
    let fasl = '';
    const items = b.ls.map(l => {
      let f = '';
      if (l.fasl && l.fasl !== fasl) { fasl = l.fasl; f = `<div class="fasl">${esc(fasl)}</div>`; }
      const best = S.best[l.n];
      const qn = qOf(l.n).length;
      return f + `<a class="ln press ${S.read[l.n] ? 'read' : ''} ${l.n === cur ? 'cur' : ''}" href="#lesson-${l.n}"><div class="dot">${S.read[l.n] ? I('check') : AR(l.n)}</div><div class="lt"><div>${esc(shortName(l))}</div><small>${AR(l.mins)} دقيقة قراءة · ${AR(qn)} سؤالاً</small></div>${best != null ? `<span class="chip ${best >= 80 ? 'c-ok' : best >= 50 ? 'c-amb' : 'c-bad'}">${AR(best)}%</span>` : ''}</a>`;
    }).join('');
    const lbl = b.name.split(' ').slice(0, 2).join('<br>');
    return `<div class="bab ${b.key === openBab ? 'open' : ''}"><button class="bab-h"><div class="bab-n">${lbl}</div><div class="bab-t"><b>${esc(b.title)}</b><small>الدروس ${AR(b.ls[0].n)}–${AR(b.ls[b.ls.length - 1].n)} · ${AR(babPct(b))}% مكتمل</small></div>${I('chev', 'chev')}</button><div class="bar"><i style="width:${babPct(b)}%"></i></div><div class="bab-l">${items}</div></div>`;
  }).join('')}</div></div>`;
  $$('.bab-h').forEach(h => h.onclick = () => h.parentElement.classList.toggle('open'));
  const q = $('#q'), sr = $('#sr'), map = $('#map');
  let t;
  q.oninput = () => { clearTimeout(t); t = setTimeout(() => search(q.value.trim()), 160); };
  function search(v) {
    if (v.length < 2) { sr.classList.add('hide'); map.classList.remove('hide'); return; }
    const nv = norm(v); const out = [];
    plain().forEach(p => {
      const nm = p.nm || (p.nm = normMap(p.t)); let i = nm.n.indexOf(nv), k = 0;
      while (i >= 0 && k < 3) { out.push({ n: p.n, i: nm.m[i], j: nm.m[i + nv.length], txt: p.t }); k++; i = nm.n.indexOf(nv, i + nv.length + 60); }
    });
    map.classList.add('hide'); sr.classList.remove('hide');
    sr.innerHTML = out.length ? `<div class="sub" style="color:var(--mute);font-size:12.5px;margin:0 4px">${AR(out.length)} نتيجة</div>` + out.slice(0, 60).map(o => {
      const s = Math.max(0, o.i - 50), snip = esc(o.txt.slice(s, o.i)) + '<mark>' + esc(o.txt.slice(o.i, o.j)) + '</mark>' + esc(o.txt.slice(o.j, o.j + 70));
      const l = L[o.n - 1];
      return `<a class="sr press" href="#lesson-${o.n}" data-find="${esc(v)}"><div class="h">الدرس ${AR(o.n)} · ${esc(shortName(l))}</div><div class="x">…${snip}…</div></a>`;
    }).join('') : '<div class="empty">لا نتائج. جرّب كلمة أخرى أو رقم مادة مثل «م 109».</div>';
    $$('[data-find]', sr).forEach(a => a.onclick = () => { FIND = a.dataset.find; });
  }
}
let FIND = null;

/* ---------- LESSON READER ---------- */
function viewLesson(n) {
  const l = L.find(x => x.n === n); if (!l) return (location.hash = 'lessons');
  setNav('lessons'); S.last = n; save(); touchDay();
  const prev = L[n - 2], next = L[n];
  const qn = qOf(n).length, b = babOf(n);
  app.innerHTML = `<div class="view full">
  <div class="rbar"><button class="ibtn press" id="bk">${I('back')}</button><div class="tt">الدرس ${AR(n)}</div>
    <button class="ibtn press" id="fs">${I('text')}</button><button class="ibtn press" id="ol">${I('list')}</button><div class="rprog" id="rp"></div></div>
  <div class="lhead"><div class="crumb">${esc(b.name === 'مقدمة عامة' ? 'مقدمة عامة' : b.name)}${l.fasl ? ' · ' + esc(l.fasl.split(' — ')[0]) : ''}</div>
    <div class="num">${esc(l.num)}</div><h1>${esc(shortName(l))}</h1><div class="meta">${esc(l.meta)}</div>
    <div class="pills"><span>${AR(l.mins)} دقيقة قراءة</span><span>${AR(l.secs.length)} محاور</span><span>${AR(qn)} سؤالاً</span>${S.read[n] ? '<span>✓ مقروء</span>' : ''}</div></div>
  <article class="prose" id="pr">${l.html}</article>
  <div class="rend">
    <button class="btn gold press" id="done">${S.read[n] ? I('check') + ' مقروء · اختبر نفسك (' + AR(qn) + ')' : I('check') + ' أنهيت الدرس، اختبرني'}</button>
    <div class="pn">${prev ? `<a href="#lesson-${prev.n}" class="press">السابق<b>${esc(shortName(prev))}</b></a>` : '<span></span>'}${next ? `<a href="#lesson-${next.n}" class="nx press">التالي<b>${esc(shortName(next))}</b></a>` : ''}</div>
    <div class="credit">إعداد: <b>محمد الزمو</b></div>
  </div></div>`;
  $('#bk').onclick = () => (location.hash = 'lessons');
  $('#ol').onclick = () => {
    const sh = sheet(`<h3>محاور الدرس</h3><div class="ol">${l.secs.map((s, i) => `<a href="javascript:void 0" data-s="${i}"><span>${AR(i + 1)}</span>${esc(s.replace(/⭐/g, ''))}</a>`).join('')}</div>`);
    $$('[data-s]', sh).forEach(a => a.onclick = () => { closeSheet(); const h = $('#s' + a.dataset.s); h && h.scrollIntoView({ behavior: 'smooth' }); });
  };
  $('#fs').onclick = () => {
    const opts = [0.9, 1, 1.12, 1.25]; const i = (opts.indexOf(+S.settings.fs) + 1) % opts.length;
    S.settings.fs = opts[i]; save(); applyTheme(); toast('حجم الخط: ' + ['صغير', 'متوسط', 'كبير', 'أكبر'][i]);
  };
  $('#done').onclick = () => { S.read[n] = 1; save(); qn ? startQuiz({ title: 'اختبار الدرس ' + AR(n), ids: shuffle(qOf(n)).map(q => q.id), lesson: n }) : toast('أحسنت!'); };
  const rp = $('#rp');
  const onScroll = () => {
    const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? Math.min(1, h.scrollTop / max) : 1;
    rp.style.width = (p * 100) + '%';
    S.scroll[n] = Math.round(p * 1000) / 1000;
    if (p > 0.96 && !S.read[n]) { S.read[n] = 1; toast('أحسنت! أنهيت الدرس ' + AR(n)); }
  };
  let st; window.onscroll = () => { if (location.hash.indexOf('#lesson-') !== 0) return; onScroll(); clearTimeout(st); st = setTimeout(save, 400); };
  // restore position or find
  setTimeout(() => {
    if (FIND) { highlight($('#pr'), FIND); FIND = null; }
    else if (window.__toStory) { window.__toStory = 0; const e = $('#story'); e && e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -70); }
    else if (S.scroll[n] > 0.02 && S.scroll[n] < 0.97) { const h = document.documentElement; window.scrollTo(0, S.scroll[n] * (h.scrollHeight - h.clientHeight)); toast('تابعت من آخر موضع'); }
    onScroll();
  }, 60);
}
function highlight(root, term) {
  const nt = norm(term);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = w.nextNode())) {
    const nm = normMap(node.nodeValue), i = nm.n.indexOf(nt);
    if (i >= 0) {
      const r = document.createRange(); r.setStart(node, nm.m[i]); r.setEnd(node, nm.m[i + nt.length]);
      const m = document.createElement('mark'); try { r.surroundContents(m); } catch (e) {}
      const blk = m.closest('p,li,td,h2,h3,.box') || m; blk.classList.add('flash');
      m.scrollIntoView({ block: 'center' }); return;
    }
  }
}

/* ---------- QUIZ ENGINE ---------- */
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function seeded(seed) { let x = 0; for (const c of seed) x = (x * 31 + c.charCodeAt(0)) >>> 0; return () => ((x = (x * 1103515245 + 12345) >>> 0) / 4294967296); }
const BOXDAYS = [0, 1, 2, 5, 12, 30];
function dueQuestions() { const now = Date.now(); return Object.entries(S.qs).filter(([, s]) => s.box < 5 && (s.due || 0) <= now).sort((a, b) => a[1].box - b[1].box).map(([id]) => id).filter(id => byId[id]); }

function startMode(m, arg) {
  if (m === 'daily') {
    const pool = Q.filter(q => !readCount() || S.read[q.l]);
    const rnd = seeded(today()); const ids = pool.map(q => [rnd(), q.id]).sort((a, b) => a[0] - b[0]).slice(0, 10).map(x => x[1]);
    return startQuiz({ title: 'تحدي اليوم', ids, daily: 1 });
  }
  if (m === 'review') {
    let ids = dueQuestions();
    if (!ids.length) { ids = Object.entries(S.qs).filter(([, s]) => s.c < s.a).map(([id]) => id); }
    if (!ids.length) return toast('لا أسئلة للمراجعة الآن. اختبر نفسك أولاً.');
    return startQuiz({ title: 'المراجعة الذكية', ids: shuffle(ids).slice(0, 15) });
  }
  if (m === 'speed') return startQuiz({ title: 'تحدي الدقيقة', ids: shuffle(Q).map(q => q.id), speed: 60 });
  if (m === 'exam') return startQuiz({ title: 'الامتحان الشامل', ids: shuffle(Q).slice(0, 50).map(q => q.id), time: 50 * 60 });
  if (m === 'bab') { const b = BABS[arg]; const ids = shuffle(Q.filter(q => b.ls.some(l => l.n === q.l))).slice(0, 25).map(q => q.id); return startQuiz({ title: b.name === 'مقدمة عامة' ? 'اختبار المقدمة' : 'اختبار ' + b.name, ids }); }
  if (m === 'lesson') return startQuiz({ title: 'اختبار الدرس ' + AR(arg), ids: shuffle(qOf(arg)).map(q => q.id), lesson: arg });
  if (m === 'wrong') { const ids = Object.entries(S.qs).filter(([, s]) => s.last === 0).map(([id]) => id); if (!ids.length) return toast('لا أخطاء مسجّلة. ممتاز!'); return startQuiz({ title: 'أخطائي', ids: shuffle(ids) }); }
}
function startQuiz(cfg) {
  if (!cfg.ids.length) return toast('لا أسئلة');
  RUN = Object.assign({ i: 0, ans: [], start: Date.now(), order: {} }, cfg);
  cfg.ids.forEach(id => { RUN.order[id] = shuffle([0, 1, 2, 3, 4]); });
  if (RUN.time || RUN.speed) { RUN.end = Date.now() + (RUN.time || RUN.speed) * 1000; }
  location.hash === '#run' ? viewRun() : (location.hash = 'run');
}
function viewRun() {
  immersive(true); setNav('quiz');
  const R = RUN, id = R.ids[R.i], q = byId[id], ord = R.order[id];
  const a = R.ans[R.i];
  const total = R.speed ? '∞' : AR(R.ids.length);
  app.innerHTML = `<div class="view full">
  <div class="qtop"><button class="ibtn press" id="qx">${I('x')}</button><div class="qbar"><i style="width:${R.speed ? 0 : 100 * (R.i + (a ? 1 : 0)) / R.ids.length}%"></i></div>${R.end ? `<span class="timer" id="tm">${I('clock')}<span></span></span>` : ''}</div>
  <div class="qmeta"><span>${esc(R.title)}</span><span>السؤال ${AR(R.i + 1)}${R.speed ? '' : ' من ' + total} · ✓ ${AR(R.ans.filter(x => x && x.ok).length)}</span></div>
  <div class="qcard"><span class="tag">الدرس ${AR(q.l)} · ${esc(clip(shortName(L[q.l - 1]).split('،')[0], 38))}</span>
    <p class="q">${esc(q.q)}</p>
    ${ord.map((oi, k) => `<button class="opt" data-o="${oi}"><span class="k">${LET[k]}</span><span>${esc(q.o[oi])}</span></button>`).join('')}
    <div id="ex"></div></div>
  <div class="qnav"><button class="btn gold press ${a ? '' : 'hide'}" id="nx">${R.i + 1 >= R.ids.length ? 'عرض النتيجة' : 'السؤال التالي'} ${I('fwd')}</button></div></div>`;
  $('#qx').onclick = () => { if (R.ans.filter(Boolean).length && !R.speed) { location.hash = 'result'; } else { clearInterval(R.timer); RUN = null; location.hash = 'quiz'; } };
  $$('.opt').forEach(b => b.onclick = () => answer(+b.dataset.o));
  $('#nx').onclick = nextQ;
  if (a) paint(a.pick);
  if (R.end) tick();
  function tick() {
    clearInterval(R.timer);
    const upd = () => {
      const left = Math.max(0, Math.round((R.end - Date.now()) / 1000)); const el = $('#tm span'); if (!el) return clearInterval(R.timer);
      el.textContent = AR(Math.floor(left / 60)) + ':' + AR(String(left % 60).padStart(2, '0'));
      $('#tm').classList.toggle('warn', left <= (R.speed ? 10 : 60));
      if (left <= 0) { clearInterval(R.timer); finish(); }
    };
    upd(); R.timer = setInterval(upd, 500);
  }
  function answer(pick) {
    if (R.ans[R.i]) return;
    const ok = pick === 0;
    R.ans[R.i] = { id, pick, ok };
    const s = S.qs[id] || { a: 0, c: 0, box: 0 };
    s.a++; if (ok) { s.c++; s.box = Math.min(5, s.box + 1); } else { s.box = 1; }
    s.last = ok ? 1 : 0; s.due = Date.now() + BOXDAYS[s.box] * DAY; S.qs[id] = s; save();
    buzz(ok ? 12 : [30, 40, 30]);
    paint(pick);
    if (R.speed) { setTimeout(() => { if (RUN === R) nextQ(); }, ok ? 450 : 1100); }
  }
  function paint(pick) {
    $$('.opt').forEach(b => { const o = +b.dataset.o; b.disabled = true; if (o === 0) b.classList.add('ok'); else if (o === pick) b.classList.add('bad'); else b.classList.add('dim'); });
    const ok = pick === 0;
    if (!R.speed) {
      $('#ex').innerHTML = `<div class="exp ${ok ? 'ok' : 'bad'}"><b>${ok ? pick0() : 'الإجابة الصحيحة: ' + esc(q.o[0])}</b>${esc(q.e)}<br><a href="#lesson-${q.l}">${I('book')} راجع الدرس ${AR(q.l)}</a></div>`;
      $('#nx').classList.remove('hide');
      $('.qbar i').style.width = (100 * (R.i + 1) / R.ids.length) + '%';
      setTimeout(() => $('#nx').scrollIntoView({ behavior: 'smooth', block: 'end' }), 80);
    }
  }
  function pick0() { return ['أحسنت! ✓', 'إجابة صحيحة ✓', 'ممتاز ✓', 'بالضبط ✓'][Math.floor(Math.random() * 4)]; }
  function nextQ() { if (R.i + 1 >= R.ids.length) return finish(); R.i++; viewRun(); window.scrollTo(0, 0); }
  function finish() { clearInterval(R.timer); location.hash = 'result'; }
}
function viewResult() {
  immersive(false); setNav('quiz');
  const R = RUN; clearInterval(R.timer);
  const done = R.ans.filter(Boolean), ok = done.filter(a => a.ok).length, tot = R.speed ? done.length : R.ids.length;
  const pct = tot ? Math.round(100 * ok / tot) : 0;
  if (!R.saved) {
    R.saved = 1;
    S.log.push({ t: Date.now(), title: R.title, ok, tot }); S.log = S.log.slice(-200);
    if (R.lesson) { S.best[R.lesson] = Math.max(S.best[R.lesson] || 0, pct); S.read[R.lesson] = 1; }
    if (R.daily) S.daily = { d: today(), s: ok };
    save();
    if (pct >= 80 && tot >= 5) setTimeout(confetti, 300);
  }
  const secs = Math.round((Date.now() - R.start) / 1000);
  const msg = R.speed ? (ok >= 15 ? 'سرعة مذهلة!' : ok >= 8 ? 'أداء رائع' : 'حاول مرة أخرى') : pct >= 90 ? 'ممتاز! أنت جاهز للامتحان' : pct >= 75 ? 'جيد جداً' : pct >= 50 ? 'جيد، راجع الأخطاء' : 'تحتاج مراجعة الدرس';
  const wrong = done.filter(a => !a.ok);
  const col = pct >= 75 ? ['#5BE3A9', '#35C98E'] : pct >= 50 ? ['#FFD08A', '#FFB84D'] : ['#FF9A9A', '#FF6B6B'];
  app.innerHTML = `<div class="view">
  <div class="res"><div class="sub" style="color:var(--mute);font-size:13px">${esc(R.title)}</div>
  <div class="big">${ring(R.speed ? Math.min(100, ok * 5) : pct, 170, 14, col[0], col[1], 'var(--s3)')}<div class="rv"><div><b>${R.speed ? AR(ok) : AR(pct) + '%'}</b><span>${R.speed ? 'إجابة صحيحة' : AR(ok) + ' من ' + AR(tot)}</span></div></div></div>
  <h2>${msg}</h2><p>${R.lesson && pct < 75 ? 'نصيحتي: أعد قراءة الفخاخ ⚠️ في الدرس ثم أعد الاختبار.' : 'أُضيفت الأسئلة الخاطئة إلى المراجعة الذكية.'}</p></div>
  <div class="rgrid"><div><b style="color:var(--ok)">${AR(ok)}</b><span>صحيحة</span></div><div><b style="color:var(--bad)">${AR(done.length - ok)}</b><span>خاطئة</span></div><div><b>${AR(Math.floor(secs / 60))}:${AR(String(secs % 60).padStart(2, '0'))}</b><span>الوقت</span></div></div>
  <div style="display:flex;flex-direction:column;gap:10px">
    ${wrong.length ? `<button class="btn gold press" id="rw">${I('loop')} أعد الأسئلة الخاطئة (${AR(wrong.length)})</button>` : ''}
    ${R.lesson ? `<a class="btn soft press" href="#lesson-${R.lesson}">${I('book')} العودة إلى الدرس</a>` : ''}
    ${R.lesson && L[R.lesson] ? `<a class="btn soft press" href="#lesson-${R.lesson + 1}">الدرس التالي ${I('fwd')}</a>` : ''}
    <a class="btn ghost press" href="#quiz">كل الاختبارات</a>
  </div>
  ${wrong.length ? `<div class="sec-h"><h2>مراجعة الأخطاء</h2></div><div class="wrongs">${wrong.map(a => { const q = byId[a.id]; return `<div class="wr"><div class="q">${esc(q.q)}</div>${a.pick != null ? `<div class="y">✗ ${esc(q.o[a.pick])}</div>` : ''}<div class="a">✓ ${esc(q.o[0])}</div><div class="e">${esc(q.e)}</div></div>`; }).join('')}</div>` : ''}
  </div>`;
  const rw = $('#rw'); if (rw) rw.onclick = () => startQuiz({ title: 'إعادة الأخطاء', ids: shuffle(wrong.map(a => a.id)) });
  animateRings();
}

/* ---------- QUIZ HUB ---------- */
function viewQuiz() {
  setNav('quiz');
  const due = dueQuestions().length, wrongN = Object.values(S.qs).filter(s => s.last === 0).length;
  app.innerHTML = `<div class="view">
  <div class="top"><h1>الاختبارات</h1><span class="chip c-gold">${AR(Q.length)} سؤالاً</span></div>
  <div class="modes">
    <button class="mode wide press" data-m="exam"><div class="ic" style="background:rgba(226,184,87,.18);color:#F5D78E">${I('exam')}</div><div><b>الامتحان الشامل</b><br><span>50 سؤالاً من كل الدروس · 50 دقيقة · مثل يوم الامتحان</span></div></button>
    <button class="mode press" data-m="daily"><div class="ic c-gold">${I('cal')}</div><b>تحدي اليوم</b><span>10 أسئلة مما قرأت</span></button>
    <button class="mode press" data-m="review"><div class="ic c-pur">${I('loop')}</div><b>المراجعة الذكية</b><span>${due ? AR(due) + ' سؤالاً مستحقاً' : 'تكرار متباعد لما أخطأت فيه'}</span></button>
    <button class="mode press" data-m="speed"><div class="ic c-amb">${I('bolt')}</div><b>تحدي الدقيقة</b><span>سرعة ودقة في 60 ثانية</span></button>
    <button class="mode press" data-m="wrong"><div class="ic c-bad">${I('target')}</div><b>أخطائي</b><span>${wrongN ? AR(wrongN) + ' سؤالاً أخطأت فيه آخر مرة' : 'لا أخطاء حالياً'}</span></button>
  </div>
  <div class="sec-h"><h2>حسب الباب</h2></div>
  <div class="modes">${BABS.map((b, i) => { const n = Q.filter(q => b.ls.some(l => l.n === q.l)).length; return `<button class="mode press" data-b="${i}"><div class="ic c-blu">${I('layers')}</div><b>${esc(b.name === 'مقدمة عامة' ? 'المقدمة' : b.name)}</b><span>${esc(b.title)} · ${AR(Math.min(25, n))} سؤالاً</span></button>`; }).join('')}</div>
  <div class="sec-h"><h2>حسب الدرس</h2><span style="font-size:12px;color:var(--mute)">أفضل نتيجة تحت الرقم</span></div>
  <div class="lpick">${L.map(l => { const b = S.best[l.n]; return `<button class="lp press ${b >= 80 ? 'done' : ''}" data-l="${l.n}">${AR(l.n)}<small>${b != null ? AR(b) + '%' : AR(qOf(l.n).length) + ' س'}</small></button>`; }).join('')}</div>
  <div class="sec-h"><h2>سجلّ الاختبارات</h2></div>
  ${S.log.length ? `<div class="card" style="padding:6px 14px">${S.log.slice(-6).reverse().map(g => `<div class="row"><div class="l">${esc(g.title)}<small>${new Date(g.t).toLocaleDateString('ar-IQ', { day: 'numeric', month: 'long' })}</small></div><span class="chip ${g.ok / g.tot >= .75 ? 'c-ok' : g.ok / g.tot >= .5 ? 'c-amb' : 'c-bad'}">${AR(g.ok)}/${AR(g.tot)}</span></div>`).join('')}</div>` : '<div class="empty">لم تُنهِ أي اختبار بعد. ابدأ بتحدي اليوم!</div>'}
  </div>`;
  $$('[data-m]').forEach(b => b.onclick = () => startMode(b.dataset.m));
  $$('[data-b]').forEach(b => b.onclick = () => startMode('bab', +b.dataset.b));
  $$('[data-l]').forEach(b => b.onclick = () => startMode('lesson', +b.dataset.l));
}

/* ---------- FLASHCARDS ---------- */
let DECK = null;
function viewCards(filter) {
  setNav('cards');
  const f = filter || 'due';
  const now = Date.now();
  let pool = CARDS.map((c, i) => Object.assign({ i }, c));
  if (f === 'trap') pool = pool.filter(c => c.k === 'trap');
  else if (f === 'mnem') pool = pool.filter(c => c.k === 'mnem');
  else if (f === 'why') pool = pool.filter(c => c.k === 'why');
  else if (f === 'due') pool = pool.filter(c => !S.cards[c.i] || S.cards[c.i].due <= now);
  else if (/^b\d$/.test(f)) { const b = BABS[+f[1]]; pool = pool.filter(c => b.ls.some(l => l.n === c.l)); }
  if (!DECK || DECK.f !== f) DECK = { f, list: f === 'due' ? pool.sort((a, b) => ((S.cards[a.i] || {}).box || 0) - ((S.cards[b.i] || {}).box || 0)) : shuffle(pool), i: 0, k: 0, y: 0 };
  const known = Object.values(S.cards).filter(c => c.box >= 2).length;
  const tabs = [['due', 'المستحقة'], ['trap', 'الفخاخ'], ['mnem', 'طرق الحفظ'], ['why', 'لماذا؟']].concat(BABS.map((b, i) => ['b' + i, b.name === 'مقدمة عامة' ? 'المقدمة' : b.name]));
  const c = DECK.list[DECK.i];
  app.innerHTML = `<div class="view">
  <div class="top"><h1>البطاقات</h1><span class="chip c-ok">${AR(known)}/${AR(CARDS.length)} محفوظة</span></div>
  <div class="deckbar">${tabs.map(([k, t]) => `<button class="${k === f ? 'on' : ''}" data-f="${k}">${esc(t)}</button>`).join('')}</div>
  ${c ? `<div class="fcinfo"><span>البطاقة ${AR(DECK.i + 1)} من ${AR(DECK.list.length)}</span><span>✓ ${AR(DECK.y)} · ↻ ${AR(DECK.k)}</span></div>
  <div class="fc-wrap"><div class="fc" id="fc">
    <div class="face front"><span class="k ${c.k === 'trap' ? 'c-bad' : c.k === 'why' ? 'c-blu' : 'c-pur'}">${c.k === 'trap' ? '⚠️ فخ امتحاني' : c.k === 'why' ? '❓ سؤال لماذا' : '🧠 طريقة حفظ'}</span>
      <p style="margin-bottom:6px">${c.k === 'trap' ? 'ما الفخ الذي يقع فيه الطلاب في:' : c.k === 'why' ? 'أجب بالعلّة قبل أن تقلب البطاقة:' : 'ما طريقة حفظ:'}</p><h3>${esc(c.h)}</h3><p>الدرس ${AR(c.l)} · ${esc(clip(shortName(L[c.l - 1]), 64))}</p>
      <div style="margin-top:22px;opacity:.7">${I('loop')}</div></div>
    <div class="face back"><div class="lab">${c.k === 'trap' ? '⚠️ الفخ' : c.k === 'why' ? '❓ العلّة' : '🧠 للحفظ'} · ${esc(c.h)}</div><div class="bt">${esc(c.t)}</div></div>
  </div></div>
  <div class="fcbtns"><button class="btn no press" id="no">${I('loop')} أعدها لي</button><button class="btn yes press" id="yes">${I('check')} عرفتها</button></div>
  <a class="btn ghost press" style="margin-top:8px" href="#lesson-${c.l}">${I('book')} افتح الدرس ${AR(c.l)}</a>`
    : `<div class="card empty" style="padding:40px 16px"><div style="font-size:40px">🎉</div><b class="cairo" style="font-size:18px;color:var(--tx)">أنهيت هذه المجموعة</b><br>${f === 'due' ? 'لا بطاقات مستحقة الآن. عد لاحقاً أو اختر مجموعة أخرى.' : 'أحسنت!'}<br><button class="btn soft press" id="again" style="margin:16px auto 0">ابدأ من جديد</button></div>`}
  </div>`;
  $$('[data-f]').forEach(b => b.onclick = () => { DECK = null; location.hash = 'cards-' + b.dataset.f; });
  const fc = $('#fc');
  if (fc) {
    fc.onclick = () => fc.classList.toggle('flip');
    const grade = ok => {
      const s = S.cards[c.i] || { box: 0 };
      s.box = ok ? Math.min(5, s.box + 1) : 0; s.due = Date.now() + (ok ? BOXDAYS[s.box] : 0) * DAY; S.cards[c.i] = s; save(); touchDay();
      ok ? DECK.y++ : (DECK.k++, DECK.list.push(c));
      DECK.i++; buzz(10); viewCards(f);
    };
    $('#yes').onclick = () => grade(true); $('#no').onclick = () => grade(false);
    // swipe
    let x0 = null; fc.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    fc.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 80 && fc.classList.contains('flip')) grade(dx < 0); }, { passive: true });
  }
  const ag = $('#again'); if (ag) ag.onclick = () => { DECK = null; if (f === 'due') { location.hash = 'cards-trap'; } else viewCards(f); };
}

/* ---------- confetti ---------- */
function confetti() {
  const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
  const x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight;
  const cols = ['#F5D78E', '#E2B857', '#35C98E', '#5DAEFF', '#A493FF', '#FF6B6B'];
  const ps = Array.from({ length: 120 }, () => ({ x: W / 2, y: H * 0.35, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 12 - 4, r: Math.random() * 6 + 3, c: cols[Math.floor(Math.random() * cols.length)], a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3 }));
  let t = 0;
  (function f() {
    x.clearRect(0, 0, W, H); t++;
    ps.forEach(p => { p.vy += 0.32; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); });
    if (t < 140) requestAnimationFrame(f); else c.remove();
  })();
}

/* ---------- boot ---------- */
applyTheme();
matchMedia('(prefers-color-scheme: light)').addEventListener && matchMedia('(prefers-color-scheme: light)').addEventListener('change', () => S.settings.theme === 'auto' && applyTheme());
route();
setTimeout(() => { const sp = $('#splash'); if (sp) { sp.style.opacity = 0; setTimeout(() => sp.remove(), 400); } }, 350);
if ('serviceWorker' in navigator && !IS_APP && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
