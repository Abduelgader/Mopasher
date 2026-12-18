/* مباشر — script.js (مشترك بين index.html و detail.html) */

// ===== الإعدادات =====
const CFG = { url: 'https://avguvxgqinlpedgrqdlo.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2Z3V2eGdxaW5scGVkZ3JxZGxvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1MzEwNjQsImV4cCI6MjExMzEwNzA2NH0.zixMBWC71Q-E6exkSwIn3dl_UPUCh81JkNb8zsGd8xQ' };
const sb = (window.supabase && !CFG.key.startsWith('PASTE')) ? window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, lock: (name, timeout, fn) => fn() } }) : null;
const DEMO = !sb;

// ===== أدوات =====
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IC = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
  bath: '<path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-.5C4.7 3 4 3.7 4 4.5V17a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M2 12h20M7 19v2M17 19v2"/>',
  area: '<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
  cal: '<path d="M8 2v4M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
  gauge: '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
  fuel: '<path d="M3 22h12M4 9h10"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 4 0V9.8a2 2 0 0 0-.6-1.4L18 5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  menu: '<path d="M4 12h16M4 6h16M4 18h16"/>',
  arrowL: '<path d="m12 19-7-7 7-7M19 12H5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  trash: '<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.500-1.200 6.200-2.700a1.200 1.200 0 0 1 1.500 0C14.500 3.800 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'
};
const ico = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const TYPES = { real_estate: { table: 'real_estates', label: 'عقارات', one: 'عقار', icon: 'building' }, car: { table: 'cars', label: 'سيارات', one: 'سيارة', icon: 'car' } };
const CUR = { SDG: 'ج.س', SAR: 'ر.س', QAR: 'ر.ق', AED: 'د.إ', EGP: 'ج.م', USD: '$' };
const L = {
  deal: { sale: 'للبيع', rent: 'للإيجار' }, prop: { apartment: 'شقة', villa: 'فيلا', land: 'أرض', commercial: 'تجاري' },
  fuel: { gasoline: 'بنزين', diesel: 'ديزل', electric: 'كهرباء', hybrid: 'هجين' }, trans: { automatic: 'أوتوماتيك', manual: 'يدوي' }, cond: { new: 'جديدة', used: 'مستعملة' }
};
const fmt = n => Number(n).toLocaleString('en-US');
const price = it => `${fmt(it.price)} ${CUR[it.currency] || it.currency || ''}`;
const when = d => new Date(d).toLocaleDateString('ar', { day: 'numeric', month: 'long', year: 'numeric' });
const opts = (o, sel = '') => Object.entries(o).map(([k, v]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${v}</option>`).join('');

function toast(msg, bad) {
  const t = Object.assign(document.createElement('div'), { className: 'toast' + (bad ? ' bad' : ''), innerHTML: `${ico(bad ? 'info' : 'check')}<span>${esc(msg)}</span>` });
  $('.toasts').append(t); setTimeout(() => t.remove(), 3800);
}

// ===== موشن =====
function reveal(scope = document) {
  if (!('IntersectionObserver' in window)) { $$('.reveal', scope).forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => {
    es.forEach((e, i) => { if (e.isIntersecting) { e.target.style.setProperty('--d', (i * 60) + 'ms'); e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal', scope).forEach(el => io.observe(el));
}

function initUI() {
  const bar = $('#progress i'), fab = $('#fab');
  if (!bar || !fab) return;
  if (fab.dataset.bound) return;
  fab.dataset.bound = '1';
  let raf = null;
  const upd = () => {
    raf = null;
    const h = document.documentElement.scrollHeight - innerHeight;
    const p = h > 0 ? Math.min(1, scrollY / h) : 0;
    bar.style.width = (p * 100) + '%';
    const atEnd = h > 0 && p > 0.92, show = scrollY > 280;
    fab.classList.toggle('show', show);
    fab.classList.toggle('down', !atEnd);
    fab.setAttribute('aria-label', atEnd ? 'العودة إلى الأعلى' : 'النزول إلى الأسفل');
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
  addEventListener('resize', upd); upd();

  if (matchMedia('(hover:hover)').matches) {
    fab.addEventListener('pointermove', (e) => {
      const r = fab.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width * 10;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height * 10;
      fab.style.transform = `translate(${dx}px,${dy}px) scale(1.06)`;
    });
    fab.addEventListener('pointerleave', () => { fab.style.transform = ''; });
  }
  fab.onclick = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    const atEnd = h > 0 && (scrollY / h) > 0.92;
    scrollTo({ top: atEnd ? 0 : h, behavior: 'smooth' });
  };
}

function confetti() {
  const cv = $('#confetti'); if (!cv) return;
  const ctx = cv.getContext('2d'); cv.classList.add('on');
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#0B5D57', '#0E7A6E', '#D9822B', '#F2A65A', '#7C3AED', '#A78BFA'];
  const P = Array.from({ length: 140 }, () => ({
    x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.4,
    w: 6 + Math.random() * 7, h: 4 + Math.random() * 6,
    vy: 2.2 + Math.random() * 3.4, vx: -1.4 + Math.random() * 2.8,
    rot: Math.random() * Math.PI, vr: -0.14 + Math.random() * 0.28,
    c: cols[(Math.random() * cols.length) | 0]
  }));
  let t0 = performance.now(), raf;
  const draw = (t) => {
    const dt = Math.min(40, t - t0); t0 = t;
    ctx.clearRect(0, 0, cv.width, cv.height);
    let alive = 0;
    P.forEach(p => {
      p.x += p.vx * dt / 16; p.y += p.vy * dt / 16; p.rot += p.vr * dt / 16;
      if (p.y < cv.height + 30) { alive++; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore(); }
    });
    if (alive && t < 3200) raf = requestAnimationFrame(draw);
    else { cancelAnimationFrame(raf); cv.classList.remove('on'); ctx.clearRect(0, 0, cv.width, cv.height); }
  };
  raf = requestAnimationFrame(draw);
}

function celebrate({ title = 'تهانينا! 🎉', msg = 'تم نشر إعلانك بنجاح، سيظهر للجميع الآن.', href = '', cta = 'متابعة' } = {}) {
  const m = $('#celebrate'); if (!m) return;
  m.querySelector('.cc').innerHTML = `
    <div class="badge">${ico('check')}</div>
    <h2>${esc(title)}</h2>
    <p>${esc(msg)}</p>
    <div class="row">
      ${href ? `<a class="btn btn-p" href="${href}" id="celGo">${ico('arrowL')}${esc(cta)}</a>` : ''}
      <a class="btn btn-o" href="index.html#/account">إعلاناتي</a>
    </div>`;
  m.classList.add('open');
  confetti();
  const close = () => m.classList.remove('open');
  m.onclick = e => { if (e.target === m) close(); };
  setTimeout(close, 6500);
  if ($('#celGo')) $('#celGo').onclick = close;
  addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); removeEventListener('keydown', k); } });
}

function ribbon(text = 'تم نشر إعلانك بنجاح 🎉', href = '') {
  const r = $('#ribbon'); if (!r) return;
  r.innerHTML = `<div class="wrap"><b>${esc(text)}</b>${href ? `<a class="btn btn-h" href="${href}">متابعة</a>` : ''}<button class="rx" aria-label="إغلاق">${ico('x')}</button></div>`;
  r.classList.add('show');
  const hide = () => r.classList.remove('show');
  $('.rx', r).onclick = hide;
  clearTimeout(ribbon._t); ribbon._t = setTimeout(hide, 9000);
}

const tmo = (p, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(what + ' استغرق وقتاً طويلاً. تحقق من الاتصال، ومن أنك شغّلت ملف SQL كاملاً في Supabase.')), 45000))]);
const uid = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
function errMsg(e) {
  const m = (e && e.message) || '';
  if (/Invalid login/i.test(m)) return 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
  if (/already registered/i.test(m)) return 'هذا البريد مسجّل من قبل، جرّب تسجيل الدخول';
  if (/Password should/i.test(m)) return 'كلمة المرور قصيرة، استخدم 6 أحرف على الأقل';
  if (/not confirmed/i.test(m)) return 'فعّل بريدك أولاً من الرسالة التي وصلتك';
  if (/bucket not found/i.test(m)) return 'مخزن الصور غير موجود، شغّل جزء Storage من ملف SQL';
  if (/does not exist|schema cache/i.test(m)) return 'جداول قاعدة البيانات غير موجودة أو ناقصة، شغّل ملف SQL كاملاً';
  if (/row-level security/i.test(m)) return 'ليست لديك صلاحية لهذه العملية';
  return m || 'حدث خطأ غير متوقع، حاول مرة أخرى';
}

// ===== [جديد] معالجة الصور: قص + ضغط =====
// الأبعاد النهائية المستهدفة بعد القص (نسبة 16:9)
const IMG_OUT = { w: 1280, h: 720 };
// الهدف: حجم مناسب وواضح (~400–800 ك.ب) مع الحفاظ على التفاصيل
const IMG_MAX_KB = 700;         // الحد الأعلى المقبول
const IMG_MIN_QUALITY = 0.62;   // أقل جودة مسموحة
const IMG_MAX_QUALITY = 0.95;   // أعلى جودة نبدأ بها

/**
 * قص الصورة حسب المنطقة المحددة (في إحداثيات الصورة الأصلية)
 * ثم ضغطها إلى WebP/JPEG بحجم مناسب مع الحفاظ على الوضوح.
 * @param {HTMLImageElement} img
 * @param {{sx:number, sy:number, sw:number, sh:number}} crop
 * @returns {Promise<Blob>}
 */
async function processImage(img, crop) {
  const { sx, sy, sw, sh } = crop;

  // 1) ارسم الجزء المحدد في كانفس بالأبعاد النهائية
  const c = document.createElement('canvas');
  c.width = IMG_OUT.w; c.height = IMG_OUT.h;
  const ctx = c.getContext('2d', { alpha: false });
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);

  // 2) اختر صيغة: WebP أولاً (أفضل ضغط ووضوح)، ثم JPEG
  const canWebp = (() => {
    try { return c.toDataURL('image/webp').startsWith('data:image/webp'); } catch { return false; }
  })();
  const mime = canWebp ? 'image/webp' : 'image/jpeg';

  // 3) اضبط الجودة: ابدأ عالية جداً، وقلّل تدريجياً حتى يصل الحجم للهدف
  const toBlob = (q) => new Promise(res => c.toBlob(b => res(b), mime, q));
  let lo = IMG_MIN_QUALITY, hi = IMG_MAX_QUALITY, best = null;

  // جرّب أولاً بأعلى جودة — لو مقبول، خلاص
  const hiBlob = await toBlob(IMG_MAX_QUALITY);
  if (hiBlob && hiBlob.size / 1024 <= IMG_MAX_KB) {
    best = hiBlob;
  } else {
    // بحث ثنائي على الجودة للوصول لأقل من الحد مع أعلى جودة ممكنة
    for (let i = 0; i < 8; i++) {
      const q = (lo + hi) / 2;
      const blob = await toBlob(q);
      if (!blob) break;
      const kb = blob.size / 1024;
      if (kb <= IMG_MAX_KB) { best = blob; lo = q; } // ممكن نرفع الجودة شوية
      else { hi = q; }
    }
    // لو مفيش نتيجة ≤ الهدف، استخدم أقل جودة ممكنة
    if (!best) best = await toBlob(IMG_MIN_QUALITY);
  }
  return best;
}

/**
 * يفتح مودال القص التفاعلي لصورة، ويرجع Promise<{file, blob, kb} | null>
 * - الإطار (المربع) ثابت بنسبة 16:9 في وسط الشاشة.
 * - الصورة تظهر كاملة خلف الإطار (مكبّرة بما يكفي لتغطيته) — المستخدم يسحبها
 *   لتحريك الجزء الظاهر داخل الإطار (زي "نافذة" على الصورة الكاملة).
 * - المستخدم يقدر يكبّر/يصغّر (عجلة الفأرة / أزرار / سلايدر).
 * - زر "أوكي" يقص الجزء الظاهر فقط ويضغطه.
 */
function openCropModal(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      // ===== إنشاء المودال =====
      const modal = document.createElement('div');
      modal.className = 'crop-modal';
      modal.innerHTML = `
        <div class="crop-box" role="dialog" aria-modal="true" aria-label="قص الصورة">
          <header class="crop-head">
            <h3>حدد الجزء الذي تريد إظهاره</h3>
            <button class="x" data-crop-cancel aria-label="إغلاق">${ico('x')}</button>
          </header>
          <div class="crop-stage" data-stage>
            <div class="crop-viewport" data-viewport>
              <img data-cimg alt="">
            </div>
            <div class="crop-frame" data-frame aria-hidden="true">
              <span class="crop-corner tl"></span>
              <span class="crop-corner tr"></span>
              <span class="crop-corner bl"></span>
              <span class="crop-corner br"></span>
            </div>
          </div>
          <div class="crop-tools">
            <button type="button" class="btn btn-o btn-s" data-zoom="-1">${ico('x')}تصغير</button>
            <input type="range" data-zoom-range min="1" max="4" step="0.01" value="1" aria-label="تكبير">
            <button type="button" class="btn btn-o btn-s" data-zoom="1">${ico('plus')}تكبير</button>
            <span class="crop-hint">اسحب الصورة لتحريكها — الإطار ثابت</span>
          </div>
          <footer class="crop-foot">
            <button type="button" class="btn btn-o" data-crop-cancel>إلغاء</button>
            <button type="button" class="btn btn-p" data-crop-ok>${ico('check')}أوكي</button>
          </footer>
        </div>`;
      document.body.append(modal);

      const stage = $('[data-stage]', modal);
      const viewport = $('[data-viewport]', modal);
      const frame = $('[data-frame]', modal);
      const cimg = $('[data-cimg]', modal);

      // ===== الحالة =====
      // نحتاج: إطار ثابت (16:9) في وسط الـ stage، والصورة داخله قابلة للسحب والتكبير.
      // st: { base: مقياس "cover" للإطار, scale: مضاعف التكبير, tx, ty: إزاحة مركز الصورة داخل الإطار (بكسل) }
      const AR = IMG_OUT.w / IMG_OUT.h; // 16/9
      const st = { base: 1, scale: 1, tx: 0, ty: 0 };

      // احسب أبعاد الإطار (أكبر 16:9 ممكن داخل الـ stage مع هامش)
      function computeFrame() {
        const sw = stage.clientWidth, sh = stage.clientHeight;
        const pad = 28;
        let fw = Math.min(sw - pad * 2, (sh - pad * 2) * AR);
        let fh = fw / AR;
        // لو أعرض من اللازم، قصّر
        if (fh > sh - pad * 2) { fh = sh - pad * 2; fw = fh * AR; }
        return { fw: Math.max(120, fw), fh: Math.max(67, fh) };
      }

      let frameBox = computeFrame();
      // ضبط أبعاد الإطار والـ viewport (نفس الحجم، متراكب)
      function applyFrameBox() {
        frameBox = computeFrame();
        const { fw, fh } = frameBox;
        [viewport, frame].forEach(el => {
          el.style.width = fw + 'px';
          el.style.height = fh + 'px';
        });
        // base = مقياس cover: أصغر مقياس يجعل الصورة تغطي الإطار بالكامل
        st.base = Math.max(fw / img.naturalWidth, fh / img.naturalHeight);
        // أعد تطبيق الموضع
        applyTransform();
      }

      // طبّق التحويل على الصورة داخل الإطار
      function applyTransform() {
        const { fw, fh } = frameBox;
        const dw = img.naturalWidth * st.base * st.scale;
        const dh = img.naturalHeight * st.base * st.scale;
        // حدّ الإزاحة: مركز الصورة لا يخرج عن حدود تغطية الإطار
        const maxTx = Math.max(0, (dw - fw) / 2);
        const maxTy = Math.max(0, (dh - fh) / 2);
        st.tx = Math.max(-maxTx, Math.min(maxTx, st.tx));
        st.ty = Math.max(-maxTy, Math.min(maxTy, st.ty));
        // موضع الصورة: مركزها في مركز الإطار + الإزاحة
        const left = (fw - dw) / 2 + st.tx;
        const top = (fh - dh) / 2 + st.ty;
        cimg.style.width = dw + 'px';
        cimg.style.height = dh + 'px';
        cimg.style.left = left + 'px';
        cimg.style.top = top + 'px';
        // خزّن لحساب القص
        st._dw = dw; st._dh = dh; st._left = left; st._top = top; st._fw = fw; st._fh = fh;
      }

      // تحويل الجزء الظاهر داخل الإطار إلى إحداثيات الصورة الأصلية
      function toSource() {
        const { _fw: fw, _fh: fh, _dw: dw, _left: left, _top: top } = st;
        const ratio = img.naturalWidth / dw; // بكسل أصلي لكل بكسل عرض
        const sx = -left * ratio;
        const sy = -top * ratio;
        const sw = fw * ratio;
        const sh = fh * ratio;
        return { sx, sy, sw, sh };
      }

      // ===== التهيئة =====
      cimg.src = url;
      // انتظر ما ترسم الصورة
      requestAnimationFrame(() => {
        applyFrameBox();
        // بعد أول رسم، اضبط الحجم عند 1x (cover)
        applyTransform();
      });

      // ===== السحب (pointer) =====
      let drag = null;
      const onDown = (e) => {
        e.preventDefault();
        const p = e.touches ? e.touches[0] : e;
        drag = { x: p.clientX, y: p.clientY, tx: st.tx, ty: st.ty };
        stage.classList.add('dragging');
        window.addEventListener('pointermove', onMove, { passive: false });
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
      };
      const onMove = (e) => {
        if (!drag) return; e.preventDefault();
        const p = e.touches ? e.touches[0] : e;
        st.tx = drag.tx + (p.clientX - drag.x);
        st.ty = drag.ty + (p.clientY - drag.y);
        applyTransform();
      };
      const onUp = () => {
        drag = null; stage.classList.remove('dragging');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      };
      stage.addEventListener('pointerdown', onDown);

      // ===== التكبير =====
      const setScale = (s) => {
        const old = st.scale;
        st.scale = Math.max(1, Math.min(4, s));
        range.value = st.scale;
        // حافظ على مركز الإطار تقريباً: نُكبّر tx,ty بنفس النسبة
        const k = st.scale / old;
        st.tx *= k; st.ty *= k;
        applyTransform();
      };
      stage.addEventListener('wheel', (e) => {
        e.preventDefault();
        const dir = e.deltaY < 0 ? 1 : -1;
        setScale(st.scale * (dir > 0 ? 1.08 : 0.92));
      }, { passive: false });
      $$('[data-zoom]', modal).forEach(b => b.onclick = () => {
        if (b.dataset.zoom === '-1') setScale(st.scale * 0.9);
        else setScale(st.scale * 1.1);
      });
      const range = $('[data-zoom-range]', modal);
      range.oninput = () => setScale(parseFloat(range.value));

      // ===== إعادة الرسم عند تغيّر الحجم =====
      const ro = new ResizeObserver(() => {
        const oldBox = { ...frameBox };
        applyFrameBox();
        // حافظ على المركز النسبي تقريباً
        if (oldBox.fw && oldBox.fh) {
          const k = frameBox.fw / oldBox.fw;
          st.tx *= k; st.ty *= k;
          applyTransform();
        }
      });
      ro.observe(stage);

      // ===== الإغلاق =====
      const close = (result) => {
        ro.disconnect();
        modal.remove();
        URL.revokeObjectURL(url);
        resolve(result);
      };
      $$('[data-crop-cancel]', modal).forEach(b => b.onclick = () => close(null));
      modal.addEventListener('click', e => { if (e.target === modal) close(null); });
      const onEsc = (e) => { if (e.key === 'Escape') { close(null); removeEventListener('keydown', onEsc); } };
      addEventListener('keydown', onEsc);

      // ===== أوكي -> معالجة =====
      $('[data-crop-ok]', modal).onclick = async () => {
        const btn = $('[data-crop-ok]', modal);
        btn.disabled = true; btn.textContent = 'جارٍ المعالجة…';
        try {
          const crop = toSource();
          const blob = await processImage(img, crop);
          if (!blob) throw new Error('فشلت معالجة الصورة');
          const name = (file.name || 'image').replace(/\.[^.]+$/, '') + (blob.type === 'image/webp' ? '.webp' : '.jpg');
          const outFile = new File([blob], name, { type: blob.type });
          close({ file: outFile, blob, kb: blob.size / 1024 });
        } catch (err) {
          console.error(err);
          btn.disabled = false; btn.textContent = 'أوكي';
          toast('تعذّرت معالجة الصورة', true);
        }
      };
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); toast('تعذّر قراءة الصورة', true); };
    img.src = url;
  });
}

// ===== بيانات تجريبية =====
const DEMO_ITEMS = [
  { id: 'd1', type: 'real_estate', title: 'شقة بتشطيب فاخر قرب الخدمات', price: 55000000, currency: 'SDG', location: 'الخرطوم - الرياض', deal_type: 'sale', property_type: 'apartment', area_sqm: 150, bedrooms: 3, bathrooms: 2, floor_number: 5, description: 'شقة في الطابق الخامس بتشطيب عالي الجودة، قريبة من المدارس والأسواق.', images: [], created_at: '2026-12-10', views: 24 },
  { id: 'd2', type: 'real_estate', title: 'فيلا مستقلة بحديقة', price: 120000000, currency: 'SDG', location: 'أم درمان', deal_type: 'sale', property_type: 'villa', area_sqm: 400, bedrooms: 5, bathrooms: 4, floor_number: null, description: 'فيلا بحديقة ومواقف سيارات وموقع هادئ.', images: [], created_at: '2026-12-12', views: 9 },
  { id: 'd3', type: 'real_estate', title: 'محل تجاري على شارع رئيسي', price: 900000, currency: 'SDG', location: 'بحري', deal_type: 'rent', property_type: 'commercial', area_sqm: 60, bedrooms: null, bathrooms: 1, floor_number: 0, description: 'محل بواجهة زجاجية، مناسب لأي نشاط تجاري.', images: [], created_at: '2026-12-14', views: 31 },
  { id: 'd4', type: 'car', title: 'تويوتا كورولا 2019 صيانة دورية', price: 18000000, currency: 'SDG', location: 'الخرطوم', brand: 'تويوتا', model: 'كورولا', year: 2019, condition: 'used', fuel_type: 'gasoline', transmission: 'automatic', mileage: 85000, color: 'أسود', description: 'سيارة نظيفة، صيانة منتظمة، جاهزة للاستخدام.', images: [], created_at: '2026-12-11', views: 40 },
  { id: 'd5', type: 'car', title: 'هيونداي إلنترا 2021', price: 26000000, currency: 'SDG', location: 'بورتسودان', brand: 'هيونداي', model: 'إلنترا', year: 2021, condition: 'used', fuel_type: 'gasoline', transmission: 'automatic', mileage: 42000, color: 'فضي', description: 'استعمال خفيف، فحص كامل متاح.', images: [], created_at: '2026-12-13', views: 17 },
  { id: 'd6', type: 'car', title: 'تويوتا هايلكس 2023 دفع رباعي', price: 78000000, currency: 'SDG', location: 'مدني', brand: 'تويوتا', model: 'هايلكس', year: 2023, condition: 'new', fuel_type: 'diesel', transmission: 'manual', mileage: 0, color: 'أبيض', description: 'جديدة بالكامل بضمان الوكيل.', images: [], created_at: '2026-12-15', views: 12 }
];

// ===== الحالة =====
const S = { unread: 0, user: null, items: { real_estate: [], car: [] }, favs: new Set(), q: '', f: {}, layout: (() => { try { return localStorage.getItem('mubashir:layout') || 'grid'; } catch { return 'grid'; } })(), expanded: null };
const IS_HOME = document.body.dataset.page === 'home';
const BASE = IS_HOME ? '' : 'index.html';

async function fetchType(type) {
  if (DEMO) return DEMO_ITEMS.filter(i => i.type === type);
  const { data, error } = await sb.from(TYPES[type].table).select('*').eq('status', 'available').order('created_at', { ascending: false }).limit(300);
  if (error) throw error;
  return data.map(r => ({ ...r, type }));
}
async function loadAll() {
  const [a, b] = await Promise.all([fetchType('real_estate'), fetchType('car')]);
  S.items = { real_estate: a, car: b };
}
async function loadFavs() {
  S.favs = new Set();
  if (!sb || !S.user) return;
  const { data } = await sb.from('favorites').select('item_type,item_id');
  (data || []).forEach(f => S.favs.add(f.item_type + ':' + f.item_id));
}

// ===== الهيكل العام =====
const logo = `<svg viewBox="0 0 34 34" fill="none"><rect width="34" height="34" rx="8" fill="#0B5D57"/><circle cx="8" cy="17" r="3.5" fill="#D9822B"/><circle cx="26" cy="17" r="3.5" fill="#fff"/><path d="M12 17h10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`;
function chrome() {
  $('#top').innerHTML = (DEMO ? `<div class="demo">وضع تجريبي: ضع مفتاح Supabase في script.js لتفعيل التسجيل والنشر</div>` : '') + `
  <header class="top"><div class="wrap">
    <a class="logo" href="${BASE || 'index.html'}#/">${logo}مباشر</a>
    <nav class="nav" id="nav" aria-label="القائمة الرئيسية">
      <a href="${BASE}#/real-estate" data-nav="real-estate">${ico('building')}عقارات</a>
      <a href="${BASE}#/cars" data-nav="cars">${ico('car')}سيارات</a>
    </nav>
    <div class="acts">
      <a class="btn btn-h" href="${BASE}#/add">${ico('plus')}<span class="hide-m">أضف إعلانك</span></a>
      ${S.user ? `<a class="btn btn-o" href="${BASE}#/account">${ico('user')}<span class="hide-m">حسابي</span>${S.unread ? `<span class="bdg">${S.unread}</span>` : ''}</a><button class="btn btn-o hide-m" id="logout" aria-label="تسجيل الخروج">${ico('out')}</button>`
        : `<button class="btn btn-o" id="loginBtn">دخول</button><button class="btn btn-p hide-m" id="regBtn">حساب جديد</button>`}
      <button class="burger" id="burger" aria-label="القائمة">${ico('menu')}</button>
    </div></div></header>`;
  $('#bottom').innerHTML = `<footer class="foot"><div class="wrap"><a class="logo" href="index.html#/">${logo}مباشر</a>
    <nav><a href="${BASE}#/real-estate">عقارات</a><a href="${BASE}#/cars">سيارات</a><a href="${BASE}#/add">أضف إعلانك</a></nav>
    <small>© ${new Date().getFullYear()} مباشر. المنصة تربط البائع بالمشتري، والاتفاق والدفع يتمان بينهما مباشرة.</small></div></footer>
    <div class="modal" id="authModal" role="dialog" aria-modal="true" aria-labelledby="amT"><div class="mc">
      <header><h2 id="amT"></h2><button class="x" id="amX" aria-label="إغلاق">${ico('x')}</button></header>
      <form id="authForm" novalidate></form><div class="sw" id="amSw"></div></div></div>
    <div class="toasts" aria-live="polite"></div>
    <div id="progress"><i></i></div>
    <div id="ribbon" role="status"></div>
    <button id="fab" type="button">${ico('arrowL')}</button>
    <div class="modal" id="celebrate" role="dialog" aria-modal="true"><div class="cc"></div></div>
    <canvas id="confetti"></canvas>`;
  $('#burger').onclick = () => $('#nav').classList.toggle('open');
  if ($('#loginBtn')) { $('#loginBtn').onclick = () => openAuth('login'); $('#regBtn').onclick = () => openAuth('register'); }
  if ($('#logout')) $('#logout').onclick = async () => { await sb.auth.signOut(); toast('تم تسجيل الخروج'); if (IS_HOME) location.hash = '#/'; };
  $('#amX').onclick = closeAuth; $('#authModal').onclick = e => { if (e.target.id === 'authModal') closeAuth(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAuth(); });
  markNav();
}
function markNav() { const h = location.hash; $$('[data-nav]').forEach(a => a.classList.toggle('on', IS_HOME && h.startsWith('#/' + a.dataset.nav))); }

// ===== التسجيل والدخول =====
let authMode = 'login', afterAuth = null;
function openAuth(mode = 'login', cb) {
  if (DEMO) return toast('ضع مفتاح Supabase أولاً لتفعيل الحسابات', true);
  authMode = mode; afterAuth = cb || null;
  const reg = mode === 'register', rst = mode === 'reset';
  $('#amT').textContent = reg ? 'إنشاء حساب' : rst ? 'استعادة كلمة المرور' : 'تسجيل الدخول';
  $('#authForm').innerHTML = `
    ${reg ? `<div class="f"><label for="fn">الاسم الكامل</label><input class="in" id="fn" required autocomplete="name"></div>` : ''}
    <div class="f"><label for="em">البريد الإلكتروني</label><input class="in" id="em" type="email" required autocomplete="email" dir="ltr"></div>
    ${reg ? `<div class="f"><label for="ph">رقم الهاتف (يظهر للمشتري المسجّل فقط)</label><input class="in" id="ph" type="tel" required autocomplete="tel" dir="ltr" placeholder="+249 9X XXX XXXX"></div>` : ''}
    ${rst ? '' : `<div class="f"><label for="pw">كلمة المرور</label><input class="in" id="pw" type="password" required minlength="6" autocomplete="${reg ? 'new' : 'current'}-password" dir="ltr"></div>`}
    <div class="err" id="amErr" role="alert"></div>
    <button class="btn btn-p btn-w" type="submit">${reg ? 'إنشاء الحساب' : rst ? 'أرسل رابط الاستعادة' : 'دخول'}</button>
    ${mode === 'login' ? `<button type="button" class="btn btn-s btn-w" id="forgot">نسيت كلمة المرور؟</button>` : ''}`;
  $('#amSw').innerHTML = reg ? `عندك حساب؟ <button id="sw">سجّل دخولك</button>` : `ليس لديك حساب؟ <button id="sw">أنشئ حساباً</button>`;
  $('#sw').onclick = () => openAuth(reg ? 'login' : 'register', afterAuth);
  if ($('#forgot')) $('#forgot').onclick = () => openAuth('reset');
  $('#authModal').classList.add('open'); setTimeout(() => $('#authForm input').focus(), 50);
}
function closeAuth() { const m = $('#authModal'); if (m) m.classList.remove('open'); }
document.addEventListener('submit', async e => {
  if (e.target.id !== 'authForm') return;
  e.preventDefault();
  const btn = $('button[type=submit]', e.target), err = $('#amErr'); err.textContent = '';
  const v = id => (($('#' + id) || {}).value || '').trim();
  if (!e.target.checkValidity()) { err.textContent = 'أكمل الحقول المطلوبة بشكل صحيح'; return; }
  btn.disabled = true;
  try {
    if (authMode === 'login') {
      const { error } = await sb.auth.signInWithPassword({ email: v('em'), password: v('pw') }); if (error) throw error;
      closeAuth(); toast('أهلاً بعودتك'); if (afterAuth) afterAuth();
    } else if (authMode === 'register') {
      const { data, error } = await sb.auth.signUp({ email: v('em'), password: v('pw'), options: { data: { full_name: v('fn'), phone: v('ph') } } }); if (error) throw error;
      closeAuth();
      if (!data.session) toast('أرسلنا رسالة تفعيل إلى بريدك، فعّل الحساب ثم سجّل دخولك');
      else { toast('تم إنشاء حسابك'); if (afterAuth) afterAuth(); }
    } else {
      const { error } = await sb.auth.resetPasswordForEmail(v('em'), { redirectTo: location.origin + location.pathname }); if (error) throw error;
      closeAuth(); toast('تم إرسال رابط الاستعادة إلى بريدك');
    }
  } catch (x) { err.textContent = errMsg(x); } finally { btn.disabled = false; }
});
function requireAuth(cb) { if (S.user) return cb(); if (DEMO) return toast('هذه الميزة تحتاج ربط Supabase', true); toast('سجّل دخولك أولاً'); openAuth('login', cb); }

// ===== المفضلة =====
async function toggleFav(type, id, btn) {
  requireAuth(async () => {
    const k = type + ':' + id, on = S.favs.has(k);
    const { error } = on ? await sb.from('favorites').delete().match({ user_id: S.user.id, item_type: type, item_id: id })
      : await sb.from('favorites').insert({ item_type: type, item_id: id });
    if (error) return toast(errMsg(error), true);
    on ? S.favs.delete(k) : S.favs.add(k);
    $$(`[data-fav="${k}"]`).forEach(b => { b.classList.toggle('on', !on); b.setAttribute('aria-pressed', !on); });
    toast(on ? 'أُزيل من المفضلة' : 'أُضيف إلى المفضلة');
  });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fav]'); if (!b) return;
  e.preventDefault(); e.stopPropagation(); const [t, id] = b.dataset.fav.split(':'); toggleFav(t, id, b);
});

// ===== البطاقات =====
function specs(it) {
  if (it.type === 'car') return [it.year && ['cal', it.year], it.mileage != null && ['gauge', fmt(it.mileage) + ' كم'], it.transmission && ['gear', L.trans[it.transmission]]];
  return [it.area_sqm && ['area', it.area_sqm + ' م²'], it.bedrooms && ['bed', it.bedrooms + ' غرف'], it.bathrooms && ['bath', it.bathrooms + ' حمام']];
}
const specHTML = it => specs(it).filter(Boolean).map(([i, t]) => `<span>${ico(i)}${esc(t)}</span>`).join('');

/* المواصفات الإضافية (تظهر عند hover ضمن توسّع خفيف) */
function extraSpecs(it) {
  let arr;
  if (it.type === 'car') arr = [
    it.fuel_type && ['fuel', L.fuel[it.fuel_type]],
    it.condition && ['shield', L.cond[it.condition]],
    it.color && ['image', it.color],
    it.brand && ['car', it.brand],
    it.model && ['gear', it.model]
  ];
  else arr = [
    it.bathrooms && ['bath', it.bathrooms + ' حمام'],
    it.bedrooms && ['bed', it.bedrooms + ' غرف'],
    it.floor_number != null && ['building', 'طابق ' + it.floor_number],
    it.property_type && ['building', L.prop[it.property_type]],
    it.deal_type && ['shield', L.deal[it.deal_type]]
  ];
  const html = arr.filter(Boolean).map(([i, t]) => `<span>${ico(i)}${esc(t)}</span>`).join('');
  return `<div class="extra-specs"><div>${html}</div></div>`;
}

function card(it) {
  const k = it.type + ':' + it.id, on = S.favs.has(k), rent = it.deal_type === 'rent';
  const tag = it.type === 'real_estate' ? `${L.prop[it.property_type] || ''} ${L.deal[it.deal_type] || ''}` : (L.cond[it.condition] || '');
  const imgs = it.images || [];
  const dots = imgs.length > 1 ? `<div class="carousel">${imgs.slice(0, 5).map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : '';
  return `<a class="card reveal" data-type="${it.type}" data-id="${esc(it.id)}" href="detail.html?type=${it.type}&id=${encodeURIComponent(it.id)}">
    <div class="thumb">${imgs[0] ? `<img src="${esc(imgs[0])}" alt="${esc(it.title)}" loading="lazy">` : ico(TYPES[it.type].icon)}
      <span class="tag ${rent ? 'rent' : ''}">${esc(tag)}</span>
      <button class="fav ${on ? 'on' : ''}" data-fav="${k}" aria-pressed="${on}" aria-label="المفضلة">${ico('heart')}</button>
      ${dots}
      <button type="button" class="hover-cta" data-expand="${k}" aria-label="معاينة سريعة">${ico('expand')}معاينة</button></div>
    <div class="cb"><div class="price">${price(it)}</div><h3>${esc(it.title)}</h3>
      <div class="loc">${ico('pin')}${esc(it.location)}</div>
      <div class="specs">${specHTML(it)}</div>
      ${extraSpecs(it)}
    </div></a>`;
}
const empty = (msg = 'لا توجد نتائج مطابقة', sub = 'جرّب تقليل الفلاتر أو تغيير كلمات البحث.', btn = '') => `<div class="empty">${ico('search')}<h3>${msg}</h3><p>${sub}</p>${btn}</div>`;
const skeleton = n => Array(n).fill('<div class="sk"></div>').join('');

// ===== لوحة التوسّع داخل الصفحة =====
function findItem(type, id) { return (S.items[type] || []).find(i => String(i.id) === String(id)); }
function expandHTML(it) {
  const imgs = it.images || [], k = it.type + ':' + it.id;
  return `<div class="expand-inner">
    <div class="expand-gal" data-gal>
      <button type="button" class="expand-close" data-close aria-label="إغلاق">${ico('x')}</button>
      ${imgs[0] ? `<img src="${esc(imgs[0])}" alt="${esc(it.title)}">` : ico(TYPES[it.type].icon)}
    </div>
    <div class="expand-info">
      <div class="big">${price(it)}</div>
      <h3>${esc(it.title)}</h3>
      <div class="loc">${ico('pin')}${esc(it.location)}</div>
      <div class="specs">${specHTML(it)}</div>
      ${it.description ? `<div class="desc">${esc(it.description)}</div>` : ''}
      <div class="row">
        <a class="btn btn-p" href="detail.html?type=${it.type}&id=${encodeURIComponent(it.id)}">${ico('expand')}التفاصيل الكاملة</a>
        <button type="button" class="btn btn-o" data-close>${ico('x')}إغلاق</button>
      </div>
    </div>
  </div>${imgs.length > 1 ? `<div class="expand-thumbs" data-thumbs>${imgs.map((u, i) => `<button type="button" class="${i ? '' : 'on'}" data-i="${i}"><img src="${esc(u)}" alt=""></button>`).join('')}</div>` : ''}`;
}
function openExpand(anchor, type, id) {
  closeExpand(true);
  const it = findItem(type, id); if (!it) return;
  S.expanded = type + ':' + id;
  const panel = document.createElement('div');
  panel.className = 'expand-panel'; panel.dataset.expandPanel = '1';
  panel.innerHTML = expandHTML(it);
  anchor.insertAdjacentElement('afterend', panel);
  const thumbs = $('[data-thumbs]', panel), gal = $('[data-gal]', panel);
  if (thumbs) $$('button', thumbs).forEach(b => b.onclick = () => {
    const imgs = it.images || [];
    gal.innerHTML = `<button type="button" class="expand-close" data-close aria-label="إغلاق">${ico('x')}</button><img src="${esc(imgs[b.dataset.i])}" alt="">`;
    bindClose(panel);
    $$('button', thumbs).forEach(x => x.classList.toggle('on', x === b));
  });
  bindClose(panel);
  panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  reveal(panel);
}
function bindClose(panel) {
  $$('[data-close]', panel).forEach(b => b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); closeExpand(); });
}
function closeExpand(instant = false) {
  const p = $('[data-expand-panel]');
  if (!p) { S.expanded = null; return; }
  if (instant || matchMedia('(prefers-reduced-motion:reduce)').matches) { p.remove(); S.expanded = null; return; }
  p.classList.add('closing');
  p.addEventListener('animationend', () => { p.remove(); S.expanded = null; }, { once: true });
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-expand]');
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const card = b.closest('.card'); if (!card) return;
  const type = card.dataset.type, id = card.dataset.id, k = type + ':' + id;
  if (S.expanded === k) { closeExpand(); return; }
  openExpand(card, type, id);
});

// ===== العروض (index.html) =====
function viewHome() {
  const re = S.items.real_estate, ca = S.items.car;
  const listCls = S.layout === 'list' ? 'list' : '';
  $('#view').innerHTML = `
  <section class="hero"><div class="wrap"><div>
    <h1>من البائع إلى المشتري، بدون وسيط</h1>
    <p class="lead">اعرض عقارك أو سيارتك، أو تصفّح العروض وتواصل مع صاحبها مباشرة. بلا عمولات ولا انتظار.</p>
    <div class="seg" role="tablist"><button class="on" data-seg="real-estate">${ico('building')}عقارات</button><button data-seg="cars">${ico('car')}سيارات</button></div>
    <form class="sbox" id="heroForm"><label class="sr" for="hq">ابحث</label><input id="hq" placeholder="ابحث بالعنوان أو المدينة…"><button class="btn btn-h" type="submit">${ico('search')}بحث</button></form>
  </div>
  <div class="hero-side">
    <div class="pair"><span class="n">${re.length}</span><div><b>عقار معروض</b><small>شقق وفلل وأراضٍ ومحلات</small></div></div>
    <div class="line"><b></b><i></i><b></b></div>
    <div class="pair"><span class="n">${ca.length}</span><div><b>سيارة معروضة</b><small>جديدة ومستعملة</small></div></div>
  </div></div></section>
  <section class="sec"><div class="wrap"><div class="sh"><div><h2>أحدث العقارات</h2></div><div class="sh-actions">
      <button type="button" class="layout-btn" data-layout-btn="real_estate">${ico(S.layout === 'list' ? 'grid' : 'list')}<span>${S.layout === 'list' ? 'عرض شبكي' : 'عرض شرائط'}</span></button>
      <a class="btn btn-o" href="#/real-estate">كل العقارات</a></div></div>
    <div class="grid ${listCls}" data-grid="real_estate">${re.slice(0, 4).map(card).join('') || empty('لا توجد عقارات بعد', 'كن أول من يعرض عقاراً.', `<a class="btn btn-p" href="#/add">أضف إعلانك</a>`)}</div></div></section>
  <section class="sec alt"><div class="wrap"><div class="sh"><div><h2>أحدث السيارات</h2></div><div class="sh-actions">
      <button type="button" class="layout-btn" data-layout-btn="car">${ico(S.layout === 'list' ? 'grid' : 'list')}<span>${S.layout === 'list' ? 'عرض شبكي' : 'عرض شرائط'}</span></button>
      <a class="btn btn-o" href="#/cars">كل السيارات</a></div></div>
    <div class="grid ${listCls}" data-grid="car">${ca.slice(0, 4).map(card).join('') || empty('لا توجد سيارات بعد', 'كن أول من يعرض سيارة.', `<a class="btn btn-p" href="#/add">أضف إعلانك</a>`)}</div></div></section>
  <section class="sec"><div class="wrap"><div class="sh"><h2>كيف تعمل مباشر</h2></div><div class="steps">
    <div class="step">${ico('plus')}<h3>انشر إعلانك</h3><p>أضف الصور والسعر والمواصفات في دقائق، والنشر مجاني.</p></div>
    <div class="step">${ico('search')}<h3>ابحث وقارن</h3><p>فلترة بالسعر والمواصفات، وحفظ ما يعجبك في المفضلة.</p></div>
    <div class="step">${ico('chat')}<h3>تواصل مباشرة</h3><p>اتصل بالبائع أو راسله من صفحة الإعلان واتفقا بينكما.</p></div></div>
    <div class="cta" style="margin-top:40px"><div><h2>عندك شيء للبيع؟</h2><p>يصلك المشترون مباشرة على هاتفك.</p></div><a class="btn btn-h" href="#/add">${ico('plus')}أضف إعلانك الآن</a></div></div></section>`;
  let seg = 'real-estate';
  $$('[data-seg]').forEach(b => b.onclick = () => { seg = b.dataset.seg; $$('[data-seg]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#heroForm').onsubmit = e => { e.preventDefault(); S.q = $('#hq').value.trim(); location.hash = '#/' + seg; };
  $$('[data-layout-btn]').forEach(btn => btn.onclick = () => {
    S.layout = S.layout === 'list' ? 'grid' : 'list';
    try { localStorage.setItem('mubashir:layout', S.layout); } catch { }
    $$('[data-grid]').forEach(g => { closeExpand(true); g.classList.toggle('list', S.layout === 'list'); });
    $$('[data-layout-btn]').forEach(b => { b.innerHTML = `${ico(S.layout === 'list' ? 'grid' : 'list')}<span>${S.layout === 'list' ? 'عرض شبكي' : 'عرض شرائط'}</span>`; });
  });
}

const FILTERS = {
  real_estate: () => `
    <div class="f"><label>نوع العملية</label><select class="in" name="deal_type"><option value="">الكل</option>${opts(L.deal)}</select></div>
    <div class="f"><label>نوع العقار</label><select class="in" name="property_type"><option value="">الكل</option>${opts(L.prop)}</select></div>
    <div class="two"><div class="f"><label>غرف (من)</label><input class="in" type="number" min="0" name="bedrooms_min"></div><div class="f"><label>مساحة (من م²)</label><input class="in" type="number" min="0" name="area_min"></div></div>`,
  car: () => `
    <div class="f"><label>الماركة</label><select class="in" name="brand"><option value="">الكل</option>${[...new Set(S.items.car.map(c => c.brand))].map(b => `<option>${esc(b)}</option>`).join('')}</select></div>
    <div class="two"><div class="f"><label>سنة (من)</label><input class="in" type="number" name="year_min" min="1980"></div><div class="f"><label>سنة (إلى)</label><input class="in" type="number" name="year_max" min="1980"></div></div>
    <div class="two"><div class="f"><label>الحالة</label><select class="in" name="condition"><option value="">الكل</option>${opts(L.cond)}</select></div><div class="f"><label>القير</label><select class="in" name="transmission"><option value="">الكل</option>${opts(L.trans)}</select></div></div>
    <div class="f"><label>الوقود</label><select class="in" name="fuel_type"><option value="">الكل</option>${opts(L.fuel)}</select></div>`
};
function applyFilters(type, v) {
  const q = (v.q || '').toLowerCase(), n = x => (x === '' || x == null) ? null : Number(x);
  const pmin = n(v.pmin), pmax = n(v.pmax);
  let r = S.items[type].filter(i =>
    (!q || [i.title, i.location, i.brand, i.model, i.description].some(s => s && String(s).toLowerCase().includes(q))) &&
    (pmin == null || i.price >= pmin) && (pmax == null || i.price <= pmax) &&
    (!v.loc || (i.location || '').toLowerCase().includes(v.loc.toLowerCase())) &&
    (!v.deal_type || i.deal_type === v.deal_type) && (!v.property_type || i.property_type === v.property_type) &&
    (n(v.bedrooms_min) == null || (i.bedrooms || 0) >= n(v.bedrooms_min)) && (n(v.area_min) == null || (i.area_sqm || 0) >= n(v.area_min)) &&
    (!v.brand || i.brand === v.brand) && (n(v.year_min) == null || i.year >= n(v.year_min)) && (n(v.year_max) == null || i.year <= n(v.year_max)) &&
    (!v.condition || i.condition === v.condition) && (!v.transmission || i.transmission === v.transmission) && (!v.fuel_type || i.fuel_type === v.fuel_type));
  const s = v.sort || 'new';
  r.sort((a, b) => s === 'low' ? a.price - b.price : s === 'high' ? b.price - a.price : new Date(b.created_at) - new Date(a.created_at));
  return r;
}
function viewBrowse(type) {
  const T = TYPES[type];
  $('#view').innerHTML = `<div class="page"><div class="wrap"><h1>${T.label}</h1><p class="sub">${type === 'car' ? 'سيارات جديدة ومستعملة من أصحابها مباشرة' : 'شقق وفلل وأراضٍ ومحلات للبيع والإيجار'}</p>
  <div class="browse"><form class="filters" id="ff"><h3>الفلترة <button type="button" class="btn btn-s" id="rs">مسح</button></h3>
    <div class="f"><label>بحث</label><input class="in" name="q" value="${esc(S.q)}" placeholder="عنوان، ماركة، مدينة…"></div>
    <div class="f"><label>المدينة / المنطقة</label><input class="in" name="loc"></div>
    <div class="two"><div class="f"><label>السعر من</label><input class="in" type="number" min="0" name="pmin"></div><div class="f"><label>إلى</label><input class="in" type="number" min="0" name="pmax"></div></div>
    ${FILTERS[type]()}</form>
  <div><div class="bar"><button class="btn btn-o ftog" id="ft">${ico('sliders')}الفلترة</button><span class="cnt" id="cnt"></span>
    <select class="in" id="sort" aria-label="الترتيب"><option value="new">الأحدث</option><option value="low">الأرخص</option><option value="high">الأغلى</option></select></div>
    <div class="grid" id="res"></div></div></div></div></div>`;
  const ff = $('#ff');
  let shown = 12, cur = [];
  const chipsHTML = type === 'real_estate'
    ? `<div class="chips" id="chips"><button class="chip on" data-c="">الكل</button><button class="chip" data-c="sale">للبيع</button><button class="chip" data-c="rent">للإيجار</button><button class="chip" data-c="apartment">شقق</button><button class="chip" data-c="villa">فلل</button></div>`
    : `<div class="chips" id="chips"><button class="chip on" data-c="">الكل</button><button class="chip" data-c="new">جديدة</button><button class="chip" data-c="used">مستعملة</button><button class="chip" data-c="automatic">أوتوماتيك</button><button class="chip" data-c="manual">يدوي</button></div>`;
  $('#res').insertAdjacentHTML('beforebegin', chipsHTML + '<div id="moreWrap" style="text-align:center;margin-top:20px"></div>');
  const render = () => {
    const slice = cur.slice(0, shown);
    $('#res').innerHTML = slice.length ? slice.map(card).join('') : empty('لا توجد نتائج مطابقة', 'جرّب تقليل الفلاتر أو تغيير كلمات البحث.', `<button class="btn btn-o" id="rs2">مسح الفلاتر</button>`);
    if ($('#rs2')) $('#rs2').onclick = reset;
    const more = cur.length > shown;
    $('#moreWrap').innerHTML = more ? `<button class="btn btn-o" id="moreBtn">تحميل المزيد (${cur.length - shown})</button>` : '';
    if ($('#moreBtn')) $('#moreBtn').onclick = () => { shown += 12; render(); reveal($('#res')); };
    reveal($('#res'));
  };
  const run = () => {
    const v = Object.fromEntries(new FormData(ff)); v.sort = $('#sort').value; S.q = v.q || '';
    cur = applyFilters(type, v); shown = 12; $('#cnt').textContent = `${cur.length} نتيجة`;
    closeExpand(true); render();
  };
  const reset = () => { ff.reset(); S.q = ''; shown = 12; run(); };
  $$('#chips .chip').forEach(c => c.onclick = () => {
    $$('#chips .chip').forEach(x => x.classList.toggle('on', x === c));
    const key = type === 'real_estate' ? (['sale', 'rent'].includes(c.dataset.c) ? 'deal_type' : 'property_type') : (['new', 'used'].includes(c.dataset.c) ? 'condition' : 'transmission');
    const sel = ff.elements[key]; if (sel) sel.value = c.dataset.c;
    run(); scrollTo({ top: 0, behavior: 'smooth' });
  });
  ff.oninput = run; ff.onchange = run; ff.onsubmit = e => e.preventDefault(); $('#sort').onchange = run; $('#rs').onclick = reset;
  $('#ft').onclick = () => ff.classList.toggle('open'); run();
}

// ===== إضافة إعلان =====
const field = (l, n, t = 'text', x = '', c = '') => `<div class="f ${c}"><label for="a_${n}">${l}</label><input class="in" id="a_${n}" name="${n}" type="${t}" ${x}></div>`;
const sel = (l, n, o) => `<div class="f"><label for="a_${n}">${l}</label><select class="in" id="a_${n}" name="${n}">${opts(o)}</select></div>`;
async function viewAdd(edit) {
  if (!S.user) {
    $('#view').innerHTML = `<div class="page"><div class="wrap">${empty('سجّل دخولك لنشر إعلان', 'التسجيل مجاني ويستغرق دقيقة.', `<button class="btn btn-p" id="goLogin">تسجيل الدخول</button>`)}</div></div>`;
    $('#goLogin').onclick = () => openAuth('login', route); return;
  }
  let type = edit ? edit.type : 'real_estate', files = [], kept = [], item = null;
  if (edit) {
    const { data } = await sb.from(TYPES[type].table).select('*').eq('id', edit.id).single();
    if (!data || data.seller_id !== S.user.id) { $('#view').innerHTML = `<div class="page"><div class="wrap">${empty('لا يمكنك تعديل هذا الإعلان', 'الإعلان غير موجود أو ليس ملكك.', `<a class="btn btn-p" href="#/account">حسابي</a>`)}</div></div>`; return; }
    item = data; kept = [...(data.images || [])];
  }
  const dyn = () => type === 'car'
    ? field('الماركة', 'brand', 'text', 'required placeholder="تويوتا"') + field('الموديل', 'model', 'text', 'required placeholder="كورولا"') + field('سنة الصنع', 'year', 'number', 'required min="1980" max="2030"') + sel('الحالة', 'condition', L.cond) + sel('الوقود', 'fuel_type', L.fuel) + sel('القير', 'transmission', L.trans) + field('المسافة المقطوعة (كم)', 'mileage', 'number', 'min="0"') + field('اللون', 'color')
    : sel('نوع العملية', 'deal_type', L.deal) + sel('نوع العقار', 'property_type', L.prop) + field('المساحة (م²)', 'area_sqm', 'number', 'min="0"') + field('غرف النوم', 'bedrooms', 'number', 'min="0"') + field('الحمامات', 'bathrooms', 'number', 'min="0"') + field('رقم الطابق', 'floor_number', 'number');
  $('#view').innerHTML = `<div class="page"><div class="wrap"><h1>${edit ? 'تعديل الإعلان' : 'أضف إعلانك'}</h1><p class="sub">${edit ? 'عدّل البيانات ثم احفظ.' : 'النشر مجاني، ويظهر إعلانك فور الحفظ.'}</p>
  <form class="box" id="addForm"><div class="seg" style="background:var(--bg);margin-bottom:20px${edit ? ';display:none' : ''}"><button type="button" class="on" data-t="real_estate" style="color:var(--brand-d)">${ico('building')}عقار</button><button type="button" data-t="car" style="color:var(--mut)">${ico('car')}سيارة</button></div>
  <div class="fg">${field('عنوان الإعلان', 'title', 'text', 'required maxlength="90"', 'full')}<div class="fg full" id="dyn" style="padding:0">${dyn()}</div>
    ${field('السعر', 'price', 'number', 'required min="0"')}${sel('العملة', 'currency', CUR_OPTS())}${field('المدينة / المنطقة', 'location', 'text', 'required', 'full')}
    <div class="f full"><label for="a_description">الوصف</label><textarea class="in" id="a_description" name="description" maxlength="2000" placeholder="اكتب كل ما يهم المشتري…"></textarea></div>
    <div class="full"><label class="drop" for="imgs">${ico('upload')}<br><b>اضغط لإضافة صور</b><br><small>حتى 6 صور — سيُطلب منك تحديد الجزء الظاهر من كل صورة</small></label><input type="file" id="imgs" accept="image/*" multiple class="sr"><div class="prev" id="prev"></div></div>
    <div class="err full" id="addErr" role="alert"></div><button class="btn btn-p full" type="submit">${edit ? 'احفظ التعديلات' : 'انشر الإعلان'}</button></div></form></div></div>`;
  $$('[data-t]').forEach(b => b.onclick = () => { type = b.dataset.t; $$('[data-t]').forEach(x => { x.classList.toggle('on', x === b); x.style.color = x === b ? 'var(--brand-d)' : 'var(--mut)'; }); $('#dyn').innerHTML = dyn(); });
  const draw = () => { $('#prev').innerHTML = kept.map((u, i) => `<div><img src="${esc(u)}" alt=""><button type="button" data-rk="${i}" aria-label="حذف الصورة">×</button></div>`).join('') + files.map((f, i) => `<div><img src="${URL.createObjectURL(f)}" alt=""><button type="button" data-rm="${i}" aria-label="حذف الصورة">×</button></div>`).join(''); $$('[data-rk]').forEach(b => b.onclick = () => { kept.splice(+b.dataset.rk, 1); draw(); }); $$('[data-rm]').forEach(b => b.onclick = () => { files.splice(+b.dataset.rm, 1); draw(); }); };
  // عند اختيار الصور: فتح مودال القص لكل صورة ثم إضافة الناتج المعالج
  $('#imgs').onchange = async e => {
    const chosen = [...e.target.files];
    e.target.value = '';
    for (const f of chosen) {
      if (files.length + kept.length >= 6) { toast('الحد الأقصى 6 صور', true); break; }
      if (!f.type.startsWith('image/')) { toast('الملف ليس صورة', true); continue; }
      const res = await openCropModal(f);
      if (!res) continue; // المستخدم ألغى
      files.push(res.file);
      draw();
      toast(`تمت المعالجة (${Math.round(res.kb)} ك.ب)`);
    }
  };
  if (item) { $$('#addForm [name]').forEach(el => { if (item[el.name] != null) el.value = item[el.name]; }); draw(); }
  $('#addForm').onsubmit = async e => {
    e.preventDefault(); const err = $('#addErr'), btn = $('button[type=submit]', e.target); err.textContent = '';
    if (!e.target.checkValidity()) return e.target.reportValidity();
    btn.disabled = true; btn.textContent = 'جارٍ النشر…';
    try {
      const row = {}; new FormData(e.target).forEach((v, k) => { v = String(v).trim(); if (v !== '') row[k] = ['price', 'year', 'mileage', 'area_sqm', 'bedrooms', 'bathrooms', 'floor_number'].includes(k) ? Number(v) : v; });
      if (type === 'car') row.title = row.title || `${row.brand} ${row.model} ${row.year}`;
      row.images = [...kept];
      for (const [n, f] of files.entries()) {
        btn.textContent = `جارٍ رفع الصور (${n + 1}/${files.length})…`;
        const ext = f.type === 'image/webp' ? 'webp' : 'jpg';
        const path = `${S.user.id}/${uid()}.${ext}`;
        const { error } = await tmo(sb.storage.from('listing-images').upload(path, f, { contentType: f.type }), 'رفع الصور'); if (error) throw error;
        row.images.push(sb.storage.from('listing-images').getPublicUrl(path).data.publicUrl);
      }
      btn.textContent = 'جارٍ حفظ الإعلان…';
      if (edit) {
        for (const el of e.target.elements) if (el.name && !(el.name in row)) row[el.name] = null;
        const { error } = await tmo(sb.from(TYPES[type].table).update(row).eq('id', edit.id), 'حفظ الإعلان'); if (error) throw error;
        toast('تم حفظ التعديلات');
        celebrate({ title: 'تم الحفظ ✅', msg: 'تم تحديث إعلانك بنجاح.', href: `detail.html?type=${type}&id=${edit.id}`, cta: 'عرض الإعلان' });
        return;
      }
      const { data, error } = await tmo(sb.from(TYPES[type].table).insert(row).select('id').single(), 'حفظ الإعلان'); if (error) throw error;
      try { sessionStorage.setItem('mubashir:justPublished', data.id); } catch { }
      celebrate({ href: `detail.html?type=${type}&id=${data.id}` });
      setTimeout(() => { if ($('#celebrate') && $('#celebrate').classList.contains('open')) location.href = `detail.html?type=${type}&id=${data.id}`; }, 3500);
    } catch (x) { console.error('publish failed', x); err.textContent = errMsg(x); btn.disabled = false; btn.textContent = edit ? 'احفظ التعديلات' : 'انشر الإعلان'; }
  };
}
const CUR_OPTS = () => Object.fromEntries(Object.entries(CUR).map(([k, v]) => [k, `${v} (${k})`]));

// ===== حسابي =====
async function viewAccount() {
  if (!S.user) return viewAdd();
  let tab = 'mine';
  const tabs = () => `<div class="tabs"><button data-tab="mine" class="${tab === 'mine' ? 'on' : ''}">${ico('building')}إعلاناتي</button><button data-tab="favs" class="${tab === 'favs' ? 'on' : ''}">${ico('heart')}المفضلة</button><button data-tab="inbox" class="${tab === 'inbox' ? 'on' : ''}">${ico('msg')}الرسائل${S.unread ? ` <span class="bdg">${S.unread}</span>` : ''}</button><button data-tab="profile" class="${tab === 'profile' ? 'on' : ''}">${ico('user')}الملف الشخصي</button></div>`;
  const draw = async () => {
    $('#view').innerHTML = `<div class="page"><div class="wrap"><h1>حسابي</h1><p class="sub">${esc(S.user.user_metadata?.full_name || S.user.email)}</p>${tabs()}<div id="tb">${skeleton(1)}</div></div></div>`;
    $$('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
    const tb = $('#tb');
    try {
      if (tab === 'mine') {
        const all = (await Promise.all(Object.keys(TYPES).map(async t => (await sb.from(TYPES[t].table).select('*').eq('seller_id', S.user.id).order('created_at', { ascending: false })).data?.map(r => ({ ...r, type: t })) || []))).flat();
        tb.innerHTML = all.length ? all.map(it => `<div class="li">${it.images?.[0] ? `<img src="${esc(it.images[0])}" alt="">` : `<div class="ph"></div>`}
          <div class="t"><b>${esc(it.title)}</b><small>${price(it)} · ${TYPES[it.type].one} · ${ico('eye')} ${it.views} مشاهدة · ${it.status === 'available' ? 'منشور' : 'مغلق'}</small></div>
          <a class="btn btn-o btn-s" href="detail.html?type=${it.type}&id=${it.id}">عرض</a>
          <a class="btn btn-o btn-s" href="#/edit/${it.type}/${it.id}">تعديل</a>
          <button class="btn btn-o btn-s" data-st="${it.type}:${it.id}:${it.status === 'available' ? (it.type === 'car' || it.deal_type === 'sale' ? 'sold' : 'rented') : 'available'}">${it.status === 'available' ? 'تم البيع / الإيجار' : 'إعادة النشر'}</button>
          <button class="btn btn-d btn-s" data-del="${it.type}:${it.id}" aria-label="حذف">${ico('trash')}</button></div>`).join('') : empty('لم تنشر إعلانات بعد', 'أضف أول إعلان لك الآن.', `<a class="btn btn-p" href="#/add">أضف إعلانك</a>`);
        $$('[data-st]').forEach(b => b.onclick = async () => { const [t, id, s] = b.dataset.st.split(':'); const { error } = await sb.from(TYPES[t].table).update({ status: s }).eq('id', id); error ? toast(errMsg(error), true) : (toast('تم التحديث'), draw()); });
        $$('[data-del]').forEach(b => b.onclick = async () => { if (!confirm('حذف هذا الإعلان نهائياً؟')) return; const [t, id] = b.dataset.del.split(':'); const { error } = await sb.from(TYPES[t].table).delete().eq('id', id); error ? toast(errMsg(error), true) : (toast('تم الحذف'), draw()); });
      } else if (tab === 'favs') {
        const all = [...S.favs].map(k => { const [t, id] = k.split(':'); return (S.items[t] || []).find(i => String(i.id) === id); }).filter(Boolean);
        tb.innerHTML = `<div class="grid">${all.map(card).join('') || empty('لا توجد عناصر في المفضلة', 'اضغط على القلب في أي إعلان لحفظه هنا.')}</div>`;
        reveal(tb);
      } else if (tab === 'profile') {
        const { data: pr } = await sb.from('profiles').select('full_name,phone').eq('id', S.user.id).single();
        tb.innerHTML = `<form class="box" id="pf" style="margin-bottom:16px"><div class="fg"><div class="f"><label for="pn">الاسم الكامل</label><input class="in" id="pn" required value="${esc(pr?.full_name)}"></div><div class="f"><label for="pp">رقم الهاتف</label><input class="in" id="pp" dir="ltr" required value="${esc(pr?.phone)}"></div><div class="f full"><label>البريد الإلكتروني</label><input class="in" dir="ltr" value="${esc(S.user.email)}" disabled></div><button class="btn btn-p full" type="submit">حفظ البيانات</button></div></form>
          <form class="box" id="pwf"><div class="fg"><div class="f"><label for="np">كلمة مرور جديدة</label><input class="in" id="np" type="password" minlength="6" required dir="ltr" autocomplete="new-password"></div><div class="f" style="align-self:end"><button class="btn btn-o" type="submit">تغيير كلمة المرور</button></div></div></form>`;
        $('#pf').onsubmit = async e => { e.preventDefault(); const full_name = $('#pn').value.trim(), phone = $('#pp').value.trim(); const { error } = await sb.from('profiles').update({ full_name, phone }).eq('id', S.user.id); if (error) return toast(errMsg(error), true); await sb.auth.updateUser({ data: { full_name, phone } }); toast('تم حفظ بياناتك'); };
        $('#pwf').onsubmit = async e => { e.preventDefault(); const { error } = await sb.auth.updateUser({ password: $('#np').value }); if (error) return toast(errMsg(error), true); $('#np').value = ''; toast('تم تغيير كلمة المرور'); };
      } else {
        const { data } = await sb.from('messages').select('*, sender:profiles!sender_id(full_name,phone)').eq('receiver_id', S.user.id).order('created_at', { ascending: false });
        const list = data || [];
        tb.innerHTML = list.map(m => `<div class="msg ${m.read ? '' : 'new'}"><header><b>${esc(m.sender?.full_name || 'مستخدم')} — ${esc(m.subject)}</b><small>${when(m.created_at)}</small></header><p>${esc(m.content)}</p>
          ${m.sender?.phone ? `<div class="row" style="margin-top:10px"><a class="btn btn-o btn-s" href="tel:${esc(m.sender.phone)}">${ico('phone')}اتصال</a><a class="btn btn-o btn-s" target="_blank" rel="noopener" href="https://wa.me/${esc(m.sender.phone.replace(/\D/g, ''))}">${ico('chat')}واتساب</a></div>` : ''}
          <form class="rp" data-r="${m.id}" style="display:grid;gap:8px;margin-top:10px"><label class="sr" for="r${m.id}">ردّك</label><textarea class="in" id="r${m.id}" required maxlength="2000" placeholder="اكتب ردّك…" style="min-height:70px"></textarea><button class="btn btn-h btn-s" style="justify-self:start" type="submit">${ico('msg')}إرسال الرد</button></form></div>`).join('') || empty('لا توجد رسائل', 'ستظهر هنا رسائل المشترين المهتمين بإعلاناتك.');
        $$('.rp').forEach(f => f.onsubmit = async e => {
          e.preventDefault(); const m = list.find(x => x.id === f.dataset.r), ta = $('textarea', f);
          const { error } = await sb.from('messages').insert({ receiver_id: m.sender_id, item_type: m.item_type, item_id: m.item_id, subject: m.subject.startsWith('رد: ') ? m.subject : 'رد: ' + m.subject, content: ta.value.trim() });
          if (error) return toast(errMsg(error), true); ta.value = ''; toast('تم إرسال ردّك');
        });
        const ids = list.filter(m => !m.read).map(m => m.id);
        if (ids.length) { await sb.from('messages').update({ read: true }).in('id', ids); S.unread = 0; $$('.bdg').forEach(x => x.remove()); }
      }
    } catch (x) { tb.innerHTML = empty('تعذّر التحميل', errMsg(x)); }
  };
  draw();
}

// ===== الراوتر =====
function route() {
  if (!IS_HOME) return;
  const h = (location.hash || '#/').replace('#/', ''); markNav(); scrollTo(0, 0);
  closeExpand(true);
  const done = () => h === 'real-estate' ? viewBrowse('real_estate') : h === 'cars' ? viewBrowse('car') : h === 'add' ? viewAdd() : h.startsWith('edit/') ? viewAdd({ type: h.split('/')[1] === 'car' ? 'car' : 'real_estate', id: h.split('/')[2] }) : h === 'account' ? viewAccount() : viewHome();
  done(); initUI(); reveal();
}

// ===== صفحة التفاصيل =====
async function viewDetail() {
  const p = new URLSearchParams(location.search), type = p.get('type') === 'car' ? 'car' : 'real_estate', id = p.get('id'), T = TYPES[type];
  const root = $('#view'); root.innerHTML = `<div class="page"><div class="wrap">${skeleton(1)}</div></div>`;
  let it;
  try {
    if (DEMO) it = DEMO_ITEMS.find(i => i.id === id) || DEMO_ITEMS.find(i => i.type === type);
    else { const { data, error } = await sb.from(T.table).select('*').eq('id', id).single(); if (error) throw error; it = { ...data, type }; sb.rpc('increment_views', { p_type: type, p_id: id }); }
  } catch { it = null; }
  if (!it) { root.innerHTML = `<div class="page"><div class="wrap">${empty('الإعلان غير موجود', 'ربما تم حذفه أو بيعه.', `<a class="btn btn-p" href="index.html#/${type === 'car' ? 'cars' : 'real-estate'}">العودة للتصفح</a>`)}</div></div>`; return; }
  document.title = `${it.title} - مباشر`;
  const imgs = it.images || [], k = type + ':' + it.id;
  const rows = type === 'car'
    ? [['car', 'الماركة', it.brand], ['car', 'الموديل', it.model], ['cal', 'سنة الصنع', it.year], ['gauge', 'المسافة', it.mileage != null ? fmt(it.mileage) + ' كم' : null], ['fuel', 'الوقود', L.fuel[it.fuel_type]], ['gear', 'القير', L.trans[it.transmission]], ['shield', 'الحالة', L.cond[it.condition]], ['image', 'اللون', it.color]]
    : [['building', 'النوع', L.prop[it.property_type]], ['shield', 'العملية', L.deal[it.deal_type]], ['area', 'المساحة', it.area_sqm && it.area_sqm + ' م²'], ['bed', 'غرف النوم', it.bedrooms], ['bath', 'الحمامات', it.bathrooms], ['building', 'الطابق', it.floor_number]];
  const isOwner = S.user && it.seller_id === S.user.id;
  root.innerHTML = `<div class="page"><div class="wrap">
  <div class="crumb"><a href="index.html#/">الرئيسية</a>${ico('arrowL')}<a href="index.html#/${type === 'car' ? 'cars' : 'real-estate'}">${T.label}</a>${ico('arrowL')}<span>${esc(it.title)}</span></div>
  <div class="dg"><div>
    <div class="gal"><div class="main" id="gm">${imgs[0] ? `<img src="${esc(imgs[0])}" alt="${esc(it.title)}">` : ico(T.icon, 'big')}</div>
      ${imgs.length > 1 ? `<div class="thumbs">${imgs.map((u, i) => `<button class="${i ? '' : 'on'}" data-i="${i}" aria-label="صورة ${i + 1}"><img src="${esc(u)}" alt=""></button>`).join('')}</div>` : ''}</div>
    <div class="panel" style="margin-top:16px"><h2>التفاصيل</h2><div class="sg">${rows.filter(r => r[2] != null && r[2] !== '').map(([i, l, v]) => `<div>${ico(i)}<span><small>${l}</small><b>${esc(v)}</b></span></div>`).join('')}</div></div>
    ${it.description ? `<div class="panel"><h2>الوصف</h2><p>${esc(it.description).replace(/\n/g, '<br>')}</p></div>` : ''}</div>
  <aside><div class="panel"><div class="big">${price(it)}</div><h1 style="font-size:1.3rem;margin:6px 0">${esc(it.title)}</h1>
    <div class="loc">${ico('pin')}${esc(it.location)}</div><small style="color:var(--mut)">نُشر في ${when(it.created_at)} · ${it.views || 0} مشاهدة</small>
    <div class="row" style="margin-top:16px"><button class="btn btn-o" data-fav="${k}" id="dfav" aria-pressed="${S.favs.has(k)}">${ico('heart')}<span>المفضلة</span></button><button class="btn btn-o" id="shr">${ico('share')}مشاركة</button></div></div>
    <div class="panel" id="seller"><h2>التواصل مع البائع</h2>${isOwner ? `<p style="margin-bottom:12px">هذا إعلانك.</p><div class="row"><a class="btn btn-p" href="index.html#/edit/${type}/${it.id}">تعديل الإعلان</a><a class="btn btn-o" href="index.html#/account">حسابي</a></div>` : `<p style="color:var(--mut);margin-bottom:12px">سجّل دخولك لتظهر لك وسائل التواصل مع البائع.</p><button class="btn btn-p btn-w" id="showC">${ico('phone')}إظهار وسائل التواصل</button>`}</div></aside></div></div></div>`;
  $$('[data-i]').forEach(b => b.onclick = () => { $('#gm').innerHTML = `<img src="${esc(imgs[b.dataset.i])}" alt="">`; $$('[data-i]').forEach(x => x.classList.toggle('on', x === b)); });
  $('#dfav').classList.toggle('on', S.favs.has(k));
  $('#shr').onclick = async () => { try { if (navigator.share) await navigator.share({ title: it.title, url: location.href }); else { await navigator.clipboard.writeText(location.href); toast('تم نسخ الرابط'); } } catch { } };
  initUI(); reveal();
  if (isOwner) return;
  $('#showC').onclick = () => requireAuth(async () => {
    let s = { full_name: 'البائع', phone: '0000000000' };
    if (!DEMO) { const r = await sb.from('profiles').select('full_name,phone').eq('id', it.seller_id).single(); if (r.error) return toast(errMsg(r.error), true); s = r.data; }
    const ph = (s.phone || '').trim();
    $('#seller').innerHTML = `<h2>${esc(s.full_name || 'البائع')}</h2>
      ${ph ? `<div class="row"><a class="btn btn-p" href="tel:${esc(ph)}">${ico('phone')}اتصال</a><a class="btn btn-o" target="_blank" rel="noopener" href="https://wa.me/${esc(ph.replace(/\D/g, ''))}?text=${encodeURIComponent('مرحباً، بخصوص إعلانك في مباشر: ' + it.title)}">${ico('chat')}واتساب</a></div>` : ''}
      <form id="mf" style="margin-top:14px;display:grid;gap:10px"><label class="lb" for="mt">أو أرسل رسالة داخل المنصة</label><textarea class="in" id="mt" required maxlength="2000" placeholder="مرحباً، هل الإعلان ما زال متاحاً؟"></textarea><button class="btn btn-h btn-w" type="submit">${ico('msg')}إرسال الرسالة</button></form>`;
    $('#mf').onsubmit = async e => {
      e.preventDefault(); if (DEMO) return toast('الإرسال يحتاج ربط Supabase', true);
      const { error } = await sb.from('messages').insert({ receiver_id: it.seller_id, item_type: type, item_id: it.id, subject: it.title, content: $('#mt').value.trim() });
      if (error) return toast(errMsg(error), true); $('#mt').value = ''; toast('تم إرسال رسالتك للبائع');
    };
  });
}

// ===== التشغيل =====
(async function init() {
  chrome();
  const refresh = async () => {
    S.user = DEMO ? null : (await sb.auth.getSession()).data.session?.user || null;
    await loadFavs(); S.unread = 0;
    if (S.user) { const { count } = await sb.from('messages').select('id', { count: 'exact', head: true }).eq('receiver_id', S.user.id).eq('read', false); S.unread = count || 0; }
    chrome();
  };
  if (!DEMO) {
    await refresh();
    sb.auth.onAuthStateChange((ev, session) => {
      if (ev !== 'SIGNED_IN' && ev !== 'SIGNED_OUT') return;
      if ((session?.user?.id || null) === (S.user?.id || null)) return;
      setTimeout(async () => { await refresh(); IS_HOME ? route() : viewDetail(); }, 0);
    });
  }
  if (IS_HOME) {
    $('#view').innerHTML = `<div class="page"><div class="wrap"><div class="grid">${skeleton(4)}</div></div></div>`;
    try { await loadAll(); } catch (x) { $('#view').innerHTML = `<div class="page"><div class="wrap">${empty('تعذّر تحميل الإعلانات', errMsg(x), `<button class="btn btn-p" onclick="location.reload()">إعادة المحاولة</button>`)}</div></div>`; return; }
    addEventListener('hashchange', route); route();
  } else { try { await loadAll(); } catch { } viewDetail(); }

  try {
    const id = sessionStorage.getItem('mubashir:justPublished');
    if (id && IS_HOME) {
      sessionStorage.removeItem('mubashir:justPublished');
      ribbon('تم نشر إعلانك بنجاح 🎉', '#/account');
    }
  } catch { }

  initUI(); reveal();

  document.addEventListener('pointermove', e => {
    const b = e.target.closest('.btn'); if (!b) return;
    const r = b.getBoundingClientRect();
    b.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    b.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  }, { passive: true });
})();