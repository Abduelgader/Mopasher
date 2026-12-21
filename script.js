/* مباشر — script.js (مشترك بين index.html و detail.html) */

// ===== الإعدادات =====
const TURNSTILE_SITE_KEY = '0x4AAAAAAG5SNN6olqGhkaJ_'; // ضع هنا Site Key العام من Cloudflare Turnstile بعد إنشائه
const CFG = { url: 'https://avguvxgqinlpedgrqdlo.supabase.co', key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2Z3V2eGdxaW5scGVkZ3JxZGxvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1MzEwNjQsImV4cCI6MjExMzEwNzA2NH0.zixMBWC71Q-E6exkSwIn3dl_UPUCh81JkNb8zsGd8xQ' };
const sb = (window.supabase && !CFG.key.startsWith('PASTE')) ? window.supabase.createClient(CFG.url, CFG.key, { auth: { persistSession: true, autoRefreshToken: true, lock: (name, timeout, fn) => fn() } }) : null;
const DEMO = !sb;

// ===== أدوات =====
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const IC = {
  home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22v-8h6v8"/>',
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
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.7 9a1 1 0 0 1-.6 0C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.500-1.200 6.200-2.700a1.200 1.200 0 0 1 1.500 0C14.500 3.800 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  cmp: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M8 13h8M8 17h5"/>',
  warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4M12 17h.01"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  eyeoff: '<path d="M9.9 4.2A10 10 0 0 1 12 4c7 0 10 8 10 8a13 13 0 0 1-1.7 2.7M6.6 6.6A13 13 0 0 0 2 12s3 8 10 8a10 10 0 0 0 5.4-1.6M2 2l20 20"/><path d="M14.1 14.1a3 3 0 1 1-4.2-4.2"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',
  dash: '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>'
};
const ico = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const TYPES = { real_estate: { table: 'real_estates', publicTable: 'real_estates_public', label: 'عقارات', one: 'عقار', icon: 'building' }, car: { table: 'cars', publicTable: 'cars_public', label: 'سيارات', one: 'سيارة', icon: 'car' } };
const CUR = { SDG: 'ج.س', SAR: 'ر.س', QAR: 'ر.ق', AED: 'د.إ', EGP: 'ج.م', USD: '$' };
const L = {
  deal: { sale: 'للبيع', rent: 'للإيجار' }, prop: { apartment: 'شقة', villa: 'فيلا', land: 'أرض', commercial: 'تجاري' },
  fuel: { gasoline: 'بنزين', diesel: 'ديزل', electric: 'كهرباء', hybrid: 'هجين' }, trans: { automatic: 'أوتوماتيك', manual: 'يدوي' }, cond: { new: 'جديدة', used: 'مستعملة' }
};
const fmt = n => Number(n).toLocaleString('en-US');
const price = it => `<bdi class="price-value" dir="ltr">${fmt(it.price)}<span class="price-cur">${esc(typeof SET !== 'undefined' && SET.lang === 'en' ? (it.currency || '') : (CUR[it.currency] || ''))}</span></bdi>`;
const when = d => new Date(d).toLocaleDateString(typeof SET !== 'undefined' && SET.lang === 'en' ? 'en-GB' : 'ar', { day: 'numeric', month: 'long', year: 'numeric' });
const opts = (o, sel = '') => Object.entries(o).map(([k, v]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${v}</option>`).join('');

// ===== v29: settings (inside account) + Arabic/English + dark mode =====
const SET_KEY = 'mubashir:settings';
const SET_DEF = { lang: 'ar', theme: 'system', font: 'm', motion: false, notif: true };
let SET = { ...SET_DEF };
try { SET = { ...SET_DEF, ...(JSON.parse(localStorage.getItem(SET_KEY) || '{}') || {}) }; } catch { }
const saveSet = () => { try { localStorage.setItem(SET_KEY, JSON.stringify(SET)); } catch { } };
const EN = {"أذونات التطبيق": "App permissions", "حالة إذن الإشعارات والكاميرا، وتقدر تطلبها مرة تانية لو رفضتها قبل كده.": "Notification and camera permission status; you can request them again if you denied them before.", "مسموح": "Allowed", "غير مسموح": "Not allowed", "اطلب الإذن": "Request permission", "إعدادات التطبيق": "App settings", "إذن الكاميرا": "Camera permission", "لالتقاط صور الإعلان مباشرة.": "To take listing photos directly.", "لتنبيهات الإعلانات والرسائل والدعم.": "For listing, message and support alerts.", "التقط صورة بالكاميرا": "Take a photo with the camera", "اختر من المعرض": "Choose from gallery", "تنبيه عند إعلانات ورسائل جديدة وتحديثات الدعم الفني.": "Alerts for new listings, new messages and support updates.", "رسالة جديدة في مباشر": "New message on Mopasher", "عندك رسائل جديدة لم تقرأها بعد": "You have unread messages", "تحديث من الدعم الفني": "Support update", "تغيّرت حالة رسالة الدعم الفني بتاعتك": "Your support message status changed", "إعلانات جديدة في مباشر": "New listings on Mopasher", "{} إعلان جديد ظهر في المنصة": "{} new listings on the platform", "({} موثّق)": "({} verified)", "(اختياري)": "(optional)", "(محذوف)": "(deleted)", "+{} خلال 7 أيام": "+{} in the last 7 days", ". تأكد أن المزود مفعّل في Supabase.": ". Make sure the provider is enabled in Supabase.", ". طلب الحذف يخفي إعلاناتك ويوقف الحساب فوراً، ويُحذف نهائياً بعد 3 أيام. لو سجلت دخولاً قبل انتهاء الـ3 أيام يتلغي الحذف ويرجع حسابك وإعلاناتك. قد تبقى سجلات محدودة للبلاغات والتدقيق والنسخ الاحتياطية لفترة حماية ثم تُحذف أو تُجهّل.": ". A deletion request hides your listings and suspends your account immediately; permanent deletion happens after 3 days. Signing in before the 3 days end cancels the deletion and restores your account and listings. Limited records may be kept for reports, auditing and backups for a protection period, then deleted or anonymized.", "1. ما هو مباشر؟": "1. What is Mopasher?", "10. الاحتفاظ بالبيانات وحذف الحساب": "10. Data retention and account deletion", "11. حقوقك": "11. Your rights", "12. تعديل السياسة والقانون الحاكم": "12. Policy changes and governing law", "13. التواصل": "13. Contact", "2. مسؤولية المستخدم": "2. User responsibility", "3. الممنوعات": "3. Prohibited conduct", "4. دور المنصة وحدود مسؤوليتها": "4. The platform's role and limits of liability", "5. واجب المشتري والمستأجر": "5. Buyer and tenant responsibilities", "6. الإشراف والحظر": "6. Moderation and bans", "7. الخصوصية: البيانات التي نجمعها": "7. Privacy: data we collect", "8 أحرف على الأقل، واكتبها مرتين للتأكد منها.": "At least 8 characters; enter it twice to confirm.", "8. كيف نستخدم البيانات ونشاركها": "8. How we use and share data", "9. مقدمو الخدمة وملفات تعريف الارتباط": "9. Service providers and cookies", "Language / اللغة": "Language / اللغة", "{} - مباشر": "{} - Mopasher", "{} · إجمالي بلاغات الإعلان: {}": "{} · Total reports on this listing: {}", "{} · سيختفي خلال يوم": "{} · Will disappear within a day", "{} إعلان": "{} listings", "{} إعلان رفع مستند ملكية وينتظر مراجعتك": "{} listings have uploaded an ownership document and are awaiting your review", "{} إعلان محفوظ عندك": "{} saved listings", "{} استغرق وقتاً طويلاً. تحقق من الاتصال، ومن أنك شغّلت ملف SQL كاملاً في Supabase.": "{} took too long. Check your connection and make sure you ran the full SQL file in Supabase.", "{} بلاغ": "{} reports", "{} بلاغ مفتوح": "{} open reports", "{} حمام": "{} bathrooms", "{} خلال 7 أيام": "{} in the last 7 days", "{} غرف": "{} bedrooms", "{} قيد المعالجة": "{} pending", "{} ك.ب": "{} KB", "{} كم": "{} km", "{} م²": "{} m²", "{} محادثة": "{} conversations", "{} مستخدم": "{} users", "{} مستند بانتظار المراجعة": "{} documents awaiting review", "{} مشاهدة": "{} views", "{} مشاهدة ·": "{} views ·", "{} من 3": "{} of 3", "{} من 3 · الخانات الخضراء تعني الأفضل في تلك الخاصية": "{} of 3 · Green cells mark the best value for that feature", "{} نتيجة": "{} results", "{} نجوم": "{} stars", "{} — داخلية، لا تظهر لأحد غيرك": "{} — internal, shown to no one but you", "{}، والتواصل مع البائع متوقف.": "{}, and contacting the seller is disabled.", "© {} مباشر. المنصة تربط البائع بالمشتري، والاتفاق والدفع يتمان بينهما مباشرة.": "© {} Mopasher. The platform connects sellers with buyers; agreements and payments happen directly between them.", "· {} ·": "· {} ·", "· حُذف فعلياً من Storage: {} ملف": "· Actually deleted from Storage: {} files", "آخر 30 يوماً": "Last 30 days", "آخر أحداث التدقيق": "Latest audit events", "آخر دخول": "Last sign-in", "أحدث 100 حدث": "Latest 100 events", "أحدث السيارات": "Latest cars", "أحدث العقارات": "Latest properties", "أرسل رابط الاستعادة": "Send recovery link", "أرسلت رسائل كثيرة في وقت قصير، انتظر قليلاً ثم حاول مرة أخرى": "You've sent many messages in a short time. Wait a little, then try again.", "أرض": "Land", "أضف أول إعلان لك الآن.": "Add your first listing now.", "أضف إعلاناً": "Add a listing", "أضف إعلاناً آخر على الأقل لتظهر المقارنة بشكل أوضح.": "Add at least one more listing to make the comparison clearer.", "أضف إعلانك": "Add your listing", "أضف إعلانك الآن": "Add your listing now", "أضف الصور والسعر والمواصفات في دقائق، والنشر مجاني.": "Add photos, price and specs in minutes — posting is free.", "أضف للمقارنة": "Add to compare", "أقسام حسابي": "Account sections", "أكثر المدن إعلانات": "Cities with the most listings", "أكمل التحقق من أنك لست روبوتاً أولاً": "Complete the human verification first", "أكمل الحقول المطلوبة بشكل صحيح": "Fill in the required fields correctly", "أنت:": "You:", "أنشئ حساباً": "Create an account", "أنشئ حسابك وتواصل مع المالك مباشرة": "Create your account and contact owners directly", "أهلاً بعودتك": "Welcome back", "أهلاً بعودتك إلى مباشر": "Welcome back to Mopasher", "أو": "Or", "أو أرسل رسالة داخل المنصة": "Or send a message within the platform", "أو بالبريد الإلكتروني": "Or with email", "أوافق على سياسة الاستخدام والخصوصية": "I agree to the Terms of Use and Privacy Policy", "أوتوماتيك": "Automatic", "أوكي": "OK", "أُزيل من المفضلة": "Removed from favorites", "أُضيف إلى المفضلة": "Added to favorites", "إجراء": "Action", "إجراءات": "Actions", "إجمالي الإعلانات": "Total listings", "إجمالي المشاهدات": "Total views", "إحدى صور الإعلان غير صالحة، ارفع الصور من داخل الموقع": "One of the listing images is invalid. Upload images from within the site.", "إخفاء": "Hide", "إخفاء كلمة المرور": "Hide password", "إخفاء/إظهار إعلان": "Hide/show listing", "إذا كان هذا البريد مسجلاً في مباشر، أرسلنا إليه رابطاً آمناً لتعيين كلمة مرور جديدة. افتح الرسالة واضغط الرابط، وإذا لم تجدها راجع مجلد Spam.": "If this email is registered with Mopasher, we've sent it a secure link to set a new password. Open the message and tap the link; if you can't find it, check your Spam folder.", "إرسال": "Send", "إرسال البلاغ": "Send report", "إرسال التنبيه": "Send alert", "إرسال الرسالة": "Send message", "إرسال تنبيه": "Send an alert", "إرسال تنبيه إلى {}": "Send alert to {}", "إرسال للدعم الفني": "Send to support", "إزالة": "Remove", "إزالة المستند": "Remove document", "إزالة فلتر {}": "Remove filter {}", "إزالة من المقارنة": "Remove from comparison", "إظهار": "Show", "إظهار كلمة المرور": "Show password", "إظهار وسائل التواصل": "Show contact details", "إعادة المحاولة": "Try again", "إعادة النشر": "Repost", "إعادة تعيين الإعدادات": "Reset settings", "إعدادات": "Settings", "إعلان": "Listing", "إعلان متاح": "Active listings", "إعلان مخفي": "Hidden listings", "إعلان مكرر": "Duplicate listing", "إعلانات": "Listings", "إعلانات جديدة": "New listings", "إعلانات موثّقة": "Verified listings", "إعلانات وصور محفوظة لتسريع الفتح. الحد في التطبيق 100 ميجا.": "Listings and images saved for faster opening. App limit is 100 MB.", "إعلانات ومستخدمون جدد": "New listings and users", "إعلانات: {} ×": "Listings: {} ×", "إعلاناتك مخفية والحساب موقوف. الحذف النهائي بعد 3 أيام من الطلب{}، وتسجيل الدخول قبلها يلغي الحذف.": "Your listings are hidden and your account is suspended. Permanent deletion happens 3 days after the request{}; signing in before then cancels the deletion.", "إعلاناته": "Their listings", "إعلاناتي": "My listings", "إغلاق": "Close", "إغلاق السياسة": "Close policy", "إغلاق الفلاتر": "Close filters", "إكمال بعد حذف Auth": "Complete after deleting Auth user", "إلغاء": "Cancel", "إلغاء التوثيق": "Remove verification", "إلغاء طلب الحذف واستعادة الحساب": "Cancel deletion request and restore account", "إلغاء طلب الحذف واستعادة الحساب وإعلاناتك التي أُخفيت بسبب الطلب؟": "Cancel the deletion request and restore your account and the listings hidden because of it?", "إلغاء طلب الحذف واستعادة الحساب وإعلاناته التي أُخفيت بسبب الطلب؟": "Cancel the deletion request and restore the account and the listings hidden because of it?", "إلغاء طلب حذف حساب": "Cancel account deletion request", "إلغاء واستعادة": "Cancel and restore", "إلى": "To", "إنشاء إعلان": "Create listing", "إنشاء الحساب": "Create account", "إنشاء حساب": "Create an account", "إنشاء ملاحظة إدارة": "Create admin note", "إيقاف الحساب": "Suspend account", "إيقاف/تفعيل مستخدم": "Suspend/activate user", "ابحث": "Search", "ابحث بالعنوان أو المدينة…": "Search by title or city…", "ابحث في المحادثات": "Search conversations", "ابحث في المحادثات…": "Search conversations…", "ابحث وقارن": "Search and compare", "ابحث، فلتر، وقارن براحتك": "Search, filter and compare at your own pace", "ابدأ بالمستندات والبلاغات، وبعدها راجع الإعلانات المخفية أو الناقصة الصور.": "Start with documents and reports, then review hidden listings or listings missing photos.", "اتصال": "Call", "اتصل بالبائع أو راسله من صفحة الإعلان واتفقا بينكما.": "Call or message the seller from the listing page and agree between yourselves.", "احتيال أو نصب": "Fraud or scam", "احفظ التعديلات": "Save changes", "اختر إعلاناً آخر على الأقل": "Choose at least one more listing", "اختر سبب البلاغ": "Choose a reason for the report", "اختر لغة الواجهة. بيانات الإعلانات تبقى كما كتبها أصحابها.": "Choose the interface language. Listing content stays as written by its owner.", "اختر مفتاح الدولة ثم اكتب الرقم بدون الصفر الأول.": "Choose the country code, then enter the number without the leading zero.", "اخترت {} نجمة": "You chose {} star", "اخترت {} نجوم": "You chose {} stars", "ارفع مستند الملكية": "Upload ownership document", "استعادة كلمة المرور": "Reset password", "استغرق وقتاً طويلاً. تحقق من الاتصال، ومن أنك شغّلت ملف SQL كاملاً في Supabase.": "took too long. Check your connection and make sure you ran the full SQL file in Supabase.", "اسحب الصورة لتحريكها — الإطار ثابت": "Drag the image to move it — the frame stays fixed", "اسمح بالنوافذ المنبثقة لهذا الموقع ثم حاول مرة أخرى": "Allow pop-ups for this site, then try again", "اسمك الكامل": "Your full name", "اشرح المشكلة أو ما تريد قوله بالتفصيل…": "Describe the problem or what you'd like to say in detail…", "اضغط على أيقونة المقارنة في بطاقة أي إعلان لإضافته (حتى 3 إعلانات من نفس النوع).": "Tap the compare icon on any listing card to add it (up to 3 listings of the same type).", "اضغط على القلب في أي إعلان لحفظه هنا.": "Tap the heart on any listing to save it here.", "اضغط على النجوم لاختيار تقييمك": "Tap the stars to choose your rating", "اضغط لإضافة صور": "Tap to add photos", "اعرض عقارك أو سيارتك، أو تصفّح العروض وتواصل مع صاحبها مباشرة. بلا عمولات ولا انتظار.": "List your property or car, or browse offers and contact the owner directly. No commissions, no waiting.", "افتح البلاغات": "Open reports", "اكتب «حذف حسابي» للتأكيد": "Type “delete my account” to confirm", "اكتب التنبيه…": "Write the alert…", "اكتب رسالة": "Write a message", "اكتب رسالة…": "Write a message…", "اكتب رسالتك من 3 إلى 2000 حرف.": "Write a message between 3 and 2000 characters.", "اكتب عنواناً واضحاً من 3 إلى 120 حرفاً.": "Write a clear subject between 3 and 120 characters.", "اكتب كل ما يهم المشتري…": "Write everything a buyer would care about…", "اكتب كلمة المرور الحالية الصحيحة": "Enter your correct current password", "اكتب كلمة المرور مرتين للتأكد منها، 8 أحرف على الأقل.": "Enter the password twice to confirm it, at least 8 characters.", "اكتب كلمة مرور جديدة لحسابك في مباشر": "Set a new password for your Mopasher account", "اكتب نصاً أولاً": "Write something first", "اكتمال حذف حساب": "Account deletion completed", "اكتمل تنظيف المنتهي والصور": "Cleanup of expired listings and images complete", "الأحدث": "Latest", "الأرخص": "Cheapest", "الأسفل": "Bottom", "الأعلى": "Top", "الأعلى تقييماً": "Top rated", "الأغلى": "Most expensive", "الأقل": "Lowest", "الأكثر مشاهدة": "Most viewed", "الإبلاغ عن الإعلان": "Report this listing", "الإرسال يحتاج ربط Supabase": "Sending requires a Supabase connection", "الإشعارات": "Notifications", "الإعدادات": "Settings", "الإعلان": "Listing", "الإعلان غير موجود": "Listing not found", "الإعلان غير موجود أو ليس ملكك.": "This listing doesn't exist or isn't yours.", "الإعلان محذوف": "Listing deleted", "الإعلانات": "Listings", "الإنجليزية": "English", "الاسم": "Name", "الاسم الكامل": "Full name", "البائع": "Seller", "البريد": "Email", "البريد الإلكتروني": "Email", "البريد الإلكتروني أو كلمة المرور غير صحيحة": "Incorrect email or password", "البلاغات": "Reports", "البلاغات حسب السبب": "Reports by reason", "التاريخ": "Date", "التخطيط الذي تبدأ به قوائم الإعلانات.": "The layout listing pages start with.", "الترتيب": "Sort", "التسجيل مجاني ويستغرق دقيقة.": "Signing up is free and takes a minute.", "التفاصيل": "Details", "التفاصيل الكاملة": "Full details", "التقييم": "Rating", "التقييم {} من 5": "Rating {} out of 5", "التقييم:": "Rating:", "التقييم: {} من 5 ({} تقييم)": "Rating: {} out of 5 ({} ratings)", "التنقل الرئيسي": "Main navigation", "التواصل مع البائع": "Contact the seller", "التوثيق": "Verification", "التوثيق: الكل": "Verification: All", "الحالة": "Status", "الحالة: الكل": "Status: All", "الحد الأقصى 6 صور": "Maximum 6 photos", "الحدث": "Event", "الحساب": "Account", "الحساب موقوف": "Account suspended", "الحساب نشط": "Account active", "الحمامات": "Bathrooms", "الخصوصية وحذف الحساب": "Privacy and account deletion", "الدعم الفني": "Support", "الذاكرة المحفوظة": "Saved data", "الرئيسية": "Home", "الرسائل": "Messages", "السبب": "Reason", "السبب: الكل": "Reason: All", "السعر": "Price", "السعر إلى": "Price up to", "السعر من": "Price from", "السيارات": "Cars", "السيارات الأعلى تقييماً": "Top-rated cars", "السيارة": "Car", "السياسة والخصوصية": "Terms & Privacy", "الصورة التالية": "Next photo", "الصورة السابقة": "Previous photo", "الصورة غير مقبولة: حجمها كبير أو نوعها غير مسموح": "Image not accepted: it's too large or its type isn't allowed", "الطابق": "Floor", "الظهور": "Visibility", "الظهور: الكل": "Visibility: All", "العربية": "Arabic", "العقار": "Property", "العقارات": "Properties", "العقارات الأعلى تقييماً": "Top-rated properties", "العملات مختلفة بين الإعلانات، لذلك لم نُبرز الأرخص.": "The listings use different currencies, so we didn't highlight the cheapest.", "العملة": "Currency", "العملية": "Deal type", "العنوان": "Title", "العودة إلى الأعلى": "Back to top", "العودة لقائمة المحادثات": "Back to conversation list", "العودة للبداية": "Back to start", "العودة للتصفح": "Back to browsing", "الفاعل": "Actor", "الفلاتر النشطة": "Active filters", "الفلترة": "Filters", "القائمة الرئيسية": "Main menu", "القير": "Transmission", "القيمة": "Value", "الكل": "All", "اللغة": "Language", "اللون": "Color", "المؤشر": "Indicator", "الماركة": "Brand", "المباع/المؤجر يظهر يوماً واحداً ثم يُحذف مع بياناته وصوره. المخفي يُحذف بعد 7 أيام. قاعدة البيانات تُنظّف كل ساعة تلقائياً؛ هذا الزر ينفّذ الآن ويحذف ملفات Storage المنتظرة فعلياً عبر Storage API.": "Sold/rented listings show for one day, then are deleted with their data and photos. Hidden listings are deleted after 7 days. The database cleans up automatically every hour; this button runs it now and actually deletes pending Storage files via the Storage API.", "المبلِّغ": "Reporter", "المتابعة بـ Facebook": "Continue with Facebook", "المتابعة بـ Google": "Continue with Google", "المحادثات": "Conversations", "المحادثة": "Conversation", "المدينة": "City", "المدينة / المنطقة": "City / Area", "المساحة": "Area", "المساحة (م²)": "Area (m²)", "المساحة م²": "Area m²", "المسافة": "Mileage", "المسافة المقطوعة": "Mileage", "المسافة المقطوعة (كم)": "Mileage (km)", "المستخدم": "User", "المستخدمون": "Users", "المستند": "Document", "المستند يجب أن يكون صورة أو ملف PDF": "The document must be an image or a PDF file", "المشاهدات": "Views", "المظهر": "Appearance", "المفضلة": "Favorites", "المقارنة": "Compare", "المقارنة بين إعلانات من نفس النوع فقط: عقارات مع عقارات، أو سيارات مع سيارات": "You can only compare listings of the same type: properties with properties, or cars with cars", "الملاحظة": "Note", "الملف الشخصي": "Profile", "الملف ليس صورة": "The file is not an image", "الموديل": "Model", "النزول إلى الأسفل": "Scroll to bottom", "النزول إلى قسم السيارات": "Go to cars section", "النزول إلى قسم العقارات": "Go to properties section", "النزول إلى نهاية الصفحة": "Scroll to end of page", "النشاط اليومي": "Daily activity", "النشر": "Posting", "النشر مجاني، ويظهر إعلانك فور الحفظ.": "Posting is free, and your listing appears as soon as you save it.", "النظام": "System", "النهاية": "End", "النوع": "Type", "النوع: الكل": "Type: All", "الهاتف": "Phone", "الهدف": "Target", "الوصف": "Description", "الوضع الليلي يريح العين في الإضاءة الضعيفة.": "Dark mode is easier on the eyes in low light.", "الوقت": "Time", "الوقود": "Fuel", "انتهت مهلة الـ3 أيام، وحسابك في طريقه للحذف النهائي": "The 3-day grace period has ended, and your account is on its way to permanent deletion", "انسخ الرابط:": "Copy the link:", "انسخ الرابط: {}": "Copy the link: {}", "انسخ رابط البحث:": "Copy the search link:", "انسخ رابط البحث: {}": "Copy the search link: {}", "انشر إعلانك": "Post your listing", "انشر الإعلان": "Post listing", "انضم": "Joined", "بانتظار المراجعة": "Awaiting review", "بحث": "Search", "بحث سريع": "Quick search", "بحث: اسم، بريد، هاتف…": "Search: name, email, phone…", "بحث: عنوان الإعلان، ملاحظة، اسم المبلّغ…": "Search: listing title, note, reporter name…", "بحث: عنوان، مدينة، اسم أو هاتف البائع…": "Search: title, city, seller name or phone…", "بدون حد": "No limit", "بدون صورة": "No photo", "بدون مستند": "No document", "بريد البائع": "Seller email", "بعض بيانات الإعلان خارج الحدود المسموحة، راجع الحقول وحاول مرة أخرى": "Some listing details are outside the allowed limits. Review the fields and try again.", "بلاغ جديد": "New report", "بلاغ مفتوح": "Open reports", "بلاغات مفتوحة": "Open reports", "بلاغات مفتوحة على إعلاناته": "Open reports on their listings", "بلّغ عن هذا الإعلان": "Report this listing", "بنزين": "Petrol", "بيانات أو صور غير صحيحة": "Incorrect details or photos", "بياناتك التي تظهر عند التواصل، وإعدادات أمان حسابك.": "The details shown when people contact you, and your account security settings.", "بياناتي": "My details", "بيع {} · إيجار {}": "Sale {} · Rent {}", "تأكيد كلمة المرور": "Confirm password", "تأكيد كلمة المرور الجديدة": "Confirm new password", "تاريخ الانضمام": "Join date", "تاريخ البلاغ": "Report date", "تاريخ البيع/الإيجار": "Sale/rent date", "تاريخ النشر": "Posted date", "تتحدث النتائج فوراً": "Results update instantly", "تجاري": "Commercial", "تحديث": "Refresh", "ترتيب": "Sort", "ترتيب {}": "Sort {}", "ترتيب السيارات": "Sort cars", "ترتيب العقارات": "Sort properties", "تسجيل الخروج": "Log out", "تسجيل الدخول": "Log in", "تصغير": "Zoom out", "تصفّح السيارات": "Browse cars", "تصفّح العقارات": "Browse properties", "تعديل": "Edit", "تعديل الإعلان": "Edit listing", "تعديل ملاحظة إدارة": "Edit admin note", "تعذّر إكمال رابط البريد: قد يكون منتهياً أو مستخدماً من قبل. اطلب رابطاً جديداً وحاول مرة أخرى.": "Couldn't complete the email link: it may have expired or already been used. Request a new link and try again.", "تعذّر التحميل": "Couldn't load", "تعذّر التصدير": "Couldn't export", "تعذّر بدء الدخول بـ": "Couldn't start sign-in with", "تعذّر بدء الدخول بـ {}": "Couldn't start sign-in with {}", "تعذّر بدء الدخول بـ {}. تأكد أن المزود مفعّل في Supabase. {}": "Couldn't start sign-in with {}. Make sure the provider is enabled in Supabase. {}", "تعذّر تحميل الإعلانات": "Couldn't load listings", "تعذّر تحميل التحقق، حدّث الصفحة وحاول مرة أخرى": "Couldn't load verification. Refresh the page and try again.", "تعذّر تحميل المقارنة": "Couldn't load comparison", "تعذّر تحميل لوحة التحكم": "Couldn't load the dashboard", "تعذّر تحميل مكتبة Excel، تحقق من الاتصال بالإنترنت": "Couldn't load the Excel library. Check your internet connection.", "تعذّر حفظ التقييم": "Couldn't save rating", "تعذّر فتح المستند:": "Couldn't open document:", "تعذّر فتح المستند: {}": "Couldn't open document: {}", "تعذّر قراءة الصورة": "Couldn't read the image", "تعذّر قراءة الصورة، جرّب صورة JPG أو PNG": "Couldn't read the image. Try a JPG or PNG image.", "تعذّر قراءة المستند": "Couldn't read the document", "تعذّرت المشاركة، انسخ الرابط من شريط العنوان": "Sharing failed. Copy the link from the address bar.", "تعذّرت معالجة الصورة": "Couldn't process the image", "تعيين كلمة مرور جديدة": "Set a new password", "تغيير تقييمي": "Change my rating", "تغيير توثيق إعلان": "Change listing verification", "تغيير حالة إعلان": "Change listing status", "تغيير حالة بلاغ": "Change report status", "تغيير حالة حذف حساب": "Change account deletion status", "تغيير كلمة المرور": "Change password", "تغيير مستند ملكية": "Change ownership document", "تفاصيل": "Details", "تفاصيل {}": "Details for {}", "تفاصيل إضافية (اختياري)": "Additional details (optional)", "تفاصيل الإعلان - مباشر": "Listing details - Mopasher", "تفاصيل المبلِّغ": "Reporter details", "تفاصيل المبلّغ": "Reporter details", "تفضيلاتك محفوظة على هذا الجهاز وتعمل فوراً.": "Your preferences are saved on this device and apply instantly.", "تفعيل الحساب": "Activate account", "تقليل الحركة": "Reduce motion", "تقييم": "Rating", "تقييم)": "ratings)", "تقييمك الحالي:": "Your current rating:", "تقييمك الحالي: {} نجوم — اضغط لتغييره": "Your current rating: {} stars — tap to change it", "تكبير": "Zoom in", "تم إخفاء الإعلان": "Listing hidden", "تم إرسال التنبيه": "Alert sent", "تم إرسال رسالتك": "Your message has been sent", "تم إرسال رسالتك للبائع": "Your message has been sent to the seller", "تم إرسال رسالتك للدعم الفني": "Your message has been sent to support", "تم إرسال رسالتك للدعم الفني بنجاح ✅ شكراً لتواصلك مع مباشر.": "Your message was sent to support successfully ✅ Thanks for contacting Mopasher.", "تم إظهار الإعلان": "Listing shown", "تم إغلاق طلب الحذف وتجهيل البروفايل": "Deletion request closed and profile anonymized", "تم إلغاء التوثيق": "Verification removed", "تم إلغاء حذف حسابك، أهلاً بعودتك": "Your account deletion was cancelled. Welcome back!", "تم إلغاء طلب الحذف واستعادة الحساب": "Deletion request cancelled and account restored", "تم إنشاء حسابك وتسجيل دخولك بنجاح": "Your account was created and you're now signed in", "تم إيقاف الحساب وإخفاء إعلاناته": "Account suspended and its listings hidden", "تم إيقاف حسابك": "Your account has been suspended", "تم إيقاف حسابك مؤقتاً. السبب:": "Your account has been temporarily suspended. Reason:", "تم إيقاف حسابك مؤقتاً. السبب: {}": "Your account has been temporarily suspended. Reason: {}", "تم استلام طلب إنشاء الحساب. أرسلنا رابط تفعيل إلى بريدك الإلكتروني؛ افتح الرسالة واضغط رابط التفعيل، ثم سجّل دخولك. إذا لم تجد الرسالة، راجع مجلد Spam. وإذا كان لديك حساب بنفس البريد من قبل، سجّل دخولك أو استعد كلمة المرور.": "We've received your sign-up request and sent an activation link to your email. Open the message, tap the activation link, then sign in. If you can't find it, check your Spam folder. If you already have an account with this email, sign in or reset your password.", "تم استلام طلب الحذف. الحذف النهائي بعد 3 أيام، وتسجيل الدخول قبلها يلغيه": "Deletion request received. Permanent deletion happens after 3 days; signing in before then cancels it.", "تم الإبلاغ عن هذا الإعلان": "This listing has been reported", "تم الإرسال": "Sent", "تم الإيجار": "Rented", "تم البيع": "Sold", "تم البيع / الإيجار": "Sold / Rented", "تم التحديث": "Updated", "تم التحقق من أن البائع هو مالك {} وليس وسيطاً": "Verified: the seller owns this {} and is not a broker", "تم الحذف": "Deleted", "تم الحفظ ✅": "Saved ✅", "تم الرد": "Answered", "تم بيعه أو إيجاره": "Sold or rented", "تم بيعه أو لم يعد متاحاً": "Sold or no longer available", "تم بيعه/إيجاره": "Sold/rented", "تم بيعها / تأجيرها": "Sold / Rented", "تم تأكيد بريدك بنجاح، سجّل دخولك الآن للمتابعة": "Your email was confirmed successfully. Sign in now to continue.", "تم تحديث إعلانك بنجاح.": "Your listing was updated successfully.", "تم تحديث البيانات": "Data updated", "تم تحديث الحالة": "Status updated", "تم تحديث حالة البلاغ": "Report status updated", "تم تسجيل الخروج": "You've been signed out", "تم تعيين كلمة المرور الجديدة بنجاح، أنت مسجل دخولك الآن": "Your new password was set successfully. You're now signed in.", "تم تغيير كلمة المرور": "Password changed", "تم تفعيل الحساب": "Account activated", "تم تفعيل حسابك وتسجيل دخولك بنجاح، أهلاً بك في مباشر": "Your account was activated and you're signed in. Welcome to Mopasher!", "تم تنزيل الملف": "File downloaded", "تم تنزيل ملف Excel": "Excel file downloaded", "تم توثيق الإعلان ✓": "Listing verified ✓", "تم حذف الإعلان": "Listing deleted", "تم حفظ الإعدادات": "Settings saved", "تم حفظ التعديلات": "Changes saved", "تم حفظ الملاحظة": "Note saved", "تم حفظ بياناتك": "Your details were saved", "تم حفظ تقييمك ⭐": "Your rating was saved ⭐", "تم رفع الإيقاف عن حسابك": "Your account suspension was lifted", "تم رفع الإيقاف عن حسابك، ويمكنك استخدام الموقع من جديد.": "Your account suspension was lifted, and you can use the site again.", "تم مسح الذاكرة المحفوظة": "Saved data cleared", "تم نسخ الرابط": "Link copied", "تم نسخ رابط البحث، شاركه مع أي زول": "Search link copied — share it with anyone", "تم نشر إعلانك بنجاح 🎉": "Your listing was posted successfully 🎉", "تم نشر إعلانك بنجاح، سيظهر للجميع الآن.": "Your listing was posted successfully and is now visible to everyone.", "تمت القراءة": "Read", "تمت المراجعة": "Reviewed", "تمت المعالجة ({} ك.ب)": "Processed ({} KB)", "تنبيه": "Alert", "تنبيه البائع": "Alert seller", "تنبيه عند وصول إعلانات جديدة.": "Get notified when new listings arrive.", "تنبيه من إدارة مباشر": "Alert from Mopasher admin", "تنبيه من إدارة مباشر — {}": "Alert from Mopasher admin — {}", "تنزيل المعروض": "Download shown", "تنزيل كل البيانات (Excel)": "Download all data (Excel)", "تنظيف الإعلانات المنتهية والصور": "Clean up expired listings and images", "تنظيف المنتهي الآن": "Clean up expired now", "تنظيف تلقائي للمنتهي": "Automatic cleanup of expired listings", "تنظيف كل ما تجاوز مدته الآن وحذف ملفاته من Storage نهائياً؟": "Clean up everything past its retention period now and permanently delete its files from Storage?", "تهانينا! 🎉": "Congratulations! 🎉", "تواصل مباشرة": "Contact directly", "تواصل مع البائع": "Contact seller", "توثيق": "Verify", "ج.س": "SDG", "ج.س (SDG)": "SDG", "ج.م": "EGP", "ج.م (EGP)": "EGP", "جاري التحميل…": "Loading…", "جاري التنظيف…": "Cleaning up…", "جاري تجهيز التحقق من أنك لست روبوتاً…": "Preparing human verification…", "جاري تحميل مباشر": "Loading Mopasher", "جارٍ الإرسال…": "Sending…", "جارٍ التحميل…": "Loading…", "جارٍ الحفظ…": "Saving…", "جارٍ المعالجة…": "Processing…", "جارٍ النشر…": "Posting…", "جارٍ تحميل رسائلك…": "Loading your messages…", "جارٍ حفظ الإعلان…": "Saving listing…", "جارٍ رفع الصور ({}/{})…": "Uploading photos ({}/{})…", "جارٍ رفع المستند…": "Uploading document…", "جارٍ فحص حالة طلب الحذف…": "Checking deletion request status…", "جداول قاعدة البيانات غير موجودة أو ناقصة، شغّل ملف SQL كاملاً": "Database tables are missing or incomplete. Run the full SQL file.", "جديدة": "New", "جديدة ومستعملة": "New and used", "جرّب تقليل الفلاتر أو تغيير كلمات البحث.": "Try fewer filters or different search words.", "حالة الإعلانات": "Listing status", "حاول مرة أخرى.": "Try again.", "حتى 6 صور — سيُطلب منك تحديد الجزء الظاهر من كل صورة": "Up to 6 photos — you'll be asked to choose the visible part of each photo", "حجم الخط": "Font size", "حدث خطأ غير متوقع، حاول مرة أخرى": "An unexpected error occurred. Try again.", "حدد الجزء الذي تريد إظهاره": "Choose the part you want to show", "حذف": "Delete", "حذف إعلان": "Delete listing", "حذف الإعلان": "Delete listing", "حذف الإعلان نهائياً؟ لا يمكن التراجع، وستُحذف صوره ومستنده.": "Delete this listing permanently? This can't be undone, and its photos and document will be deleted.", "حذف الصورة": "Delete photo", "حذف حسابي": "delete my account", "حذف ملاحظة إدارة": "Delete admin note", "حذف هذا الإعلان نهائياً؟": "Delete this listing permanently?", "حساب البائع": "Seller account", "حساب جديد": "Sign up", "حسابك قيد الحذف ولا يمكن استعماله حالياً": "Your account is pending deletion and can't be used right now", "حسابك موقوف": "Your account is suspended", "حسابك موقوف مؤقتاً: يمكنك التصفّح لكن لا يمكنك النشر أو إرسال الرسائل. راجع رسائل الإدارة في حسابك.": "Your account is temporarily suspended: you can browse, but you can't post or send messages. Check the admin messages in your account.", "حسابك موقوف ولا يمكنك إرسال الرسائل": "Your account is suspended and you can't send messages", "حسابك موقوف ولا يمكنك التقييم": "Your account is suspended and you can't rate", "حسابك موقوف ولا يمكنك عرض بيانات التواصل": "Your account is suspended and you can't view contact details", "حسابه موقوف": "Their account is suspended", "حسابي": "My account", "حسابي في مباشر": "My Mopasher account", "حسب النظام": "System", "حفظ": "Save", "حفظ الإعلان": "Save listing", "حفظ البيانات": "Save details", "حفظ التقييم": "Save rating", "حفظ الملاحظة": "Save note", "حفظ كلمة المرور الجديدة": "Save new password", "حمام": "bathrooms", "خدمة الدعم غير مفعّلة بعد في قاعدة البيانات. شغّل SQL الدعم الفني أولاً ثم جرّب تاني.": "The support service isn't enabled in the database yet. Run the support SQL first, then try again.", "د.إ": "AED", "د.إ (AED)": "AED", "دخول": "Log in", "ديزل": "Diesel", "ر.س": "SAR", "ر.س (SAR)": "SAR", "ر.ق": "QAR", "ر.ق (QAR)": "QAR", "رابط استعادة كلمة المرور غير صالح أو منتهٍ، اطلب رابطاً جديداً.": "The password recovery link is invalid or expired. Request a new link.", "رابط الإعلان": "Listing link", "راجع": "Review", "راجع الإعلانات بدون صور من قائمة الإعلانات": "Review listings without photos from the listings list", "راجع بريدك لاستعادة كلمة المرور": "Check your email to reset your password", "راجع بريدك لتفعيل الحساب": "Check your email to activate your account", "راجعها الآن": "Review now", "ربما تم حذفه أو بيعه.": "It may have been deleted or sold.", "رجوع": "Back", "رخصة السيارة أو شهادة الملكية": "Car license or ownership certificate", "رد:": "Re:", "رد: {}": "Re: {}", "رسائل": "Messages", "رسائلي السابقة": "My previous messages", "رسائلي السابقة للدعم": "My previous support messages", "رسالة بخصوص إعلان": "Message about a listing", "رسالة للدعم الفني": "Message to support", "رسالتك": "Your message", "رفع الإيقاف وإظهار إعلانات هذا المستخدم من جديد؟": "Lift the suspension and show this user's listings again?", "رفع الصور": "Upload photos", "رفع المستند": "Upload document", "رفع مستند جديد يستبدل القديم ويعيد المراجعة.": "Uploading a new document replaces the old one and restarts the review.", "رقم الطابق": "Floor number", "رقم الهاتف": "Phone number", "رقم الهاتف غير صالح، اختر مفتاح الدولة واكتب الرقم بدون الصفر الأول": "Invalid phone number. Choose the country code and enter the number without the leading zero.", "رقم الهاتف — يظهر للمشتري المسجّل فقط": "Phone number — shown only to signed-in buyers", "ساعدنا في إبقاء المنصة آمنة. اختر السبب وسنراجع الإعلان.": "Help us keep the platform safe. Choose a reason and we'll review the listing.", "سبب آخر": "Other reason", "سبب الإيقاف (يصل للمستخدم كرسالة، وتُخفى كل إعلاناته)": "Suspension reason (sent to the user as a message; all their listings will be hidden)", "سبب الحذف (اختياري)": "Reason for deletion (optional)", "سبق أن أبلغت عن هذا الإعلان": "You've already reported this listing", "ستبدأ الأحداث بالظهور بعد تشغيل SQL الإصلاح السابع.": "Events will start appearing after you run the seventh fix SQL.", "ستظهر هنا طلبات حذف الحساب.": "Account deletion requests will appear here.", "سجل التدقيق": "Audit log", "سجل التدقيق غير مفعّل بعد. شغّل SQL الإصلاح السابع ثم اضغط تحديث.": "The audit log isn't enabled yet. Run the seventh fix SQL, then tap Refresh.", "سجّل خروج ودخول تاني، وبعدها غيّر كلمة المرور": "Sign out and back in, then change your password", "سجّل دخولك": "Sign in", "سجّل دخولك أولاً": "Please log in first", "سجّل دخولك أولاً لتقييم الإعلان": "Sign in first to rate this listing", "سجّل دخولك لتظهر لك وسائل التواصل مع البائع.": "Sign in to see how to contact the seller.", "سجّل دخولك لنشر إعلان": "Sign in to post a listing", "سعر المتر": "Price per m²", "سنة (إلى)": "Year (to)", "سنة (من)": "Year (from)", "سنة إلى": "Year to", "سنة الصنع": "Year", "سنة من": "Year from", "سنرسل لك رابطاً آمناً لتعيين كلمة مرور جديدة": "We'll send you a secure link to set a new password", "سيارات": "Cars", "سيارات جديدة ومستعملة من أصحابها مباشرة، بلا وسيط ولا عمولة.": "New and used cars directly from their owners, with no broker and no commission.", "سيارات مشابهة": "Similar cars", "سيارة": "Car", "سيارة بدون صورة": "Car without a photo", "سيارة معروضة": "cars listed", "سياسة الاستخدام والخصوصية": "Terms of Use & Privacy Policy", "سياسة الخصوصية": "Privacy Policy", "سيُخفى حسابك وإعلاناتك فوراً وسيُسجّل خروجك، ويُحذف نهائياً بعد 3 أيام. لو سجلت دخولاً قبلها يتلغي الحذف. هل تريد المتابعة؟": "Your account and listings will be hidden immediately and you'll be signed out; permanent deletion happens after 3 days. Signing in before then cancels the deletion. Do you want to continue?", "شبكة كبيرة": "Large grid", "شرائط": "Strips", "شعار مباشر": "Mopasher logo", "شغّل SQL الاحتفاظ أولاً:": "Run the retention SQL first:", "شغّل SQL الاحتفاظ أولاً: {}": "Run the retention SQL first: {}", "شقة": "Apartment", "شقق": "Apartments", "شقق وفلل وأراضٍ ومحلات": "Apartments, villas, land and shops", "شقق وفلل وأراضٍ ومحلات للبيع والإيجار من أصحابها مباشرة.": "Apartments, villas, land and shops for sale and rent, directly from their owners.", "شكراً لك، وصلنا بلاغك وسنراجعه": "Thank you. We've received your report and will review it.", "شوف الإعلان ده في مباشر": "Check out this listing on Mopasher", "شوف نتائج البحث دي في مباشر": "Check out these search results on Mopasher", "صغير": "Small", "صك الأرض أو شهادة البحث أو عقد الملكية": "Land deed, search certificate or ownership contract", "صورة {}": "Photo {}", "ضع مفتاح Supabase أولاً لتفعيل الحسابات": "Add the Supabase key first to enable accounts", "طابق": "Floor", "طابق {}": "Floor {}", "طريقة عرض الإعلانات": "Listing layout", "طلب حذف الحساب نهائياً": "Permanently delete account", "طلب حذف حساب": "Account deletion request", "طلب حذف حسابك قيد المعالجة منذ {}.": "Your account deletion request has been pending since {}.", "طلبات حذف الحساب": "Account deletion requests", "طلبات عرض رقم البائع": "Seller number views", "ظاهر": "Visible", "عادي": "Normal", "عدد الإعلانات": "Number of listings", "عدد البلاغات": "Number of reports", "عدّل البيانات ثم احفظ.": "Edit the details, then save.", "عربي": "Arabic", "عرض": "View", "عرض أرقام البائعين": "Seller number views", "عرض الإعلان": "View listing", "عرض الإعلانات الافتراضي": "Default listing view", "عرض الصورة بحجم كامل": "View photo full size", "عرض الكل": "View all", "عرض المزيد": "Show more", "عرض المزيد ({} متبقي)": "Show more ({} remaining)", "عرض المزيد ({})": "Show more ({})", "عرض النتائج": "Show results", "عرض بيانات التواصل": "Contact detail views", "عرض رقم بائع": "Seller number view", "عرض شرائط": "Strips view", "عرض متوسط": "Medium view", "عقار": "Property", "عقار بدون صورة": "Property without a photo", "عقار معروض": "properties listed", "عقارات": "Properties", "عقارات {} · سيارات {}": "Properties {} · Cars {}", "عقارات مشابهة": "Similar properties", "على كل الإعلانات": "Across all listings", "عمليات": "Operations", "عند الإكمال: احذف مستخدم Auth من Supabase Dashboard أولاً، وراجع ملفات Storage الخاصة به، ثم اضغط «إكمال بعد حذف Auth» لتجهيل البروفايل وإغلاق الطلب. الإلغاء يستعيد الإعلانات التي أُخفيت بسبب الطلب فقط.": "To complete: first delete the Auth user from the Supabase Dashboard and review their Storage files, then tap “Complete after deleting Auth user” to anonymize the profile and close the request. Cancelling only restores listings hidden because of the request.", "عندك حساب؟": "Already have an account?", "عندك شيء للبيع؟": "Have something to sell?", "عندما يراسلك مهتم بإعلانك، ستظهر المحادثة هنا بشكل مرتب.": "When someone interested in your listing messages you, the conversation will appear here neatly.", "عنوان الإعلان": "Listing title", "عنوان الرسالة": "Subject", "عنوان، ماركة، مدينة…": "Title, brand, city…", "غرف": "bedrooms", "غرف (من)": "Bedrooms (from)", "غرف النوم": "Bedrooms", "غرف من": "Bedrooms from", "غير مصرّح": "Not authorized", "غيّر الفلاتر أو امسحها.": "Change the filters or clear them.", "فشلت معالجة الصورة": "Image processing failed", "فعّل بريدك أولاً من الرسالة التي وصلتك": "Activate your email first from the message you received", "فلاتر البحث": "Search filters", "فلترة بالسعر والمواصفات، وحفظ ما يعجبك في المفضلة.": "Filter by price and specs, and save what you like to favorites.", "فلل": "Villas", "فهمت": "Got it", "فهمت، رجوع للتسجيل": "Got it, back to sign-up", "في المقارنة": "In comparison", "فيلا": "Villa", "قارن": "Compare", "قارن الآن": "Compare now", "قص الصورة": "Crop photo", "قيد المراجعة": "Under review", "قيد المعالجة": "Pending", "قيّم": "Rate", "قيّم {}": "Rate {}", "قيّم هذا الإعلان": "Rate this listing", "كبير": "Large", "كبير (واحد بالصف)": "Large (one per row)", "كبّر أو صغّر نصوص الموقع والتطبيق.": "Make text larger or smaller across the site and app.", "كل الإعلانات": "All listings", "كل السيارات": "All cars", "كل العقارات": "All properties", "كلمة المرور": "Password", "كلمة المرور الجديدة": "New password", "كلمة المرور الحالية": "Current password", "كلمة المرور قصيرة، استخدم 8 أحرف على الأقل": "Password is too short. Use at least 8 characters.", "كلمة مرور جديدة": "New password", "كلمتا المرور الجديدتان غير متطابقتين": "The new passwords don't match", "كلمتا المرور الجديدتان غير متطابقتين، اكتبهما بنفس الشكل في الخانتين": "The new passwords don't match. Enter them the same way in both fields.", "كلمتا المرور غير متطابقتين، اكتبهما بنفس الشكل في الخانتين": "The passwords don't match. Enter them the same way in both fields.", "كم": "km", "كن أول من يعرض سيارة.": "Be the first to list a car.", "كن أول من يعرض عقاراً.": "Be the first to list a property.", "كهرباء": "Electric", "كيف تعمل مباشر": "How Mopasher works", "لا تقييمات": "No ratings", "لا تقييمات بعد": "No ratings yet", "لا توجد {} بعد": "No {} yet", "لا توجد أحداث بعد": "No events yet", "لا توجد إعلانات مطابقة": "No matching listings", "لا توجد بلاغات مطابقة": "No matching reports", "لا توجد بيانات": "No data", "لا توجد بيانات بعد": "No data yet", "لا توجد رسائل بعد": "No messages yet", "لا توجد رسائل سابقة ظاهرة الآن.": "No previous messages to show right now.", "لا توجد سيارات": "No cars", "لا توجد سيارات بعد": "No cars yet", "لا توجد طلبات حذف": "No deletion requests", "لا توجد عقارات": "No properties", "لا توجد عقارات بعد": "No properties yet", "لا توجد عناصر في المفضلة": "No favorites yet", "لا توجد نتائج مطابقة": "No matching results", "لا مخالفة": "No violation", "لا مستندات معلّقة": "No pending documents", "لا يمكن طلب حذف حساب الإدارة من الموقع": "The admin account can't be deleted from the site", "لا يمكنك إيقاف حسابك": "You can't suspend your own account", "لا يمكنك النشر حالياً. راجع رسائل الإدارة في حسابك.": "You can't post right now. Check the admin messages in your account.", "لا يمكنك تعديل هذا الإعلان": "You can't edit this listing", "لا يمكنك تقييم إعلانك": "You can't rate your own listing", "لا يوجد طلب حذف قيد المعالجة": "No pending deletion request", "لا يوجد مستخدمون مطابقون": "No matching users", "لا يوجد مستند ملكية مرفوع لهذا الإعلان. هل تريد توثيقه بدون مستند؟": "No ownership document has been uploaded for this listing. Verify it without a document?", "لازم توافق على سياسة الاستخدام والخصوصية أولاً قبل إنشاء الحساب": "You must agree to the Terms of Use and Privacy Policy before creating an account", "لديهم إعلانات": "Has listings", "للإيجار": "For rent", "للبيع": "For sale", "للتأكيد اكتب: حذف حسابي": "To confirm, type: delete my account", "لم تختر إعلانات للمقارنة": "You haven't chosen any listings to compare", "لم تنشر إعلانات بعد": "You have not posted any listings yet", "لو دخلت بـ Google/Facebook خليها فاضية": "If you signed in with Google/Facebook, leave it blank", "لوحة التحكم": "Dashboard", "ليس لديك حساب؟": "Don't have an account?", "ليست لديك صلاحية لهذه العملية": "You don't have permission for this action", "ليلي": "Dark", "م": "m", "م²": "m²", "ما أرسلت رسائل للدعم قبل كده.": "You haven't sent any support messages before.", "ما اترسلت الرسالة. جرّب تاني بعد شوية.": "The message wasn't sent. Try again in a little while.", "ما في مهام عاجلة الآن. راجع الإعلانات المخفية أو بدون صور لو حابب تحسّن جودة العرض.": "No urgent tasks right now. Review hidden listings or listings without photos if you'd like to improve presentation quality.", "مباشر": "Mopasher", "مباشر - بحث": "Mopasher - Search", "مباشر - بحث {}": "Mopasher - Search {}", "مباشر - عقارات وسيارات من أصحابها مباشرة": "Mopasher - Properties and cars directly from their owners", "مباشر · من المالك إليك": "Mopasher · From the owner to you", "مباشر — من البائع إلى المشتري، بدون وسيط": "Mopasher — From seller to buyer, no middleman", "مباع مستحق: {} · مخفي مستحق: {} · ملفات Storage منتظرة: {}": "Sold due: {} · Hidden due: {} · Pending Storage files: {}", "متابعة": "Continue", "متاح": "Available", "متوسط": "Medium", "متوسط (اثنان)": "Medium (two per row)", "مثال: إعلانك مخالف لأن… يرجى تعديله خلال 48 ساعة.": "Example: Your listing violates the rules because… Please edit it within 48 hours.", "مثال: مشكلة في نشر إعلان": "Example: Problem posting a listing", "محتوى مسيء أو مخالف": "Abusive or violating content", "مخزن الصور غير موجود، شغّل جزء Storage من ملف SQL": "The image storage bucket doesn't exist. Run the Storage part of the SQL file.", "مخفي": "Hidden", "مخفي من الإدارة": "Hidden by admin", "مخفي من الموقع": "Hidden from site", "مخفية {}": "Hidden {}", "مرحباً، بخصوص إعلانك في مباشر:": "Hello, about your listing on Mopasher:", "مرحباً، بخصوص إعلانك في مباشر: {}": "Hello, about your listing on Mopasher: {}", "مرحباً، هل الإعلان ما زال متاحاً؟": "Hello, is this listing still available?", "مساحة (من م²)": "Area (from m²)", "مساحة من": "Area from", "مستخدم": "User", "مستخدم مباشر": "Mopasher user", "مستخدمون جدد": "New users", "مستعملة": "Used", "مستند إثبات الملكية": "Proof of ownership document", "مستند بانتظار المراجعة": "Document awaiting review", "مستند قيد المراجعة": "Document under review", "مستند للمراجعة": "Documents to review", "مستند مرفوع — قيد المراجعة": "Document uploaded — under review", "مسح": "Clear", "مسح الذاكرة المحفوظة": "Clear saved data", "مسح الفلاتر": "Clear filters", "مسح المقارنة": "Clear comparison", "مشاركة": "Share", "مشاركة البحث": "Share search", "مشاهدات": "Views", "مشاهدة": "views", "معاينة": "Preview", "معاينة المستحق": "Preview due items", "معاينة سريعة": "Quick preview", "معرض الصور": "Photo gallery", "مغلق": "Closed", "مغلقة": "Closed", "مفتاح الدولة": "Country code", "مفتوح": "Open", "مقارنة الإعلانات": "Compare listings", "مكتمل": "Completed", "ملاحظة": "Note", "ملاحظة الإدارة": "Admin note", "ملاحظة على الإعلان:": "Note on listing:", "ملاحظة على الإعلان: {}": "Note on listing: {}", "ملاحظة على البلاغ": "Note on report", "ملاحظة على المستخدم:": "Note on user:", "ملاحظة على المستخدم: {}": "Note on user: {}", "ملخص": "Summary", "ملغي": "Cancelled", "ملف PDF أكبر من 5 ميجا": "PDF file larger than 5 MB", "ممتاز، لا شيء يحتاج مراجعة.": "Excellent — nothing needs review.", "من 5 (": "out of 5 (", "من {} بلاغ": "of {} reports", "من {} تقييم": "from {} ratings", "من البائع إلى المشتري، بدون وسيط": "From seller to buyer, no middleman", "من المالك إليك": "From the owner to you", "منشور": "Published", "منشور الآن": "Published now", "منشورة الآن": "Published now", "منصة مباشر: اعرض أو اشترِ عقارات وسيارات والتواصل مع البائع مباشرة بدون وسطاء.": "Mopasher: list or buy properties and cars and contact the seller directly, with no brokers.", "موثّق": "Verified", "موثّق بمباشر": "Verified by Mopasher", "موثّق ✓": "Verified ✓", "موثّق: البائع هو مالك": "Verified: the seller owns the", "موثّق: البائع هو مالك {}": "Verified: the seller owns the {}", "موثّق: البائع هو مالك السيارة": "Verified: the seller owns the car", "موثّق: البائع هو مالك العقار": "Verified: the seller owns the property", "موقوف": "Suspended", "ميزة طلب الحذف غير مفعّلة بعد في قاعدة البيانات. شغّل SQL الإصلاح السابع أولاً ثم حدّث الصفحة.": "The deletion request feature isn't enabled in the database yet. Run the seventh fix SQL first, then refresh the page.", "ناقل الحركة": "Transmission", "نجمة": "star", "نجوم": "stars", "نجوم — اضغط لتغييره": "stars — tap to change it", "نسيت كلمة المرور؟": "Forgot your password?", "نشاط التواصل": "Contact activity", "نشط": "Active", "نص التنبيه (يصل للمستخدم كرسالة في صندوق الوارد)": "Alert text (delivered to the user as an inbox message)", "نظرة شاملة على الإعلانات والمستخدمين والبلاغات": "Overview of listings, users and reports", "نظرة عامة": "Overview", "نهاري": "Light", "نوع العقار": "Property type", "نوع العملية": "Deal type", "نُشر في {} · {} مشاهدة": "Posted on {} · {} views", "هاتف البائع": "Seller phone", "هاتف المبلِّغ": "Reporter phone", "هجين": "Hybrid", "هذا إعلانك": "This is your listing", "هذا إعلانك.": "This is your listing.", "هذا الإعلان": "this listing", "هذا الإعلان انتهى ولا يمكن تقييمه": "This listing has ended and can't be rated", "هذا الإعلان انتهى، وسيختفي نهائياً خلال يوم من إغلاقه. التواصل والتقييم متوقفان.": "This listing has ended and will disappear permanently within a day of closing. Contact and ratings are disabled.", "هذا الإعلان غير متاح حالياً": "This listing is not available right now", "هذا البريد مسجّل من قبل، جرّب تسجيل الدخول": "This email is already registered. Try signing in.", "هذه الصفحة للإدارة فقط.": "This page is for admins only.", "هذه الميزة تحتاج ربط Supabase": "This feature requires a Supabase connection", "هل حذفت مستخدم Auth وراجعت ملفات Storage؟ سيُجهّل البروفايل ويُغلق الطلب نهائياً.": "Have you deleted the Auth user and reviewed the Storage files? The profile will be anonymized and the request closed permanently.", "واتساب": "WhatsApp", "واجهتك مشكلة أو عندك ملاحظة؟ اكتب لنا وسنراجع رسالتك.": "Ran into a problem or have a note? Write to us and we'll review your message.", "وصلت لحد نشر الإعلانات المسموح، انتظر قليلاً ثم حاول مرة أخرى": "You've reached the allowed listing limit. Wait a little, then try again.", "وصلت للحد اليومي لعرض بيانات التواصل، حاول غداً": "You've reached today's limit for viewing contact details. Try again tomorrow.", "وصلت للحد اليومي للبلاغات، شكراً لمساهمتك": "You've reached today's report limit. Thanks for helping.", "وضع تجريبي: ضع مفتاح Supabase في script.js لتفعيل التسجيل والنشر": "Demo mode: add the Supabase key in script.js to enable sign-up and posting", "وقت الطلب": "Request time", "يحتاج انتباهك": "Needs your attention", "يدوي": "Manual", "يرجع كل الإعدادات للوضع الافتراضي.": "Returns all settings to defaults.", "يصلك المشترون مباشرة على هاتفك.": "Buyers reach you directly on your phone.", "يمكنك تركه فارغاً": "You can leave it blank", "يمكنك مقارنة 3 إعلانات كحد أقصى": "You can compare up to 3 listings", "يوقف الحركات والانتقالات تقريباً.": "Almost stops animations and transitions.", "يومياً، آخر 30 يوماً": "Daily, last 30 days", "— بعد مراجعة الإدارة يظهر إعلانك بختم «موثّق» ليعرف المشتري أنك المالك. لا يراه أحد غير الإدارة.": "— After admin review, your listing gets a “Verified” stamp so buyers know you're the owner. No one but the admin can see it.", "— تأكد من تشغيل ملف supabase-step3.sql.": "— Make sure you've run the supabase-step3.sql file.", "— داخلية، لا تظهر لأحد غيرك": "— internal, shown to no one but you"};
Object.assign(EN,{"المظهر واللغة":"Appearance & language","العرض والحركة":"Display & motion","التنبيهات والأذونات":"Alerts & permissions","الذاكرة والحساب":"Storage & account","إذن الإشعارات":"Notification permission","إذن الصور والوسائط":"Photos & media permission","مسح":"Clear","إعادة تعيين":"Reset","اطلب":"Request","فتح إعدادات التطبيق":"Open app settings"});
Object.assign(EN,{"1. طبيعة المنصة": "1. Nature of the platform", "2. الحساب وأهلية الاستخدام": "2. Account and eligibility", "3. مسؤولية المستخدم عن إعلانه": "3. Your responsibility for your listing", "4. الممنوعات": "4. Prohibited conduct", "5. دور المنصة وحدود مسؤوليتها": "5. The platform's role and limits of liability", "6. واجب المشتري والمستأجر": "6. Buyer and tenant responsibilities", "7. الإشراف والإزالة والحظر": "7. Moderation, removal and bans", "8. الملكية الفكرية": "8. Intellectual property", "9. الخصوصية: البيانات التي نجمعها": "9. Privacy: data we collect", "10. كيف نستخدم البيانات ونشاركها": "10. How we use and share data", "11. مقدمو الخدمة وملفات تعريف الارتباط": "11. Service providers and cookies", "12. أمان البيانات": "12. Data security", "13. الاحتفاظ والحذف التلقائي": "13. Retention and automatic deletion", "14. حذف الحساب ومهلة الأيام الثلاثة": "14. Account deletion and the 3-day grace period", "15. حقوقك": "15. Your rights", "16. تعديل السياسة والقانون الحاكم والتواصل": "16. Policy changes, governing law and contact"});
const EN_PATTERNS = Object.entries(EN).filter(([k]) => k.includes('{}')).flatMap(([k, v]) => {
  try { return [{ re: new RegExp('^' + k.split('{}').map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$'), v }]; }
  catch { return []; }
});
function trText(t) {
  const key = t.trim();
  if (!key || !/[\u0600-\u06FF]/.test(key)) return t;
  if (EN[key]) return t.replace(key, EN[key]);
  for (const { re, v } of EN_PATTERNS) {
    const m = key.match(re);
    if (m) { let i = 0; return t.replace(key, v.replace(/\{\}/g, () => m[++i] || '')); }
  }
  return t;
}
let _trBusy = false;
function translateTree(rootNode) {
  if (SET.lang !== 'en' || _trBusy || !rootNode) return;
  _trBusy = true;
  try {
    const walker = document.createTreeWalker(rootNode, NodeFilter.SHOW_TEXT, {
      acceptNode: n => {
        const par = n.parentElement;
        if (!par || /^(SCRIPT|STYLE|TEXTAREA)$/.test(par.tagName)) return NodeFilter.FILTER_REJECT;
        if (par.closest('[data-no-tr]')) return NodeFilter.FILTER_REJECT;
        return /[\u0600-\u06FF]/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => { const v = trText(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
    const els = rootNode.querySelectorAll ? rootNode.querySelectorAll('[placeholder],[title],[aria-label]') : [];
    els.forEach(el => ['placeholder', 'title', 'aria-label'].forEach(a => {
      const v = el.getAttribute(a); if (v && /[\u0600-\u06FF]/.test(v)) { const nv = trText(v); if (nv !== v) el.setAttribute(a, nv); }
    }));
  } catch { } finally { _trBusy = false; }
}
function resolvedTheme() {
  return SET.theme === 'dark' || (SET.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}
function applySettings() {
  const h = document.documentElement;
  h.lang = SET.lang; h.dir = SET.lang === 'en' ? 'ltr' : 'rtl';
  h.dataset.theme = resolvedTheme(); h.dataset.font = SET.font;
  h.style.fontSize = SET.font === 's' ? '14.5px' : SET.font === 'l' ? '17.5px' : '16px';
  h.classList.toggle('reduce-motion', !!SET.motion);
  document.title = SET.lang === 'en' ? 'Mopasher — From seller to buyer, no middleman' : 'مباشر — من البائع إلى المشتري، بدون وسيط';
  if (window.MopasherNative && MopasherNative.setNotificationsEnabled) { try { MopasherNative.setNotificationsEnabled(!!SET.notif); } catch { } }
  if (window.MopasherNative && MopasherNative.setLanguage) { try { MopasherNative.setLanguage(SET.lang); } catch { } }
  if (window.MopasherNative && MopasherNative.setTheme) { try { MopasherNative.setTheme(resolvedTheme()); } catch { } }
  if (SET.lang === 'en') translateTree(document.body);
}
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if (SET.theme === 'system') applySettings(); }); } catch { }
new MutationObserver(muts => {
  if (SET.lang !== 'en' || _trBusy) return;
  muts.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) translateTree(n); else if (n.nodeType === 3 && n.parentElement) translateTree(n.parentElement); }));
}).observe(document.documentElement, { childList: true, subtree: true });
function setLang(lang) {
  SET.lang = lang; saveSet();
  if (lang === 'ar') { location.reload(); return; }
  applySettings(); chrome(); if (typeof route === 'function' && IS_HOME) route(); else if (typeof viewDetail === 'function') viewDetail();
}
applySettings();

// ===== v34: custom themed controls (no white system lists/dialogs),
// saved-search alerts, phone back handling, account-only logout =====
Object.assign(EN, {
  "الأعلى تقييماً": "Top rated", "الأرخص": "Cheapest", "الأغلى": "Most expensive",
  "تسجيل الخروج": "Log out", "تم تسجيل الخروج": "You have been logged out",
  "اضغط مرة أخرى لإغلاق التطبيق": "Press again to close the app",
  "عروض جديدة نزلت بالبحث اللي كنت عاوزه": "New listings matching your search",
  "نظرة على عروض جديدة في المنصة": "Take a look at new listings on the platform",
  "إلغاء": "Cancel", "تأكيد": "Confirm", "ابحث في القائمة…": "Search the list…",
  "إذن الصور والوسائط": "Photos & media permission",
  "لاختيار صور الإعلان من معرض جهازك.": "To choose listing photos from your device gallery.",
  "الصور والوسائط": "Photos & media", "اضغط لاختيار الصور": "Tap to add photos",
  "كل عروض": "All listings in", "في العقارات": "in properties", "في السيارات": "in cars",
  "لا توجد مقترحات مطابقة": "No matching suggestions", "رسالة جديدة من {}": "New message from {}",
  "جرّب كلمة أخرى أو اضغط بحث لعرض كل النتائج.": "Try another word or press Search to see all results."
});
const normAr = s => String(s ?? '').toLowerCase()
  .replace(/[\u064B-\u0652\u0640]/g, '')
  .replace(/[إأآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
  .replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').trim();
const ratingOf = it => {
  const r = (typeof S !== 'undefined' && S.ratings && S.ratings[it.type + ':' + it.id]) || null;
  return { avg: Number(it.rating_avg ?? (r && r.avg) ?? 0) || 0, cnt: Number(it.rating_count ?? (r && r.cnt) ?? 0) || 0 };
};

// --- Custom select: keeps the native <select> for form values/events,
// but the visible control + list are themed (dark = black), never the
// big white system list.
function syncCustomSelect(sel) {
  const wrap = sel.closest('.csel'); if (!wrap) return;
  const lab = wrap.querySelector('.csel-label');
  const opt = sel.options[sel.selectedIndex] || sel.options[0];
  if (lab && opt && lab.textContent !== opt.textContent) lab.textContent = opt.textContent;
}
function syncCustomSelects(root = document) { $$('select.csel-native', root).forEach(syncCustomSelect); }
function closeCustomSelects(except) {
  $$('.csel.open').forEach(w => {
    if (w === except) return;
    w.classList.remove('open');
    const m = w.querySelector('.csel-menu'); if (m) m.hidden = true;
    const b = w.querySelector('.csel-btn'); if (b) b.setAttribute('aria-expanded', 'false');
  });
}
function enhanceSelect(sel) {
  if (!sel || sel.dataset.csel || sel.closest('.csel')) return;
  sel.dataset.csel = '1'; sel.classList.add('csel-native');
  const wrap = document.createElement('span'); wrap.className = 'csel';
  sel.parentNode.insertBefore(wrap, sel); wrap.appendChild(sel);
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'csel-btn in';
  btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
  if (sel.getAttribute('aria-label')) btn.setAttribute('aria-label', sel.getAttribute('aria-label'));
  btn.innerHTML = `<span class="csel-label"></span><span class="csel-chev" aria-hidden="true">${ico('chevL')}</span>`;
  const menu = document.createElement('span'); menu.className = 'csel-menu'; menu.hidden = true;
  menu.setAttribute('role', 'listbox');
  wrap.append(btn, menu);
  const build = (filter = '') => {
    const q = normAr(filter);
    const opts = [...sel.options].filter(o => !q || normAr(o.textContent).includes(q));
    menu.innerHTML = (sel.options.length > 12
      ? `<span class="csel-search"><input type="search" placeholder="ابحث في القائمة…" autocomplete="off" value="${esc(filter)}" aria-label="ابحث في القائمة"></span>` : '')
      + (opts.length ? opts.map(o => `<button type="button" role="option" aria-selected="${o.value === sel.value}" class="csel-opt ${o.value === sel.value ? 'on' : ''}" data-val="${esc(o.value)}">${esc(o.textContent)}</button>`).join('')
        : `<span class="csel-empty">لا توجد مقترحات مطابقة</span>`);
    const si = menu.querySelector('.csel-search input');
    if (si) {
      si.onclick = e => e.stopPropagation();
      si.oninput = () => { const v = si.value, pos = si.selectionStart; build(v);
        const nsi = menu.querySelector('.csel-search input');
        if (nsi) { nsi.focus(); try { nsi.setSelectionRange(pos, pos); } catch { } } };
    }
    $$('.csel-opt', menu).forEach(o => o.onclick = e => {
      e.stopPropagation();
      sel.value = o.dataset.val;
      syncCustomSelect(sel); closeCustomSelects();
      sel.dispatchEvent(new Event('input', { bubbles: true }));
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      btn.focus({ preventScroll: true });
    });
  };
  btn.onclick = e => {
    e.stopPropagation();
    const open = wrap.classList.contains('open');
    closeCustomSelects(wrap);
    if (open) { closeCustomSelects(); return; }
    build(''); menu.hidden = false; wrap.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    const on = menu.querySelector('.csel-opt.on');
    if (on) on.scrollIntoView({ block: 'nearest' });
  };
  sel.addEventListener('change', () => syncCustomSelect(sel));
  syncCustomSelect(sel);
}
function enhanceSelects(root = document) {
  if (root.querySelectorAll) root.querySelectorAll('select:not([data-csel])').forEach(enhanceSelect);
}
document.addEventListener('click', e => { if (!e.target.closest('.csel')) closeCustomSelects(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCustomSelects(); });
new MutationObserver(muts => {
  muts.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType === 1) {
      if (n.tagName === 'SELECT') enhanceSelect(n);
      else if (n.querySelector && n.querySelector('select')) enhanceSelects(n);
    }
  }));
}).observe(document.documentElement, { childList: true, subtree: true });
setInterval(() => { if (!document.hidden) syncCustomSelects(); }, 1200);

// --- Themed confirm dialog (replaces white system confirm) ---
function askConfirm(msg, okLabel = 'تأكيد') {
  return new Promise(res => {
    const m = document.createElement('div');
    m.className = 'modal open confirm-modal';
    m.setAttribute('role', 'alertdialog'); m.setAttribute('aria-modal', 'true');
    const danger = /حذف|إغلاق|تنظيف/.test(msg);
    m.innerHTML = `<div class="mc confirm-mc"><p class="confirm-msg">${esc(msg)}</p>
      <div class="row confirm-row"><button type="button" class="btn ${danger ? 'btn-d-solid' : 'btn-p'}" data-yes>${esc(okLabel)}</button>
      <button type="button" class="btn btn-o" data-no>إلغاء</button></div></div>`;
    m._resolve = v => { m.remove(); res(v); };
    document.body.append(m);
    $('[data-yes]', m).onclick = () => m._resolve(true);
    $('[data-no]', m).onclick = () => m._resolve(false);
    m.onclick = e => { if (e.target === m) m._resolve(false); };
    $('[data-no]', m).focus({ preventScroll: true });
  });
}

// --- Saved search + listing-alert budget (max 2/day, >=4h apart) ---
const SAVED_SEARCH_KEY = 'mubashir:savedSearch';
const ALERT_LOG_KEY = 'mubashir:listingAlertLog';
function getSavedSearch() {
  try { return JSON.parse(localStorage.getItem(SAVED_SEARCH_KEY) || 'null'); } catch { return null; }
}
function saveSavedSearch(type, v) {
  const clean = {};
  ['q', 'loc', 'pmin', 'pmax', 'deal_type', 'property_type', 'bedrooms_min', 'area_min',
   'brand', 'year_min', 'year_max', 'condition', 'transmission', 'fuel_type']
    .forEach(k => { if (v && v[k] !== '' && v[k] != null && String(v[k]).trim() !== '') clean[k] = String(v[k]).trim(); });
  if (!Object.keys(clean).length) return;
  const prev = getSavedSearch();
  const same = prev && prev.type === type && JSON.stringify(prev.filters) === JSON.stringify(clean);
  const obj = { type, filters: clean, ts: same ? prev.ts : Date.now(), notifiedIds: same ? (prev.notifiedIds || []) : [] };
  try { localStorage.setItem(SAVED_SEARCH_KEY, JSON.stringify(obj)); } catch { }
  try { if (window.MopasherNative && MopasherNative.setSavedSearch) MopasherNative.setSavedSearch(JSON.stringify(obj)); } catch { }
}
function matchSavedSearch(it, saved) {
  if (!saved || !it) return false;
  if (it.type && it.type !== saved.type) return false;
  const f = saved.filters || {}, n = x => (x === '' || x == null) ? null : Number(x);
  const hay = normAr([it.title, it.location, it.brand, it.model, it.description].filter(Boolean).join(' '));
  if (f.q && !normAr(f.q).split(/\s+/).every(t => hay.includes(t))) return false;
  if (f.loc && !normAr(it.location).includes(normAr(f.loc))) return false;
  if (n(f.pmin) != null && !(it.price >= n(f.pmin))) return false;
  if (n(f.pmax) != null && !(it.price <= n(f.pmax))) return false;
  for (const k of ['deal_type', 'property_type', 'brand', 'condition', 'transmission', 'fuel_type'])
    if (f[k] && String(it[k] ?? '') !== f[k]) return false;
  if (n(f.bedrooms_min) != null && !((it.bedrooms || 0) >= n(f.bedrooms_min))) return false;
  if (n(f.area_min) != null && !((it.area_sqm || 0) >= n(f.area_min))) return false;
  if (n(f.year_min) != null && !(it.year >= n(f.year_min))) return false;
  if (n(f.year_max) != null && !(it.year <= n(f.year_max))) return false;
  return true;
}
function listingAlertLog() {
  try {
    const log = JSON.parse(localStorage.getItem(ALERT_LOG_KEY) || '[]').filter(t => Date.now() - t < 864e5);
    return Array.isArray(log) ? log : [];
  } catch { return []; }
}
function listingAlertAllowed() {
  const log = listingAlertLog();
  return log.length < 2 && (!log.length || Date.now() - log[log.length - 1] >= 4 * 3600e3);
}
function recordListingAlert() {
  try { localStorage.setItem(ALERT_LOG_KEY, JSON.stringify([...listingAlertLog(), Date.now()])); } catch { }
}

// --- Logout lives inside the account only (never in the top bar) ---
async function doLogout(btn) {
  if (btn) btn.disabled = true;
  try { await sb.auth.signOut(); } catch { }
  try { S.user = null; S.unread = 0; S.admin = false; S.suspended = false; } catch { }
  toast('تم تسجيل الخروج');
  if (typeof IS_HOME !== 'undefined' && IS_HOME) {
    if ((location.hash || '#/') !== '#/') location.hash = '#/';
    else if (typeof route === 'function') route();
  } else location.href = 'index.html#/';
  if (typeof chrome === 'function') chrome();
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('[data-logout]');
  if (b) { e.preventDefault(); doLogout(b); }
});

// --- Phone back button: close the top open layer first, one step at a
// time; otherwise report 'home' (double-press to exit) or 'back'. ---
function closeTopLayer() {
  const confirm = $('.confirm-modal.open');
  if (confirm) { if (confirm._resolve) confirm._resolve(false); else confirm.remove(); return true; }
  const photo = $('.photo-sheet:not([hidden])');
  if (photo) { photo.hidden = true; const d = $('#photoDrop'); if (d) d.setAttribute('aria-expanded', 'false'); return true; }
  const cropCancel = $('.crop-modal [data-crop-cancel]');
  if (cropCancel) { cropCancel.click(); return true; }
  const lb = $('.lightbox [data-lx]');
  if (lb) { lb.click(); return true; }
  const rate = $('#rateModal [data-rate-close]');
  if (rate) { rate.click(); return true; }
  if ($('#termsModal')) { closeTerms(); return true; }
  const rep = $('#reportModal.open [data-rx]');
  if (rep) { rep.click(); return true; }
  const ask = $('.modal.open [data-x]');
  if (ask) { ask.click(); return true; }
  try { if (typeof S !== 'undefined' && S.expanded) { closeExpand(); return true; } } catch { }
  const auth = $('#authModal.open');
  if (auth) { closeAuth(); return true; }
  const cel = $('#celebrate.open');
  if (cel) { cel.classList.remove('open'); return true; }
  const ff = $('#ff.open');
  if (ff) { ff.classList.remove('open'); const ft = $('#ft'); if (ft) ft.setAttribute('aria-expanded', 'false');
    const bd = $('.filters-backdrop'); if (bd) bd.hidden = true; document.body.classList.remove('noscroll'); return true; }
  const sug = $('#heroSuggest:not([hidden])');
  if (sug) { sug.hidden = true; return true; }
  if ($('.csel.open')) { closeCustomSelects(); return true; }
  const shell = $('#chatShell.show-thread');
  if (shell) { shell.classList.remove('show-thread'); return true; }
  return false;
}
window.__mopasherHandleBack = function () {
  try { if (closeTopLayer()) return 'handled'; } catch { }
  const h = location.hash || '#/';
  const home = document.body && document.body.dataset.page === 'home' && (h === '#/' || h === '#' || h === '');
  return home ? 'home' : 'back';
};



// ===== [جديد] توحيد أرقام الهاتف (السودان افتراضياً) =====
const CC = '249';
function normPhone(raw) {
  let s = String(raw || '').trim().replace(/[\s\-().]/g, '');
  s = s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  let d;
  if (s.startsWith('+')) d = s.slice(1);
  else if (s.startsWith('00')) d = s.slice(2);
  else if (s.startsWith('0')) d = CC + s.slice(1);
  else if (/^[19]\d{8}$/.test(s)) d = CC + s;
  else d = s;
  if (!/^\d{9,15}$/.test(d)) return null;
  return '+' + d;
}
const phoneTel = raw => normPhone(raw) || String(raw || '').trim();
const phoneWa = raw => (normPhone(raw) || String(raw || '')).replace(/\D/g, '');
// مفاتيح كل دول العالم (ISO + مفتاح الاتصال)، الاسم بالعربية من المتصفح
const PHONE_COUNTRIES = (() => {
  const raw = 'AF93 AL355 DZ213 AS1684 AD376 AO244 AI1264 AQ672 AG1268 AR54 AM374 AW297 AU61 AT43 AZ994 BS1242 BH973 BD880 BB1246 BY375 BE32 BZ501 BJ229 BM1441 BT975 BO591 BQ599 BA387 BW267 BR55 IO246 BN673 BG359 BF226 BI257 KH855 CM237 CA1 CV238 KY1345 CF236 TD235 CL56 CN86 CX61 CC61 CO57 KM269 CG242 CD243 CK682 CR506 CI225 HR385 CU53 CW599 CY357 CZ420 DK45 DJ253 DM1767 DO1809 EC593 EG20 SV503 GQ240 ER291 EE372 SZ268 ET251 FK500 FO298 FJ679 FI358 FR33 GF594 PF689 GA241 GM220 GE995 DE49 GH233 GI350 GR30 GL299 GD1473 GP590 GU1671 GT502 GN224 GW245 GY592 HT509 HN504 HK852 HU36 IS354 IN91 ID62 IR98 IQ964 IE353 IM44 IL972 IT39 JM1876 JP81 JE44 JO962 KZ7 KE254 KI686 KP850 KR82 KW965 KG996 LA856 LV371 LB961 LS266 LR231 LY218 LI423 LT370 LU352 MO853 MG261 MW265 MY60 MV960 ML223 MT356 MH692 MQ596 MR222 MU230 YT262 MX52 FM691 MD373 MC377 MN976 ME382 MS1664 MA212 MZ258 MM95 NA264 NR674 NP977 NL31 NC687 NZ64 NI505 NE227 NG234 NU683 NF672 MK389 MP1670 NO47 OM968 PK92 PW680 PS970 PA507 PG675 PY595 PE51 PH63 PL48 PT351 PR1787 QA974 RE262 RO40 RU7 RW250 BL590 SH290 KN1869 LC1758 MF590 PM508 VC1784 WS685 SM378 ST239 SA966 SN221 RS381 SC248 SL232 SG65 SX1721 SK421 SI386 SB677 SO252 ZA27 SS211 ES34 LK94 SD249 SR597 SJ47 SE46 CH41 SY963 TW886 TJ992 TZ255 TH66 TL670 TG228 TK690 TO676 TT1868 TN216 TR90 TM993 TC1649 TV688 UG256 UA380 AE971 GB44 US1 UY598 UZ998 VU678 VA379 VE58 VN84 VG1284 VI1340 WF681 EH212 YE967 ZM260 ZW263 AX358 GG44 XK383'.split(' ').map(s => [s.slice(2), s.slice(0, 2)]);
  let names = null;
  try { names = new Intl.DisplayNames(['ar'], { type: 'region' }); } catch (e) {}
  const list = raw.map(([code, iso]) => ({ code, iso, name: (names && names.of(iso)) || iso }));
  const sd = list.find(c => c.iso === 'SD');
  const rest = list.filter(c => c.iso !== 'SD').sort((a, b) => a.name.localeCompare(b.name, 'ar'));
  return [sd, ...rest];
})();
const PHONE_DEFAULT_ISO = { '1': 'US', '7': 'RU', '44': 'GB', '61': 'AU', '47': 'NO', '358': 'FI', '212': 'MA', '590': 'GP', '599': 'CW' };
function splitPhone(raw) {
  const full = normPhone(raw);
  if (!full) return { code: '249', iso: 'SD', value: '249|SD', local: String(raw || '').replace(/^0/, '') };
  const digits = full.slice(1);
  const codes = [...new Set(PHONE_COUNTRIES.map(c => c.code))].sort((a, b) => b.length - a.length);
  const code = codes.find(c => digits.startsWith(c));
  if (!code) return { code: '249', iso: 'SD', value: '249|SD', local: digits };
  const iso = PHONE_DEFAULT_ISO[code] || (PHONE_COUNTRIES.find(c => c.code === code) || {}).iso || 'SD';
  return { code, iso, value: code + '|' + iso, local: digits.slice(code.length) };
}
function phoneFieldHTML(id, value = '', label = 'رقم الهاتف') {
  const p = splitPhone(value);
  return `<div class="f phone-field"><label for="${id}">${label}</label>
    <div class="phone-row" dir="ltr">
      <select class="in phone-code" id="${id}Code" aria-label="مفتاح الدولة">${PHONE_COUNTRIES.map(c=>`<option value="${c.code}|${c.iso}" ${c.iso===p.iso?'selected':''}>+${c.code} ${c.name}</option>`).join('')}</select>
      <input class="in phone-local" id="${id}" type="tel" inputmode="tel" required autocomplete="tel-national" dir="ltr" placeholder="912345678" value="${esc(p.local)}">
    </div><small class="field-hint">اختر مفتاح الدولة ثم اكتب الرقم بدون الصفر الأول.</small></div>`;
}
function phoneValue(id) {
  const raw = ($('#' + id)?.value || '').trim();
  if (/^\+|^00/.test(raw.replace(/[\s\-().]/g,''))) return normPhone(raw);
  const code = (($('#' + id + 'Code')?.value || '249|SD').split('|')[0]);
  const local = raw.replace(/[^\d]/g,'').replace(/^0+/,'');
  return local ? normPhone('+' + code + local) : null;
}
function passwordFieldHTML(id, label, { required = true, minlength = 8, autocomplete = 'new-password', placeholder = '••••••••' } = {}) {
  return `<div class="f"><label for="${id}">${label}</label><div class="pw-wrap"><input class="in" id="${id}" type="password" ${required?'required':''} minlength="${minlength}" autocomplete="${autocomplete}" dir="ltr" placeholder="${placeholder}"><button type="button" class="pw-toggle" data-pw-toggle="${id}" aria-label="إظهار كلمة المرور" aria-pressed="false">${ico('eye')}</button></div></div>`;
}
function bindPasswordToggles(scope = document) {
  $$('[data-pw-toggle]', scope).forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.onclick = () => {
      const input = document.getElementById(btn.dataset.pwToggle);
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.innerHTML = ico(show ? 'eyeoff' : 'eye');
      btn.setAttribute('aria-label', show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور');
      btn.setAttribute('aria-pressed', String(show));
      input.focus({ preventScroll: true });
    };
  });
}

function toast(msg, bad, duration = 3800) {
  const t = Object.assign(document.createElement('div'), { className: 'toast' + (bad ? ' bad' : ''), innerHTML: `${ico(bad ? 'info' : 'check')}<span>${esc(msg)}</span>` });
  $('.toasts').append(t); setTimeout(() => t.remove(), duration);
}

// ===== موشن =====
function reveal(scope = document) {
  // بطاقات المساطر (أفقي/عمودي) تظهر فوراً: مراقب التقاطع داخل مسطرة
  // الشرائط كان يترك آخر بطاقة فارغة أو مقصوصة عند نهاية التمرير.
  $$('.hscroll .reveal:not(.in), .vscroll .reveal:not(.in)', scope).forEach(el => el.classList.add('in'));
  const els = $$('.reveal:not(.in)', scope);
  if (!els.length) return;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(el => el.classList.add('in')); return;
  }
  document.documentElement.classList.add('reveal-on');
  if (!reveal._io) {
    reveal._io = new IntersectionObserver((es) => {
      es.filter(e => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty('--d', Math.min(i, 6) * 55 + 'ms');
        e.target.classList.add('in'); reveal._io.unobserve(e.target);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -28px 0px' });
  }
  els.forEach(el => { if (!el._revealObserved) { el._revealObserved = true; reveal._io.observe(el); } });
}

function fabStops() {
  const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  const headerH = ($('.top')?.offsetHeight || 76) + 12;
  const at = sel => {
    const el = $(sel); if (!el) return null;
    return Math.max(0, Math.min(max, el.getBoundingClientRect().top + scrollY - headerH));
  };
  const re = at('#homeRealEstate'), ca = at('#homeCars');
  const home = IS_HOME && (!location.hash || location.hash === '#/' || location.hash === '#') && re != null && ca != null;
  if (home) return [
    { top: re, label: 'العقارات', aria: 'النزول إلى قسم العقارات' },
    { top: ca, label: 'السيارات', aria: 'النزول إلى قسم السيارات' },
    { top: max, label: 'النهاية', aria: 'النزول إلى نهاية الصفحة' }
  ].filter((x, i, a) => x.top > 40 && (i === 0 || x.top > a[i - 1].top + 40));
  return [{ top: max, label: 'الأسفل', aria: 'النزول إلى الأسفل' }];
}
function fabNext() {
  return fabStops().find(x => x.top > scrollY + 28) || null;
}
function initUI() {
  initCardSlideshows();
  initMagneticButtons();
  if (!initUI._w) {
    initUI._w = true;
    let raf = null;
    initUI._upd = () => {
      raf = null;
      const bar = $('#progress i'), fab = $('#fab'); if (!bar || !fab) return;
      const h = Math.max(0, document.documentElement.scrollHeight - innerHeight);
      bar.style.width = (h > 0 ? Math.min(1, scrollY / h) * 100 : 0) + '%';
      const next = fabNext();
      const home = IS_HOME && (!location.hash || location.hash === '#/' || location.hash === '#') && $('#homeRealEstate');
      const footEl = $('.foot'); const nearFoot = footEl && footEl.getBoundingClientRect().top < innerHeight - 40; fab.classList.toggle('show', (!!home || scrollY > 280) && !nearFoot && scrollY < h - 120);
      fab.classList.toggle('down', !!next);
      fab.setAttribute('aria-label', next ? next.aria : 'العودة إلى الأعلى');
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(initUI._upd); };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue, { passive: true });
    addEventListener('hashchange', () => setTimeout(queue, 60));
  }
  const fab = $('#fab');
  if (!fab) return;
  if (!fab.dataset.bound) {
    fab.dataset.bound = '1';
    if (matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let raf = null;
      fab.addEventListener('pointermove', (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          raf = null;
          const r = fab.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / r.width * 8;
          const dy = (e.clientY - (r.top + r.height / 2)) / r.height * 8;
          fab.style.transform = `translate(${dx}px,${dy}px) scale(1.04)`;
        });
      }, { passive: true });
      fab.addEventListener('pointerleave', () => { fab.style.transform = ''; });
    }
    fab.onclick = () => {
      const next = fabNext();
      scrollTo({ top: next ? next.top : 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      setTimeout(() => initUI._upd && initUI._upd(), 650);
    };
  }
  initUI._upd();
}

function confetti() {
  const cv = $('#confetti'); if (!cv) return;
  const ctx = cv.getContext('2d'); cv.classList.add('on');
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#075E54', '#0A7A6B', '#F06423', '#FF9A5C', '#FFF3DF', '#7FB8AD'];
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
  const onKey = e => { if (e.key === 'Escape') close(); };
  const close = () => { m.classList.remove('open'); removeEventListener('keydown', onKey); };
  m.onclick = e => { if (e.target === m) close(); };
  setTimeout(close, 6500);
  if ($('#celGo')) $('#celGo').onclick = close;
  addEventListener('keydown', onKey);
}

function ribbon(text = 'تم نشر إعلانك بنجاح 🎉', href = '') {
  const r = $('#ribbon'); if (!r) return;
  r.innerHTML = `<div class="wrap"><b>${esc(text)}</b>${href ? `<a class="btn btn-h" href="${href}">متابعة</a>` : ''}<button class="rx" aria-label="إغلاق">${ico('x')}</button></div>`;
  r.classList.add('show');
  const hide = () => r.classList.remove('show');
  $('.rx', r).onclick = hide;
  clearTimeout(ribbon._t); ribbon._t = setTimeout(hide, 9000);
}

// ===== [جديد] حذف الصور من التخزين =====
const IMG_BUCKET = 'listing-images';
function imgPath(url) { const m = String(url || '').split('/' + IMG_BUCKET + '/'); return m.length > 1 ? decodeURIComponent(m[1].split('?')[0]) : null; }
async function removeImages(urls) {
  if (!sb || !urls || !urls.length) return;
  const paths = urls.map(imgPath).filter(Boolean);
  if (!paths.length) return;
  try { await sb.storage.from(IMG_BUCKET).remove(paths); } catch (e) { console.warn('image cleanup failed', e); }
}
async function removeDoc(path) {
  if (!sb || !path) return;
  try { await sb.storage.from('ownership-docs').remove([path]); } catch (e) { console.warn('doc cleanup failed', e); }
}
// تجهيز مستند الملكية: صورة (تُضغط) أو PDF
async function prepDoc(file) {
  const isPdf = file.type === 'application/pdf';
  if (!isPdf && !file.type.startsWith('image/')) throw new Error('المستند يجب أن يكون صورة أو ملف PDF');
  if (isPdf) { if (file.size > 5 * 1024 * 1024) throw new Error('ملف PDF أكبر من 5 ميجا'); return file; }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('تعذّر قراءة الصورة، جرّب صورة JPG أو PNG')); i.src = url; });
    const k = Math.min(1, 2200 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); ctx.drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.85));
    if (!blob) throw new Error('تعذّرت معالجة الصورة');
    return new File([blob], (file.name || 'doc').replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg' });
  } finally { URL.revokeObjectURL(url); }
}
const tmo = (p, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(what + ' استغرق وقتاً طويلاً. تحقق من الاتصال، ومن أنك شغّلت ملف SQL كاملاً في Supabase.')), 45000))]);
const uid = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
function errMsg(e) {
  const m = (e && e.message) || '';
  if (/Invalid login/i.test(m)) return 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
  if (/already registered/i.test(m)) return 'هذا البريد مسجّل من قبل، جرّب تسجيل الدخول';
  if (/Password should/i.test(m)) return 'كلمة المرور قصيرة، استخدم 8 أحرف على الأقل';
  if (/not confirmed/i.test(m)) return 'فعّل بريدك أولاً من الرسالة التي وصلتك';
  if (/bucket not found/i.test(m)) return 'مخزن الصور غير موجود، شغّل جزء Storage من ملف SQL';
  if (/does not exist|schema cache/i.test(m)) return 'جداول قاعدة البيانات غير موجودة أو ناقصة، شغّل ملف SQL كاملاً';
  if (/report_limit/i.test(m)) return 'وصلت للحد اليومي للبلاغات، شكراً لمساهمتك';
  if (/rate_limit/i.test(m)) return 'أرسلت رسائل كثيرة في وقت قصير، انتظر قليلاً ثم حاول مرة أخرى';
  if (/contact_limit/i.test(m)) return 'وصلت للحد اليومي لعرض بيانات التواصل، حاول غداً';
  if (/account_suspended/i.test(m)) return 'حسابك موقوف ولا يمكنك عرض بيانات التواصل';
  if (/listing_not_available/i.test(m)) return 'هذا الإعلان غير متاح حالياً';
  if (/own_listing/i.test(m)) return 'هذا إعلانك';
  if (/admin_account_cannot_delete/i.test(m)) return 'لا يمكن طلب حذف حساب الإدارة من الموقع';
  if (/deletion_request_not_found/i.test(m)) return 'لا يوجد طلب حذف قيد المعالجة';
  if (/account_deletion_grace_expired/i.test(m)) return 'انتهت مهلة الـ3 أيام، وحسابك في طريقه للحذف النهائي';
  if (/account_deletion_pending/i.test(m)) return 'حسابك قيد الحذف ولا يمكن استعماله حالياً';
  if (/maximum allowed size|too large|mime type/i.test(m)) return 'الصورة غير مقبولة: حجمها كبير أو نوعها غير مسموح';
  if (/listing_rate_limit/i.test(m)) return 'وصلت لحد نشر الإعلانات المسموح، انتظر قليلاً ثم حاول مرة أخرى';
  if (/invalid_listing_image/i.test(m)) return 'إحدى صور الإعلان غير صالحة، ارفع الصور من داخل الموقع';
  if (/violates check constraint/i.test(m)) return 'بعض بيانات الإعلان خارج الحدود المسموحة، راجع الحقول وحاول مرة أخرى';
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
        removeEventListener('keydown', onEsc);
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
S.admin = false; S.suspended = false; S.cmp = loadCmp(); S.cur = null;
const IS_HOME = document.body.dataset.page === 'home';
const BASE = IS_HOME ? '' : 'index.html';

// ===== [جديد] المقارنة: الحالة تُحفظ بين الصفحات =====
function loadCmp() {
  try { const o = JSON.parse(localStorage.getItem('mubashir:cmp') || 'null'); if (o && Array.isArray(o.ids)) return { type: o.type || null, ids: o.ids.slice(0, 3).map(String), meta: o.meta || {} }; } catch { }
  return { type: null, ids: [], meta: {} };
}
const saveCmp = () => { try { localStorage.setItem('mubashir:cmp', JSON.stringify(S.cmp)); } catch { } };

const PUBLIC_COLS = {
  real_estate: 'id,seller_id,title,description,price,currency,location,images,status,closed_at,is_hidden,verified,views,rating_avg,rating_count,created_at,deal_type,property_type,area_sqm,bedrooms,bathrooms,floor_number',
  car: 'id,seller_id,title,description,price,currency,location,images,status,closed_at,is_hidden,verified,views,rating_avg,rating_count,created_at,brand,model,year,condition,fuel_type,transmission,mileage,color'
};
S.counts = S.counts || { real_estate: null, car: null };
S.catalogLoaded = S.catalogLoaded || { real_estate: false, car: false };
S.catalogPromise = S.catalogPromise || {};
function mergeItems(type, rows) {
  const map = new Map((S.items[type] || []).map(i => [String(i.id), i]));
  (rows || []).forEach(r => map.set(String(r.id), { ...r, type }));
  S.items[type] = [...map.values()].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  return S.items[type];
}
async function fetchType(type, { limit = 300, rated = false } = {}) {
  if (DEMO) return DEMO_ITEMS.filter(i => i.type === type).slice(0, limit);
  let q = sb.from(TYPES[type].publicTable).select(PUBLIC_COLS[type]).eq('is_hidden', false);
  q = rated
    ? q.order('rating_avg', { ascending: false, nullsFirst: false }).order('rating_count', { ascending: false }).order('created_at', { ascending: false })
    : q.order('created_at', { ascending: false });
  const { data, error } = await q.limit(limit);
  if (error) throw error;
  return data.map(r => ({ ...r, type }));
}
async function loadHomeType(type) {
  if (DEMO) {
    const items = await fetchType(type);
    S.counts[type] = items.length;
    S.catalogLoaded[type] = true;
    return mergeItems(type, items);
  }
  const [latest, rated, counted] = await Promise.all([
    fetchType(type, { limit: 20 }),
    fetchType(type, { limit: 20, rated: true }),
    sb.from(TYPES[type].publicTable).select('id', { count: 'exact', head: true }).eq('is_hidden', false)
  ]);
  if (counted.error) throw counted.error;
  S.counts[type] = counted.count || 0;
  return mergeItems(type, [...latest, ...rated]);
}
async function ensureCatalog(type) {
  if (S.catalogLoaded[type]) return S.items[type];
  if (!S.catalogPromise[type]) {
    S.catalogPromise[type] = fetchType(type, { limit: 120 })
      .then(rows => {
        mergeItems(type, rows);
        S.catalogLoaded[type] = true;
        loadAllRatingSummaries();
        // fetch the rest quietly in the background
        fetchType(type, { limit: 300 }).then(more => {
          mergeItems(type, more);
          if (typeof S._browseRender === 'function' && (location.hash||'').startsWith(type === 'car' ? '#/cars' : '#/real-estate')) S._browseRender();
        }).catch(() => {});
        return S.items[type];
      })
      .finally(() => { delete S.catalogPromise[type]; });
  }
  return S.catalogPromise[type];
}
async function loadAll() {
  S.items = { real_estate: [], car: [] };
  await Promise.all([loadHomeType('real_estate'), loadHomeType('car')]);
  await loadAllRatingSummaries();
}
async function loadFavs() {
  S.favs = new Set();
  if (!sb || !S.user) return;
  const { data } = await sb.from('favorites').select('item_type,item_id');
  (data || []).forEach(f => S.favs.add(f.item_type + ':' + f.item_id));
}

// ===== الهيكل العام =====
const logo = `<span class="brand-logo" role="img" aria-label="شعار مباشر"></span>`;
function chrome() {
  $('#top').innerHTML = (S.suspended ? `<div class="demo">حسابك موقوف مؤقتاً: يمكنك التصفّح لكن لا يمكنك النشر أو إرسال الرسائل. راجع رسائل الإدارة في حسابك.</div>` : '') + (DEMO ? `<div class="demo">وضع تجريبي: ضع مفتاح Supabase في script.js لتفعيل التسجيل والنشر</div>` : '') + `
  <header class="top"><div class="wrap">
    <a class="logo" href="${BASE || 'index.html'}#/">${logo}مباشر</a>
    <nav class="nav" id="nav" aria-label="القائمة الرئيسية">
      <a href="${BASE}#/real-estate" data-nav="real-estate">${ico('building')}عقارات</a>
      <a href="${BASE}#/cars" data-nav="cars">${ico('car')}سيارات</a>
      ${S.admin ? `<a href="${BASE}#/admin" data-nav="admin">${ico('dash')}لوحة التحكم</a>` : ''}
    </nav>
    <div class="acts"><button type="button" class="btn btn-o lang-btn" id="langBtn" aria-label="Language / اللغة">${SET.lang === 'en' ? 'عربي' : 'EN'}</button>
      <a class="btn btn-h add-btn" href="${BASE}#/add" aria-label="أضف إعلانك">${ico('plus')}<span class="hide-m">أضف إعلانك</span></a>
      ${S.user ? `<a class="btn btn-o account-btn" href="${BASE}#/account" aria-label="حسابي">${ico('user')}<span class="hide-m">حسابي</span>${S.unread ? `<span class="bdg">${S.unread}</span>` : ''}</a>`
        : `<button class="btn btn-o" id="loginBtn">دخول</button><button class="btn btn-p reg-btn" id="regBtn">حساب جديد</button>`}
    </div></div></header>`;
  $('#bottom').innerHTML = `<footer class="foot"><div class="wrap"><a class="logo" href="index.html#/">${logo}مباشر</a>
    <nav><a href="${BASE}#/real-estate">عقارات</a><a href="${BASE}#/cars">سيارات</a><a href="${BASE}#/add">أضف إعلانك</a><a href="${BASE}#/privacy">السياسة والخصوصية</a></nav>
    <small>© ${new Date().getFullYear()} مباشر. المنصة تربط البائع بالمشتري، والاتفاق والدفع يتمان بينهما مباشرة.</small></div></footer>
    <div class="modal auth-modal" id="authModal" role="dialog" aria-modal="true" aria-labelledby="amT"><div class="mc auth-mc">
      <header class="auth-head"><div class="auth-brand">${logo}<div class="auth-brand-copy"><span class="auth-eyebrow">مباشر · من المالك إليك</span><h2 id="amT"></h2><p id="amSub">من البائع إلى المشتري، بدون وسيط</p></div></div><button class="x" id="amX" aria-label="إغلاق">${ico('x')}</button><span class="auth-route" aria-hidden="true"></span></header>
      <form id="authForm" novalidate></form><div class="sw" id="amSw"></div></div></div>
    <nav class="app-tabbar" aria-label="التنقل الرئيسي">
      <a href="${BASE || 'index.html'}#/" data-app-nav="home">${ico('home')}<span>الرئيسية</span></a>
      <a href="${BASE}#/real-estate" data-app-nav="real-estate">${ico('building')}<span>عقارات</span></a>
      <a href="${BASE}#/cars" data-app-nav="cars">${ico('car')}<span>سيارات</span></a>
      <a href="${BASE}#/account/favs" data-app-nav="favs">${ico('heart')}<span>المفضلة</span>${S.favs.size ? `<b>${S.favs.size}</b>` : ''}</a>
      <a href="${BASE}#/account" data-app-nav="account">${ico('user')}<span>حسابي</span>${S.unread ? `<b>${S.unread}</b>` : ''}</a>
    </nav>
    <div id="cmpbar"></div>
    <div class="toasts" aria-live="polite"></div>
    <div id="progress"><i></i></div>
    <div id="ribbon" role="status"></div>
    <button id="fab" type="button" aria-label="النزول إلى الأسفل">${ico('arrowL')}</button>
    <div class="modal" id="celebrate" role="dialog" aria-modal="true"><div class="cc"></div></div>
    <canvas id="confetti"></canvas>`;
  if ($('#langBtn')) $('#langBtn').onclick = () => setLang(SET.lang === 'en' ? 'ar' : 'en');
  if ($('#loginBtn')) { $('#loginBtn').onclick = () => openAuth('login'); $('#regBtn').onclick = () => openAuth('register'); }
  const headerLogo = $('.top .logo');
  if (headerLogo) headerLogo.addEventListener('click', () => {
    headerLogo.classList.remove('logo-pop');
    void headerLogo.offsetWidth;
    headerLogo.classList.add('logo-pop');
    setTimeout(() => headerLogo.classList.remove('logo-pop'), 700);
  });
  $$('[data-app-nav]').forEach(a => a.onclick = e => {
    if (S.user || !['favs','account'].includes(a.dataset.appNav)) return;
    e.preventDefault();
    const target = a.getAttribute('href');
    requireAuth(() => { location.href = target; });
  });
  $('#amX').onclick = closeAuth; $('#authModal').onclick = e => { if (e.target.id === 'authModal') closeAuth(); };
  if (!chrome._k) { chrome._k = true; document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAuth(); }); }
  markNav(); renderCmpBar();
}
function markNav() {
  const h = location.hash || '#/';
  $$('[data-nav]').forEach(a => a.classList.toggle('on', IS_HOME && h.startsWith('#/' + a.dataset.nav)));
  $$('[data-app-nav]').forEach(a => {
    const k = a.dataset.appNav;
    const on = IS_HOME && (k === 'home' ? (h === '#/' || h === '#' || h === '') : k === 'favs' ? h.startsWith('#/account/favs') : k === 'account' ? (h.startsWith('#/messages') || (h.startsWith('#/account') && !h.startsWith('#/account/favs'))) : h.startsWith('#/' + k));
    a.classList.toggle('on', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}


let turnstileToken = '', turnstileWidget = null;
function loadTurnstile() {
  if (!TURNSTILE_SITE_KEY) return Promise.resolve(false);
  if (window.turnstile) return Promise.resolve(true);
  return new Promise(resolve => {
    const sc = document.createElement('script');
    sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    sc.async = true; sc.defer = true; sc.referrerPolicy = 'no-referrer';
    sc.onload = () => resolve(true); sc.onerror = () => resolve(false);
    document.head.append(sc);
  });
}
async function renderTurnstile() {
  const box = $('#turnstileBox');
  turnstileToken = ''; turnstileWidget = null;
  if (!box || !TURNSTILE_SITE_KEY) return;
  box.innerHTML = '<span class="captcha-loading">جاري تجهيز التحقق من أنك لست روبوتاً…</span>';
  if (!await loadTurnstile() || !box.isConnected) { box.innerHTML = '<span class="captcha-loading bad">تعذّر تحميل التحقق، حدّث الصفحة وحاول مرة أخرى</span>'; return; }
  box.innerHTML = '';
  turnstileWidget = window.turnstile.render(box, {
    sitekey: TURNSTILE_SITE_KEY, theme: resolvedTheme(), language: SET.lang === 'en' ? 'en' : 'ar',
    callback: token => { turnstileToken = token; },
    'expired-callback': () => { turnstileToken = ''; },
    'error-callback': () => { turnstileToken = ''; }
  });
}
function resetTurnstile() {
  turnstileToken = '';
  if (window.turnstile && turnstileWidget !== null) window.turnstile.reset(turnstileWidget);
}

// رابط رجوع صريح لرسائل التأكيد والاستعادة: دائماً index.html داخل مجلد الموقع
// (مثلاً /Mopasher/index.html) وليس جذر النطاق.
function authRedirectUrl() {
  let path = location.pathname || '/';
  if (path.endsWith('/')) path += 'index.html';
  else if (/\.html?$/i.test(path)) path = path.replace(/[^/]+$/, 'index.html');
  else path += '/index.html';
  return location.origin + path;
}
function readAuthReturn() {
  const q = new URLSearchParams(location.search);
  const h = new URLSearchParams(location.hash.replace(/^#\/?/, ''));
  const type = q.get('type') || h.get('type');
  const error = q.get('error_description') || h.get('error_description') || q.get('error') || h.get('error');
  const code = q.get('code');
  const accessToken = h.get('access_token');
  const refreshToken = h.get('refresh_token');
  const authTypes = ['signup', 'recovery', 'invite', 'magiclink', 'email_change'];
  // روابط PKCE ترجع بـ code فقط دون type؛ نعرف نوعها من الطلب الذي بدأناه هنا
  // (مهم خصوصاً داخل التطبيق حيث يفتح رابط الاستعادة التطبيق مباشرة).
  let pending = null;
  try { pending = sessionStorage.getItem('mubashir:pendingAuthType'); } catch { }
  const finalType = authTypes.includes(type) ? type : (authTypes.includes(pending) && (code || accessToken) ? pending : null);
  if (!finalType && !error) return null;
  return { type: finalType, error, code, accessToken, refreshToken };
}
function cleanAuthReturnUrl() {
  try { history.replaceState(null, '', location.pathname + '#/'); } catch { }
}
function showAuthNotice(title, message, buttonLabel = 'فهمت', onButton = null) {
  authMode = 'notice'; afterAuth = null;
  $('#amT').textContent = title;
  const amSub = $('#amSub'); if (amSub) amSub.textContent = 'مباشر — من البائع إلى المشتري، بدون وسيط';
  $('#authForm').innerHTML = `<p class="auth-notice" role="status">${esc(message)}</p><button type="button" class="btn btn-p btn-w" id="authNoticeBtn">${esc(buttonLabel)}</button>`;
  $('#amSw').innerHTML = '';
  $('#authNoticeBtn').onclick = () => { if (onButton) onButton(); else closeAuth(); };
  $('#authModal').classList.add('open');
  setTimeout(() => $('#authNoticeBtn')?.focus(), 50);
}
function openRecoveryPassword() {
  authMode = 'newPassword'; afterAuth = null;
  $('#amT').textContent = 'تعيين كلمة مرور جديدة';
  const amSub = $('#amSub'); if (amSub) amSub.textContent = 'اكتب كلمة مرور جديدة لحسابك في مباشر';
  $('#authForm').innerHTML = `
    ${passwordFieldHTML('recoveryPw', 'كلمة المرور الجديدة')}
    ${passwordFieldHTML('recoveryPw2', 'تأكيد كلمة المرور الجديدة')}
    <small class="field-hint auth-pw-hint">8 أحرف على الأقل، واكتبها مرتين للتأكد منها.</small>
    <div class="err" id="amErr" role="alert"></div>
    <button class="btn btn-p btn-w" type="submit">حفظ كلمة المرور الجديدة</button>`;
  $('#amSw').innerHTML = '';
  bindPasswordToggles($('#authForm'));
  $('#authModal').classList.add('open');
  setTimeout(() => $('#recoveryPw')?.focus(), 50);
}
async function handleAuthReturn(ret, refresh) {
  if (!ret || DEMO) return;
  let session = null;
  try { session = (await sb.auth.getSession()).data.session || null; } catch { }
  // احتياط آمن لو لم يعالج العميل الرابط تلقائياً (PKCE أو implicit).
  if (!session && ret.code) {
    try {
      const r = await sb.auth.exchangeCodeForSession(ret.code);
      if (!r.error) session = r.data.session || null;
    } catch { }
  }
  if (!session && ret.accessToken && ret.refreshToken) {
    try {
      const r = await sb.auth.setSession({ access_token: ret.accessToken, refresh_token: ret.refreshToken });
      if (!r.error) session = r.data.session || null;
    } catch { }
  }
  if (session) await refresh();
  try { sessionStorage.removeItem('mubashir:pendingAuthType'); } catch { }
  cleanAuthReturnUrl();
  if (ret.error && !session) {
    toast('تعذّر إكمال رابط البريد: قد يكون منتهياً أو مستخدماً من قبل. اطلب رابطاً جديداً وحاول مرة أخرى.', true, 12000);
    if (ret.type === 'recovery') openAuth('reset');
    return;
  }
  if (ret.type === 'recovery') {
    if (session) openRecoveryPassword();
    else {
      toast('رابط استعادة كلمة المرور غير صالح أو منتهٍ، اطلب رابطاً جديداً.', true, 12000);
      openAuth('reset');
    }
    return;
  }
  if (session) toast('تم تفعيل حسابك وتسجيل دخولك بنجاح، أهلاً بك في مباشر', false, 10000);
  else {
    toast('تم تأكيد بريدك بنجاح، سجّل دخولك الآن للمتابعة', false, 10000);
    openAuth('login');
  }
}

function captchaOptions() {
  if (!TURNSTILE_SITE_KEY) return {};
  if (!turnstileToken) throw new Error('أكمل التحقق من أنك لست روبوتاً أولاً');
  return { captchaToken: turnstileToken };
}
const googleMark = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.1 3.7-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5L1.3 17.3C3.3 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4L1.3 6.7C.5 8.3 0 10.1 0 12s.5 3.7 1.3 5.3l3.9-2.9z"/><path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.7l3.9 2.9c.9-2.8 3.6-4.9 6.8-4.9z"/></svg>`;
// إخفاء مؤقت لزر Facebook لحدي اكتمال توثيق Meta؛ غيّرها true لإرجاعه
const SHOW_FACEBOOK_LOGIN = false;
const facebookMark = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M16.8 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.6-.1-1.4-.2-2.2-.2-2.2 0-3.7 1.3-3.7 3.8V11H11v3h2.8v7h3z"/></svg>`;
async function oauthLogin(provider) {
  const err = $('#amErr');
  if (authMode === 'register' && !$('#termsAgree')?.checked) {
    if (err) err.textContent = 'لازم توافق على سياسة الاستخدام والخصوصية أولاً قبل إنشاء الحساب';
    $('#termsAgree')?.focus();
    return;
  }
  try {
    sessionStorage.setItem('mubashir:oauthReturn', location.hash || '#/');
    const redirectTo = location.origin + location.pathname;
    const { error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo } });
    if (error) throw error;
  } catch (x) {
    if (err) err.textContent = 'تعذّر بدء الدخول بـ ' + (provider === 'google' ? 'Google' : 'Facebook') + '. تأكد أن المزود مفعّل في Supabase. ' + errMsg(x);
  }
}


// ===== سياسة الاستخدام والخصوصية (نص واحد للصفحة ونافذة التسجيل) =====
function termsHTML() {
  return `
  <p class="sub">آخر تحديث: 21 ديسمبر 2026. هذه السياسة تجمع شروط الاستخدام وسياسة الخصوصية في نص واحد، وتنطبق على موقع مباشر وتطبيقه. بإنشاء حساب أو استخدام المنصة بأي صورة، أنت تقرّ بأنك قرأت هذه السياسة وفهمتها وتوافق عليها؛ وإذا لم توافق على أي بند منها، لا تنشئ حساباً ولا تستخدم المنصة.</p>
  <h2>1. طبيعة المنصة</h2>
  <p>مباشر منصة إعلانات إلكترونية للعقارات والسيارات، غايتها وصل المالك مباشرة بالمشتري أو المستأجر دون وسيط، وتقليل العمولات والوسطاء. يعرض المالك إعلانه بنفسه، ويتواصل الطرفان مباشرة بالهاتف أو واتساب أو رسائل المنصة، ويتفقان ويتعاقدان ويدفعان خارج المنصة وعلى مسؤوليتهما وحدهما. مباشر ليست وكالة عقارية ولا معرض سيارات ولا جهة تمويل أو تقييم أو فحص.</p>
  <h2>2. الحساب وأهلية الاستخدام</h2>
  <p>يجب أن تكون بيانات حسابك صحيحة ومحدّثة، وأن تكون مخوّلاً قانوناً بالتصرف في ما تعرضه. حسابك شخصي؛ لا تنشئ حسابات متعددة للتحايل على حظر أو حدود، ولا تسمح لغيرك باستخدام حسابك. حافظ على سرية كلمة مرورك ورموز التحقق، ولا تشاركها مع أي شخص بمن فيهم من يدّعي أنه من إدارة مباشر؛ فالإدارة لا تطلبها أبداً. كل نشاط يتم من حسابك يُعد صادراً منك، ما لم تبلغنا فوراً عن اختراقه وتغيّر كلمة المرور.</p>
  <h2>3. مسؤولية المستخدم عن إعلانه</h2>
  <p>أنت مسؤول مسؤولية كاملة وحدك عن صحة إعلانك ودقته واكتماله: الملكية أو الحق القانوني في العرض، والصور، والسعر والعملة، والمواصفات والمساحة والموديل والحالة، والموقع، وأي عيوب أو التزامات جوهرية تعرفها. لا تنشر صوراً أو بيانات أو مستندات تخص غيرك دون إذنه، ولا صوراً مضللة لا تمثل العقار أو السيارة المعروضة فعلاً. حدّث إعلانك عند أي تغيير جوهري، وأغلقه أو احذفه فور البيع أو التأجير أو العدول عن العرض.</p>
  <h2>4. الممنوعات</h2>
  <p>يُمنع منعاً باتاً: الاحتيال والتضليل وانتحال شخصية الغير؛ الإعلانات الوهمية أو المكررة أو لما لا تملكه أو لا يوجد؛ طلب عربون أو تحويل مالي قبل المعاينة والتحقق أو عبر روابط دفع مشبوهة؛ المحتوى المخالف للقانون أو الآداب العامة؛ الروابط والملفات الضارة؛ جمع بيانات المستخدمين أو إزعاجهم أو التسويق غير المرغوب عبر الرسائل أو أرقام التواصل؛ التقييمات أو البلاغات الكيدية؛ ومحاولة اختراق المنصة أو التحايل على حدودها الأمنية أو المعدلات أو أنظمة الحماية، أو إعادة نشر محتوى المنصة آلياً دون إذن.</p>
  <h2>5. دور المنصة وحدود مسؤوليتها</h2>
  <p>مباشر منصة عرض وتواصل فقط، وليست طرفاً في أي بيع أو شراء أو إيجار، ولا وكيلاً أو وسيطاً أو ضامناً لأي طرف. لا تضمن المنصة صحة كل إعلان، ولا حالة العقار أو السيارة أو سلامتهما أو خلوهما من العيوب، ولا إتمام أي صفقة، ولا قدرة أي طرف على الوفاء بالتزاماته، ولا الأسعار المعلنة. علامة «موثّق» تعني فقط أن الإدارة راجعت مستند ملكية مقدَّماً وقت المراجعة، ولا تُعد ضماناً قانونياً للملكية أو خلو الأصل من النزاعات أو الرهون أو الحجوزات. إلى أقصى حد تسمح به القوانين السارية، لا تتحمل المنصة مسؤولية أي خسارة تنشأ عن الاعتماد على إعلان، أو عن اتفاق أو دفع بين المستخدمين، أو عن انقطاع مؤقت للخدمة أو أخطاء تقنية، دون إخلال بأي مسؤولية لا يجوز استبعادها قانوناً.</p>
  <h2>6. واجب المشتري والمستأجر</h2>
  <p>قبل أي دفع أو توقيع: عاين العقار أو السيارة بنفسك أو بوكيل تثق به، وتأكد من هوية المالك وأوراق الملكية والتراخيص وسجل السيارة وخلوها من الرهون والمخالفات، واستعن بخبير أو محامٍ عند الحاجة، واتفق كتابةً على السعر والشروط ومواعيد التسليم، ولا تحوّل عربوناً لشخص لم تقابله ولم تتحقق منه. أي اتفاق أو دفع يتم بين الطرفين مباشرة وعلى مسؤوليتهما، والمنصة لا تستلم أموالاً ولا تحتجزها ولا تتوسط في ردّها.</p>
  <h2>7. الإشراف والإزالة والحظر</h2>
  <p>يحق لإدارة مباشر، دون التزام بمراجعة كل محتوى مسبقاً، مراجعة الإعلانات والبلاغات، وطلب مستندات إضافية، وحذف أو إخفاء أي محتوى مخالف أو مشتبه فيه، وتعليق أو حظر أي حساب يخالف هذه السياسة أو يسيء الاستخدام أو يعرّض المستخدمين أو المنصة للخطر، وذلك دون إشعار مسبق عند الضرورة. الإزالة أو الحظر لا يعفيان المخالف من مسؤوليته تجاه المتضررين أو الجهات المختصة، ويجوز للمنصة حفظ الأدلة ذات الصلة وتقديمها للجهات المختصة عند طلب قانوني.</p>
  <h2>8. الملكية الفكرية</h2>
  <p>اسم مباشر وشعارها وتصميم المنصة ونصوصها ملك لأصحابها. بنشرك إعلاناً أو صورة، أنت تمنح المنصة ترخيصاً غير حصري ومجانياً لعرض المحتوى وتخزينه ومعالجته تقنياً (كالضغط والتصغير) لغرض تشغيل المنصة والترويج لإعلانك داخلها، وتقرّ بأن لك الحق في منحه. ينتهي هذا الترخيص بحذف المحتوى، عدا النسخ الاحتياطية والسجلات المحدودة وفق بند الاحتفاظ.</p>
  <h2>9. الخصوصية: البيانات التي نجمعها</h2>
  <p>نجمع: بيانات الحساب (الاسم، البريد الإلكتروني، رقم الهاتف، وصورة الحساب إن وُجدت من مزود الدخول)؛ الإعلانات والصور والمواصفات التي تنشرها؛ مستندات الملكية التي ترفعها طوعاً للتوثيق؛ الرسائل والمفضلة والمقارنات والتقييمات والبلاغات ورسائل الدعم الفني؛ وسجلات تقنية وأمنية محدودة مثل طلبات عرض رقم البائع، وأحداث إدارة الحساب والإعلانات، وسجل تدقيق إداري. لا نطلب بيانات بطاقات دفع، ولا نستلم أموال الصفقات.</p>
  <h2>10. كيف نستخدم البيانات ونشاركها</h2>
  <p>نستخدم البيانات لتشغيل الحساب والإعلانات، وتمكين التواصل بين البائع والمشتري، ومراجعة التوثيق والبلاغات والدعم، ومنع الاحتيال والإساءة، وإرسال رسائل الحساب الضرورية (التفعيل واستعادة كلمة المرور) وإشعارات تختار تفعيلها، وتحسين أمان المنصة وأدائها. لا نبيع بياناتك الشخصية ولا نؤجرها. الإعلان المنشور وصوره وسعره وموقعه ومواصفاته ظاهرة للزوار؛ رقم هاتف البائع لا يظهر إلا لمستخدم مسجل ووفق حدود حماية من الإساءة؛ الرسائل خاصة بطرفيها؛ ومستندات الملكية خاصة بصاحبها والإدارة ولا تُعرض علناً. لا نشارك بياناتك مع طرف ثالث إلا بقدر تشغيل الخدمة عبر مقدمي الخدمة أدناه، أو بموافقتك، أو امتثالاً لطلب قانوني ملزم.</p>
  <h2>11. مقدمو الخدمة وملفات تعريف الارتباط</h2>
  <p>نعتمد على مقدمي خدمة لتشغيل المنصة، منهم Supabase لقاعدة البيانات والدخول والتخزين، وGitHub Pages لاستضافة الموقع، وCloudflare Turnstile للحماية من الروبوتات، وBrevo لإرسال رسائل الحساب، ويتم الدخول بـ Google وفق سياسات Google. قد تعالج هذه الجهات البيانات نيابة عنا ووفق سياساتها. نستخدم ملفات تعريف ارتباط وتخزيناً محلياً ضرورياً لبقاء تسجيل الدخول وتفضيلات العرض والأمان وكشف الإساءة، ولا نستخدمها لبيع بياناتك أو تتبعك إعلانياً عبر المواقع. تعطيل التخزين الضروري قد يمنع الدخول أو بعض الوظائف.</p>
  <h2>12. أمان البيانات</h2>
  <p>نطبق ضوابط وصول وصلاحيات بأقل قدر لازم، وحماية من الروبوتات، وحدود معدل على العمليات الحساسة، وسجلات تدقيق، وتحديثات أمنية، لحماية بياناتك. ومع ذلك لا توجد وسيلة نقل أو تخزين إلكتروني آمنة بنسبة مئة بالمئة؛ فحافظ على جهازك وكلمة مرورك، وأبلغنا فوراً عن أي استخدام غير مصرّح لحسابك.</p>
  <h2>13. الاحتفاظ والحذف التلقائي</h2>
  <p>نحتفظ بالبيانات ما دام الحساب أو الإعلان نشطاً، ثم بسجلات محدودة عند الحاجة للأمان والبلاغات والتدقيق، وبعدها تُحذف أو تُجهَّل. الإعلانات المباعة أو المؤجرة تظهر 24 ساعة بعلامة الإغلاق ثم تُحذف نهائياً مع صورها وبياناتها المرتبطة؛ والإعلانات المخفية إدارياً تُحذف بعد 7 أيام من إخفائها ما لم تُعَد قبل ذلك؛ والملفات اليتيمة تُحذف بعد 7 أيام؛ والبلاغات المحسومة وسجلات عرض أرقام البائعين تُحذف بعد 30 يوماً؛ وسجل التدقيق بعد 180 يوماً؛ وطلبات حذف الحساب المغلقة بعد 30 يوماً. الرسائل العامة غير المرتبطة بإعلان منتهٍ لا تُحذف لمجرد قدمها. قد تبقى نسخ احتياطية لفترة حماية محدودة ثم تُحذف أو تُجهَّل.</p>
  <h2>14. حذف الحساب ومهلة الأيام الثلاثة</h2>
  <p>من «حسابي» يمكنك طلب حذف حسابك بعد تأكيد صريح. عند الطلب تُخفى إعلاناتك ويُوقف الحساب فوراً، ويُحذف الحساب وبياناته نهائياً بعد مهلة 3 أيام. إذا سجلت دخولاً بنجاح قبل انتهاء المهلة، يُلغى طلب الحذف تلقائياً ويعود حسابك وإعلاناتك التي أُخفيت بسبب الطلب كما كانت، ويبقى بريدك محفوظاً. بعد انتهاء المهلة لا يمكن التراجع: تُحذف إعلاناتك وصورها ومستنداتها ورسائلك ومفضلتك وتقييماتك وبلاغاتك، وتُجهَّل بيانات ملفك، وقد تستغرق إزالة حساب الدخول نفسه من نظام المصادقة إجراءً إدارياً، فيبقى البريد غير متاح لإعادة التسجيل حتى اكتماله. تبقى السجلات المحدودة والنسخ الاحتياطية وفق بند الاحتفاظ ثم تُحذف أو تُجهَّل.</p>
  <h2>15. حقوقك</h2>
  <p>يمكنك من حسابك تعديل اسمك ورقم هاتفك وكلمة المرور، وحذف إعلاناتك، والتحكم في الإشعارات والأذونات، وطلب حذف الحساب. إذا تعذّر عليك الدخول أو أردت الاستفسار عن بياناتك أو تصحيحها، تواصل مع إدارة مباشر عبر الدعم الفني داخل حسابك أو قنوات المنصة المعلنة، واذكر بريد الحساب فقط؛ لا ترسل كلمة المرور أو رموز التحقق أو مستندات هوية عبر الرسائل العادية أبداً.</p>
  <h2>16. تعديل السياسة والقانون الحاكم والتواصل</h2>
  <p>قد نحدّث هذه السياسة عند الحاجة لتطوير المنصة أو امتثالاً للقانون، وننشر النسخة المحدّثة في هذه الصفحة مع تاريخ آخر تحديث؛ ويُعد استمرارك في استخدام المنصة بعد النشر قبولاً للتحديث، فإذا لم توافق فتوقف عن الاستخدام واطلب حذف حسابك. تُفسَّر هذه السياسة وفق القوانين السارية على نشاط المنصة ومستخدميها، وبقدر ما تسمح به تلك القوانين تُحدَّد مسؤولية المنصة كما ورد أعلاه، وإذا قُضي ببطلان بند بقيت بقية البنود نافذة. هذه السياسة صياغة تشغيلية لتوضيح قواعد الاستخدام والخصوصية، وليست استشارة قانونية لأي طرف، ولا تنشئ علاقة وكالة أو شراكة بينك وبين المنصة. للبلاغات أو الاستفسارات عن هذه السياسة أو بياناتك، استخدم الدعم الفني داخل حسابك أو زر الإبلاغ داخل الإعلان المخالف أو وسائل التواصل المعلنة للمنصة.</p>`;
}
function openTerms() {
  closeTerms();
  const m = document.createElement('div');
  m.className = 'modal open terms-modal'; m.id = 'termsModal';
  m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'سياسة الاستخدام والخصوصية');
  m.innerHTML = `<div class="mc terms-mc"><header><h2>سياسة الاستخدام والخصوصية</h2><button type="button" class="x" id="termsX" aria-label="إغلاق السياسة">${ico('x')}</button></header><div class="terms-body">${termsHTML()}</div><button type="button" class="btn btn-p btn-w" id="termsOk">فهمت، رجوع للتسجيل</button></div>`;
  document.body.append(m);
  const close = () => { closeTerms(); $('#termsAgree')?.focus(); };
  $('#termsX').onclick = close; $('#termsOk').onclick = close;
  m.onclick = e => { if (e.target === m) close(); };
}
function closeTerms() { $('#termsModal')?.remove(); }

// ===== التسجيل والدخول =====
let authMode = 'login', afterAuth = null;
function openAuth(mode = 'login', cb) {
  if (DEMO) return toast('ضع مفتاح Supabase أولاً لتفعيل الحسابات', true);
  authMode = mode; afterAuth = cb || null;
  const reg = mode === 'register', rst = mode === 'reset';
  $('#amT').textContent = reg ? 'إنشاء حساب' : rst ? 'استعادة كلمة المرور' : 'تسجيل الدخول';
  const amSub = $('#amSub'); if (amSub) amSub.textContent = reg ? 'أنشئ حسابك وتواصل مع المالك مباشرة' : rst ? 'سنرسل لك رابطاً آمناً لتعيين كلمة مرور جديدة' : 'أهلاً بعودتك إلى مباشر';
  $('#authForm').innerHTML = `
    ${rst ? '' : `<div class="social-auth"><button type="button" class="social-btn google" data-oauth="google">${googleMark}<span>المتابعة بـ Google</span></button>${SHOW_FACEBOOK_LOGIN ? `<button type="button" class="social-btn facebook" data-oauth="facebook">${facebookMark}<span>المتابعة بـ Facebook</span></button>` : ''}</div><div class="auth-divider"><span>أو بالبريد الإلكتروني</span></div>`}
    ${reg ? `<div class="f"><label for="fn">الاسم الكامل</label><input class="in" id="fn" required autocomplete="name" placeholder="اسمك الكامل"></div>` : ''}
    <div class="f"><label for="em">البريد الإلكتروني</label><input class="in" id="em" type="email" required autocomplete="email" dir="ltr" placeholder="name@example.com"></div>
    ${reg ? phoneFieldHTML('ph', '', 'رقم الهاتف — يظهر للمشتري المسجّل فقط') : ''}
    ${rst ? '' : passwordFieldHTML('pw', 'كلمة المرور', { minlength: reg ? 8 : 1, autocomplete: reg ? 'new-password' : 'current-password' })}
    ${reg ? passwordFieldHTML('pw2', 'تأكيد كلمة المرور') + '<small class="field-hint auth-pw-hint">اكتب كلمة المرور مرتين للتأكد منها، 8 أحرف على الأقل.</small>' : ''}
    ${TURNSTILE_SITE_KEY ? '<div id="turnstileBox" class="turnstile-box"></div>' : ''}
    ${reg ? `<label class="terms-agree"><input type="checkbox" id="termsAgree"><span>أوافق على سياسة الاستخدام والخصوصية</span><button type="button" class="terms-more" id="termsMore">عرض المزيد</button></label>` : ''}
    <div class="err" id="amErr" role="alert"></div>
    <button class="btn btn-p btn-w" type="submit" ${reg ? 'disabled' : ''}>${reg ? 'إنشاء الحساب' : rst ? 'أرسل رابط الاستعادة' : 'دخول'}</button>
    ${mode === 'login' ? `<button type="button" class="btn btn-s btn-w" id="forgot">نسيت كلمة المرور؟</button>` : ''}`;
  $('#amSw').innerHTML = reg ? `عندك حساب؟ <button id="sw">سجّل دخولك</button>` : `ليس لديك حساب؟ <button id="sw">أنشئ حساباً</button>`;
  $('#sw').onclick = () => openAuth(reg ? 'login' : 'register', afterAuth);
  if ($('#forgot')) $('#forgot').onclick = () => openAuth('reset');
  bindPasswordToggles($('#authForm'));
  if (reg) {
    const agree = $('#termsAgree'), submit = $('#authForm button[type=submit]');
    agree.onchange = () => { submit.disabled = !agree.checked; if (agree.checked) $('#amErr').textContent = ''; };
    $('#termsMore').onclick = openTerms;
  }
  $$('[data-oauth]').forEach(b => b.onclick = () => oauthLogin(b.dataset.oauth));
  renderTurnstile();
  $('#authModal').classList.add('open'); setTimeout(() => $('#authForm input')?.focus(), 50);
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
    if (authMode === 'newPassword') {
      if (v('recoveryPw') !== v('recoveryPw2')) throw new Error('كلمتا المرور الجديدتان غير متطابقتين، اكتبهما بنفس الشكل في الخانتين');
      const { error } = await sb.auth.updateUser({ password: v('recoveryPw') }); if (error) throw error;
      closeAuth(); toast('تم تعيين كلمة المرور الجديدة بنجاح، أنت مسجل دخولك الآن', false, 10000);
    } else if (authMode === 'login') {
      const { error } = await sb.auth.signInWithPassword({ email: v('em'), password: v('pw'), options: captchaOptions() }); if (error) throw error;
      closeAuth(); toast('أهلاً بعودتك'); if (afterAuth) afterAuth();
    } else if (authMode === 'register') {
      if (!$('#termsAgree')?.checked) throw new Error('لازم توافق على سياسة الاستخدام والخصوصية أولاً قبل إنشاء الحساب');
      if (v('pw') !== v('pw2')) throw new Error('كلمتا المرور غير متطابقتين، اكتبهما بنفس الشكل في الخانتين');
      const phone = phoneValue('ph'); if (!phone) throw new Error('رقم الهاتف غير صالح، اختر مفتاح الدولة واكتب الرقم بدون الصفر الأول');
      try { sessionStorage.setItem('mubashir:pendingAuthType', 'signup'); } catch { }
      const { data, error } = await sb.auth.signUp({ email: v('em'), password: v('pw'), options: { emailRedirectTo: authRedirectUrl(), data: { full_name: v('fn'), phone }, ...captchaOptions() } }); if (error) throw error;
      if (!data.session) showAuthNotice('راجع بريدك لتفعيل الحساب', 'تم استلام طلب إنشاء الحساب. أرسلنا رابط تفعيل إلى بريدك الإلكتروني؛ افتح الرسالة واضغط رابط التفعيل، ثم سجّل دخولك. إذا لم تجد الرسالة، راجع مجلد Spam. وإذا كان لديك حساب بنفس البريد من قبل، سجّل دخولك أو استعد كلمة المرور.', 'تسجيل الدخول', () => openAuth('login'));
      else { closeAuth(); toast('تم إنشاء حسابك وتسجيل دخولك بنجاح', false, 8000); if (afterAuth) afterAuth(); }
    } else {
      try { sessionStorage.setItem('mubashir:pendingAuthType', 'recovery'); } catch { }
      const { error } = await sb.auth.resetPasswordForEmail(v('em'), { redirectTo: authRedirectUrl(), ...captchaOptions() }); if (error) throw error;
      showAuthNotice('راجع بريدك لاستعادة كلمة المرور', 'إذا كان هذا البريد مسجلاً في مباشر، أرسلنا إليه رابطاً آمناً لتعيين كلمة مرور جديدة. افتح الرسالة واضغط الرابط، وإذا لم تجدها راجع مجلد Spam.', 'فهمت');
    }
  } catch (x) { err.textContent = errMsg(x); resetTurnstile(); } finally { btn.disabled = false; }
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
const sealHTML = it => it.verified
  ? `<span class="seal" title="موثّق: البائع هو مالك ${it.type === 'car' ? 'السيارة' : 'العقار'}">${ico('shield')}<span>موثّق</span></span>`
  : '';
const fmtCompact = n => {
  n = Math.max(0, Number(n) || 0);
  if (n < 1000) return String(Math.round(n));
  if (n < 1000000) return (Math.round(n / 100) / 10).toString().replace(/\.0$/, '') + 'K';
  return (Math.round(n / 100000) / 10).toString().replace(/\.0$/, '') + 'M';
};
const isClosedListing = it => it && it.status && it.status !== 'available';
const closedLabel = it => it && it.status === 'rented' ? 'تم الإيجار' : 'تم البيع';
const closedBadgeHTML = it => isClosedListing(it) ? `<span class="closed-badge">${ico('check')}${closedLabel(it)}</span>` : '';
const viewsHTML = it => `<span class="views-badge" title="${fmt(it.views || 0)} مشاهدة" aria-label="${fmt(it.views || 0)} مشاهدة">${ico('eye')}<b>${fmtCompact(it.views)}</b></span>`;
const verBadge = it => it.verified ? `<span class="vchip ok">${ico('shield')}موثّق</span>` : it.ownership_doc ? `<span class="vchip wait">مستند قيد المراجعة</span>` : `<a class="vchip no" href="#/edit/${it.type}/${it.id}">ارفع مستند الملكية</a>`;
const specHTML = it => specs(it).filter(Boolean).map(([i, t]) => `<span>${ico(i)}${esc(t)}</span>`).join('');
function stripSpecsHTML(it) {
  const more = it.type === 'car'
    ? [it.fuel_type && ['fuel', L.fuel[it.fuel_type]], it.color && ['image', it.color]]
    : [it.floor_number != null && ['building', 'طابق ' + it.floor_number]];
  const seen = new Set();
  return [...specs(it), ...more].filter(Boolean).filter(([, t]) => {
    const key = String(t); if (seen.has(key)) return false; seen.add(key); return true;
  }).slice(0, 3).map(([i, t]) => `<span>${ico(i)}${esc(t)}</span>`).join('');
}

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

const CAR_PLACEHOLDER_IMG = 'data:image/webp;base64,UklGRgRKAABXRUJQVlA4IPhJAACwJQGdASqAAk4BPp1GnUqlo6KhprT7yLATiU3ff3/+oHbj8I5/hKHmv2Qci+yv4P+O/IH39OPe3z1T9+/xnwE/0u6P7D/i+ax7H/L+dv/i/tP7oPz/+w/wB/rt+yPuD/63q//vf/Y9Qv7hfu174f/K/cD3m/6X/Y+wp/g/PX9mP0C/Oa/9/tFf2f/w/vJ7af//7P/pT+wv+89J/jP/O/yXeh+u/2X929tz85/0PE98f/keZ/80/R39jzq/6/+j8T/zL95/Zn2CPy3+k/7n0k/q+0o2j/j/tF7BfuF9g/6n+P/Kv54vnP+36Lf1f+h/5fuA/4j+7/7324/3Xgmeh+wB/Q/7h/1/8n7J3176e/0b/Wftz8DP9B/w37G9q30vTceKS16wraeoJkEVeRlQ5LBShqgb688IP9ixMDLyikiuvfg78By6bfvJVSi5PnJ2cHF9/GPF7Kz1gg5IOVDdzAiwaHKdkDZ9vXAjnVObXOmELlAvKdDtXX+pRgzreBEIP2ENDxE7AKUHYC94tdIdgO+GgOdmPOtKwSD9Qyv3flHMHiOWG6e9cokVAtbvyxHB1iCPlftO5ARzvIXpcLhVuwS+8OBF+SuASr63f6fsyOvU5OO7LxiCgQAzjCEM231KJi/j//A3Xx5eP8HlWw5b7gvbj3yRUL5IwMtX1olz0eREhX7iUc5aZDVs9CGrXFYo7//mWX0f/QDe2eY8xYnAOv/pv/8kUWinUEyCK9cKnheKS167JW4tRfqE8eECB2IA+Hrm3ZUSI8fDgXw5ETimt90it5vCgf8uy1xf8tJY7wWzsPSz38oRCzuKXg4lBSlx37fpifOSA33JWXyPjcoqAhbh+PDnR9h7hSApSi7WRLWlpVneyx/zPA5/Onx76f/IVQxZno106m+9bXy5Tq+h8ui3c23V9ehQuMf4VGoMO8sqQEtmDkCytBOJ806Zzwv2cQDO+OVOX64lBMRi5up8pbi1Ssl4TMehNBgBE+nA+jMBYD5Hvb0T2Pz1/53HDT2gTmrcf/+rY76VbuPrVole7E62H3KHkY8n56+ifp0LbsV+HeoTb/RxFkvXic9llYJlBJ50YrPvP6mkte43/j6Cyh38OsGCRAEDt6nyPZIAu8S3k1O9bHL+gj5J1qreETnX086G8gV9a5Nu+Be2JDl3VsLRPBOh4CR+mSR0rDrIRtIqYEixmdh5jO4gkBKqVXqZ0h0Z8v1xJ8+8OqBTJIkXvA8W9M//dIEvCWbl445ElnDSl1LaPfmyxPCf8tUW+lbr/KN99mVE1EYPLMRqQJ4vOtWtFJaKautDVZQotMoGXheLeKvp1aB4a+sqymiSt68AxIvmQrDd+RcDwb4xG+pQEUA7vQt14OeXASO0fMTZwo/G/hzXyyuqdpqSflkA0MxyQQ753DEoKcs70wwz5ePwh/s2UbehivZqyP4G94X0qmsas/eY91W2PI0hatyeo0q08+RBdcjawEakJCJ4T5vxQGzcnfkTow5J2EGuEPtY2HTh81kyW9te7trD5ae7paHrZdBpZr+l60oEzrFIqOWVEnuajzLeVR0/8B3FoDjP26jatTalLvPP4vwC8aX0Lz//bnQkEt5rQRHPRen1cSsNz8zo6+wWYVTUn56p5JpkZwmz7NZGbHk9W9eqUtmmZgLBJMK7mQ4sV+1a1AZuqHNjdiS6X/7wRWTrQ+qKKOZIyssPJ9t5rW1rrRS5H57qhtPnYCgq55gqreDiEIMfEO/izbX+kwSR1kCQtA7WZJG/YzfC3RtxkuYkPHRxakAXBC2fthsUeQOkkKBQiRzDbZi9SGQD/V9rO8dh0gSPeuaPotWBJCx5wyRZ4TlyrkBszsb/mQq9rAaeG4Eg2YUQ4V1OHPQMiMV0XAtfnftp4IaYyAHKBzkygswAWcioIFIIKUCqxEobylu8xR6A3qYkn36pUjLBp7VPayP1zRrRsJsndD8I9RJmuZt7g/ktxdPbZlrQkYN0PgPV8fo82/TiytSW6YIi3kaZykZ8jJNMm5WY9W9dyh1gNv2WiVs5v55vioKHjwxSyUO9BFGWawNCOUOOjNwSuIDdbVobZhMjoCTTyh/NxOrI4V1tp4tviwsNoANPIQ5X6NJ7D0EmPdzgf5/LKlxFAsETRqpbLCbB1EbnN6ejoFFNL2LYChsWQCdvbEqjriK1PQUAR5204r7O/fozj+4kJCZRWGPY9P7VCJg5tvmZslNS6mmG6Oq//4A/iVK7wJVahEya+zXOppt96Cn5rlQrXcoKv69Kgmnv82aZvHuoBSDaewGdgoKxp75zUYuJCByZ06NKmHLfIsbSlUDh+dbCp5DUItHuDQXxc9ypIgFe0RXMX7mi/noLiYIWpiOGaiyB/wIPOfMDWFMV51W6syEvX+HLkYWHeQp5MOTUOG880Fx/uZJm5YLAywBkWTxV/PH9XPswaUhJVTvR/qFKjljlb4BitCSSudesMMUdjNaOZlEL7NrlYrmsIvpOezx4tX2T6rtz9V2jwWX3/cCiP0IxGY9SdqL8943or4BziBJjwuC5QHNvGpRYkLftF1IQZBTMmqhaBy6v4vbggVIN3gQ1xSosaVUGlMcjUI5ijRuXEuk40NC9iGhqmlm1L1bb8DLyok7UwYrSiiwq03ZLdZN7V3b2Ezsv53jy7RIN5c6Lqtk/sO16GbKqFj0+t26gL1VV4VGlg2thgTH5PpxJ+po9WZI0yVEkgG2/YxORARuzqzkLfkoBUesobZERPP6P9ayHtEx73NzHY+YqId0pWVAEGbaWiQbD9n4mmbN+nPHVPJ/JhbBFE4Q3bXYWPtEPFPRTiBvDQlSNgMlhPCY3JC+6ce7G3RvvBfgkoo625VrFTcIJ0NNYzqUJZ024Bxsd+yUUCq0aYNiWfe+0OuhIPibfa4KIauu+veP/XLlRXqaMAeIrubedmpnLKbyqxoZ/IUM6UiOD0DUQvC2eYYq6knAhggKIwSpgQX9DdNM1OXBwY25QfyqxB0kSx4guDSpj7aOnWRVMu/xsLU0xZPGpPxM1ctbx+/aT/eT6beI6igiSRSolxJ8vUMkq2l+n1UvG247oGDQI3gJJMfD15d4jBjP6i07lSOxYwmVskU2vmykOhnbd6jn3z/MxCHz+YY6xlZyQ6WG+4AAA/vgUZSoTWrFnsPsSkRRg+OGRAAVSSYV1JRUzrZTtJRWRdyScwVmSWg8GWsg5tgBx/kfI6RXMcLPN3ofGJl4CfdHPJbaIN5sJvwUx4eYzQLav0az/BR19GPSK2qTkiEq9hfNazF4/8fY6ywDAVVW7J+HrQL+hcTEHbC1FaASRXroleBTdz9k4iDtmjR3EVtWl7FByYNHrt0iC9B5So8jAH/Ct8+2wR+LTVzMkmHf/0wXUxC/D06N5aGpECpgfjjpOncvGwBEpr8mtiIyT/d8fxzzhxQ3UC6oeqX1MOGRhYhwgQpe4vVEaeTFVMxBrsFtM7kOHnfsm+qIlDRoH8Mwx7OnDy3H1w9hdCrIM4XvvitZcEXihdu/nPImxwk6FTgeW5Ocx6kBZlvMo2fXGTjLRnWEtMoES9/FCB5EWUE03dP+tpGCDbLr185OVUIRI+zsUq9+wEypt4J78IasNyrjOgArlsQgfD8RbcLTAfNRKFXAbQ6sdKwT5QIEO8GfXi0OKWhe8GCBnwAzw6RhlURBJ6s9j/P0qi187gJNP4AAXfbq6e4bsfS5r0Spw1knmw5OD/89D1ij3vYBI9e6Oo4cK1z+q+rKsD7rzg1DnT238Tt4RgROLw10wUpgUhnNQxJ2lo6guuExRx+gBIbhh3Eq/UR2FKxSzHfQew7oW5XLZ94cDgDQXFBnBXhmAO8zeohaxojSdwj7gqII27c+OW5C594YmuDjP/A2NtG4APCKQVIftTIzAoz+FQRMPQs61OoIAQ/98Hsg+JCTmp8BkJFpGcmmvJXkf5tznxjdVyDlz0oDpfmUzXdrm63+XbhJQl8VLyMBewKkDYHt96zyQGEAr5iRax0Nz60+n61YXAyzHYUDQvylXPlFYTvTryOPE7a2iH4342b/2LXYvlvtnd5N7Cw1QmZz1+A/ILm+jFkFaGbeobJEbi12hnLFt/pfrr8+pGCujq1/ilrMyipB/4jt0IQ8JCOxc/NGudULw1TGRqvF5VYuMAlnwj47xpwqiGyF1+rIUHmtdl4ELAxoj1iLfG2VqAsbqehe/oUy4uTkXPT0N2rH3SuK14yWb9Y9Kv2g+xHxOIp4ob/k+aQouUQohq/y8rFFeD44tHI3DLDFkXSyTdCJuuR77fSfWW3I4OFANWjHFs6ztmxZit02rYEi+y9Liz8AJpCE28b4hqvIeCfIgY6hHFdj0gcwy1MQngQ/hbuTYKrxJg/nfZjeXTr3oFod4YyTkYT7C7EQShd+JWpJT7Lr8XlBMNg5PfwMR6aEc/sWVfWtMIBh3ZiSWsQjQxQrcmBjTvG48ZMvyxEnAu+s0g+VO/mm4T1Ygm5UtTambklNVcNCdT0OqZn2cC0j02mveNi+9jeuCSSYrdsvxWkRL8tsVl6AmjwlKYiKOdhazNXB9m5CLRZnoHkutZHDVuqs/KrfvZtQktjrGYj7BSfY6lmVMmPilFNef0VRRRS2mTCYip+VKbqg7PzxJu8OTVknHTt98GOaqkVOdD++QUID96y7HaavHMBEvuCcHpn1ZpDCc29m9Q30vVYPMFWvjpxNIXDaSvcpMSdfOu8iOwZLIMoNYBgM7jhGbag0GuAAAAAAAi2AA34Akun6YV3PKGyUNBukT66FrEGkAbox8Qd057PQ19z3500xU/WwmGpm6sdJRjRDn8ybLhk2Kbb2ulDu5Ru85M62qj6XwAAAY62zifuhtbthbQTvfLzZM9o0P65npixWYoisHvZri/oecLKN4uoHoH1jnEFBELhDJ64HateHGfADEIF2gNcqWvE/hBKijHW48u53mevyHBio6UeskOCAABhgABadnfpAHMhfnaN/PaFQT9FQKOc1uBipZVaVhshH1QFqI56VNKr+RYnpl4DZ/krElq06nFJ+n5fU2/mCH03+styP/QCUcHK61uVkxTCmZDHApPFONqNSptlu2G47bAf+VGIi9ikKXnqHFVIvn2OxU2VnkulYSEMOgwW3++tsWa6y+WxeXIGUIaQYS7FszDMH1N7bQF9pmDiDxjswnFCPNg3pbdFXzT3nJriAj3q9zJJHetXc/ZjtIVktTSuT0rAEttw817mqD3JxyVC64x4nh90tbELc4lblZo5Phfg3dtbq6mpm2iNji+PQRzTtSRqnLy11WH+R5ezp01FVaodZLjII64eeG18gz7HU00Wc8DEMxm1Ylk2czAIDKbY7xvbYCbknGc1RO89BDl+v+GJfcDwq1grzxqK30KydeOJ1tgKzXjchWl7thbYXfdmr7BP9CyqnAmrnDa8JEi67axtjYw9v4QT2CYXf2C+dsVW3pJfkcqQATWXwADPuuQFK9YnaqXeU7WVvsuckeaQ7JZugcJg9fHZv16gphN5CIQAImznXFGpiAEiLVCklFSFQFAHYFBz2B8Q/cIcOfH3K8L3bpTVqJ42SZr0BGIkftknqnvUOjBnnAt7l6tkyB+eXHL4xNceG3MKuyT1+LkIuAtE/RhIKPvX6h78hWKgl7MdIcnhAKtbc4DuRuPcCGeXEUwSB2dPTWJRW7LyPSYXRvEdSz+7gqnYJpIHKj+chhEmqtICdSFxVI6tUzgzXFqhYSqgD2Aq78mluvW2Pz3T4Un5wbcea4+gNxk7PvBwp6W8Sh9TmcQghrnMZoG1uOBTLQeyzk2MNSrNK4qKg7HfuiMT5zENXGZzcln5EL3wsfWVWIrDlSRp/1UV0a2nhUB3W6KtqxEMY2JvBJWeMYZI8WuLgLNbWU5vS+rfDDuCLQQ7G+GAnRnicZzk3TWOC+1WU6SKuEaQSn4bnD0JBmIZAXr1Umpxf1eoci/7KZwryt3TuuTz/LRblCbqKVspMA6kLbc4n/pLchnhPYpgXkbW4vu9TNfVvP+hAOb9KoaycFVCKoUUVaLJX9RdeQt3w6cxwHPwSbQ92k5k25IKCKhjJyYnFKYwFXLDh4FJGU0GFEQVoBKgmKBSPtUQECAPggmgDiQ/eCmJ/kXijktQ4+2OCjqqvGJzAkEKdcQAk5V7+BeoKzhmRPmv3QDO7ZNWNs5JzseurnyTod7+tkKQOAkzOwPhvrjTUSyPk68tHuCdjKiq12nRQj+wykIb5PjTEipbFQS9FgxL1owPK21YKVafbndMtZKZY+HK0OpG6F/0fpzikAchO+hsypo/M4AdYbdybg1dTUn6KeZBzZzICOe7hfh7PBUIGKx2pLxuOq5sw/JnCsbBP7jKqnN1X4evV/uJQiigH7HAplY85fWON3j+gfFmShXqmB56tTKhp8WJUUNQxBWXBQQmiuIM+JNLubzDU5gNvaEaDEid8yT/dknS3/NfBOOVqZdjeYFFCSOkcB7tEYE748KlnkBmgdxZTF0g5hrV5UBUb0P82xVmx5s20csChNd7T0FkmykDSCo6Wezo2mM5bodFmpw5sDkAOVOpuAAgpuNkVz8P2Pf7vIdFjQJQpDZlP0QeKgjMxEaeh+n+vbiYzxNbgtkB+EQWuehC2vKYpa8UWecF+9olbsx//9b9oY9P6s0a8nU6i11ZL8vJnvHYG7kB16U+pQUhyGyF/65Ouzc3HhjIec5Yy4EAznpl5HZTiH8QGgpSYM2N1t3M7qFeOPVvQzvN8g1onhYvcpBsYO/8Fuc8/eBiE3NVgKY0OCqVUKr0DxtBXvtxmR5hxL7d2sUaLLf1bXRFbcSgHQE6mVbYc9AW+h34ZIrNJ7tqnp1uOgpL+c3JpbTFRc9+WPKVTuWtt9ZLkF59yWn6OUjW52LeFghL2WuUIEvRyoUuU0bxbJnZTpudfQBMkbEZpdGSWq3LGr0tvxFU2Qp8xIxhhHv9C2AbFAMoZ98HsJyewan/80JzmFbWGU4XRdFjGhIVVNS6OCZrAG3/2pTj4Czkp8GCJ+nnQDQRb5V/oMSepoQogF9pfqjVVubtstNsAfanDcAQgGdeh0G/LGdMbStSvjOzlOqfCtssJWzcQpniuh1naHVCC6WlrFn0VDMUO1xBsIjG+0HntK238lyFye5ut3dW0YxZU8J5NWhd5HKIa/zhHQd3XqXnMWeNpG+1+yd6HjWLhcXacFL9mpt9Ma5S+O6wXn9fSlMldwQlPkG+ox0WOkWIMrB51FNkYN+jMfI0HXEXW7fkzNfnlzaKgxsdtoKh1el63UfYgOYkkg3cVloReq/+7PhZ5gcCH6Sq3xZtcr24KeO8lPGslPzciW6R5zgH6atY+4WqN0a7A14RcJeBlvJUaU7pb9TgV90vRlyHzLkMox20p4j1LJIdAdsuC2JaiupjmJsXlFFbksuM5orkS3XxyYPEdbqcOgjByZncP+PD7+GYJwmp2XAl6hIWYzSfzgtehoQ7586KDACKAHfx2skABWIUrJBpO5UQbbbNlLrDPhqBZ/41qAm0kAIG/P4uZsKahlEzJZe9ZoGxRW/W9h7W69QpsxrTrTt10BUuNUzYa/JwYPrmF0v0gCDhFF0V/q2++I70/Gjjr/UcfsPFyBsZYoNiMKU6otqhPrhI96Ds5jiUZEBX2Dzs5prtw4uv6gXckFwZQSxivJ33KeqcCehJxAD8PB038QHkC8lcu8ZkryJpohSO4jcJu+vXjKu/GLFLa7oyqJLJiAR6QXR4KBvRVEOC6hfmWbFmbWqj8kr3LKRj2LUpXjxQ1fF4akVCFOGGVmdthYyDRiVIBaXyH0FIh1O3TNACyhAFlwn9j1BSu5HM8KzHVnCMB8Xsew35pBCudX65Avp5OFfYH6K3YmwxajNongOv/gByjBne+BU3dLHla9nTGBLUiea2EfW3lU7bV5HKX49b5tuu9xkcRVMuiRgSs0UiJG14rOiaCybIlKk9fkFOKp4vC2Dzej4ODHxNPdzmRP3PeiG5nKOcjxJKDSbWJIvHqo+JeOVU2wZjFzTkFQPbwdoS/kFELLg4FzdKprx/DaipnMUDlJ68+Kx5OuW68HVmrwCi3Djfjrya/nClbisWX7JH3uo3ac2msg+APaHMD5E1A1/bog+i/2ydhpdAghm0bdVN5SFwjLA4BD0LfUJsOtplozZJGkQhbxMnQFehKOYjbatzZGyg41gbsHCk754oFgugUeUWNVSiDi6lvOWDqFUYUz7N/P/Jp1De0MJ/uKQ9XlDZ5UQw3/O4af+15WqP0W5BPh+LcCIcV+DJMeccLo48O+68uHwlKs7fmy0nkixjkn5MLS3WAyLorWqSzxGcapHy9yB0D46pI6UKsz+nl0tVxNNm/0xhEa7pou591GisGhjxNPy5Z3p++TyL97qgqk/WiNBx2PsjoDc9nTFuGYSLQVFw8bMyOvG6phkkOaE9WWvKWKRqZaQ9SJ59MqsCOECKmRv1w4JfrBUGALJAnkl11wXJzsMSqdiEWQWUyb305tjlp9m/5EFNa3lwu2TtUPP2HeW+gyC13XPMTg4dcjrS6oN87xrMS0mnr7mTXQibt2f4zVKbKTFQO7QaKU7BgwjTe3/G5yIVroF/H6w3KT8XTr1zKig11Uzv8E7INn9qKDXB/Wb2Wr/eQIxV9P/esfzThxm7bufjbduDGvb0HoIspQ2FpUM/jPzp9+pAmjsWVpLTNv8VxAOdGFdBJPreauRsS5Pduibta/nx754c+2VBUpDeznKnXqkaQoujpNFIacPVkv/ZqFi3xwrkwhd7Wt1m6eqsu8uZ8FIf1n4XapeywRSsOLiqh/yvTvHDrZDhpmJn1/k550jwPwm4cPOgxpSJ3KDZAqef4XM3Vwnq0s5PfXVprMUrQB2vJzBxGfijnRK18Br3WDptfJOZLyL7XeLXaEIRSnhEhphQhdAMTVBczntnSPiB4wFelbdTKL4A1+fSt0/rdbkFIJ7RhUNenJkCs/j8NHdgsEYL3fx0aKSKLa1ahzUQ6lNuAyZt+Yscbxy8tCskNLl/stZNO7WtbO68X8E1dVk2duIVXR0k79v7MeJzpUHXKTfN+Bknx1gb+QfYJAwPUY1MsgBcrx3ozka1k037YulykI0Vw2mLivpVcF681vPwqDBM7f9iwlSoJbq8pe4DU3fGhikXofPF7MME4MfbZ4Jmxwror433mgX01NjdyvKkliwK9E7uM1+zgqVU3Tx4RgwdimV+PeHekpQCAGoHvSxZS8+yEp5nusW2DLEXrlIJIqYH90x3FZZRHLBfsL9YlcM+TOHp1rwN8nW21nw0C3THAfRYVo/d5xI19vlXlmdftIdoY33HOM0Xqs4nkj1eiQ/XHiga6Cr927MCx9HxAjTatcYenrwxdDhJPRK+3nSoI84Af5AMEhy2GkzlNduszAcCwfWDMFUPgHQ8n8eIMT+1fD0CqRSk9CWS09AMDDiLq19ohA+Lkh7m+8Yfd9rlXolguA7RLpALARoBavYF5zZ70vRd3CO+joMshxCNMOizqKLotoWicT9seZoYfXt1W//30dSu3hvlGZfAybknIfEfUuLNMJB7zKgXl5LrZknghTrxO0xLs5GI/c5mc3rHUDuzapaT4RosoREMSL0sFkaHg4d3eb+PWYIMvUktRGOpzEEiJUn7NGVG9eyzN88MLQzSVkqpjHoFlRCeVgf8FUrScakvqyUgyGK1Pl+QQojjbekf/TyyHjBSpysFkDme1q8//xHi8FSvMNuyd6a77roskyc1my4ZLmh0tu8n2wCaC/Sbzx3mMZDxerRH/3P5XnNm5qXAeiHnWdV6nkadis+WdGn9fnipiiYtWuZ2sTp7QQvrPagZcIGyteC0feStciOfDpdkwVnhJppC5ytJ1kudvYyizeAwGZZSW/FIT4dr2V1RjDjuFUm0Bh8goAhnid6TeqPPbJ1EMqAktLYLD+rIQktq0AaNV9kPB6+t7FsBa69MwBzNJsGAuy64tv6hKzNw+i3M5Kly/v0Titvc3CC2QLvE0GVUrp35rNMYhh2vH2E969WV1jrBh/VxEuo4dd7fidZvV/WFikqvd2a6Ca/Olt9R3Jq4iG4u82+97wuxEmcU1CWS9XjO0vozVdyHYk+ckkHqdNOtddeg9UOz0VbjzL525SqCd9aB1/b22XjOMfqn47cdggLn4Ha2uQLRKdzWAcyyPp9MxSBUwFc9nC1DjS9ZisE7NicIO5njrTR7s4dH2eIa223BmcuZ4ic1UoBS+wrtSIPQVfNPUTO4lsJZs7+LEyq0LxqXDEncpiiRhbPLD63UukKCNXqyoHCWrczXRXRCMmmd5M/MozRyUSbR4Zbsmeo6OYmo092SRAreGC9tZCDNBJJvpqqX12hhJesZFt8YeqauFBo0YeufMobTntaaUHGeIGXSUD663oP7l7tuuLSDT8iLFClxi3H50JPa5V8TLhTFx/RLw9SpSOOskHrgFWWCRKlY94GdQqIflLh1FsXpQOGCR31HVB2L/5Nyd2iPIvLMtU4FjjIYV+vk/VO6OOr6MibpEVdqKlCLvINAEom7LQ95lTIYZRwYoBeMXRdRNphKQbcnTeZzu/Yx62BYGs+teqsZRw95cfAgRzP5CAS+KCFyWI4WrNIKdaPyEamxVY37p1sfKcFmoh06O3MUuDjnNtK/nptHr/PURjYrLFvckOc3T1kue7uzIzhcj8x4aL0dRrMkMv6VvaDxMkt29pqs9DlWSST4UrZ6X1QhNPGqxVNRV4HYJ5U5u1p9hNvIXnOb1oxoxetjRYuyWjiWK0sL3uTs05oL/tZvKuzkP0A08Hxs2PqU2vFtOrgRvxylWIvDrIiqkvEwIbj+XaVqPMGc92BJx6Xz9zRL6CSnUZBZTkF6OnSnBzc6ltGCPfVXAtY0y+4k5Wddp6nGwWkZfikTo3nHZT5Ct/O3rh7cOF6dy5hgSFCurJBLoUiaB4RL2dG9hkx7xLEKcLC9YEtqcu9MINQnJhZ/v+b+eosnP5xOIjc7N1qcayfmpZvmzaSw8JiIdePnpqUDXkO+3qt3q3Gqvj+ErbOI+6HZWE0eVNVCXgDBoycAvdoI80AB/5fmtmWkoh+w2zd6XfeMbzqTh26mta6DnOFzivprzjlgPZ/rWHUy/i6p5Rg6J4+1EuWXe5lzgnJ8cJAe+Zxb25cUAKrVppS/sQWzHeZbD4OEfR9tuyx/BQdqsBkga+72EMHjwKU2LnNox4Srs+0tLOubkc7zUabbc8TdFk450YcvwMap83KOR1ogzT1cVuKxa1jWlEQjOeJRNRiqvkJ6kxflLdVasM/qtldMpYN+ZCTGGr7Oq2BvzcIj7t1CiP+qQ+1HSHg1n+9O8v0wF43Dp4gacJK3hXHAZlH398EJcPGO3l1jJu/tC2eo90mmgmv66e5dCanpZburc12TXZ6FxrsRi/yp94QzZLkah6O/jKoYh/URvTHNryqGKbxvDZplrmKNFfDvrZyDVnDp23A1Y7EWpWcg1C1IfgYG0MB2wF9qAW8kL9mBznKj1BIGSX7yqrbB6ZDYYO1kEU73XAHG8YwilqIpPwEnLpD9AwbO3Mj+UujK03723Xif0PTjq3hcEo3VYRSQnQa/uB222i7O+PhsGNn/29eRVBXBNV9AHW3qagZaNzPCwKpt9gkKhOSzlVhvWf4MqcXLlo70zCkagDbDRNuiXx+EnQ7EBF2muDmuRmoUen1jxhw7gagUd96cM/yirBJCL3z+ti1o01TLfgrOXJRhOrYAeR70k6QcfQ8Ss6JN9HnhWuk6J/awbbfyTTyNNrWhR8oZvN8OI4nvzpBVx4aW20lXfC4vw/cNB4627sNO9zo6/EmirPYlu9py65/+jCjRcJHGrBIC2De/tyAKYItpI1XACV/nxK94q7EOvwKHh3Gh9uXg71UrZsb4F46VW94J6E7DzDjilOKUdjBPzTRXEHvscA5yOcORJZrbfO0YufQWqXNjL1FS212xu6IfKUSCJSwJuAeWG7XuvZaD81c4hE1rkOxqlOsoFEcAjoU3Q1TpKy2B2sq3zhMbOh+zDSdwZqdsKW1Gw2qddp2DcAkEIehlQbdrRBBBdzgus0clW18CB1Mo9a4Pxv8I0v3Lcn5sovbC8k4rLhMHNPcGlQjBm9K0vX0Lvnm9jUInytXJ2uuOuOajwgHO7pwBc0vAovefGDN545238G6sCs3tFyIH0bkfHIcXQ8GVGMekbqswIV7bRXFbHxCWbI3/hCzwE6xYliBfKaFIRzuSfGq/FfnqeFotQjKWJq7pi0QYhgFi58uyDhtoeKX/h0W+wr2QnyoPKGgI9uRBlCTHxC1RG3TWeaxLEZoWylalFwHkzOsABJwo5x4viqwKSpKWmq9zckWZyIYJkD0hzd/3tlpCCnsQlciR9KgLXRghKw6DzZBy5OSgr7Ixgoy88koW+OZnGuEOz39WOkMjx6DKcwPit9XK9LVbC9LyEXO42UyIkotfzoJGw/mXg9zpe2ssRXqHjgGdKMfX0scFbT5vS0ZA35hO/SfBqJ7zvTLYlaQtRblqD1HKbz/V2MKbWzkznlRcpk6aPIVT+Sx3Ooorx/o+fd4CSkxVZmsECsMo7AleuJBMeB8n2YbVzhC1pddKxc/P2P/8IPvEpcylIP6YZr3QtOumDonNQgmuBnyDb8mlsJomM+rIHGMXDeFSoQJpxZ3+E6dQIU9UJ05bu6xeSNJvNnGebgaBWMLLP9a/LbefJEMkZxoOfPNGuCME5OvRZlANbXViGJeASNgTOx1qICVOWy5Tw83EpY83aA1Xv0MH+yxjv6lMnmabYITm3p/cgMCPfZ3C5zgWNxVJ9L1HqWETEXiK/B/xWMWiTG19SmuBSmc7oIWRfOnOnjIaK7BmeljOqpbvt6jfZuwkGCs9xeK5BU++MJJleTCjPlSbhIUmiKNEfVmMS08afh01/U7LqatI/P/Aud7EOJTJArkzBihfqWruBb1gWJPMjtz8RHt5egZT3iVhBaGbQsU4EYN2j5FBgKAynxMj93emqmtNx8eq0xVQ6ZUPPCFJrpcP9h7ufozd8ghiX2gPYXF6RicPaa2mjJA8SZ3xEsIdeAhmpo5GBoiB7PwH0ZYX5ULFc15UHrYhPugHnAgD7TYktHMFzYtECEIO/15v9v2FotmzR2DR+WoR5okFi2SwmcEA3x6XbSK1xy0nwRMV027B8uu9slSVH/Dzx/L8XzYxnLJ5w0jWhTT3AHof/UjJA9L2PrcF6hUqvDIeR0UG+OcEWGCWUCzJ6iJxba7wHBUPmi8hBQ/XSnC1iooUrvyMhEnxSEfFmk2cmhKRkBXVA0Cos4MLCYPV83npuPhgIRGVclWvgux+AUsRtpAclIyMAuYTeubSkHDYBqwEvX6RjAHf/uK07O1bT/iq2cAcE2Yn6KbcQg7lU2ndzTjQy1yT0jmtOGdDJYoUHWKVrD7szluByO6aPPmIvwufKWRVHxbWJlDTW3sD1BfpC/DpPAUb8UmS/yQx8MQ0pLaw8WsDxYaqBIl5Mpa6Q307JI9Va1D9Pk37WA2JxRTTEmjfR5t9eL7ZmJhQ71SQQhldgnMNkO4V3no5pucwu3t+VU7mIv9TKFVFKv8qE5Y7o62DA5155DQeLO5S8Y9Jxpt21g3YTMBQeYP9SIlBLVIq/M4oIW+K0jP/qNWa89buMeoNTGGh90pR6C7GtEtbOAaM8iBvCzoIDzVBUUZ2aMAbm+GuEGcX556p1xI5DE9ZUNtrSiJqERNKzQihWZ5Qho8bBhB4ag2rDBAZjr6XkJKUe1/Uru9vWqnuPrDzCUse6mwHY5T31arfMN5L8PnCynWSzez7/KuYweJEBdWqsMkZEh1niNUvKvl8/rLqg3rW/QtTu5Lg0v7tLAJ0weEcFl2fwnD19/PF4222k0xHpSBh0n7U/WAS9iBV/eVGNotJkNUx/QFdaD3YdC5MriskCmjMuiolJWtA2ekarbaiEYbU6G/2V5UYuNpaYFRbi+nL+Y1XbUKMCNoFATGyyD0n9WTF6eeIiiIDvm7et0AgWAe4Bb1YFMnvmPu4JP6Vbn3KEdi+BJ4oBXXsbV050bT2QGNPtHjPep2Og5Cp2PTgHZIu0zO/PucwIhTMKeWQ0Rz3izrsb+qLhw3joCDuy/g6uYaHy1O1UrD/t43Oquz7Rslqd8VunMKQZXsPNSGYX7wTjZH21bv0YnpLvVD5jGvI7RDpHAxQ4qIwQ2B+TZoeg8xoivvzNlsSjBQH+64p/Yp+5eo09TopJVeWyAouvQV6rHLygqWRBNvfWT4wUgcg4S+cBxGqxgQ3EOev69wGm4++fgq2h7aDW7OqQLkXuOskUyYrcdcWWBlbUa9U9Bfjz1ETr8SHxTKptk4Th989eVEUMAMlQ8xN+iikOYhMgh9SSN2jXKc8/kbkYQo8/FcayWbIkp+QTiskI6NGOcn0KqKyH6sS1w5HHEHHNAi2vZnsFrEqNTc/jfJfheyJfUdvxYE31NVm543GfHM3TNg4ktQXVnkzTtv4ecQ3F4ob50ukgGFz8pJyIIVZy+ndmxa7BQgdHdRDIApBe/p1aviDJpHm0cnOLvSQTHBtf9kt5rxEwuE9/JSUhILFl261D2HrNAhpsVdBAsSss+muGOXdytQ+xn7H6YnTWynFVnhfuVmiwVvzJDUSpy8G0jyQCGHXXlXwKXE7GjRUbugseuTH1ObNrblS8sD66nQH1pq5UBNBL/M4/6HxTjZ51EIP7/C2geXCDcFTEJ3Y+R5KyM54PEIJMvpPFN7FwH+39T19wbMfHLdW2vvjFCGXu/OS/lCkBM8TD1s5bHvTBNA8lORLWqcvsoaHmiZXyckzVhFo7IM3Foe6H+Xu+zJDoLruCwqpSJsL6GWsJ8exwJGsrdHBtm6sR97Tc+CFvAJl8w6Jwx5CrQWdgBMuw7hBuCoxzOTmZVRmjDJ252O6+q3Uud7uZ9oYnnp4B1NZozUPCn3bGdOQmZap1BTkkQuaf6LLKQYfVUt2RB3dyeTIolgVSNxYRDEspY/hpWaesAH4VQFOWmLj3+Lad8RvKXjN7/4kgYilx8KuU4i3TpvwOWXhkT8Ubh53OjhZGvBQ1Wv6rXmbbrOEjZOWfEFk/fcI7CW7IBL9C/JWz49N8IGx0PNwiyT8qWUoGx+0jSR7gl0f3Hzm+uThtayTneCpswUy9urlbQi9KWggKucW+2tWyP0OkevzgtBnEcWfKINiA5Cchh6jkxc1KgTAw0kUZGD3JtaDFWIaX8e8Xl1Uj48OEG4UH4n9Jv4cRzh1ZnAwwoxeu1IzeszoilBLY5pda//XG5WAJOTEeKnJKyGibIj+klqtPZ5rxoAxhUlJ0IGKsiCgzWTipiJKNfaWfzw5YT7pjQ7r0orNcbyp86pUaG8+l5sY91wZJiaLULDwHxtC4yaeAxjXt6/TsMs3PnoXSH2KpKykqn10RJ3dnsn0xrxfHDImwhejevTbI5nXnVsP4V3mbqQzD0oNH252cMCXi+SoJE6qcMIX5UE1Gd1G9/m1ooch1/5mbBz1k1fdH84sjJ79pMElAZhYhjXqPOtbX33S5oq6CFFdvNRSok65MW1CkQXhhFH09haNWDVWDkGxZ7sb27fCNygn2uHdQczMLUqv2ZZZ+PZYWOzsBUJnFOBgDxCwdifQnIfdNUmrsSgX62H8T6K1PXQUUXYOCdfFpBqbcQgv9z+R3cZER3eTh9Am9Lv//zbA2i1BtnY/zDJr8UVAjDgeQhE7inI5OjZAiTEbZGA+U7g/rxFh59+TOVTvgSsler/NTop1AYUVML2BrV2wQkOfIZvg9p9hFFTZwAq2wXG3WUq1VqDOOYypUUw8BZci+j4JeiL/refRM4mELGDa9SPjoAhpuZt84q5QTIqnUSI6rSEEldmVjsw8Y+rukqWPqVtZSCXWAiMAyre721BMkLNonEf8os1uDGfEZ4bz22jFGq6XseAmqPCnWpIvQpbepTcTEdKinWZYH7UuA5x2d585pgDy2tnkLy/EBM3kj6xPMydPrQe0vcA1kv2Mw2Pp5Hz3BZCIdCjGJIrrP5LARgrvjcNRRLVcUxbXKXhqC+cyEGT+WZKCRvtmv9lnh/ARtDETkW1KQAgKXJPkFcmuZxfEtdF1wk4R9TKLwfSVaSZfdxYAAJJpfLTG/zIAIL2xdqrop970Ukm/xcY6kF6r+SM2FrMjbm0VDvZAgRwUoWWsmxsKvs65CCrB1H9toacJKf2sVYZDz/8fthI+GoA7TcKoImonEiGZC+1B4nvOcdlVE2vfJd0iUgzES+FkRcIPUpDBLk5BiJ3de6u6OWw4+7ioi1RKJ6uy60FlthOBckar5Kh8eokQrp2kYqKvp7Dr4XZF9UPN5Un5OsQM6RX5mfcI8wHJrgMXpNCMkO4PBTpdO0os3OH1DlZnbBZzYf5tNhTIdenVaTaBg+YrLzKWlzzm9LcZxtrvUq2sPkoiZLrQWkWnhtQrzy7nnhnaVI3z9NV82e36OLReRGQjTc/JXiCsktXGNDr3Dh4qaVM77QxP0nc1wS8dpnUJYHlZaiaUKi95lKn9CJFDULlqdF/Sn9l8twXNdG7SgZ0xTI45u3wqY5RKt2TzMZVyOZgwpwFdVGmgwhMTK8W3ylfgPqzUJFYphfeSk+a7MYHaTrKz7lBe5BWfvI+3DIuXYMiffgrZ2Q2VoJtYYq3AncbaPWywjkC07xjCGaTTK0VS+mLhRbPxS5q7OBED3T3nPDnoAQEH+XgTN9O9e/GrM8ojs/A0LqjNLzrp6pRhVoFfqq4stna3wAzMj/Jy3YGbz0HBWrXn5ETOD9m2Zm0jeyCo2vdM2LML2JTfvNpJXMMK2R2DEYAL/Bfm7iflnV05KriFDtzBwOfj1IJ82RTuzi0duEE2pX/MxPNpeTC1SuHoxhkVAPtUugvui24aw3yRHmMKM82occJj6imC+oeoY9Lq68bnA4SjMbZidWF2UhnAq+prF3A4C2SS23pho9RzwY/qISQnKcX85P/LA1itrXnz4AUfdJ5ENdbaG1YWjNRBo43s8D4kc04Ik+ZRCLotwZuaLNEQIcDKSTCaP8dX3q2H9rP9He8Mq6+wrUQb+CcTIOhZF9blPqC4623Hul8MHoa+DD96lg4ObInVZtmGTe4bZXTQxNXfMJeSTy1i271aX27z0zQm4pDpM2qLtuZy5rD0yblOVyzhq6Rg6VotXah6kZRlSxB2LQneiQAv5m85Oj6t1OBHSOAFSwrDa41PCsdzadgJmJCqxq7dmVKYGfbXXqzsOJyRwiNomv0cCmwDnev/2oOxXrLHvxWHtgzEx8MY4tMVA750CmuxweotKoKGg534haie1+vxTyXt/UPDJKvK/V+WfxTYObankiUFEM+KtLdTww+2Ih7zeYzSJfeI++JNaFs8UTu54WrCUqSw2c4Bbg02JrKj23rOInAAiemIFfCkA+KXMFOh/QOfvleIGznoTc45Uezs5WXLf7abAyS8Zr6BjTHzQioau/h4JxWuVv/kzX/V5TBL8Q8RTgW10z1ZO22riBi2E0W3e9NhoOjQex+/+Qsou3kvDLf/TzmaK+H85Zv6UkxJNHLX6H2gKvjKjurYoH8CmXc4led5Ym3b/8yeLERVj/tjupiEZkaQioahxJ+W58ISpyWnsHBywPQ1Odn0zTe+XPZ70khkZILrl1Hglkp/psOqlZKuolGzdu+X9BOOsF/hiw3bsTNz9Z3OzGPjpExeznM0uSqJ5bH6HWEtA2kUIF0c+T92BNDVula6/d0w9/p1fOhFqk1k91xfriRvt0CN47FiNiR2WqvOQdCGDOJLymazrYQqfPUpHTz6YCJpUSj3FsEiojdFsuiy3r8qXi9OIc8I2xsok8vcSYG3/qwYAXxr9Hz34k6vXa0WP71aw8zAxYvTgkfOeFnbnAUlichVjPLGEJGArBjWFjFm5KgHJYkmEGpilCpk+qwtluEs2/05HMAQDERbOsTdLcSSPwt5oo8MeQy6a3Ivj1PczKdW+zqwHujOS5Tgon1/jW9dYQ+35K0liXxYf+ARSe4UgUs/un51DsZZYbLjS9x/t8xojG+3YUypmTduQeMaUBw7gUz0K10zRFtPd+pI5jg1F7hZHTQlcUbdaNFjk8rRz8eWfkXnhWh8xjDBKVayH/spFlNJGmP9O968qbtlzoxBHaGQWNpjyVwcPxXHlXBhuW9jCvt1OPYIRr3nlK8wY3XxuO7CwiiPRVO2c4OoULjpaoVlhQHY9Ky38PFRKgvUTFijIukBndhFs2+3Gy0MbdosOP2IjOudsO43dPR43UfSGAjs++417aHN9+W5QmPQvv+DlR/ImOFWNwz8qBuoM5dVXKz/lLJB3bc8CqDhCSFoiiG/N4wMh3XK0rKjqkewQzjHUU04UAxUOUy836tcITfAp1TzG3j8wL8kaq18Ae+FSCRKGLY9hx35cRIg8HxNJ/vDhfNEtMOaTKjuDugPXTd2Ptug46iUMkNrVO68uC5HTkrEV2LFW1zG5ykNvtVxdLDh5uYNnJ80gwSDDjZo08alUBmepk+Tny/HgBkYgo+X2MDk4Ia1Hv41WOH9yQpKz9X+Yw3WuyENOmTyHGPwx7QPjlxQs87xYccV/w+gLjrpNEy11VIx6IgKzOCjKtpjtogFGo9wEepnItRlFkI+WjclEkxSZAQSRMFGDjBI4tzl3KmHQtMHq42nWcIGundHVuqoVsE11Ez3izV6ndj2SV3wtX1LDizc7i45mBu/8bnJMsJaWQP76UO7uF8lv/4ZL8kJZxlIyYcKO0N1BM6q+ZVpoJKdIj0fVzmR7X0Y8NYZ/tuWY7CBHJcNQ8N2KreBdBSpThNoX5N1oXmNYyfespFiNnxROdU2+MK5/1EKqtnAG0Uvi3rCe2771Y/CwqODsQQhLyaRuFzheanp2BLe0o+5GlZn7Mu3mnflKxBoqeFgVJ6RKdeminTWtl83xt9Ig8dRxifJNIOXkVvVbuHlkYYu3o62XzvWnQzW68HrAJeorL/IShOCfNSQxMAmivDuFHkqj53o6HCncChDmdK72DgyCD27Oot1E92Mhk7ok+3u8OrskG9CjtVs1cVHX4Li8NOgmJjzd65epXdS6a1Ts1qUq41rBTfKsfRCbCu7Ez4bkMeDYH1XKyP0kR2kzmHLInNxiQ1/o9dLost69Sqy2g4GHYiVdC8XeP17WHwzY3TUU/olNAWaCh+vDJUO7x7tveRgKTGDW9iII+v0WZ+r9EVMINlQkfJnZaboql+RMexdmZjdF1tbOwF4YE3ro3btvtmvwVMcDXBBp1X9TJYjRiedEa2CFNN8z4dDehWNNXOME5DQTxpcwwsdOCJqo7QyNFdfm0/fKAD1lBBdX1EbNasNylNTL762uCRBK55GyHeqRlg1UldyK/9Wqpn/v9TBJZGC4fWYkXwyd921tpRNg1fTq02H0SOa2Kf2+VAvgq2m7ZxAq4o9dWRoZXdme3jkcs9bUD4mm0llPcKpuOsDTCVExti+L3qb1013MzBzVWB0dKIvraLxItF0OJ63XhhVeDffboE+v0zQjdXekIDK5cOuHMkPSN/Su79oPZmwNQTp+AxdJnLYNdSG5kJ5ntOqCfPpmtSvpfWL91bZFxwUmHV6Er+EtCZyecm9iHRNY0KkglSf3sHRlr0fIXy0nFlaje+3u/7wEGHnyAQjcOQxi/RfKyS7Z1TX5lCzq799FClpycROgpkHxdu9gAza5WVR6li3xxujvEO966ZkEDxkCUhX1AS9z1acD+CcE60bh5g83YUt+F4fBKSeo9lcKuu6vBAmFWjXE8CDDfVu2nRcw/TLUHyo4EUtHlSLIPJdw2WFAHnw2XSr1bcse6iY9Qc0YZdaLIau7i1H2aMcpcwyRR82e9nE26mESY8TlvLvrAyXj76C7qxF7v6Ub7WE0BA/WuvpFZkhi44f38DA//8TuBWCmeMFMjfqiHrf2De9eVAuuGwekRTegp+tTrHsnHvkPi3/P9ouC6ixKWhDBA+C9oVwUD/2UtnkiAARixwao8CgED1fiy+G/oLt9Eb9al8a/7Krj3PQPRhjj/eovw0q639+9nBNmVMlOyXanr3gDCpRSDOtuL64SbE8T63QyezGcw3ZrQbhPltWXPIAiLQnSt60VbW3L2r4OmzcWQceDglSJvid7UinCX9tyFpjxazVaSqP4+6SFI/xtq7gAlgofsrdndaQbjtoUDJtD7smTtRkjDOGP6zTEWwH04aMaq4e7/YvCDrmAUwdk7P/wUMov7v94nAuRF+cSR3J/v7bn+FMtLY3b6LNZJK3icD2d4NIq8fk2dohrRFIOOd74YouuGT3Ike0LvnBwQ0SY1FY3XtUMbBwvI2yrpWPmuGrobJZwdhL6shnOWrvfynP0x3w5kbtfRGwKwmyyXCiH2rCDSVcQsR/ua7LonzvPXskvcTr2qAUeWywSjyqKUYjb7CWhDit1RHBXGT2jKP//zMHVYM/nq9VKUZ78J+SD1/AdIp9gvGgOwkeVIa6055M+OqFcRVBRRTWVDtmd6q90I2ILlGyUYqexhVTmn19pwBrcrR+psFox/ddY0Zj1ob3icnz+CDVqlHZjYA3HjDtL9WOL3xkYgwcgs5qcWhqC9gNxyADmFJo8Qtf1SRuqWaMRPsxfiGU+4y9RAkatcNikUOF+6HiTpG0KXd/498LmhiW2n41aa4xoRDPsZC4eSmNEgB8ee5YCtOJUpdcQocHc65PQQqJbv8SZ/Eillr1kjCdZvJklRN9Igf5w5pIQ31uFlt5qHTGyPEBv6bxRw2VCPonJj+V75mM3e3+gcKJ2MH0N/m22X1daPDdVJcQXIow3Xc0rv+uQmzMkgIHiHLndGSBe79rWVHkh7jIFbOpwZB9vtlnf2KXgXi5nvyfQPfAJa5g/6xhHiA/GczViOYdBLA9s4x529wiSdciFPkK41Gqmr+HtGCfQrelUuMh70GspT43m5Pwy63ZJVXb+YikjutbGZ24Xj8KcT+1uBZvEGFE2mILYQhVVEBBTkNNlxufMGbYDMVM/FMstAYtLvuDTSj5FDDlG4OqEq6otbSK+rgQ1Xyfn3rmkOvKLGuWdxruvYjDVxR7kmlrX1Xv+RKmb7mCCPaUDtc+IO9VNoJFzhXe1I1o6GfWq9mBU2zVJb756Wa0sq9S1CatI6ViMZxUhjXJ4ZYqEhwNp1S+I3CTbwLDLSycpEsdQzlIezLkkHI7DxyDdMSvOmAS81vtFPMCM5z03j503P0GquUT3PHo/Q3946pPPIX0YPYPQGBjMS879ynhin9ORIsRuLoMnpHeSYukveiEaIxhXlVpVjMOwHfhFv5SzDqA74ZeKJR0sbqvtNLspmzm/xggXD/xAWWawo6min4igEJ2IVEwjzISKacP55QqA/h46ecZjiygBbyg6hzGblpipYA0cRaUk0+KQ3Qbxsdbd76Og77tqgHtxogBaoTLc7hIAAxNSh6Ph8MuZjzI2vWjaWJjZ/igb86WtDQaim5U1U5QWhfyTkZNQmrNEibIdvNITyM8XaLsPhp0P86NwMqY7iM6DI0wedSkD6a049vAzeyhD+u+/CoM2Aw8GDJWKnzP/hz0eE5v96FIMDk6Az8GcIDCrjI2r6PdPPMVd/2z9huWR655vI/Hef236vjfJTfoBsZKA2QnLJiwPmH269BW37I5xpr3y405hELqbeeYNVbCyGv2D2Wt+L+i3FH091KACCxY3VjUCGy8k28ttm6Lm12xwBOPhDuzQvIGrTtYqDlKlSDsHyVX19n0hwxTKEGwDE0hn5OLNQKDI7EyW9RnT59Xv2thhirl6J/uveZ7iqrNlwhqcmn17dX/O28rN88SoqYnr10MRA+VNMIcQw/zY9iK+hhLbANVkr2riNRSFyTwE29RqATUO70aoPjhoRsweHpUny+OnkLuh+NNB7yJClAhB+RiZ8z0toVCBB6hEhtUH7O7TG4Hzl4fI0b5pEWhVo182lqlBZQa2oS9jC28VGNPR28f2fPQYT7DwYMa0KfC3u4fByABiYFM4k+RHVycr3owZy/QACSh1O3p3Qfd7G0TkShguiZLvpaUDivsAkZjOI5bEEJTyx4YdpiJnxKxEi14iX/w44XKLfbKprLnOr+Q2Lxscba4cOCZH5oX08kMI5nYRHcxRW3WOf1v76SOm9ws3eYxGshw/30B1hsJjZnRq36sV1ChkPyedU3xSCQUaFf/ZwVmhhReQmqlqiaCC5BIxpTmC61NbR9tCQCBmLg+b1f45tB843ZfUf+5AjzJXETUlvlwPcx6Q0N9C47CT54bX42+KccuF2Win0veJxNCUBuFjsO6ciBpqpe5rsahdJ9+bXNVulyVnbYu0QP7eippHs6i1txk7ZQIFlUXJtX3IZih4DLF5reU/Yrypm/imv+kCy0uP1andKPiwxHzXj2BTjozfxrUldlUUBs8Z/9gY0rIFuOFXoxgMRTOwiDmCADH+wJdNOc/TOey0mPuK1yA1yTCDyUj6v6kL1/77Kr/0+zapc9I0qa4Hjpgb3njxqloxocv2Uk3xVLujwIuCJ22EePOgmhWW600SMLu8DWuLPhtLkGzI15AWaap6t9pgE06HoQOGFaMwpjX2Ph7Nmhzxww5cmieg8V/xI3BW2h1a0LG8Y8G+SfP8zx4J/BTOSVOhCZPM3pbOoAzps59YoNlgSO9ZZ6pcmzoBb9CQ/0nUUtiOnDqIcABNK3TZaXsckxQjMS+wp7ZsUTOhf7MFggRKnY+VqZbiYRHQosvH9eMgwo/G2lMbubGUIhQIAh6nWY+8FDwTjYH+UQzS6/mJnb1HplIeKYUEnQo+f48YGuvTGKxVPDxsDyIUGLq1jP2S8B5Rcxx89S2jJgFpeaOWDsp5jiWSa7MjugewDWjdlCYKAf9yFX74t93y3P3fDgJHX5tkD1b/T90PVO6+9AcXJQwjd3l9Uj/JRaPQFh9XoYiuuVOYBkIIPTaNNWEJfpQwtIDPzamfTYQ7nljFp+F6jKecg2Bj0+QUJAc3hlHnTCg+6BeADvtABAog34sPCfmJEzhLvTsmCVz6AACnHs4dPWyg+YT7rmvdfxgNkYwQnH9wCP4sqeucpXe9X5zcgDK1XtARp/swYB7OiHunVDZzw2cjFWE7ldYzSvqHbo2K+a0Ji1orZqTvHWnfTd4cVDlNQWnML3oXIIc/xPpuW26aSTMa1FCDwcX3k5AXwIOXzvjP1DInoIwgaUTQkdyqugwQSmmAW2+paPMN54DVq8CCPxq9wI85jvssWbE/oCP7llJeZSPrZZhpLZirWztGeGruRVT//HxQc8dCAgoDNIki1BubHrlxNWi9zZkGDoPb9TQbLI3lZr0kjEF2kXTw+fdBjwFMIKafO6BLRuYoRWmjVJr6Q+JY4TDBTMngtfni99QixtyHUtbOdqM/68wNDjFC4ANwYYzwt4m/yJzKxwZxMM4PtmUsM2BPkzk0WKVHhFelfpADWv3tJ3QQLLIidZb00ncCOSstdS9XdOupGq5dgbZ3oFXXKaLHGhA9/8dXoRG8c6fU91wHEcd3p3LeGfCq6rVQfKtai13tt9KpDE4p0FGRyzDqu4kgE9FKk5araIOXsSsJ3vPT7wjBGi5xH5oxeL42kGFWjkJ02yr0+N8xEAo/5H/k/xTCZmKaFnHPokfTnNIvSHCeG9v739E9SatFl4huLAbDlgWE/wjMvnOJsIDgeto8GkdJ1O25f6cn6OA51UWTzbwLpYPTd4bZ+SgnVwu3+J5x2L3dOxOuXc93DRGzBHB4ZtjvUYudHEUElAV2WLLMzgNJKejCEf2XaWO3d/Q5hxIUYZps4Dr3krvOEFbalWYnQWeK5Blcf6JNFCmh5id7RPdis4kGelQw5kijM6nFIy7zfEXyGPAcCJpaDc+2S8bSEFtCKWch8fx+yLvwd3z7d/6n+ApfslDiaczpvnwKIO2BjKpnuI4ZLEstny9sS4uBKnlaHwT+QmDnLGdEeTLKxl1Ed2ivx4EJHushO/ILOZ4pusLrafA79RFyWnHJsglpowilh7j8mwL45s3gYrd4Unsd31RIvLrha2I1p3R5YPoISSZzo2cT7GoyqWNc0Aksh7jUhhGi+oeL9W8kxUo8E0dTEij79jnjHc+Gt9lWolCCV+/aLa766mt7+aHL3mzVUk+rz/YRXecrFanpVGsRBbQEiHk5MXnRFg4YFhCrf2dr5gY/n+DMll6a8Wn3jprBYWQikAxqD77vOX+mySzr7RglcG6Ds978ELjQVw2bBgyIuFKj6SgH3qikyKeuleVRqVom2p4mhQ+VVmZVhQvpsJHY23weOa60NmQlFvjaJMRS6VTqIb2+Od8XRRw9DdEKJpj0P6VP49gOBkHlfEcDf7kfgrFyCVmCqs+1bl2ZdQlj5TGLJAgDhiTQHHFjSH8BDeeo6FVTEmkSbHGE3S8MrkX6lrnvFNSqebxvfTobG7fYQ0cMXzqjnW2hNpVwE9hHTx3QlnfSzFLza4i5m8Yb2sZMEdH6BCqOFcRsYtJLsO4MY/0n4gHzOV5AXVPE6/zBe7PhYTS/o6JhrdZwsRhgJOjVWB7uR9O6kavU8c9LYCGRL+Qh2sUreAXLWOj0UXmOyuYH69/DHopEipsGsberdjsWMYgQn08yCm+pmBGM9G6oFdotwxE+vC+zT90+OysPH7n4liEVRn0Wyqsf/E2e70aQaD2oMN5CSE0TsHlTTwIaEi7ccb9hO1yPpUav+gggleMz1tlFYvjFOY+GLZWVOf3+Ugo+UAfOKVRUglWFXlt+pP1gSsGb/3SXroD7Valg9g0sJ/hwDUKwxSyuO7ylQZYGzZCeUfe84ioBibWaeB1BHGf/2ACwliNiiGVCXhOfyfPqG+UMewCLF0bXRFa9m6WftUjudslzKPsJNhNcZZmTBYlbBDtWtKxg3qwnsJRtN9uM5aqRAE6VVu56JSJkwoDkowh4e3proQM0DU5RKh1F8pDkWHTQHP4FoYxMWd8lpbAk4WrjwhMRR0A0xneICH0EmjWNYOw6QN8r9v0+rRJaocx89lIARZybdyn0kYvyQOyfp9axei721TK0IMs8g5JiBqEfgSSaH0otiP7La3enup51qZ4E8B1TdkRqbJ/IA7WXS3VUaPsdZEqodZHN0Vl0SvcR/cRBaKUEo++8RrjaDtSfrKlKWQ9DjFFUfhEcxJJ1E45dyWZFKOtXHrr79wnX2r+6bXkJ2B17OdhMBS74bajY1th64Bm0WlUf97UsMG+HPbgAAvLAdwAA=';
let placeholderSeq = 0;
function placeholderHTML(type, compact = false) {
  const car = type === 'car';
  if (car) return `<span class="media-placeholder is-car is-photo ${compact ? 'is-compact' : ''}" role="img" aria-label="سيارة بدون صورة"><img src="${CAR_PLACEHOLDER_IMG}" alt="" loading="lazy" decoding="async"></span>`;
  const uidPh = ++placeholderSeq;
  const scene = car
    ? `<defs>
        <linearGradient id="phCarBody-${uidPh}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFFEFA"/><stop offset=".55" stop-color="#F3EFE3"/><stop offset="1" stop-color="#C9DDD2"/></linearGradient>
        <linearGradient id="phCarGlass-${uidPh}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1B7A6C"/><stop offset=".55" stop-color="#073F39"/><stop offset="1" stop-color="#032F2B"/></linearGradient>
        <linearGradient id="phCarAccent-${uidPh}" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#F0A06E"/><stop offset="1" stop-color="#D96B3B"/></linearGradient>
      </defs>
      <path d="M54 40C142 10 254 34 308 116 242 64 148 38 54 40Z" fill="url(#phCarAccent-${uidPh})" opacity=".92"/>
      <path d="M86 52C154 30 232 48 282 102 224 62 154 46 86 52Z" fill="#E88355" opacity=".55"/>
      <path d="M112 61c44-12 92-8 136 12-44-12-90-16-136-12Z" fill="#FFF8EC" opacity=".5"/>
      <ellipse cx="162" cy="153" rx="138" ry="9" fill="#032F2B" opacity=".32"/>
      <path d="M22 151h282" stroke="#032F2B" stroke-width="5" stroke-linecap="round" opacity=".55"/>
      <path d="M24 124c3-13 22-22 56-27l38-27c15-11 35-16 60-15 29 1 52 12 70 31l28 10c17 6 25 15 24 27 0 8-7 12-19 12h-13a26 26 0 0 0-52 0H118a26 26 0 0 0-52 0H36c-9 0-14-4-12-11Z" fill="url(#phCarBody-${uidPh})"/>
      <path d="M24 124c3-13 22-22 56-27l38-27c15-11 35-16 60-15 29 1 52 12 70 31l28 10c17 6 25 15 24 27 0 8-7 12-19 12h-13a26 26 0 0 0-52 0H118a26 26 0 0 0-52 0H36c-9 0-14-4-12-11Z" fill="none" stroke="#075E54" stroke-width="2" opacity=".32"/>
      <path d="M98 95l31-22c12-8 27-12 45-12l8 34H98Zm96-34c20 2 37 12 50 28l4 6h-54V61Z" fill="url(#phCarGlass-${uidPh})"/>
      <path d="M112 90l25-17c8-5 18-8 29-9l-14 26h-40Zm96-22c14 3 26 10 36 22h-36V68Z" fill="#FFF8EC" opacity=".17"/>
      <path d="M54 101c28-8 58-12 90-12-28 7-54 16-78 27 14-12 30-21 48-27-20 1-40 5-60 12Z" fill="url(#phCarAccent-${uidPh})" opacity=".9"/>
      <path d="M150 116c34-6 68-8 102-5l-7 7c-31-2-62 0-93 6Z" fill="url(#phCarAccent-${uidPh})" opacity=".85"/>
      <path d="M196 94c8 14 8 27-1 40" fill="none" stroke="#075E54" stroke-width="3" stroke-linecap="round" opacity=".45"/>
      <path d="M42 119c16-3 34-2 50 2-8 8-24 11-42 8-8-2-11-6-8-10Z" fill="#073F39"/>
      <path d="M34 106l25-6-7 11-20 2Z" fill="#073F39"/>
      <path d="M282 104l17 6-4 8h-17Z" fill="#D96B3B"/>
      <path d="M214 108h14" stroke="#073F39" stroke-width="4" stroke-linecap="round"/>
      <g><circle cx="92" cy="135" r="22" fill="#12312E"/><circle cx="92" cy="135" r="14" fill="none" stroke="#E88355" stroke-width="5"/><path d="M92 123v24M80 135h24M84 127l16 16M100 127l-16 16" stroke="#E7F0EA" stroke-width="3" stroke-linecap="round"/><circle cx="92" cy="135" r="3.5" fill="#FFF8EC"/></g>
      <g><circle cx="242" cy="135" r="22" fill="#12312E"/><circle cx="242" cy="135" r="14" fill="none" stroke="#E88355" stroke-width="5"/><path d="M242 123v24M230 135h24M234 127l16 16M250 127l-16 16" stroke="#E7F0EA" stroke-width="3" stroke-linecap="round"/><circle cx="242" cy="135" r="3.5" fill="#FFF8EC"/></g>
      <path d="M14 96h34M8 108h28" stroke="#FFF8EC" stroke-width="3" stroke-linecap="round" opacity=".45"/>`
    : `<defs><linearGradient id="phHomeA-${uidPh}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFF8EC"/><stop offset="1" stop-color="#DCEFE8"/></linearGradient><linearGradient id="phHomeB-${uidPh}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#BFE3D8"/><stop offset="1" stop-color="#7FB8AD"/></linearGradient></defs>
       <circle cx="270" cy="34" r="15" fill="#E88355" opacity=".9"/><circle cx="270" cy="34" r="25" fill="#E88355" opacity=".14"/>
       <path d="M28 154h264" stroke="#C94F18" stroke-width="6" stroke-linecap="round" opacity=".85"/>
       <path d="M48 154V84c0-8 6-14 14-14h34c8 0 14 6 14 14v70Z" fill="url(#phHomeB-${uidPh})"/>
       <path d="M118 154V52c0-10 8-18 18-18h42c10 0 18 8 18 18v102Z" fill="url(#phHomeA-${uidPh})"/>
       <path d="M204 154V94c0-8 6-14 14-14h34c8 0 14 6 14 14v60Z" fill="#0A7A6B"/>
       <g fill="#075E54" opacity=".88"><rect x="63" y="88" width="13" height="13" rx="3"/><rect x="84" y="88" width="13" height="13" rx="3"/><rect x="63" y="112" width="13" height="13" rx="3"/><rect x="84" y="112" width="13" height="13" rx="3"/><rect x="136" y="56" width="15" height="15" rx="3"/><rect x="162" y="56" width="15" height="15" rx="3"/><rect x="136" y="84" width="15" height="15" rx="3"/><rect x="162" y="84" width="15" height="15" rx="3"/></g>
       <g fill="#FFF8EC" opacity=".9"><rect x="219" y="100" width="13" height="13" rx="3"/><rect x="240" y="100" width="13" height="13" rx="3"/><rect x="219" y="123" width="13" height="13" rx="3"/><rect x="240" y="123" width="13" height="13" rx="3"/></g>
       <path d="M148 154v-30c0-6 5-11 11-11s11 5 11 11v30Z" fill="#C94F18"/>`;
  return `<span class="media-placeholder ${car ? 'is-car' : 'is-home'} ${compact ? 'is-compact' : ''}" role="img" aria-label="${car ? 'سيارة بدون صورة' : 'عقار بدون صورة'}">
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><linearGradient id="phg-${car ? 'car' : 'home'}-${uidPh}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0A7A6B"/><stop offset=".62" stop-color="#075E54"/><stop offset="1" stop-color="#032F2B"/></linearGradient></defs><rect width="320" height="180" fill="url(#phg-${car ? 'car' : 'home'}-${uidPh})"/><circle cx="24" cy="18" r="58" fill="#FFF8EC" opacity=".07"/><circle cx="308" cy="168" r="76" fill="#E88355" opacity=".12"/><path d="M0 158c58-20 112-28 168-22 58 6 104 2 152-16v60H0Z" fill="#032F2B" opacity=".2"/>${scene}</svg>
  </span>`;
}
function mediaHTML(it) {
  const imgs = it.images || [];
  if (!imgs.length) return placeholderHTML(it.type);
  return `<span class="slide-stack" data-slide-stack>${imgs.map((u, i) => `<img class="card-slide ${i ? '' : 'on'}" ${i ? `data-src="${esc(u)}"` : `src="${esc(u)}"`} alt="${esc(it.title)}" loading="lazy" decoding="async">`).join('')}</span>`;
}
function advanceCard(card) {
  const slides = $$('.card-slide', card);
  if (slides.length < 2) return;
  let i = slides.findIndex(x => x.classList.contains('on'));
  i = i < 0 ? 0 : i;
  const next = (i + 1) % slides.length;
  const img = slides[next];
  if (!img.src && img.dataset.src) img.src = img.dataset.src;
  slides.forEach((x, n) => x.classList.toggle('on', n === next));
  $$('.photo-dots i', card).forEach((d, n) => d.classList.toggle('on', n === next));
  card.classList.add('slides-playing');
}
function resetCardSlides(card) {
  const slides = $$('.card-slide', card);
  slides.forEach((x, n) => x.classList.toggle('on', n === 0));
  $$('.photo-dots i', card).forEach((d, n) => d.classList.toggle('on', n === 0));
  card.classList.remove('slides-playing');
}
function initCardSlideshows() {
  if (initCardSlideshows._on) return;
  initCardSlideshows._on = true;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let hoverCard = null, hoverTimer = null;
  const stopHover = () => { clearInterval(hoverTimer); hoverTimer = null; if (hoverCard) resetCardSlides(hoverCard); hoverCard = null; };
  const startHover = card => {
    if (!card || card === hoverCard || $$('.card-slide', card).length < 2) return;
    stopHover(); hoverCard = card;
    advanceCard(card);
    hoverTimer = setInterval(() => { if (card.isConnected) advanceCard(card); else stopHover(); }, 1700);
  };
  document.addEventListener('pointerover', e => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const card = e.target.closest && e.target.closest('.card');
    if (card) startHover(card); else if (hoverCard && !hoverCard.contains(e.target)) stopHover();
  });
  document.addEventListener('pointerout', e => {
    if (hoverCard && !hoverCard.contains(e.relatedTarget)) stopHover();
  });
  document.addEventListener('focusin', e => {
    const card = e.target.closest && e.target.closest('.card');
    if (card) startHover(card);
  });
  document.addEventListener('focusout', e => {
    if (hoverCard && !hoverCard.contains(e.relatedTarget)) stopHover();
  });
  // في الهاتف: نحرّك بطاقة ظاهرة واحدة كل مرة حتى لا نضغط على الأداء
  if ('IntersectionObserver' in window && matchMedia('(pointer:coarse)').matches) {
    const visible = new Set(); let cursor = 0;
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (en.isIntersecting && en.intersectionRatio >= .65) visible.add(en.target); else visible.delete(en.target);
    }), { threshold: [.65] });
    const observe = () => $$('.card').forEach(c => { if (!c._slideObserved) { c._slideObserved = true; io.observe(c); } });
    observe();
    let observeQueued = false;
    new MutationObserver(() => {
      if (observeQueued) return; observeQueued = true;
      requestAnimationFrame(() => { observeQueued = false; observe(); });
    }).observe(document.body, { childList: true, subtree: true });
    setInterval(() => {
      if (document.hidden || S.expanded) return;
      const cards = [...visible].filter(c => c.isConnected && $$('.card-slide', c).length > 1);
      if (!cards.length) return;
      advanceCard(cards[cursor++ % cards.length]);
    }, 2400);
  }
}

function card(it) {
  const k = it.type + ':' + it.id, on = S.favs.has(k), rent = it.deal_type === 'rent', cm = S.cmp.type === it.type && S.cmp.ids.includes(String(it.id));
  const tag = it.type === 'real_estate' ? `${L.prop[it.property_type] || ''} ${L.deal[it.deal_type] || ''}` : (L.cond[it.condition] || '');
  const imgs = it.images || [];
  const dots = imgs.length > 1 ? `<div class="photo-dots" aria-hidden="true">${imgs.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : '';
  const lay = S.layout === 'list' ? 'list' : S.layout === 'medium' ? 'medium' : 'grid';
  const closed = isClosedListing(it);
  const btnFav = closed ? '' : `<button type="button" class="fav ${on ? 'on' : ''}" data-fav="${k}" aria-pressed="${on}" aria-label="المفضلة">${ico('heart')}</button>`;
  const btnCmp = closed ? '' : `<button type="button" class="cmpb ${cm ? 'on' : ''}" data-cmp="${k}" aria-pressed="${cm}" aria-label="أضف للمقارنة" title="قارن">${ico('cmp')}</button>`;
  const btnPrev = `<button type="button" class="hover-cta" data-expand="${k}" aria-label="معاينة سريعة" title="معاينة">${ico('expand')}<span class="preview-label">معاينة</span></button>`;
  const btnPrevInline = `<button type="button" class="hover-cta hover-cta--inline" data-expand="${k}" aria-label="معاينة سريعة" title="معاينة">${ico('expand')}<span class="preview-label">معاينة</span></button>`;
  const rate = closed ? `<div class="rate-line closed-line"><span>${ico('check')}${closedLabel(it)} · سيختفي خلال يوم</span></div>` : ratingInlineHTML(it);
  const seal = sealHTML(it);
  const rateBlock = lay === 'list'
    ? `<div class="rate-line rate-line--list" data-rate-line="${it.type}:${it.id}">${rate.replace(/<div class="rate-line"[^>]*>|<\/div>\s*$/g, '')}</div>`
    : rate;

  // ===== عرض الشرايط: كل حاجة في سطر واحد مضغوط =====
  if (lay === 'list') {
    return `<a class="card reveal card--list ${closed ? 'is-closed' : ''}" data-type="${it.type}" data-id="${esc(it.id)}" href="detail.html?type=${it.type}&id=${encodeURIComponent(it.id)}">
      <div class="thumb">${mediaHTML(it)}
        <span class="tag ${rent ? 'rent' : ''}">${esc(tag)}</span>${seal}${closedBadgeHTML(it)}${viewsHTML(it)}
        ${dots}${btnPrev}</div>
      <div class="cb cb--list">
        <div class="list-top">
          <h3 class="list-title">${esc(it.title)}</h3>
          <div class="card-actions list-actions">${btnFav}${btnCmp}</div>
        </div>
        <div class="list-middle">
          <div class="loc">${ico('pin')}${esc(it.location)}</div>
          <div class="specs list-specs">${stripSpecsHTML(it)}</div>
        </div>
        <div class="list-bottom">
          <div class="price">${price(it)}</div>
          ${btnPrevInline}
          <div class="list-meta">${rateBlock}</div>
        </div>
      </div></a>`;
  }

  // ===== العروض الأخرى (grid / medium): زي الأصل — الختم والأزرار على الصورة، السعر فوق =====
  return `<a class="card reveal card--${lay} ${closed ? 'is-closed' : ''}" data-type="${it.type}" data-id="${esc(it.id)}" href="detail.html?type=${it.type}&id=${encodeURIComponent(it.id)}">
    <div class="thumb">${mediaHTML(it)}
      <span class="tag ${rent ? 'rent' : ''}">${esc(tag)}</span>${seal}${closedBadgeHTML(it)}${viewsHTML(it)}
      ${dots}
      ${btnPrev}</div>
    <div class="cb"><div class="price">${price(it)}</div>
      <div class="title-row">
        <h3>${esc(it.title)}</h3>
        <div class="card-actions">${btnFav}${btnCmp}</div>
      </div>
      <div class="loc">${ico('pin')}${esc(it.location)}</div>
      <div class="specs">${specHTML(it)}</div>
      <div class="card-foot">${rateBlock}${btnPrevInline}</div>
      ${extraSpecs(it)}
    </div></a>`;
}
const empty = (msg = 'لا توجد نتائج مطابقة', sub = 'جرّب تقليل الفلاتر أو تغيير كلمات البحث.', btn = '', icon = 'search') => `<div class="empty">${ico(icon)}<h3>${msg}</h3><p>${sub}</p>${btn}</div>`;
const loadingRing = '<div class="load-ring" role="status" aria-label="جارٍ التحميل"><span class="load-ring-c"></span><b>جارٍ التحميل…</b></div>';
const skeleton = n => loadingRing + Array(n).fill('<div class="sk"></div>').join('');
// ===== [جديد] نظام التقييم بالنجوم =====
const RATE_STORE = 'mubashir:ratings';

function rUserKey() {
  return S.user && S.user.id ? 'u_' + S.user.id : '';
}

function localRatings() {
  try {
    const ukey = rUserKey();
    if (!ukey) return {};
    return JSON.parse(localStorage.getItem(RATE_STORE + ':' + ukey) || '{}');
  } catch { return {}; }
}
function setLocalRating(k, stars) {
  try {
    const ukey = rUserKey();
    if (!ukey) return;
    const o = localRatings(); o[k] = stars;
    localStorage.setItem(RATE_STORE + ':' + ukey, JSON.stringify(o));
  } catch { }
}
function getLocalRating(k) { return localRatings()[k] || 0; }

S.ratings = S.ratings || {};

function ratingSummaryOf(it) {
  return {
    avg: Math.round((Number(it && it.rating_avg) || 0) * 10) / 10,
    cnt: Number(it && it.rating_count) || 0
  };
}

async function fetchRatingSummary(type, id) {
  const local = itByKey(type, id);
  if (!sb || !TYPES[type]) return ratingSummaryOf(local);
  try {
    const { data, error } = await sb.from(TYPES[type].publicTable)
      .select('rating_avg,rating_count').eq('id', id).maybeSingle();
    if (error || !data) return ratingSummaryOf(local);
    return ratingSummaryOf(data);
  } catch { return ratingSummaryOf(local); }
}

async function loadAllRatingSummaries() {
  const all = [...(S.items.real_estate || []), ...(S.items.car || [])];
  all.forEach(it => { S.ratings[it.type + ':' + it.id] = ratingSummaryOf(it); });
  if (!sb || !S.user) return;
  try {
    const { data, error } = await sb.from('listing_ratings')
      .select('item_type,item_id,rating').eq('rater_id', S.user.id);
    if (!error && data) data.forEach(r => setLocalRating(r.item_type + ':' + r.item_id, r.rating));
  } catch { }
}

function starsDisplayHTML(avg, size = 'sm') {
  const full = Math.floor(avg), half = avg - full >= 0.5;
  let h = '';
  for (let i = 1; i <= 5; i++) {
    let cls = 'star';
    if (i <= full) cls += ' on';
    else if (i === full + 1 && half) cls += ' half';
    h += `<span class="${cls}">★</span>`;
  }
  return `<span class="stars stars-${size}" aria-label="التقييم ${avg} من 5">${h}</span>`;
}

function ratingInlineHTML(it) {
  const k = it.type + ':' + it.id, r = S.ratings[k] || { avg: 0, cnt: 0 };
  return `<div class="rate-line" data-rate-line="${k}">
    <button type="button" class="rate-btn star-open-btn" data-rate-open="${k}" aria-label="قيّم ${esc(it.title)}" title="قيّم">${ico('star')}<span class="rate-btn-label">قيّم</span></button>
    <button type="button" class="rate-avg rate-stars-btn" data-rate-open="${k}" data-rate-avg="${k}" aria-label="قيّم ${esc(it.title)}">${r.cnt ? `${starsDisplayHTML(r.avg, 'sm')}<b>${r.avg}</b><span class="rate-count">(${r.cnt})</span>` : `${starsDisplayHTML(0, 'sm')}<span class="no-rate">لا تقييمات بعد</span>`}</button>
  </div>`;
}

function itByKey(type, id) {
  return (S.items[type] || []).find(i => String(i.id) === String(id)) || { type, id, title: '' };
}

function refreshRatingUI(type, id) {
  const k = type + ':' + id, r = S.ratings[k] || { avg: 0, cnt: 0 };
  $$(`[data-rate-avg="${k}"]`).forEach(el => {
    el.innerHTML = r.cnt ? `${starsDisplayHTML(r.avg, 'sm')}<b>${r.avg}</b><span class="rate-count">(${r.cnt})</span>` : `${starsDisplayHTML(0, 'sm')}<span class="no-rate">لا تقييمات بعد</span>`;
  });
  $$(`[data-rate-detail="${k}"]`).forEach(el => { el.innerHTML = ratingDetailInner(itByKey(type, id), k); });
  if (window.__detailRatingKey === k) renderDetailRating(type, id);
}

function openRatingModal(type, id, title = '') {
  if (!S.user) return requireAuth(() => openRatingModal(type, id, title));
  if (S.suspended) return toast('حسابك موقوف ولا يمكنك التقييم', true);
  const item = itByKey(type, id);
  if (isClosedListing(item)) return toast('هذا الإعلان انتهى ولا يمكن تقييمه', true);
  if (item.seller_id && item.seller_id === S.user.id) return toast('لا يمكنك تقييم إعلانك', true);
  const k = type + ':' + id;
  const cur = getLocalRating(k);
  const existing = document.getElementById('rateModal');
  if (existing) existing.remove();
  const modal = document.createElement('div');
  modal.id = 'rateModal';
  modal.className = 'modal open';
  modal.innerHTML = `<div class="mc rate-mc" role="dialog" aria-modal="true" aria-label="تقييم">
    <header><h2>قيّم ${esc(title || 'هذا الإعلان')}</h2><button class="x" data-rate-close aria-label="إغلاق">${ico('x')}</button></header>
    <div class="rate-picker" data-rate-pick>
      ${[1, 2, 3, 4, 5].map(n => `<button type="button" class="pick ${cur && n <= cur ? 'on' : ''}" data-star="${n}" aria-label="${n} نجوم">★</button>`).join('')}
    </div>
    <div class="rate-note" data-rate-note>${cur ? 'تقييمك الحالي: ' + cur + ' نجوم — اضغط لتغييره' : 'اضغط على النجوم لاختيار تقييمك'}</div>
    <div class="row" style="margin-top:14px">
      <button type="button" class="btn btn-o" data-rate-close>إلغاء</button>
      <button type="button" class="btn btn-p" data-rate-save disabled>${ico('check')}حفظ التقييم</button>
    </div>
  </div>`;
  document.body.append(modal);

  let chosen = cur || 0;
  const pick = $('[data-rate-pick]', modal), note = $('[data-rate-note]', modal), saveBtn = $('[data-rate-save]', modal);
  const sync = () => {
    $$('.pick', pick).forEach(b => b.classList.toggle('on', Number(b.dataset.star) <= chosen));
    note.textContent = chosen ? `اخترت ${chosen} ${chosen === 1 ? 'نجمة' : 'نجوم'}` : 'اضغط على النجوم لاختيار تقييمك';
    saveBtn.disabled = !chosen;
  };
  pick.onclick = e => { const b = e.target.closest('.pick'); if (b) { chosen = Number(b.dataset.star); sync(); } };
  modal.onclick = e => { if (e.target === modal || e.target.closest('[data-rate-close]')) modal.remove(); };
  saveBtn.onclick = async () => {
    if (!chosen) return;
    saveBtn.disabled = true; saveBtn.textContent = 'جارٍ الحفظ…';
    try {
      await saveRating(type, id, chosen);
      modal.remove();
    } catch (x) {
      toast(errMsg(x) || 'تعذّر حفظ التقييم', true);
      saveBtn.disabled = false; saveBtn.innerHTML = `${ico('check')}حفظ التقييم`;
    }
  };
  sync();
}

async function saveRating(type, id, stars) {
  if (!S.user) throw new Error('سجّل دخولك أولاً لتقييم الإعلان');
  if (S.suspended) throw new Error('حسابك موقوف ولا يمكنك التقييم');
  const k = type + ':' + id;
  if (sb) {
    const { error } = await sb.from('listing_ratings').upsert({
      item_type: type, item_id: id, rater_id: S.user.id, rating: stars,
      updated_at: new Date().toISOString()
    }, { onConflict: 'item_type,item_id,rater_id' });
    if (error) throw error;
  }
  setLocalRating(k, stars);
  const r = S.ratings[k] || { avg: 0, cnt: 0 };
  if (sb) {
    const fresh = await fetchRatingSummary(type, id);
    S.ratings[k] = fresh;
  } else {
    const c = r.cnt + 1;
    S.ratings[k] = { avg: Math.round(((r.avg * r.cnt + stars) / c) * 10) / 10, cnt: c };
  }
  refreshRatingUI(type, id);
  toast('تم حفظ تقييمك ⭐');
}

function ratingDetailInner(it, k) {
  const r = S.ratings[k] || { avg: 0, cnt: 0 };
  const my = getLocalRating(k);
  return `<div class="rate-big">
    <div class="rate-big-stars">${starsDisplayHTML(r.avg, 'lg')}</div>
    <div class="rate-big-info">
      <b class="rate-big-avg">${r.cnt ? r.avg : '—'}</b>
      <span class="rate-big-cnt">${r.cnt ? `من ${r.cnt} تقييم` : 'لا تقييمات بعد'}</span>
      <button type="button" class="btn btn-h btn-s" data-rate-open="${k}">${ico('star')}${my ? 'تغيير تقييمي' : 'قيّم هذا الإعلان'}</button>
    </div>
  </div>`;
}
// ===== [جديد] عرض التقييم المختصر (للوحة الإدارة وحسابي) =====
function ratingMiniHTML(type, id) {
  const k = type + ':' + id;
  const r = S.ratings[k] || { avg: 0, cnt: 0 };
  return `<span class="rate-mini" data-rate-avg="${k}" title="التقييم: ${r.cnt ? r.avg + ' من 5 (' + r.cnt + ' تقييم)' : 'لا تقييمات'}">
    ${starsDisplayHTML(r.avg, 'sm')}
    <b>${r.cnt ? r.avg : '—'}</b>
    ${r.cnt ? `(${r.cnt})` : ''}
  </span>`;
}

// ===== ملخصات التقييمات من أعمدة الإعلان الآمنة =====
async function loadAdminRatings(items) {
  const all = items || A.list || [];
  all.forEach(it => { S.ratings[it.type + ':' + it.id] = ratingSummaryOf(it); });
}
function renderDetailRating(type, id) {
  const k = type + ':' + id;
  const box = document.querySelector('[data-rate-detail="' + k + '"]');
  if (box) box.innerHTML = ratingDetailInner(itByKey(type, id), k);
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-rate-open]');
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const [type, id] = b.dataset.rateOpen.split(':');
  const it = itByKey(type, id);
  openRatingModal(type, id, it.title || '');
});
// ===== لوحة التوسّع داخل الصفحة =====
function findItem(type, id) { return (S.items[type] || []).find(i => String(i.id) === String(id)); }
function expandHTML(it) {
  const imgs = it.images || [], k = it.type + ':' + it.id;
  return `<div class="expand-sheet" role="dialog" aria-modal="true" aria-label="تفاصيل ${esc(it.title)}">
    <div class="expand-gal" data-gal>
      ${imgs[0] ? `<img src="${esc(imgs[0])}" alt="${esc(it.title)}">` : placeholderHTML(it.type)}
      ${imgs.length > 1 ? `<button type="button" class="gal-nav next" data-gal-nav="1" aria-label="الصورة التالية">${ico('chevL')}</button><button type="button" class="gal-nav prev" data-gal-nav="-1" aria-label="الصورة السابقة">${ico('chevR')}</button><span class="gal-count" data-gal-count dir="ltr">1 / ${imgs.length}</span><div class="gal-dots" data-thumbs>${imgs.map((u, i) => `<button type="button" class="${i ? '' : 'on'}" data-i="${i}" aria-label="صورة ${i + 1}"></button>`).join('')}</div>` : ''}
      ${sealHTML(it)}${closedBadgeHTML(it)}
    </div>
    <div class="expand-info">
      <div class="expand-price-row"><div class="big">${price(it)}</div></div>
      <h3>${esc(it.title)}</h3>
      <div class="loc">${ico('pin')}${esc(it.location)}</div>
      <div class="specs">${specHTML(it)}</div>
      ${it.description ? `<div class="desc">${esc(it.description)}</div>` : ''}
      <div class="row">
        <a class="btn btn-p" href="detail.html?type=${it.type}&id=${encodeURIComponent(it.id)}">${ico('expand')}التفاصيل الكاملة</a>
        <button type="button" class="btn btn-o" data-close>${ico('x')}إغلاق</button>
      </div>
    </div>
  </div>`;
}
function openExpand(anchor, type, id) {
  closeExpand(true);
  const it = findItem(type, id); if (!it) return;
  S.expanded = type + ':' + id;
  const panel = document.createElement('div');
  panel.className = 'expand-panel'; panel.dataset.expandPanel = '1';
  panel.innerHTML = expandHTML(it);
  document.body.appendChild(panel);
  document.body.classList.add('expand-open');
  panel.addEventListener('click', e => { if (e.target === panel) closeExpand(); });
  const thumbs = $('[data-thumbs]', panel), gal = $('[data-gal]', panel), imgs = it.images || [];
  let gi = 0, gTimer = null;
  const showGal = n => {
    if (!imgs.length) return;
    gi = (n + imgs.length) % imgs.length;
    const img = $('img', gal);
    if (img) { img.classList.remove('gal-fade'); void img.offsetWidth; img.src = imgs[gi]; img.classList.add('gal-fade'); }
    const cnt = $('[data-gal-count]', gal); if (cnt) cnt.textContent = `${gi + 1} / ${imgs.length}`;
    if (thumbs) $$('button', thumbs).forEach((x, i) => x.classList.toggle('on', i === gi));
  };
  const stopGal = () => { clearInterval(gTimer); gTimer = null; };
  const playGal = () => {
    stopGal();
    if (imgs.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gTimer = setInterval(() => { if (panel.isConnected && !document.hidden) showGal(gi + 1); else stopGal(); }, 3500);
  };
  panel._stopGallery = stopGal;
  if (thumbs) $$('button', thumbs).forEach(b => b.onclick = () => { showGal(+b.dataset.i); playGal(); });
  $$('[data-gal-nav]', panel).forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); showGal(gi + +b.dataset.galNav); playGal(); });
  gal.addEventListener('pointerenter', stopGal);
  gal.addEventListener('pointerleave', playGal);
  gal.addEventListener('focusin', stopGal);
  gal.addEventListener('focusout', playGal);
  if (imgs.length > 1) onSwipe(gal, d => { showGal(gi + d); playGal(); });
  playGal();
  bindClose(panel);
  const closeBtn = $('.expand-info [data-close]', panel);
  if (closeBtn) closeBtn.focus({ preventScroll: true });
}
function bindClose(panel) {
  $$('[data-close]', panel).forEach(b => b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); closeExpand(); });
}
function closeExpand(instant = false) {
  const p = $('[data-expand-panel]'); if (p && p._stopGallery) p._stopGallery();
  if (!p) { S.expanded = null; return; }
  document.body.classList.remove('expand-open');
  if (instant || matchMedia('(prefers-reduced-motion:reduce)').matches) { p.remove(); S.expanded = null; return; }
  p.classList.add('closing');
  p.addEventListener('animationend', () => { p.remove(); S.expanded = null; }, { once: true });
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.expanded) closeExpand(); });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-expand]');
  if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const card = b.closest('.card'); if (!card) return;
  const type = card.dataset.type, id = card.dataset.id, k = type + ':' + id;
  if (S.expanded === k) { closeExpand(); return; }
  openExpand(card, type, id);
});

// ===== [جديد] تصغير وتلاشي البطاقات القريبة من حافة التمرير =====
function bindEdgeFade() { /* أُلغي تصغير الحواف لأنه كان يسبب ضبابية وتداخلاً بصرياً */ }

// ===== [جديد] تمرير سلس بالماوس (wheel) + زر واحد للعودة للأول =====
function bindWheelScroll(el, { axis = 'x' } = {}) {
  if (!el) return;
  el._wheelAxis = axis;
  if (el.dataset.wheelBound) { if (el._updateScrollBtn) el._updateScrollBtn(); return; }
  el.dataset.wheelBound = '1';
  const isH = () => el._wheelAxis === 'x';
  const maxPos = () => isH() ? Math.max(0, el.scrollWidth - el.clientWidth) : Math.max(0, el.scrollHeight - el.clientHeight);
  const pos = () => isH() ? Math.abs(el.scrollLeft) : el.scrollTop;
  const setPos = (v) => {
    const next = Math.max(0, Math.min(maxPos(), v));
    if (!isH()) { el.scrollTop = next; return; }
    const rtl = getComputedStyle(el).direction === 'rtl';
    el.scrollLeft = rtl ? -next : next;
  };
  let btn = el._scrollTopBtn;
  if (!btn || !btn.isConnected) {
    btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'scroll-top';
    btn.innerHTML = `${ico('arrowL')}<span>العودة للبداية</span>`;
    el.insertAdjacentElement('afterend', btn);
    el._scrollTopBtn = btn;
  }
  const updateBtn = () => btn.classList.toggle('show', pos() > 240);
  el._updateScrollBtn = updateBtn;
  btn.onclick = () => {
    if (isH()) el.scrollTo({ left: 0, behavior: 'smooth' });
    else el.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(updateBtn, 450);
  };
  el.addEventListener('wheel', (e) => {
    if (e.ctrlKey || matchMedia('(pointer:coarse)').matches) return;
    const delta = isH()
      ? (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0))
      : e.deltaY;
    if (!delta || maxPos() <= 0) return;
    const next = pos() + delta;
    if ((delta < 0 && pos() <= 0) || (delta > 0 && pos() >= maxPos() - 1)) return;
    e.preventDefault();
    setPos(next);
    updateBtn();
  }, { passive: false });
  let drag = null, dragged = false;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    if (e.target.closest('button,input,select,textarea')) return;
    drag = { x: e.clientX, y: e.clientY, p: pos() };
    dragged = false;
  });
  el.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const d = isH() ? (e.clientX - drag.x) : (e.clientY - drag.y);
    if (Math.abs(d) > 6) { dragged = true; el.classList.add('dragging'); }
    if (dragged) setPos(drag.p + (isH() ? d : -d));
  });
  const endDrag = () => { drag = null; el.classList.remove('dragging'); setTimeout(() => { dragged = false; }, 0); };
  el.addEventListener('pointerup', endDrag);
  el.addEventListener('pointercancel', endDrag);
  el.addEventListener('click', (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); } }, true);
  el.addEventListener('scroll', updateBtn, { passive: true });
  updateBtn();
}

// ===== [جديد] تأثير مغناطيسي لأزرار Style C (.btn-h) =====
// يطبّق على كل زر .btn-h موجود في الصفحة (حتى بعد إعادة الرسم)
function initMagneticButtons() {
  if (initMagneticButtons._on) return;
  initMagneticButtons._on = true;
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const STRENGTH = 0.18;   // نسبة حركة الزر من مسافة المؤشر
  const MAX = 7;          // أقصى إزاحة بالبكسل

  const onMove = (e) => {
    const b = e.currentTarget;
    const r = b.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * STRENGTH;
    const dy = (e.clientY - (r.top + r.height / 2)) * STRENGTH;
    const tx = Math.max(-MAX, Math.min(MAX, dx));
    const ty = Math.max(-MAX, Math.min(MAX, dy));
    b.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`;
  };
  const onLeave = (e) => {
    const b = e.currentTarget;
    b.style.transform = '';
  };

  // نستخدم التقاط الأحداث (event delegation) ليعمل مع أي زر يُضاف لاحقاً
  document.addEventListener('pointermove', (e) => {
    const b = e.target.closest && e.target.closest('.btn-p,.btn-h,.btn-pop,.layout-btn');
    if (!b) return;
    if (!b._magBound) {
      b._magBound = true;
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    }
    const r = b.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * STRENGTH;
    const dy = (e.clientY - (r.top + r.height / 2)) * STRENGTH;
    const tx = Math.max(-MAX, Math.min(MAX, dx));
    const ty = Math.max(-MAX, Math.min(MAX, dy));
    b.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`;
  }, { passive: true });
}



S.homeMode = S.homeMode || { real_estate: 'latest', car: 'latest' };
const HOME_LIMIT = 20;
function homeItems(type) {
  const items = [...(S.items[type] || [])];
  if (S.homeMode[type] === 'rated') {
    items.sort((a, b) => {
      const ra = S.ratings[type + ':' + a.id] || { avg: 0, cnt: 0 };
      const rb = S.ratings[type + ':' + b.id] || { avg: 0, cnt: 0 };
      return rb.avg - ra.avg || rb.cnt - ra.cnt || new Date(b.created_at) - new Date(a.created_at);
    });
  } else {
    items.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }
  return items.slice(0, HOME_LIMIT);
}
const homeModeControlHTML = type => `<div class="home-mode-seg" role="group" aria-label="ترتيب ${type === 'car' ? 'السيارات' : 'العقارات'}">
  <button type="button" data-home-mode="${type}:latest" class="${S.homeMode[type] === 'latest' ? 'on' : ''}" aria-pressed="${S.homeMode[type] === 'latest'}">الأحدث</button>
  <button type="button" data-home-mode="${type}:rated" class="${S.homeMode[type] === 'rated' ? 'on' : ''}" aria-pressed="${S.homeMode[type] === 'rated'}">الأعلى تقييماً</button>
</div>`;
function renderHomeGrid(type) {
  const g = document.querySelector(`[data-grid="${type}"]`);
  if (!g) return;
  const items = homeItems(type);
  const label = type === 'car' ? 'سيارات' : 'عقارات';
  g.innerHTML = items.length ? items.map(card).join('') : empty(`لا توجد ${label} بعد`, type === 'car' ? 'كن أول من يعرض سيارة.' : 'كن أول من يعرض عقاراً.', `<a class="btn btn-p" href="#/add">أضف إعلانك</a>`);
  if (S.layout === 'list') g.scrollTop = 0; else g.scrollLeft = 0;
  reveal(g);
}
function bindHomeModeControls() {
  $$('[data-home-mode]').forEach(b => b.onclick = () => {
    const [type, mode] = b.dataset.homeMode.split(':');
    S.homeMode[type] = mode;
    $$(`[data-home-mode^="${type}:"]`).forEach(x => {
      const on = x === b;
      x.classList.toggle('on', on); x.setAttribute('aria-pressed', on);
    });
    const title = document.querySelector(`[data-home-title="${type}"]`);
    if (title) title.textContent = mode === 'rated'
      ? (type === 'car' ? 'السيارات الأعلى تقييماً' : 'العقارات الأعلى تقييماً')
      : (type === 'car' ? 'أحدث السيارات' : 'أحدث العقارات');
    renderHomeGrid(type);
  });
}

const LAYOUTS = [['grid','شبكة كبيرة'],['medium','متوسط'],['list','شرائط']];
const layoutControlHTML = () => `<div class="layout-seg" role="group" aria-label="طريقة عرض الإعلانات">${LAYOUTS.map(([v,l]) => `<button type="button" data-layout-choice="${v}" class="${S.layout === v ? 'on' : ''}" aria-pressed="${S.layout === v}">${l}</button>`).join('')}</div>`;
function setLayout(layout) {
  S.layout = layout;
  try { localStorage.setItem('mubashir:layout', layout); } catch { }
  $$('[data-layout-choice]').forEach(b => {
    const on = b.dataset.layoutChoice === layout;
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
  });
  $$('[data-grid]').forEach(g => {
    closeExpand(true);
    g.classList.remove('list','medium','hscroll','vscroll');
    if (layout === 'list') { g.classList.add('list','vscroll'); bindWheelScroll(g, { axis:'y' }); }
    else if (layout === 'medium') { g.classList.add('medium','hscroll'); bindWheelScroll(g, { axis:'x' }); }
    else { g.classList.add('hscroll'); bindWheelScroll(g, { axis:'x' }); }
    const type = g.dataset.grid;
    if (type && S.items[type]) renderHomeGrid(type);
  });
  const res = $('#res');
  if (res) {
    res.classList.remove('list','medium');
    if (layout !== 'grid') res.classList.add(layout);
    // Card markup is layout-specific (strip vs grid/medium), so a
    // container-class swap alone leaves stale duplicate controls.
    // Re-render browse cards exactly as a fresh reload would.
    if (typeof S._browseRender === 'function') S._browseRender();
  }
}
function bindLayoutControls() {
  $$('[data-layout-choice]').forEach(b => b.onclick = () => setLayout(b.dataset.layoutChoice));
}


// ===== العروض (index.html) =====
function viewHome() {
  const re = S.items.real_estate, ca = S.items.car;
  const reCount = S.counts.real_estate ?? re.length, caCount = S.counts.car ?? ca.length;
  // ===== [جديد] 3 طرق عرض: grid (كبير/شبكة) - medium (متوسط) - list (شرائط) =====
  const NEXT = { grid: 'medium', medium: 'list', list: 'grid' };
  const LABEL = { grid: 'شبكة كبيرة', medium: 'عرض متوسط', list: 'عرض شرائط' };
  const ICON = { grid: 'grid', medium: 'list', list: 'list' };
  const gridCls = S.layout === 'list' ? 'list' : S.layout === 'medium' ? 'medium' : '';
  $('#view').innerHTML = `
  <section class="hero"><div class="wrap"><div>
    <div class="hero-brand">${logo}<span><b>مباشر</b><small>من المالك إليك</small></span></div>
    <h1>من البائع إلى المشتري، بدون وسيط</h1>
    <p class="lead">اعرض عقارك أو سيارتك، أو تصفّح العروض وتواصل مع صاحبها مباشرة. بلا عمولات ولا انتظار.</p>
    <div class="seg" role="tablist"><button class="on" data-seg="real-estate">${ico('building')}عقارات</button><button data-seg="cars">${ico('car')}سيارات</button></div>
    <form class="sbox-wrap" id="heroForm" autocomplete="off"><div class="sbox"><label class="sr" for="hq">ابحث</label><input id="hq" placeholder="ابحث بالعنوان أو المدينة…" autocomplete="off" enterkeyhint="search" aria-expanded="false" aria-controls="heroSuggest"><button class="btn btn-h" type="submit">${ico('search')}بحث</button></div><div class="hero-suggest" id="heroSuggest" role="listbox" hidden></div></form>
  </div>
  <div class="hero-side">
    <div class="pair"><span class="n">${reCount}</span><div><b>عقار معروض</b><small>شقق وفلل وأراضٍ ومحلات</small></div></div>
    <div class="line"><b></b><i></i><b></b></div>
    <div class="pair"><span class="n">${caCount}</span><div><b>سيارة معروضة</b><small>جديدة ومستعملة</small></div></div>
  </div></div></section>
  <section class="sec home-sec home-sec--realestate reveal" id="homeRealEstate"><div class="wrap"><div class="sh"><div><h2 data-home-title="real_estate">${S.homeMode.real_estate === 'rated' ? 'العقارات الأعلى تقييماً' : 'أحدث العقارات'}</h2></div><div class="sh-actions">
      ${homeModeControlHTML('real_estate')}
      ${layoutControlHTML()}
      <a class="btn btn-o" href="#/real-estate">كل العقارات</a></div></div>
    <div class="grid ${gridCls}" data-grid="real_estate" data-wheel="real_estate">${homeItems('real_estate').map(card).join('') || empty('لا توجد عقارات بعد', 'كن أول من يعرض عقاراً.', `<a class="btn btn-p" href="#/add">أضف إعلانك</a>`)}</div></div></section>
  <section class="sec alt home-sec home-sec--cars reveal" id="homeCars"><div class="wrap"><div class="sh"><div><h2 data-home-title="car">${S.homeMode.car === 'rated' ? 'السيارات الأعلى تقييماً' : 'أحدث السيارات'}</h2></div><div class="sh-actions">
      ${homeModeControlHTML('car')}
      ${layoutControlHTML()}
      <a class="btn btn-o" href="#/cars">كل السيارات</a></div></div>
    <div class="grid ${gridCls}" data-grid="car" data-wheel="car">${homeItems('car').map(card).join('') || empty('لا توجد سيارات بعد', 'كن أول من يعرض سيارة.', `<a class="btn btn-p" href="#/add">أضف إعلانك</a>`)}</div></div></section>
  <section class="sec reveal how-sec"><div class="wrap"><div class="sh"><button type="button" class="how-toggle" id="howToggle" aria-expanded="false" aria-controls="howPanel"><h2>كيف تعمل مباشر</h2><span class="how-chev" aria-hidden="true"></span></button></div>
    <div class="how-panel" id="howPanel" aria-hidden="true"><div class="how-panel-in"><div class="steps">
    <div class="step">${ico('plus')}<h3>انشر إعلانك</h3><p>أضف الصور والسعر والمواصفات في دقائق، والنشر مجاني.</p></div>
    <div class="step">${ico('search')}<h3>ابحث وقارن</h3><p>فلترة بالسعر والمواصفات، وحفظ ما يعجبك في المفضلة.</p></div>
    <div class="step">${ico('chat')}<h3>تواصل مباشرة</h3><p>اتصل بالبائع أو راسله من صفحة الإعلان واتفقا بينكما.</p></div></div></div></div>
    <div class="cta"><div><h2>عندك شيء للبيع؟</h2><p>يصلك المشترون مباشرة على هاتفك.</p></div><a class="btn btn-h" href="#/add">${ico('plus')}أضف إعلانك الآن</a></div></div></section>`;
  let seg = 'real-estate';
  $$('[data-seg]').forEach(b => b.onclick = () => { seg = b.dataset.seg; $$('[data-seg]').forEach(x => x.classList.toggle('on', x === b)); if ($('#hq').value.trim()) renderSuggest(); });
  const goSearch = () => {
    const q = $('#hq').value.trim(); S.q = q;
    const type = seg === 'cars' ? 'car' : 'real_estate';
    if (q) saveSavedSearch(type, { q });
    location.hash = '#/' + seg + (q ? '?q=' + encodeURIComponent(q) : '');
  };
  $('#heroForm').onsubmit = e => { e.preventDefault(); goSearch(); };
  // Instant suggestions (like Google): close matches + matching listings
  // for the selected tab; tapping a listing opens it directly.
  const sugBox = $('#heroSuggest'), hq = $('#hq');
  let sugTimer = null, sugActive = -1;
  // Portal: suggestions live on <body> in a fixed top layer. Inside the
  // hero they were trapped in the search column's stacking context, so
  // the counter cards (.hero-side, position:relative) painted over them
  // no matter how high the z-index was.
  document.querySelectorAll('body > .hero-suggest').forEach(el => el.remove());
  document.body.appendChild(sugBox);
  const placeSuggest = () => {
    if (sugBox.hidden) return;
    // Align exactly with the search box itself (.sbox), not the form:
    // same left edge, same width, same corner curvature (capped so a
    // pill search box does not turn the panel into a pill).
    const box = document.querySelector('#heroForm .sbox') || $('#heroForm');
    const r = box.getBoundingClientRect();
    const vv = window.visualViewport;
    const viewH = vv ? vv.height : window.innerHeight;
    sugBox.style.left = r.left + 'px';
    sugBox.style.right = 'auto';
    sugBox.style.width = r.width + 'px';
    const rad = Math.min(parseFloat(getComputedStyle(box).borderTopLeftRadius) || 20, 26);
    sugBox.style.borderRadius = rad + 'px';
    const topBar = document.querySelector('.top'); const topClear = topBar ? topBar.getBoundingClientRect().bottom + 10 : 84;
    sugBox.style.top = Math.max(topClear, r.bottom + 6) + 'px';
    sugBox.style.maxHeight = Math.max(140, Math.min(440, viewH - r.bottom - 20)) + 'px';
  };
  const showSuggest = () => { sugBox.hidden = false; placeSuggest(); requestAnimationFrame(placeSuggest); };
  const hideSuggest = () => { sugBox.hidden = true; sugActive = -1; hq.setAttribute('aria-expanded', 'false'); };
  window.addEventListener('scroll', placeSuggest, { passive: true });
  window.addEventListener('resize', placeSuggest);
  if (window.visualViewport) { window.visualViewport.addEventListener('resize', placeSuggest); window.visualViewport.addEventListener('scroll', placeSuggest); }
  window.addEventListener('hashchange', hideSuggest);
  const suggestItems = (type, q) => {
    const nq = normAr(q), toks = nq.split(/\s+/).filter(Boolean);
    const scored = (S.items[type] || []).map(it => {
      const hay = normAr([it.title, it.location, it.brand, it.model,
        type === 'car' ? 'سيارة' : (L.prop[it.property_type] || 'عقار')].filter(Boolean).join(' '));
      if (!toks.every(t => hay.includes(t))) return null;
      let score = 0;
      if (normAr(it.location) === nq) score += 50;
      if (normAr(it.location).includes(nq)) score += 30;
      if (normAr(it.title).startsWith(nq)) score += 25;
      if (normAr(it.title).includes(nq)) score += 15;
      score += ratingOf(it).avg * 2;
      return { it, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score
      || new Date(b.it.created_at) - new Date(a.it.created_at));
    return scored.slice(0, 6).map(x => x.it);
  };
  const renderSuggest = async () => {
    const q = hq.value.trim();
    if (q.length < 2) { hideSuggest(); return; }
    const type = seg === 'cars' ? 'car' : 'real_estate';
    if (!S.catalogLoaded[type]) {
      sugBox.innerHTML = `<div class="sug-note">جارٍ البحث…</div>`; showSuggest();
      try { await ensureCatalog(type); } catch { }
      if (hq.value.trim() !== q) return;
    }
    const items = suggestItems(type, q);
    const locs = [...new Set(items.map(i => i.location).filter(Boolean))]
      .filter(l => normAr(l).includes(normAr(q))).slice(0, 3);
    sugBox.innerHTML =
      `<button type="button" class="sug-row sug-all" data-sug-all>${ico('search')}<span>كل عروض «${esc(q)}» ${type === 'car' ? 'في السيارات' : 'في العقارات'}</span></button>`
      + locs.map(l => `<button type="button" class="sug-row sug-term" data-sug-term="${esc(l)}">${ico('pin')}<span>${esc(l)}</span><small>${type === 'car' ? 'سيارات' : 'عقارات'}</small></button>`).join('')
      + items.map(it => `<a class="sug-row sug-item" href="detail.html?type=${it.type}&id=${encodeURIComponent(it.id)}">${it.images && it.images[0] ? `<img src="${esc(it.images[0])}" alt="" loading="lazy" decoding="async">` : `<span class="sug-thumb">${ico(type === 'car' ? 'car' : 'building')}</span>`}<span class="sug-main"><b>${esc(it.title)}</b><small>${esc(it.location || '')} · ${price(it)}</small></span>${ratingOf(it).cnt ? `<span class="sug-rate">★ ${ratingOf(it).avg}</span>` : ''}</a>`).join('')
      + (!items.length ? `<div class="sug-note">لا توجد مقترحات مطابقة<br><small>جرّب كلمة أخرى أو اضغط بحث لعرض كل النتائج.</small></div>` : '');
    showSuggest(); sugActive = -1; hq.setAttribute('aria-expanded', 'true');
    const all = $('[data-sug-all]', sugBox); if (all) all.onclick = () => { hideSuggest(); goSearch(); };
    $$('[data-sug-term]', sugBox).forEach(b => b.onclick = () => { hq.value = b.dataset.sugTerm; hideSuggest(); goSearch(); });
    $$('.sug-item', sugBox).forEach(a => a.addEventListener('click', () => saveSavedSearch(type, { q })));
  };
  hq.addEventListener('input', () => { clearTimeout(sugTimer); sugTimer = setTimeout(renderSuggest, 130); });
  hq.addEventListener('focus', () => { if (hq.value.trim().length >= 2) renderSuggest(); });
  hq.addEventListener('keydown', e => {
    const rows = $$('.sug-row', sugBox);
    if (e.key === 'Escape') { hideSuggest(); return; }
    if (sugBox.hidden || !rows.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      sugActive = e.key === 'ArrowDown' ? Math.min(rows.length - 1, sugActive + 1) : Math.max(0, sugActive - 1);
      rows.forEach((r, i) => r.classList.toggle('on', i === sugActive));
    } else if (e.key === 'Enter' && sugActive >= 0 && rows[sugActive]) {
      e.preventDefault(); rows[sugActive].click();
    }
  });
  document.addEventListener('click', e => { if (!e.target.closest('#heroForm') && !e.target.closest('#heroSuggest')) hideSuggest(); });
  bindLayoutControls();
  bindHomeModeControls();
  const howToggle = $('#howToggle'), howPanel = $('#howPanel');
  if (howToggle && howPanel) howToggle.onclick = () => {
    const open = howToggle.getAttribute('aria-expanded') !== 'true';
    howToggle.setAttribute('aria-expanded', String(open));
    howPanel.classList.toggle('open', open);
    howPanel.setAttribute('aria-hidden', String(!open));
  };
  // ربط التمرير السلس بشريطي العقارات والسيارات (افتراضياً)
  $$('[data-wheel]').forEach(el => {
    if (S.layout === 'list') { el.classList.add('vscroll'); bindWheelScroll(el, { axis: 'y' }); }
    else if (S.layout === 'medium') { el.classList.add('medium', 'hscroll'); bindWheelScroll(el, { axis: 'x' }); }
    else { el.classList.add('hscroll'); bindWheelScroll(el, { axis: 'x' }); }
  });
  loadAllRatingSummaries().then(() => {
    $$('[data-rate-avg]').forEach(el => {
      const k = el.dataset.rateAvg;
      if (S.ratings[k]) {
        const r = S.ratings[k];
        el.innerHTML = r.cnt ? `${starsDisplayHTML(r.avg, 'sm')}<b>${r.avg}</b><span class="rate-count">(${r.cnt})</span>` : `${starsDisplayHTML(0, 'sm')}<span class="no-rate">لا تقييمات بعد</span>`;
      }
    });
  });
  reveal();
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
  r.sort((a, b) => s === 'low' ? a.price - b.price
    : s === 'high' ? b.price - a.price
    : s === 'rated' ? (ratingOf(b).avg - ratingOf(a).avg || ratingOf(b).cnt - ratingOf(a).cnt
        || new Date(b.created_at) - new Date(a.created_at))
    : new Date(b.created_at) - new Date(a.created_at));
  return r;
}
async function viewBrowse(type) {
  const T = TYPES[type];
  const needsCatalog = !S.catalogLoaded[type];
  if (needsCatalog && !(S.items[type] || []).length) {
    $('#view').innerHTML = `<div class="page"><div class="wrap"><h1>${T.label}</h1><div class="grid">${skeleton(4)}</div></div></div>`;
    try {
      await Promise.race([ensureCatalog(type),
        new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 12000))]);
    } catch (x) {
      if (!(S.items[type] || []).length) {
        $('#view').innerHTML = `<div class="page"><div class="wrap">${empty('تعذّر تحميل الإعلانات', 'الاتصال بطيء أو متعثر. جرّب مرة تانية.', `<button type="button" class="btn btn-p" id="browseRetry">إعادة المحاولة</button>`)}</div></div>`;
        if ($('#browseRetry')) $('#browseRetry').onclick = () => viewBrowse(type);
        return;
      }
    }
    if (!(location.hash || '').startsWith(type === 'car' ? '#/cars' : '#/real-estate')) return;
  }
  $('#view').innerHTML = `<div class="page browse-page browse-page--${type}"><div class="wrap">
  <header class="browse-hero reveal"><div class="browse-hero-copy"><span class="browse-eyebrow">${ico(T.icon)} مباشر · من المالك إليك</span><h1>كل ال${T.label}</h1><p class="sub">${type === 'car' ? 'سيارات جديدة ومستعملة من أصحابها مباشرة، بلا وسيط ولا عمولة.' : 'شقق وفلل وأراضٍ ومحلات للبيع والإيجار من أصحابها مباشرة.'}</p></div><div class="browse-hero-stat"><b>${S.counts[type] ?? S.items[type].length}</b><span>إعلان متاح</span><small>ابحث، فلتر، وقارن براحتك</small></div></header>
  <div class="browse"><form class="filters" id="ff" aria-label="فلاتر البحث"><div class="filters-head"><div><h3>${ico('sliders')} الفلترة</h3><p>تتحدث النتائج فوراً</p></div><div class="filters-head-actions"><button type="button" class="btn btn-s" id="rs">مسح</button><button type="button" class="filters-close" id="filterClose" aria-label="إغلاق الفلاتر">${ico('x')}</button></div></div>
    <div class="f filter-search"><label>بحث سريع</label><input class="in" name="q" value="${esc(S.q)}" placeholder="عنوان، ماركة، مدينة…"></div>
    <div class="f"><label>المدينة / المنطقة</label><input class="in" name="loc" placeholder="مثال: الخرطوم"></div>
    <div class="two"><div class="f"><label>السعر من</label><input class="in" type="number" min="0" name="pmin" placeholder="0"></div><div class="f"><label>السعر إلى</label><input class="in" type="number" min="0" name="pmax" placeholder="بدون حد"></div></div>
    ${FILTERS[type]()}
    <button type="submit" class="btn btn-p filters-apply">عرض النتائج</button></form>
  <div class="browse-results reveal"><div class="bar"><button type="button" class="btn btn-o ftog" id="ft" aria-expanded="false">${ico('sliders')}الفلترة</button><span class="cnt" id="cnt"></span><button type="button" class="btn btn-o btn-s" id="shareSearch">${ico('share')}مشاركة البحث</button>
    ${layoutControlHTML()}<div class="sort-seg" id="sortSeg" role="group" aria-label="الترتيب">${[['new','الأحدث'],['low','الأرخص'],['high','الأغلى'],['rated','الأعلى تقييماً']].map(([v,l]) => `<button type="button" data-sort="${v}" class="${v === 'new' ? 'on' : ''}" aria-pressed="${v === 'new'}">${l}</button>`).join('')}</div></div>
    <div class="filters-backdrop" hidden></div>
    <div class="active-filters" id="activeFilters" hidden></div>
    <div class="grid ${S.layout === 'list' ? 'list' : S.layout === 'medium' ? 'medium' : ''}" id="res"></div></div></div></div></div>`;
  const ff = $('#ff');
  let sortVal = 'new';
  const setSort = v => { sortVal = ['new','low','high','rated'].includes(v) ? v : 'new';
    $$('[data-sort]').forEach(b => { const on = b.dataset.sort === sortVal;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }); };
  S.q = '';
  let cur = [], shown = 24;
  const chipsHTML = type === 'real_estate'
    ? `<div class="chips" id="chips"><button class="chip on" data-c="">الكل</button><button class="chip" data-c="sale">للبيع</button><button class="chip" data-c="rent">للإيجار</button><button class="chip" data-c="apartment">شقق</button><button class="chip" data-c="villa">فلل</button></div>`
    : `<div class="chips" id="chips"><button class="chip on" data-c="">الكل</button><button class="chip" data-c="new">جديدة</button><button class="chip" data-c="used">مستعملة</button><button class="chip" data-c="automatic">أوتوماتيك</button><button class="chip" data-c="manual">يدوي</button></div>`;
  $('#res').insertAdjacentHTML('beforebegin', chipsHTML);
  const render = () => {
    const visible = cur.slice(0, shown);
    $('#res').innerHTML = cur.length ? visible.map(card).join('') : empty('لا توجد نتائج مطابقة', 'جرّب تقليل الفلاتر أو تغيير كلمات البحث.', `<button class="btn btn-o" id="rs2">مسح الفلاتر</button>`);
    if ($('#rs2')) $('#rs2').onclick = reset;
    let more = $('#loadMore');
    if (cur.length > shown) {
      if (!more) { $('#res').insertAdjacentHTML('afterend', '<div class="load-more"><button type="button" class="btn btn-o" id="loadMore">عرض المزيد</button></div>'); more = $('#loadMore'); }
      more.textContent = `عرض المزيد (${cur.length - shown} متبقي)`;
      more.onclick = () => { shown += 24; render(); };
      more.parentElement.hidden = false;
    } else if (more) more.parentElement.hidden = true;
    reveal($('#res'));
  };
  S._browseRender = render;
  // ===== [جديد] الفلاتر محفوظة في الرابط =====
  const CHIP_KEYS = type === 'real_estate' ? ['deal_type', 'property_type'] : ['condition', 'transmission'];
  const names = new Set([...ff.elements].map(el => el.name).filter(Boolean));
  const pathFor = type === 'car' ? 'cars' : 'real-estate';
  const syncChips = () => $$('#chips .chip').forEach(c => {
    const val = c.dataset.c;
    c.classList.toggle('on', val === '' ? CHIP_KEYS.every(k => !ff.elements[k].value) : CHIP_KEYS.some(k => ff.elements[k].value === val));
  });
  const writeURL = (v) => {
    const p = new URLSearchParams();
    Object.entries(v).forEach(([k, val]) => { if (val !== '' && val != null && !(k === 'sort' && val === 'new')) p.set(k, val); });
    p.set('layout', S.layout || 'grid');
    const qs = p.toString();
    try { history.replaceState(null, '', location.pathname + location.search + '#/' + pathFor + (qs ? '?' + qs : '')); } catch { }
  };
  const readURL = () => {
    const qs = location.hash.split('?')[1]; if (!qs) return;
    new URLSearchParams(qs).forEach((val, k) => {
      if (k === 'sort') setSort(val);
      else if (k === 'layout' && ['grid', 'medium', 'list'].includes(val)) {
        S.layout = val;
        const res = $('#res'); if (res) { res.classList.remove('list', 'medium'); if (val !== 'grid') res.classList.add(val); }
        $$('[data-layout-choice]').forEach(b => { const on = b.dataset.layoutChoice === val; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      }
      else if (names.has(k)) ff.elements[k].value = val;
    });
  };
  const FILTER_LABELS = { q:'بحث', loc:'المدينة', pmin:'السعر من', pmax:'السعر إلى', deal_type:'العملية', property_type:'نوع العقار', bedrooms_min:'غرف من', area_min:'مساحة من', brand:'الماركة', year_min:'سنة من', year_max:'سنة إلى', condition:'الحالة', transmission:'القير', fuel_type:'الوقود' };
  const filterValueLabel = (k, val) => {
    const maps = { deal_type:L.deal, property_type:L.prop, condition:L.cond, transmission:L.trans, fuel_type:L.fuel };
    return maps[k]?.[val] || val;
  };
  const renderActiveFilters = (v) => {
    const box = $('#activeFilters'); if (!box) return;
    const active = Object.entries(v).filter(([k, val]) => k !== 'sort' && val !== '' && val != null);
    box.hidden = !active.length;
    box.innerHTML = active.length ? `<span>الفلاتر النشطة</span>${active.map(([k, val]) => `<button type="button" class="active-filter" data-clear-filter="${k}" aria-label="إزالة فلتر ${esc(FILTER_LABELS[k] || k)}">${esc(FILTER_LABELS[k] || k)}: ${esc(filterValueLabel(k, val))} ${ico('x')}</button>`).join('')}` : '';
    $$('[data-clear-filter]', box).forEach(b => b.onclick = () => { const el = ff.elements[b.dataset.clearFilter]; if (el) el.value = ''; run(); });
  };
  let saveSearchTimer = null;
  const run = () => {
    const v = Object.fromEntries(new FormData(ff)); v.sort = sortVal;
    cur = applyFilters(type, v); shown = 24; $('#cnt').textContent = `${cur.length} نتيجة`;
    syncChips(); renderActiveFilters(v); writeURL(v); closeExpand(true); render();
    syncCustomSelects(ff);
    clearTimeout(saveSearchTimer);
    saveSearchTimer = setTimeout(() => saveSavedSearch(type, v), 1200);
  };
  const reset = () => { [...ff.elements].forEach(el => { if (el.name) el.value = ''; }); setSort('new'); run(); };
  $$('#chips .chip').forEach(c => c.onclick = () => {
    const val = c.dataset.c;
    CHIP_KEYS.forEach(k => { ff.elements[k].value = ''; });
    if (val) {
      const key = type === 'real_estate' ? (['sale', 'rent'].includes(val) ? 'deal_type' : 'property_type') : (['new', 'used'].includes(val) ? 'condition' : 'transmission');
      ff.elements[key].value = val;
    }
    run(); scrollTo({ top: 0, behavior: 'smooth' });
  });
  ff.oninput = run; ff.onchange = run;
  const closeFilters = () => { ff.classList.remove('open');
    $('#ft')?.setAttribute('aria-expanded', 'false');
    const bd = $('.filters-backdrop'); if (bd) bd.hidden = true;
    document.body.classList.remove('noscroll'); };
  ff.onsubmit = e => { e.preventDefault(); closeFilters(); $('#res')?.scrollIntoView({ behavior:'smooth', block:'start' }); };
  $$('[data-sort]').forEach(b => b.onclick = () => { setSort(b.dataset.sort); run(); });
  $('#rs').onclick = reset;
  $('#shareSearch').onclick = async () => {
    const v = Object.fromEntries(new FormData(ff)); v.sort = sortVal; writeURL(v);
    const url = location.href;
    const data = { title: 'مباشر - بحث ' + T.label, text: 'شوف نتائج البحث دي في مباشر', url };
    try {
      if (navigator.share && (!navigator.canShare || navigator.canShare(data))) await navigator.share(data);
      else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(url); toast('تم نسخ رابط البحث، شاركه مع أي زول'); }
      else toast('انسخ رابط البحث من شريط العنوان');
    } catch (x) { if (!x || x.name !== 'AbortError') toast('تعذّرت المشاركة، انسخ الرابط من شريط العنوان', true); }
  };
  const openFilters = () => {
    // Portal on phone: panel + backdrop move to <body> top layer.
    // Inside .browse-results (backdrop-filter/reveal stacking contexts)
    // the fixed panel could be trapped/clipped, leaving only the
    // transparent backdrop visible and no filter panel.
    if (matchMedia('(max-width:900px)').matches) {
      const bd0 = $('.filters-backdrop');
      if (bd0 && bd0.parentElement !== document.body) document.body.appendChild(bd0);
      if (ff.parentElement !== document.body) document.body.appendChild(ff);
      document.body.classList.add('noscroll');
    }
    ff.classList.add('open');
    $('#ft')?.setAttribute('aria-expanded', 'true');
    const bd = $('.filters-backdrop'); if (bd) bd.hidden = false;
    syncCustomSelects(ff); };
  const ftBtn = $('#ft');
  if (ftBtn) ftBtn.onclick = () => { ff.classList.contains('open') ? closeFilters() : openFilters(); };
  const fc = $('#filterClose'); if (fc) fc.onclick = closeFilters;
  const fbd = $('.filters-backdrop'); if (fbd) fbd.onclick = closeFilters;
  bindLayoutControls();
  $$('[data-layout-choice]').forEach(b => b.onclick = () => { setLayout(b.dataset.layoutChoice); const v = Object.fromEntries(new FormData(ff)); v.sort = sortVal; writeURL(v); });
  readURL(); run(); reveal();
  if (needsCatalog) ensureCatalog(type).then(() => {
    if ((location.hash || '').startsWith(type === 'car' ? '#/cars' : '#/real-estate')) run();
  }).catch(() => {});
}

// ===== إضافة إعلان =====
const field = (l, n, t = 'text', x = '', c = '') => `<div class="f ${c}"><label for="a_${n}">${l}</label><input class="in" id="a_${n}" name="${n}" type="${t}" ${x}></div>`;
const sel = (l, n, o) => `<div class="f"><label for="a_${n}">${l}</label><select class="in" id="a_${n}" name="${n}">${opts(o)}</select></div>`;
async function viewAdd(edit) {
  if (!S.user) {
    $('#view').innerHTML = `<div class="page"><div class="wrap">${empty('سجّل دخولك لنشر إعلان', 'التسجيل مجاني ويستغرق دقيقة.', `<button class="btn btn-p" id="goLogin">تسجيل الدخول</button>`, 'user')}</div></div>`;
    $('#goLogin').onclick = () => openAuth('login', route); return;
  }
  if (S.suspended) { $('#view').innerHTML = `<div class="page"><div class="wrap">${empty('حسابك موقوف', 'لا يمكنك النشر حالياً. راجع رسائل الإدارة في حسابك.', `<a class="btn btn-p" href="#/account">حسابي</a>`)}</div></div>`; return; }
  let type = edit ? edit.type : 'real_estate', files = [], kept = [], item = null, docFile = null;
  if (edit) {
    const { data } = await sb.rpc('get_my_listing', { p_item_type: type, p_item_id: edit.id });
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
    <div class="full docbox"><label class="drop doc" for="docf">${ico('shield')}<br><b>مستند إثبات الملكية <small>(اختياري)</small></b><br><small id="dochint"></small></label><input type="file" id="docf" accept="image/*,application/pdf" class="sr"><div class="docstate" id="docstate"></div></div>
    <div class="full"><button type="button" class="drop photo-drop" id="photoDrop" aria-expanded="false" aria-controls="photoSheet">${ico('image')}<b>اضغط لإضافة صور</b><small>حتى 6 صور — سيُطلب منك تحديد الجزء الظاهر من كل صورة</small></button>
    <div class="photo-sheet" id="photoSheet" hidden>
      <button type="button" class="photo-opt" id="photoCam">${ico('camera')}<span>التقط صورة بالكاميرا</span></button>
      <button type="button" class="photo-opt" id="photoGal">${ico('image')}<span>اختر من المعرض</span></button>
    </div>
    <input type="file" id="imgsCam" accept="image/*" capture="environment" class="sr"><input type="file" id="imgs" accept="image/*" multiple class="sr"><div class="prev" id="prev"></div></div>
    <div class="err full" id="addErr" role="alert"></div><button class="btn btn-p full" type="submit">${edit ? 'احفظ التعديلات' : 'انشر الإعلان'}</button></div></form></div></div>`;
  $$('[data-t]').forEach(b => b.onclick = () => { type = b.dataset.t; $$('[data-t]').forEach(x => { x.classList.toggle('on', x === b); x.style.color = x === b ? 'var(--brand-d)' : 'var(--mut)'; }); $('#dyn').innerHTML = dyn(); docHint(); });
  const draw = () => { $('#prev').innerHTML = kept.map((u, i) => `<div><img src="${esc(u)}" alt="" loading="lazy" decoding="async"><button type="button" data-rk="${i}" aria-label="حذف الصورة">×</button></div>`).join('') + files.map((f, i) => `<div><img src="${URL.createObjectURL(f)}" alt=""><button type="button" data-rm="${i}" aria-label="حذف الصورة">×</button></div>`).join(''); $$('[data-rk]').forEach(b => b.onclick = () => { kept.splice(+b.dataset.rk, 1); draw(); }); $$('[data-rm]').forEach(b => b.onclick = () => { files.splice(+b.dataset.rm, 1); draw(); }); };
  // ===== [جديد] مستند إثبات الملكية =====
  const docHint = () => { $('#dochint').textContent = (type === 'car' ? 'رخصة السيارة أو شهادة الملكية' : 'صك الأرض أو شهادة البحث أو عقد الملكية') + ' — بعد مراجعة الإدارة يظهر إعلانك بختم «موثّق» ليعرف المشتري أنك المالك. لا يراه أحد غير الإدارة.'; };
  const drawDoc = () => {
    const st = $('#docstate'); let h = '';
    if (docFile) h = `<div class="docrow">${ico('file')}<span>${esc(docFile.name)}</span><button type="button" id="docRm" aria-label="إزالة المستند">×</button></div>`;
    else if (item && item.ownership_doc) h = `<div class="docrow ${item.verified ? 'ok' : ''}">${ico(item.verified ? 'shield' : 'file')}<span>${item.verified ? 'موثّق ✓' : 'مستند مرفوع — قيد المراجعة'}</span></div><small class="dochint2">رفع مستند جديد يستبدل القديم ويعيد المراجعة.</small>`;
    st.innerHTML = h;
    if ($('#docRm')) $('#docRm').onclick = () => { docFile = null; drawDoc(); };
  };
  $('#docf').onchange = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    try { docFile = await prepDoc(f); drawDoc(); } catch (x) { toast(x.message || 'تعذّر قراءة المستند', true); }
  };
  docHint(); drawDoc();
  // عند اختيار الصور: فتح مودال القص لكل صورة ثم إضافة الناتج المعالج
  const handleImgs = async e => {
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
  $('#imgs').onchange = handleImgs;
  const camIn = $('#imgsCam'); if (camIn) camIn.onchange = handleImgs;
  const photoDrop = $('#photoDrop'), photoSheet = $('#photoSheet');
  if (photoDrop && photoSheet) {
    photoDrop.onclick = () => {
      const open = photoSheet.hidden;
      photoSheet.hidden = !open;
      photoDrop.setAttribute('aria-expanded', String(open));
    };
    const pick = input => { photoSheet.hidden = true; photoDrop.setAttribute('aria-expanded', 'false'); if (input) input.click(); };
    $('#photoCam').onclick = () => pick(camIn);
    $('#photoGal').onclick = () => pick($('#imgs'));
  }
  if (item) { $$('#addForm [name]').forEach(el => { if (item[el.name] != null) el.value = item[el.name]; }); draw(); }
  $('#addForm').onsubmit = async e => {
    e.preventDefault(); const err = $('#addErr'), btn = $('button[type=submit]', e.target); err.textContent = '';
    if (!e.target.checkValidity()) return e.target.reportValidity();
    btn.disabled = true; btn.textContent = 'جارٍ النشر…';
    let uploaded = [], saved = false, uploadedDoc = null, newDoc = null;
    try {
      const row = {}; new FormData(e.target).forEach((v, k) => { v = String(v).trim(); if (v !== '') row[k] = ['price', 'year', 'mileage', 'area_sqm', 'bedrooms', 'bathrooms', 'floor_number'].includes(k) ? Number(v) : v; });
      if (type === 'car') row.title = row.title || `${row.brand} ${row.model} ${row.year}`;
      row.images = [...kept];
      for (const [n, f] of files.entries()) {
        btn.textContent = `جارٍ رفع الصور (${n + 1}/${files.length})…`;
        const ext = f.type === 'image/webp' ? 'webp' : 'jpg';
        const path = `${S.user.id}/${uid()}.${ext}`;
        const { error } = await tmo(sb.storage.from('listing-images').upload(path, f, { contentType: f.type }), 'رفع الصور'); if (error) throw error;
        const pu = sb.storage.from('listing-images').getPublicUrl(path).data.publicUrl; row.images.push(pu); uploaded.push(pu);
      }
      if (docFile) {
        btn.textContent = 'جارٍ رفع المستند…';
        const dpath = `${S.user.id}/${uid()}.${docFile.type === 'application/pdf' ? 'pdf' : 'jpg'}`;
        const { error: de } = await tmo(sb.storage.from('ownership-docs').upload(dpath, docFile, { contentType: docFile.type }), 'رفع المستند'); if (de) throw de;
        newDoc = dpath; uploadedDoc = dpath; row.ownership_doc = dpath;
      }
      btn.textContent = 'جارٍ حفظ الإعلان…';
      if (edit) {
        for (const el of e.target.elements) if (el.name && !(el.name in row)) row[el.name] = null;
        const { error } = await tmo(sb.from(TYPES[type].table).update(row).eq('id', edit.id), 'حفظ الإعلان'); if (error) throw error;
        saved = true;
        removeImages((item.images || []).filter(u => !kept.includes(u)));
        if (newDoc && item.ownership_doc) removeDoc(item.ownership_doc);
        toast('تم حفظ التعديلات');
        celebrate({ title: 'تم الحفظ ✅', msg: 'تم تحديث إعلانك بنجاح.', href: `detail.html?type=${type}&id=${edit.id}`, cta: 'عرض الإعلان' });
        return;
      }
      const { data, error } = await tmo(sb.from(TYPES[type].table).insert(row).select('id').single(), 'حفظ الإعلان'); if (error) throw error;
      saved = true;
      try { sessionStorage.setItem('mubashir:justPublished', data.id); } catch { }
      celebrate({ href: `detail.html?type=${type}&id=${data.id}` });
      setTimeout(() => { if ($('#celebrate') && $('#celebrate').classList.contains('open')) location.href = `detail.html?type=${type}&id=${data.id}`; }, 3500);
    } catch (x) { console.error('publish failed', x); if (!saved) { removeImages(uploaded); removeDoc(uploadedDoc); } err.textContent = errMsg(x); btn.disabled = false; btn.textContent = edit ? 'احفظ التعديلات' : 'انشر الإعلان'; }
  };
}
const CUR_OPTS = () => Object.fromEntries(Object.entries(CUR).map(([k, v]) => [k, `${v} (${k})`]));

// ===== حسابي =====
async function viewAccount(initialTab = 'mine') {
  if (!S.user) return viewAdd();
  let tab = ['mine','favs','inbox','profile','support','settings'].includes(initialTab) ? initialTab : 'mine';
  const displayName = S.user.user_metadata?.full_name || S.user.user_metadata?.name || S.user.email || 'مستخدم مباشر';
  const initials = String(displayName).trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('') || 'م';
  const tabs = () => `<nav class="tabs account-tabs" aria-label="أقسام حسابي">
    <button type="button" data-tab="mine" class="${tab === 'mine' ? 'on' : ''}">${ico('building')}<span>إعلاناتي</span></button>
    <button type="button" data-tab="favs" class="${tab === 'favs' ? 'on' : ''}">${ico('heart')}<span>المفضلة</span><b>${S.favs.size}</b></button>
    <button type="button" data-tab="inbox" class="${tab === 'inbox' ? 'on' : ''}">${ico('msg')}<span>الرسائل</span>${S.unread ? `<b class="bdg">${S.unread}</b>` : ''}</button>
    <button type="button" data-tab="profile" class="${tab === 'profile' ? 'on' : ''}">${ico('user')}<span>الملف الشخصي</span></button>
    <button type="button" data-tab="support" class="${tab === 'support' ? 'on' : ''}">${ico('shield')}<span>الدعم الفني</span></button>
    <button type="button" data-tab="settings" class="${tab === 'settings' ? 'on' : ''}">${ico('gear')}<span>الإعدادات</span></button>
  </nav>`;
  const draw = async () => {
    if (tab === 'inbox') {
      $('#view').innerHTML = `<div class="messages-page"><main class="messages-main" id="tb">${skeleton(1)}</main></div>`;
    } else $('#view').innerHTML = `<div class="page account-page"><div class="wrap">
      <section class="account-hero">
        <div class="account-person"><span class="account-avatar" aria-hidden="true">${esc(initials)}</span>
          <div><small>حسابي في مباشر</small><h1>${esc(displayName)}</h1><p dir="ltr">${esc(S.user.email || '')}</p></div>
        </div>
        <div class="account-hero-actions">
          ${S.admin ? '<a class="account-chip" href="#/admin">لوحة التحكم</a>' : ''}${S.suspended ? '<span class="account-chip bad">الحساب موقوف</span>' : '<span class="account-chip ok">الحساب نشط</span>'}
          <a class="btn btn-h" href="#/add">${ico('plus')}أضف إعلانك</a>
          <button type="button" class="btn logout-account" data-logout>${ico('out')}<span>تسجيل الخروج</span></button>
        </div>
      </section>
      <div class="account-shell">${tabs()}<main class="account-main" id="tb">${skeleton(1)}</main></div>
    </div></div>`;
    $$('[data-tab]').forEach(b => b.onclick = () => {
      const t = b.dataset.tab;
      if (t === 'inbox') { location.hash = '#/messages'; return; }
      const target = t === 'mine' ? '#/account' : '#/account/' + t;
      if ((location.hash || '#/') !== target) location.hash = target;
      else { tab = t; draw(); }
    });
    const tb = $('#tb');
    try {
      if (tab === 'mine') {
        const mine = await sb.rpc('get_my_listings');
        if (mine.error) throw mine.error;
        const all = mine.data || [];
        await loadAdminRatings(all);
        const published = all.filter(i=>i.status==='available'&&!i.is_hidden).length;
        const verified = all.filter(i=>i.verified).length;
        const views = all.reduce((n,i)=>n+(Number(i.views)||0),0);
        tb.innerHTML = `<div class="account-stats">
            <div><b>${all.length}</b><span>كل الإعلانات</span></div><div><b>${published}</b><span>منشور الآن</span></div>
            <div><b>${verified}</b><span>موثّق</span></div><div><b>${fmt(views)}</b><span>مشاهدة</span></div>
          </div>` + (all.length ? `<div class="account-list">${all.map(it => `<article class="li account-li">
            <a class="account-li-media" href="detail.html?type=${it.type}&id=${it.id}">${it.images?.[0] ? `<img src="${esc(it.images[0])}" alt="" loading="lazy" decoding="async">` : placeholderHTML(it.type,true)}${sealHTML(it)}${viewsHTML(it)}</a>
            <div class="t"><b>${esc(it.title)}</b><small>${price(it)} · ${TYPES[it.type].one} · ${ico('eye')} ${it.views} مشاهدة · ${it.is_hidden ? 'مخفي من الإدارة' : it.status === 'available' ? 'منشور' : 'مغلق'}</small>${verBadge(it)}</div>
            <div class="li-rate">${ratingMiniHTML(it.type, it.id)}</div>
            <div class="account-li-actions">
              <a class="btn btn-o btn-s" href="detail.html?type=${it.type}&id=${it.id}">عرض</a>
              <a class="btn btn-o btn-s" href="#/edit/${it.type}/${it.id}">تعديل</a>
              <button type="button" class="btn btn-o btn-s" data-st="${it.type}:${it.id}:${it.status === 'available' ? (it.type === 'car' || it.deal_type === 'sale' ? 'sold' : 'rented') : 'available'}">${it.status === 'available' ? 'تم البيع / الإيجار' : 'إعادة النشر'}</button>
              <button type="button" class="btn btn-d btn-s" data-del="${it.type}:${it.id}" aria-label="حذف الإعلان">${ico('trash')}</button>
            </div></article>`).join('')}</div>` : empty('لم تنشر إعلانات بعد', 'أضف أول إعلان لك الآن.', `<a class="btn btn-p" href="#/add">أضف إعلانك</a>`));
        $$('[data-st]').forEach(b => b.onclick = async () => { const [t, id, s] = b.dataset.st.split(':'); const { error } = await sb.from(TYPES[t].table).update({ status: s }).eq('id', id); error ? toast(errMsg(error), true) : (toast('تم التحديث'), draw()); });
        $$('[data-del]').forEach(b => b.onclick = async () => {
          if (!(await askConfirm('حذف هذا الإعلان نهائياً؟', 'حذف'))) return;
          const [t, id] = b.dataset.del.split(':');
          const { data: old } = await sb.from(TYPES[t].table).select('images').eq('id', id).maybeSingle();
          const { error } = await sb.from(TYPES[t].table).delete().eq('id', id);
          if (error) return toast(errMsg(error), true);
          removeImages(old && old.images); toast('تم الحذف'); draw();
        });
      } else if (tab === 'favs') {
        if (!DEMO) {
          const missing = { real_estate: [], car: [] };
          [...S.favs].forEach(k => {
            const [t, id] = k.split(':');
            if (missing[t] && !(S.items[t] || []).some(i => String(i.id) === id)) missing[t].push(id);
          });
          await Promise.all(Object.entries(missing).filter(([, ids]) => ids.length).map(async ([t, ids]) => {
            const { data, error } = await sb.from(TYPES[t].publicTable).select(PUBLIC_COLS[t])
              .eq('is_hidden', false).in('id', ids);
            if (error) throw error;
            mergeItems(t, data || []);
          }));
          await loadAllRatingSummaries();
        }
        const all = [...S.favs].map(k => { const [t, id] = k.split(':'); return (S.items[t] || []).find(i => String(i.id) === id); }).filter(Boolean);
        tb.innerHTML = `<div class="account-section-head"><div><h2>المفضلة</h2><p>${all.length} إعلان محفوظ عندك</p></div></div>
          <div class="grid account-favs ${S.layout === 'list' ? 'list' : S.layout === 'medium' ? 'medium' : ''}">${all.map(card).join('') || empty('لا توجد عناصر في المفضلة', 'اضغط على القلب في أي إعلان لحفظه هنا.')}</div>`;
        reveal(tb);
      } else if (tab === 'support') {
        tb.innerHTML = `<div class="account-section-head"><div><h2>الدعم الفني</h2><p>واجهتك مشكلة أو عندك ملاحظة؟ اكتب لنا وسنراجع رسالتك.</p></div></div>
        <form class="box profile-card support-card" id="supportForm" novalidate>
          <h3>${ico('shield')}رسالة للدعم الفني</h3>
          <div class="fg">
            <div class="f full"><label for="supportSubject">عنوان الرسالة</label><input class="in" id="supportSubject" required minlength="3" maxlength="120" autocomplete="off" placeholder="مثال: مشكلة في نشر إعلان"></div>
            <div class="f full"><label for="supportBody">رسالتك</label><textarea class="in support-text" id="supportBody" required minlength="3" maxlength="2000" rows="6" placeholder="اشرح المشكلة أو ما تريد قوله بالتفصيل…"></textarea><small class="support-count" id="supportCount">0 / 2000</small></div>
            <p class="support-status full" id="supportStatus" role="status" aria-live="polite"></p>
            <button class="btn btn-p full" id="supportSend" type="submit">إرسال للدعم الفني</button>
          </div>
        </form>
        <section class="box profile-card support-history" aria-label="رسائلي السابقة للدعم"><h3>${ico('msg')}رسائلي السابقة</h3><div id="supportHistory">جارٍ تحميل رسائلك…</div></section>`;
        const statusEl = $('#supportStatus'), sendBtn = $('#supportSend'), bodyEl = $('#supportBody');
        const setStatus = (msg, ok) => { statusEl.textContent = msg; statusEl.className = 'support-status full ' + (ok ? 'ok' : 'bad'); };
        bodyEl.oninput = () => { $('#supportCount').textContent = bodyEl.value.length + ' / 2000'; };
        const loadHistory = async () => {
          const box = $('#supportHistory');
          const { data, error } = await sb.from('support_messages')
            .select('subject,body,status,created_at').eq('user_id', S.user.id)
            .order('created_at', { ascending: false }).limit(20);
          if (error) { box.innerHTML = '<p>لا توجد رسائل سابقة ظاهرة الآن.</p>'; return; }
          if (!data || !data.length) { box.innerHTML = '<p>ما أرسلت رسائل للدعم قبل كده.</p>'; return; }
          const label = st => st === 'answered' ? 'تم الرد' : st === 'closed' ? 'مغلقة' : 'قيد المراجعة';
          box.innerHTML = data.map(m => `<article class="support-item"><div><b>${esc(m.subject)}</b><span class="support-chip">${label(m.status)}</span></div><p>${esc(m.body)}</p><small>${esc(when(m.created_at))}</small></article>`).join('');
        };
        loadHistory();
        $('#supportForm').onsubmit = async e => {
          e.preventDefault();
          const subject = $('#supportSubject').value.trim(), body = bodyEl.value.trim();
          if (subject.length < 3 || subject.length > 120) return setStatus('اكتب عنواناً واضحاً من 3 إلى 120 حرفاً.', false);
          if (body.length < 3 || body.length > 2000) return setStatus('اكتب رسالتك من 3 إلى 2000 حرف.', false);
          sendBtn.disabled = true; sendBtn.textContent = 'جارٍ الإرسال…'; setStatus('', true);
          const { error } = await sb.from('support_messages').insert({ user_id: S.user.id, email: S.user.email || null, subject, body });
          sendBtn.disabled = false; sendBtn.textContent = 'إرسال للدعم الفني';
          if (error) {
            const missing = /support_messages|schema cache|does not exist|relation/i.test(error.message || '');
            return setStatus(missing ? 'خدمة الدعم غير مفعّلة بعد في قاعدة البيانات. شغّل SQL الدعم الفني أولاً ثم جرّب تاني.' : 'ما اترسلت الرسالة. جرّب تاني بعد شوية.', false);
          }
          $('#supportSubject').value = ''; bodyEl.value = ''; $('#supportCount').textContent = '0 / 2000';
          setStatus('تم إرسال رسالتك للدعم الفني بنجاح ✅ شكراً لتواصلك مع مباشر.', true);
          toast('تم إرسال رسالتك للدعم الفني');
          loadHistory();
        };
      } else if (tab === 'profile') {
        const { data: pr } = await sb.from('profiles').select('full_name,phone').eq('id', S.user.id).single();
        tb.innerHTML = `<div class="account-section-head"><div><h2>الملف الشخصي</h2><p>بياناتك التي تظهر عند التواصل، وإعدادات أمان حسابك.</p></div></div>
        <div class="profile-grid">
          <form class="box profile-card" id="pf"><h3>${ico('user')}بياناتي</h3><div class="fg">
            <div class="f full"><label for="pn">الاسم الكامل</label><input class="in" id="pn" required autocomplete="name" value="${esc(pr?.full_name)}"></div>
            <div class="full">${phoneFieldHTML('pp', pr?.phone || '', 'رقم الهاتف')}</div>
            <div class="f full"><label for="pe">البريد الإلكتروني</label><input class="in" id="pe" dir="ltr" value="${esc(S.user.email)}" disabled></div>
            <button class="btn btn-p full" type="submit">حفظ البيانات</button></div></form>
          <form class="box profile-card" id="pwf"><h3>${ico('shield')}كلمة المرور</h3><div class="fg">
            <div class="full">${passwordFieldHTML('cp','كلمة المرور الحالية',{required:false,minlength:1,autocomplete:'current-password',placeholder:'لو دخلت بـ Google/Facebook خليها فاضية'})}</div>
            <div class="full">${passwordFieldHTML('np','كلمة مرور جديدة')}</div>
            <div class="full">${passwordFieldHTML('np2','تأكيد كلمة المرور الجديدة')}</div>
            <button class="btn btn-o full" type="submit">تغيير كلمة المرور</button></div></form>
        </div>`;
        bindPasswordToggles(tb);
        $('#pf').onsubmit = async e => {
          e.preventDefault();
          const full_name = $('#pn').value.trim(), phone = phoneValue('pp');
          if (!phone) return toast('رقم الهاتف غير صالح، اختر مفتاح الدولة واكتب الرقم بدون الصفر الأول', true);
          const { error } = await sb.from('profiles').update({ full_name, phone }).eq('id', S.user.id);
          if (error) return toast(errMsg(error), true);
          await sb.auth.updateUser({ data: { full_name, phone } });
          const split = splitPhone(phone); $('#pp').value = split.local; $('#ppCode').value = split.value;
          toast('تم حفظ بياناتك');
        };
        $('#pwf').onsubmit = async e => {
          e.preventDefault();
          if ($('#np').value !== $('#np2').value) return toast('كلمتا المرور الجديدتان غير متطابقتين', true);
          const cp = $('#cp').value;
          const payload = { password: $('#np').value };
          if (cp) payload.current_password = cp;
          const { error } = await sb.auth.updateUser(payload);
          if (error) return toast(/current_password|current password/i.test(error.message || '') ? 'اكتب كلمة المرور الحالية الصحيحة' : /reauthentication/i.test(error.message || '') ? 'سجّل خروج ودخول تاني، وبعدها غيّر كلمة المرور' : errMsg(error), true);
          $('#cp').value = ''; $('#np').value = ''; $('#np2').value = '';
          toast('تم تغيير كلمة المرور');
        };
        const privacyBox = document.createElement('section');
        privacyBox.className = 'box danger-zone profile-privacy';
        privacyBox.innerHTML = '<h2>الخصوصية وحذف الحساب</h2><p>راجع <a href="#/privacy">سياسة الخصوصية</a>. طلب الحذف يخفي إعلاناتك ويوقف الحساب فوراً، ويُحذف نهائياً بعد 3 أيام. لو سجلت دخولاً قبل انتهاء الـ3 أيام يتلغي الحذف ويرجع حسابك وإعلاناتك. قد تبقى سجلات محدودة للبلاغات والتدقيق والنسخ الاحتياطية لفترة حماية ثم تُحذف أو تُجهّل.</p><div id="deletionState">جارٍ فحص حالة طلب الحذف…</div>';
        tb.append(privacyBox);
        const deletionState = $('#deletionState', privacyBox);
        try {
          const req = await sb.rpc('my_account_deletion_request');
          if (req.error) throw req.error;
          const pending = req.data && req.data.status === 'pending' ? req.data : null;
          if (pending) {
            deletionState.innerHTML = `<p class="warn"><b>طلب حذف حسابك قيد المعالجة منذ ${esc(when(pending.requested_at))}.</b> إعلاناتك مخفية والحساب موقوف. الحذف النهائي بعد 3 أيام من الطلب${pending.expires_at ? ' (' + esc(when(pending.expires_at)) + ')' : ''}، وتسجيل الدخول قبلها يلغي الحذف.</p><button type="button" class="btn btn-o" id="cancelDeletion">إلغاء طلب الحذف واستعادة الحساب</button>`;
            $('#cancelDeletion').onclick = async () => {
              if (!(await askConfirm('إلغاء طلب الحذف واستعادة الحساب وإعلاناتك التي أُخفيت بسبب الطلب؟'))) return;
              const r = await sb.rpc('cancel_account_deletion');
              if (r.error) return toast(errMsg(r.error), true);
              S.suspended = false; chrome(); toast('تم إلغاء طلب الحذف واستعادة الحساب'); draw();
            };
          } else {
            deletionState.innerHTML = `<form id="deletionForm"><div class="fg"><div class="f"><label for="deletionReason">سبب الحذف (اختياري)</label><input class="in" id="deletionReason" maxlength="500" placeholder="يمكنك تركه فارغاً"></div><div class="f"><label for="deletionConfirm">للتأكيد اكتب: حذف حسابي</label><input class="in" id="deletionConfirm" required autocomplete="off"></div><button class="btn btn-d full" type="submit">طلب حذف الحساب نهائياً</button></div></form>`;
            $('#deletionForm').onsubmit = async e => {
              e.preventDefault();
              if ($('#deletionConfirm').value.trim() !== 'حذف حسابي') return toast('اكتب «حذف حسابي» للتأكيد', true);
              if (!(await askConfirm('سيُخفى حسابك وإعلاناتك فوراً وسيُسجّل خروجك، ويُحذف نهائياً بعد 3 أيام. لو سجلت دخولاً قبلها يتلغي الحذف. هل تريد المتابعة؟'))) return;
              const r = await sb.rpc('request_account_deletion', { p_reason: $('#deletionReason').value.trim() || null });
              if (r.error) return toast(errMsg(r.error), true);
              await sb.auth.signOut();
              toast('تم استلام طلب الحذف. الحذف النهائي بعد 3 أيام، وتسجيل الدخول قبلها يلغيه');
              location.hash = '#/';
            };
          }
        } catch (x) {
          deletionState.innerHTML = '<p>ميزة طلب الحذف غير مفعّلة بعد في قاعدة البيانات. شغّل SQL الإصلاح السابع أولاً ثم حدّث الصفحة.</p>';
        }
      } else if (tab === 'settings') {
        const seg = (key, options) => `<div class="set-seg" role="group">${options.map(([v, label]) => `<button type="button" data-set="${key}" data-val="${v}" class="${String(SET[key]) === String(v) ? 'on' : ''}">${label}</button>`).join('')}</div>`;
        const sw = key => `<button type="button" class="set-switch ${SET[key] ? 'on' : ''}" data-switch="${key}" role="switch" aria-checked="${!!SET[key]}" aria-label="${key}"></button>`;
        const srow = (icon, title, desc, ctrl) => `<div class="set-row"><span class="set-ico">${ico(icon)}</span><div class="set-txt"><b>${title}</b><small>${desc}</small></div><div class="set-ctrl">${ctrl}</div></div>`;
        const sgroup = (title, rows) => `<section class="set-group"><h3 class="set-group-t">${title}</h3><div class="set-group-b">${rows}</div></section>`;
        tb.innerHTML = `<div class="account-section-head set-head"><div><h2>الإعدادات</h2><p>تفضيلاتك محفوظة على هذا الجهاز وتعمل فوراً.</p></div><span class="set-head-ico">${ico('sliders')}</span></div>
        <div class="settings-card">
          ${sgroup('المظهر واللغة',
            srow('eye','المظهر','الوضع الليلي يريح العين في الإضاءة الضعيفة.', seg('theme', [['light', 'نهاري'], ['dark', 'ليلي'], ['system', 'حسب النظام']])) +
            srow('msg','اللغة','اختر لغة الواجهة. بيانات الإعلانات تبقى كما كتبها أصحابها.', seg('lang', [['ar', 'العربية'], ['en', 'English']])) +
            srow('list','حجم الخط','كبّر أو صغّر نصوص الموقع والتطبيق.', seg('font', [['s', 'صغير'], ['m', 'عادي'], ['l', 'كبير']])))}
          ${sgroup('العرض والحركة',
            srow('grid','عرض الإعلانات الافتراضي','التخطيط الذي تبدأ به قوائم الإعلانات.', `<div class="set-seg">${[['grid', 'كبير (واحد بالصف)'], ['medium', 'متوسط (اثنان)'], ['list', 'شرائط']].map(([v, label]) => `<button type="button" data-layout-set="${v}" class="${S.layout === v ? 'on' : ''}">${label}</button>`).join('')}</div>`) +
            srow('refresh','تقليل الحركة','يوقف الحركات والانتقالات تقريباً.', sw('motion')))}
          ${sgroup('التنبيهات والأذونات',
            srow('flag','الإشعارات','تنبيه عند إعلانات ورسائل جديدة وتحديثات الدعم الفني.', sw('notif')) +
            `<div class="set-row set-row--perms"><span class="set-ico">${ico('shield')}</span><div class="set-txt"><b>أذونات التطبيق</b><small>حالة إذن الإشعارات والكاميرا، وتقدر تطلبها مرة تانية لو رفضتها قبل كده.</small>
              <div class="set-perms">
                <div class="set-perm"><span class="set-cache-size" id="permNotifState">…</span><button type="button" class="set-mini" data-perm="notifications">اطلب الإذن</button></div>
                <div class="set-perm"><span class="set-cache-size" id="permCameraState">…</span><button type="button" class="set-mini" data-perm="camera">إذن الكاميرا</button></div>
                <div class="set-perm"><span class="set-cache-size" id="permMediaState">…</span><button type="button" class="set-mini" data-perm="media">إذن الصور والوسائط</button></div>
                <div class="set-perm"><span class="set-cache-size">فتح إعدادات التطبيق</span><button type="button" class="set-mini" id="openAppSettingsBtn">إعدادات التطبيق</button></div>
              </div></div></div>`)}
          ${sgroup('الذاكرة والحساب',
            srow('download','الذاكرة المحفوظة','إعلانات وصور محفوظة لتسريع الفتح. الحد في التطبيق 100 ميجا.', `<div class="set-seg"><span class="set-cache-size" id="cacheSize">…</span><button type="button" class="set-mini" id="clearCacheBtn">مسح الذاكرة المحفوظة</button></div>`) +
            srow('gear','إعادة تعيين الإعدادات','يرجع كل الإعدادات للوضع الافتراضي.', `<button type="button" class="btn btn-o btn-s set-mini-btn" id="resetSetBtn">إعادة تعيين الإعدادات</button>`))}
          <button type="button" class="btn logout-account logout-wide" data-logout>${ico('out')}<span>تسجيل الخروج</span></button>
        </div>`;
        const fmtBytes = n => !n ? '0 MB' : (n / 1048576).toFixed(n > 10485760 ? 0 : 1) + ' MB';
        const showCache = async () => {
          const el = $('#cacheSize'); if (!el) return;
          try {
            if (window.MopasherNative && MopasherNative.cacheSize) { el.textContent = fmtBytes(Number(MopasherNative.cacheSize())); return; }
            if (navigator.storage && navigator.storage.estimate) { const e = await navigator.storage.estimate(); el.textContent = fmtBytes(e.usage || 0); return; }
          } catch { }
          el.textContent = '—';
        };
        showCache();
        const permLabel = st => st === 'granted' ? 'مسموح' : 'غير مسموح';
        const showPerms = async () => {
          const nEl = $('#permNotifState'), cEl = $('#permCameraState'), mEl = $('#permMediaState');
          try {
            if (window.MopasherNative && MopasherNative.permissionState) {
              if (nEl) nEl.textContent = 'الإشعارات: ' + permLabel(MopasherNative.permissionState('notifications'));
              if (cEl) cEl.textContent = 'الكاميرا: ' + permLabel(MopasherNative.permissionState('camera'));
              if (mEl) mEl.textContent = 'الصور والوسائط: ' + permLabel(MopasherNative.permissionState('media'));
              return;
            }
            if (mEl) mEl.textContent = 'الصور والوسائط: ' + permLabel('granted');
            if (nEl) nEl.textContent = 'الإشعارات: ' + permLabel('Notification' in window && Notification.permission === 'granted' ? 'granted' : 'denied');
            if (cEl && navigator.permissions) { const q = await navigator.permissions.query({ name: 'camera' }); cEl.textContent = 'الكاميرا: ' + permLabel(q.state); }
            else if (cEl) cEl.textContent = 'الكاميرا: —';
          } catch { }
        };
        showPerms();
        const _permVis=()=>{ if(!document.hidden) showPerms(); }; document.addEventListener('visibilitychange',_permVis); addEventListener('focus',_permVis);
        $$('[data-perm]').forEach(b => b.onclick = async () => {
          const kind = b.dataset.perm;
          try {
            if (window.MopasherNative && MopasherNative.requestPermission) { MopasherNative.requestPermission(kind, SET.lang); }
            else if (kind === 'notifications' && 'Notification' in window) { await Notification.requestPermission(); }
            else if (kind === 'camera' && navigator.mediaDevices) { const st = await navigator.mediaDevices.getUserMedia({ video: true }); st.getTracks().forEach(t => t.stop()); }
          } catch { toast('الإذن غير مسموح. فعّله من إعدادات التطبيق', true); }
          setTimeout(showPerms, 1200);
        });
        const oas = $('#openAppSettingsBtn');
        if (oas) oas.onclick = () => {
          if (window.MopasherNative && MopasherNative.openAppSettings) { try { MopasherNative.openAppSettings(); return; } catch { } }
          toast('افتح إعدادات المتصفح أو التطبيق لتفعيل الأذونات', true);
        };
        $$('[data-set]').forEach(b => b.onclick = () => {
          const k = b.dataset.set, v = b.dataset.val;
          if (k === 'lang') { setLang(v); return; }
          SET[k] = v; saveSet(); applySettings(); draw(); toast('تم حفظ الإعدادات');
        });
        $$('[data-layout-set]').forEach(b => b.onclick = () => { setLayout(b.dataset.layoutSet); draw(); toast('تم حفظ الإعدادات'); });
        $$('[data-switch]').forEach(b => b.onclick = async () => {
          const k = b.dataset.switch; SET[k] = !SET[k]; saveSet();
          if (k === 'notif' && SET.notif) {
            if (window.MopasherNative && MopasherNative.requestNotifications) { try { MopasherNative.requestNotifications(SET.lang); } catch { } }
            else if ('Notification' in window && Notification.permission === 'default') { try { await Notification.requestPermission(); } catch { } }
            setTimeout(() => checkPlatformNotifications(true), 800);
          }
          applySettings(); draw(); toast('تم حفظ الإعدادات');
        });
        $('#clearCacheBtn').onclick = async () => {
          try { if (window.MopasherNative && MopasherNative.clearCache) MopasherNative.clearCache(); } catch { }
          try { if (window.caches) { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } } catch { }
          try { Object.keys(localStorage).filter(k => k.startsWith('mubashir:') && k !== SET_KEY).forEach(k => localStorage.removeItem(k)); } catch { }
          toast('تم مسح الذاكرة المحفوظة'); showCache();
        };
        $('#resetSetBtn').onclick = () => { SET = { ...SET_DEF }; saveSet(); try{localStorage.setItem('mubashir:layout','grid');}catch{} location.reload(); };
      } else {
        const [{ data, error: msgError }, senderProfiles] = await Promise.all([
          sb.from('messages').select('id,sender_id,receiver_id,item_type,item_id,subject,content,read,created_at')
            .or(`receiver_id.eq.${S.user.id},sender_id.eq.${S.user.id}`)
            .order('created_at', { ascending: false }).limit(200),
          sb.rpc('get_inbox_sender_profiles')
        ]);
        if (msgError) throw msgError;
        const senderMap = new Map(((senderProfiles && senderProfiles.data) || []).map(p => [p.sender_id, p]));
        const cleanSubject = s => String(s || 'رسالة بخصوص إعلان').replace(/^رد:\s*/, '');
        const groups = new Map();
        [...(data || [])].reverse().forEach(m => {
          const otherId = m.sender_id === S.user.id ? m.receiver_id : m.sender_id;
          const key = otherId + ':' + (m.item_type || '') + ':' + (m.item_id || cleanSubject(m.subject));
          if (!groups.has(key)) groups.set(key, {
            key, otherId, item_type: m.item_type, item_id: m.item_id,
            subject: cleanSubject(m.subject), messages: [],
            profile: senderMap.get(otherId) || null
          });
          groups.get(key).messages.push(m);
        });
        const conversations = [...groups.values()].sort((a,b) =>
          new Date(b.messages[b.messages.length-1].created_at) - new Date(a.messages[a.messages.length-1].created_at));
        if (!conversations.length) {
          tb.innerHTML = `<div class="chat-empty">${empty('لا توجد رسائل بعد', 'عندما يراسلك مهتم بإعلانك، ستظهر المحادثة هنا بشكل مرتب.', '', 'msg')}</div>`;
          return;
        }
        let activeKey = (conversations.find(c=>c.messages.some(m=>m.receiver_id===S.user.id&&!m.read)) || conversations[0]).key;
        const timeOf = d => new Date(d).toLocaleTimeString('ar', { hour:'numeric', minute:'2-digit' });
        const nameOf = c => c.profile?.full_name || 'مستخدم مباشر';
        const avatarOf = c => String(nameOf(c)).trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('') || 'م';
        const unreadOf = c => c.messages.filter(m=>m.receiver_id===S.user.id&&!m.read).length;
        const bubble = m => {
          const mine = m.sender_id === S.user.id;
          return `<div class="chat-row ${mine?'mine':'theirs'}"><div class="chat-bubble">
            <p>${esc(m.content)}</p><small>${esc(timeOf(m.created_at))}${mine ? ` <span class="chat-ticks" aria-label="${m.read?'تمت القراءة':'تم الإرسال'}">${m.read?'✓✓':'✓'}</span>` : ''}</small>
          </div></div>`;
        };
        const renderChat = async () => {
          const active = conversations.find(c=>c.key===activeKey) || conversations[0];
          const unreadIds = active.messages.filter(m=>m.receiver_id===S.user.id&&!m.read).map(m=>m.id);
          tb.innerHTML = `<div class="chat-shell" id="chatShell">
            <aside class="chat-list" aria-label="المحادثات">
              <header><div><h2>الرسائل</h2><p>${conversations.length} محادثة</p></div><span>${ico('msg')}</span></header>
              <div class="chat-search"><label class="sr" for="chatSearch">ابحث في المحادثات</label><input id="chatSearch" type="search" placeholder="ابحث في المحادثات…" autocomplete="off"></div>
              <div class="chat-list-scroll">${conversations.map(c=>{
                const last=c.messages[c.messages.length-1], unread=unreadOf(c);
                return `<button type="button" class="chat-person ${c.key===active.key?'on':''}" data-chat="${esc(c.key)}">
                  <span class="chat-avatar">${esc(avatarOf(c))}</span>
                  <span class="chat-person-main"><b>${esc(nameOf(c))}</b><small>${last.sender_id===S.user.id?'أنت: ':''}${esc(last.content)}</small><em>${esc(c.subject)}</em></span>
                  <span class="chat-person-meta"><time>${esc(timeOf(last.created_at))}</time>${unread?`<b>${unread}</b>`:''}</span>
                </button>`;
              }).join('')}</div>
            </aside>
            <section class="chat-thread" aria-label="المحادثة">
              <header class="chat-head">
                <button type="button" class="chat-back" id="chatBack" aria-label="العودة لقائمة المحادثات">${ico('chevR')}</button>
                <span class="chat-avatar">${esc(avatarOf(active))}</span>
                <div><b>${esc(nameOf(active))}</b><small>${esc(active.subject)}</small></div>
                ${active.profile?.phone ? `<span class="chat-contact"><a href="tel:${esc(phoneTel(active.profile.phone))}" aria-label="اتصال">${ico('phone')}</a><a target="_blank" rel="noopener" href="https://wa.me/${esc(phoneWa(active.profile.phone))}" aria-label="واتساب">${ico('chat')}</a></span>` : ''}
              </header>
              <div class="chat-messages" id="chatMessages">
                ${active.messages.map((m,i)=>{const d=new Date(m.created_at).toDateString();const pd=i?new Date(active.messages[i-1].created_at).toDateString():'';return (d!==pd?`<div class="chat-day">${esc(when(m.created_at))}</div>`:'')+bubble(m);}).join('')}
              </div>
              <form class="chat-composer" id="chatComposer">
                <label class="sr" for="chatText">اكتب رسالة</label>
                <textarea id="chatText" required maxlength="2000" rows="1" placeholder="اكتب رسالة…"></textarea>
                <button type="submit" aria-label="إرسال الرسالة">${ico('arrowL')}</button>
              </form>
            </section>
          </div>`;
          const shell=$('#chatShell'), messagesBox=$('#chatMessages');
          messagesBox.scrollTop=messagesBox.scrollHeight;
          $$('[data-chat]',tb).forEach(b=>b.onclick=()=>{activeKey=b.dataset.chat;renderChat().then(()=>$('#chatShell')?.classList.add('show-thread'));});
          $('#chatBack').onclick=()=>shell.classList.remove('show-thread');
          const cs=$('#chatSearch'); if(cs) cs.oninput=()=>{const q=cs.value.trim();$$('[data-chat]',tb).forEach(b=>{b.style.display=!q||b.textContent.includes(q)?'':'none';});};
          const cta=$('#chatText'); if(cta){const grow=()=>{cta.style.height='auto';cta.style.height=Math.min(cta.scrollHeight,120)+'px';};cta.oninput=grow;cta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#chatComposer').requestSubmit();}};}
          $('#chatComposer').onsubmit=async e=>{
            e.preventDefault();
            if (S.suspended) return toast('حسابك موقوف ولا يمكنك إرسال الرسائل', true);
            const ta=$('#chatText'), content=ta.value.trim();
            if(!content) return;
            const btn=$('button[type=submit]',e.target); btn.disabled=true;
            const { data: sent, error } = await sb.from('messages').insert({
              receiver_id: active.otherId, item_type: active.item_type, item_id: active.item_id,
              subject: 'رد: ' + active.subject, content
            }).select('id,sender_id,receiver_id,item_type,item_id,subject,content,read,created_at').single();
            btn.disabled=false;
            if(error) return toast(errMsg(error),true);
            active.messages.push(sent || {id:uid(),sender_id:S.user.id,receiver_id:active.otherId,content,read:false,created_at:new Date().toISOString()});
            ta.value=''; toast('تم إرسال رسالتك'); renderChat().then(()=>$('#chatShell')?.classList.add('show-thread'));
          };
          if(unreadIds.length){
            active.messages.forEach(m=>{if(unreadIds.includes(m.id))m.read=true;});
            await sb.from('messages').update({read:true}).in('id',unreadIds);
            S.unread=conversations.reduce((n,c)=>n+unreadOf(c),0);
            const badge=$('[data-tab="inbox"] .bdg'); if(badge){badge.textContent=S.unread;badge.hidden=!S.unread;}
          }
        };
        await renderChat();
      }
    } catch (x) { tb.innerHTML = empty('تعذّر التحميل', errMsg(x)); }
  };
  draw();
}

function viewPrivacy() {
  $('#view').innerHTML = `<div class="page"><div class="wrap privacy-page"><h1>سياسة الاستخدام والخصوصية</h1><section class="box">${termsHTML()}</section></div></div>`;
}

// ===== الراوتر =====
function route() {
  if (!IS_HOME) return;
  // Clean any portalled filter panel/backdrop from the previous view
  document.querySelectorAll('body > .filters, body > .filters-backdrop').forEach(el => el.remove());
  document.body.classList.remove('noscroll');
  const h = (location.hash || '#/').replace('#/', '').split('?')[0]; markNav(); scrollTo({ top: 0, left: 0, behavior: 'auto' });
  closeExpand(true);
  const done = () => h === 'real-estate' ? viewBrowse('real_estate') : h === 'cars' ? viewBrowse('car') : h === 'add' ? viewAdd() : h.startsWith('edit/') ? viewAdd({ type: h.split('/')[1] === 'car' ? 'car' : 'real_estate', id: h.split('/')[2] }) : h === 'compare' ? viewCompare() : h === 'admin' ? viewAdmin() : h === 'account' ? viewAccount() : h === 'account/favs' ? viewAccount('favs') : h === 'account/settings' ? viewAccount('settings') : h === 'account/profile' ? viewAccount('profile') : h === 'account/support' ? viewAccount('support') : h === 'account/mine' ? viewAccount('mine') : (h === 'messages' || h === 'account/inbox') ? viewAccount('inbox') : (h === 'privacy' || h === 'terms') ? viewPrivacy() : viewHome();
  done(); initUI(); reveal(); renderCmpBar();
}

// ===== [جديد] لوحة تحكم الإدارة =====
const ST = { available: 'متاح', sold: 'تم البيع', rented: 'تم الإيجار' };
const RST = { open: 'مفتوح', reviewed: 'تمت المراجعة', dismissed: 'لا مخالفة' };
const A = { tab: 'overview', list: [], reps: [], users: [], audit: [], deletionRequests: [], auditUnavailable: false, umap: new Map(), lmap: new Map(), notes: new Map(), lcount: new Map(), rcount: new Map(), stats: {}, lf: {}, rf: {}, uf: {}, lim: { l: 40, r: 40, u: 40 } };
const ik = (t, id) => t + ':' + id;
const dstr = d => d ? String(d).slice(0, 10) : '';
const dtstr = d => d ? String(d).slice(0, 16).replace('T', ' ') : '';
const noteOf = (kind, id) => (A.notes.get(kind + ':' + id) || {}).note || '';
const sellerOf = it => A.umap.get(it.seller_id) || {};
const ACOL = { brand: '#075E54', hot: '#F06423', pop: '#075E54', danger: '#C0392B', mut: '#9DB5B2' };

function adminIndex() {
  A.umap = new Map(A.users.map(u => [u.id, u]));
  A.lmap = new Map(A.list.map(i => [ik(i.type, i.id), i]));
  A.lcount = new Map(); A.rcount = new Map();
  A.list.forEach(i => { const c = A.lcount.get(i.seller_id) || { n: 0, ver: 0, rep: 0 }; c.n++; if (i.verified) c.ver++; A.lcount.set(i.seller_id, c); });
  A.reps.forEach(r => {
    const k = ik(r.item_type, r.item_id); A.rcount.set(k, (A.rcount.get(k) || 0) + 1);
    const l = A.lmap.get(k); if (l && r.status === 'open') { const c = A.lcount.get(l.seller_id); if (c) c.rep++; }
  });
}
async function adminLoad() {
  const [al, rp, nt, us, st, au, dr] = await Promise.all([sb.rpc('admin_listings'),
    sb.from('reports').select('id,item_type,item_id,reporter_id,reason,note,status,created_at').order('created_at', { ascending: false }).limit(500),
    sb.from('admin_notes').select('item_type,item_id,note,updated_by,updated_at').order('updated_at', { ascending: false }).limit(1000),
    sb.rpc('admin_users'), sb.rpc('admin_stats'),
    sb.rpc('admin_audit_events', { p_limit: 100 }),
    sb.rpc('admin_account_deletion_requests', { p_limit: 100 })]);
  for (const r of [al, rp, nt, us, st]) if (r.error) throw r.error;
  A.list = al.data || [];
  A.reps = rp.data; A.users = us.data || []; A.stats = st.data || {};
  A.auditUnavailable = !!(au.error || dr.error);
  A.audit = au.error ? [] : (au.data || []);
  A.deletionRequests = dr.error ? [] : (dr.data || []);
  A.notes = new Map(nt.data.map(n => [n.item_type + ':' + n.item_id, n]));
  adminIndex();
  await loadAdminRatings();
}
async function viewAdmin() {
  const root = $('#view');
  if (!S.admin) { root.innerHTML = `<div class="page"><div class="wrap">${empty('غير مصرّح', 'هذه الصفحة للإدارة فقط.', `<a class="btn btn-p" href="#/">الرئيسية</a>`)}</div></div>`; return; }
  root.innerHTML = `<div class="page"><div class="wrap"><h1>لوحة التحكم</h1>${skeleton(2)}</div></div>`;
  try { await adminLoad(); } catch (x) { console.error(x); root.innerHTML = `<div class="page"><div class="wrap">${empty('تعذّر تحميل لوحة التحكم', esc(errMsg(x)) + ' — تأكد من تشغيل ملف supabase-step3.sql.', `<a class="btn btn-p" href="#/admin">إعادة المحاولة</a>`)}</div></div>`; return; }
  drawAdmin();
}
function pendCount() { return A.list.filter(i => i.ownership_doc && !i.verified).length; }
function openRepCount() { return A.reps.filter(r => r.status === 'open').length; }
function drawAdmin() {
  const pend = pendCount(), openR = openRepCount();
  const tabs = [['overview', 'dash', 'نظرة عامة'], ['listings', 'building', 'الإعلانات' + (pend ? ` <span class="bdg">${pend}</span>` : '')], ['reports', 'flag', 'البلاغات' + (openR ? ` <span class="bdg">${openR}</span>` : '')], ['users', 'users', 'المستخدمون'], ['audit', 'file', 'سجل التدقيق' + (A.deletionRequests.some(r => r.status === 'pending') ? ` <span class="bdg">${A.deletionRequests.filter(r => r.status === 'pending').length}</span>` : '')]];
  $('#view').innerHTML = `<div class="page adm"><div class="wrap">
    <div class="adm-head"><div><h1>لوحة التحكم</h1><p class="sub">نظرة شاملة على الإعلانات والمستخدمين والبلاغات</p></div>
      <div class="row adm-top"><button class="btn btn-o" id="aRef">${ico('refresh')}تحديث</button><button class="btn btn-p" id="aExpAll">${ico('download')}تنزيل كل البيانات (Excel)</button></div></div>
    <div class="tabs adm-tabs">${tabs.map(([k, i, l]) => `<button data-at="${k}" class="${A.tab === k ? 'on' : ''}">${ico(i)}${l}</button>`).join('')}</div>
    <div id="adb"></div></div></div>`;
  $$('[data-at]').forEach(b => b.onclick = () => setTab(b.dataset.at));
  $('#aRef').onclick = async () => { try { await adminLoad(); drawAdmin(); toast('تم تحديث البيانات'); } catch (x) { toast(errMsg(x), true); } };
  $('#aExpAll').onclick = exportAll;
  const body = $('#adb');
  body.onclick = e => { const el = e.target.closest('[data-act]'); if (!el || el.tagName === 'SELECT') return; e.preventDefault(); adminAct(el.dataset.act, el.dataset.k, el); };
  body.onchange = e => { const el = e.target.closest('select[data-act]'); if (el) adminAct(el.dataset.act, el.dataset.k, el); };
  renderTab();
}
function setTab(t) { A.tab = t; $$('[data-at]').forEach(b => b.classList.toggle('on', b.dataset.at === t)); renderTab(); }
function renderTab() { ({ overview: tabOverview, listings: tabListings, reports: tabReports, users: tabUsers, audit: tabAudit })[A.tab](); }
function refreshBadges() {
  const pend = pendCount(), openR = openRepCount();
  const set = (k, label, n) => { const b = $(`[data-at="${k}"]`); if (b) b.innerHTML = b.innerHTML.replace(/<span class="bdg">.*?<\/span>/, '').replace(/\s+$/, '') + (n ? ` <span class="bdg">${n}</span>` : ''); };
  set('listings', 'الإعلانات', pend); set('reports', 'البلاغات', openR);
}

// ----- مكوّنات الرسوم (SVG بدون مكتبات) -----
function lineChart(series, labels) {
  const W = 640, H = 210, P = { l: 30, r: 10, t: 12, b: 26 };
  const max = Math.max(1, ...series.flatMap(x => x.data)), nice = max <= 4 ? max : Math.ceil(max / 4) * 4;
  const x = i => P.l + (labels.length < 2 ? 0 : i * (W - P.l - P.r) / (labels.length - 1));
  const y = v => P.t + (H - P.t - P.b) * (1 - v / nice);
  const grid = [0, .25, .5, .75, 1].map(f => { const v = nice * f, yy = y(v); return `<line x1="${P.l}" x2="${W - P.r}" y1="${yy}" y2="${yy}" class="g"/><text x="${P.l - 6}" y="${yy + 3.5}" text-anchor="end">${Math.round(v * 10) / 10}</text>`; }).join('');
  const xl = labels.map((l, i) => (i % 6 === 0 || i === labels.length - 1) ? `<text x="${x(i)}" y="${H - 7}" text-anchor="middle">${l.slice(5)}</text>` : '').join('');
  const lines = series.map(sr => {
    const pts = sr.data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    return `<polygon points="${x(0)},${y(0)} ${pts} ${x(labels.length - 1)},${y(0)}" fill="${sr.color}" opacity=".08"/><polyline points="${pts}" fill="none" stroke="${sr.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>${sr.data.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3" fill="#fff" stroke="${sr.color}" stroke-width="2"><title>${labels[i]} — ${esc(sr.name)}: ${v}</title></circle>`).join('')}`;
  }).join('');
  return `<div class="legend">${series.map(sr => `<span><i style="background:${sr.color}"></i>${esc(sr.name)}</span>`).join('')}</div><svg class="chart" viewBox="0 0 ${W} ${H}" role="img">${grid}${xl}${lines}</svg>`;
}
function barChart(vals, labels, color, name) {
  const W = 640, H = 210, P = { l: 30, r: 10, t: 12, b: 26 };
  const max = Math.max(1, ...vals), nice = max <= 4 ? max : Math.ceil(max / 4) * 4;
  const y = v => P.t + (H - P.t - P.b) * (1 - v / nice), bw = (W - P.l - P.r) / vals.length;
  const grid = [0, .25, .5, .75, 1].map(f => { const v = nice * f, yy = y(v); return `<line x1="${P.l}" x2="${W - P.r}" y1="${yy}" y2="${yy}" class="g"/><text x="${P.l - 6}" y="${yy + 3.5}" text-anchor="end">${Math.round(v * 10) / 10}</text>`; }).join('');
  const bars = vals.map((v, i) => v ? `<rect x="${(P.l + i * bw + bw * .18).toFixed(1)}" y="${y(v).toFixed(1)}" width="${(bw * .64).toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}" rx="3" fill="${color}"><title>${labels[i]} — ${esc(name)}: ${v}</title></rect>` : '').join('');
  const xl = labels.map((l, i) => (i % 6 === 0 || i === labels.length - 1) ? `<text x="${(P.l + i * bw + bw / 2).toFixed(1)}" y="${H - 7}" text-anchor="middle">${l.slice(5)}</text>` : '').join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">${grid}${xl}${bars}</svg>`;
}
function donut(items) {
  const tot = items.reduce((a, i) => a + i.v, 0), R = 52, C = 2 * Math.PI * R; let off = 0;
  const segs = tot ? items.filter(i => i.v).map(i => { const len = i.v / tot * C, sg = `<circle r="${R}" cx="70" cy="70" fill="none" stroke="${i.c}" stroke-width="22" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" transform="rotate(-90 70 70)"><title>${esc(i.l)}: ${i.v}</title></circle>`; off += len; return sg; }).join('') : `<circle r="${R}" cx="70" cy="70" fill="none" stroke="#E6ECEA" stroke-width="22"/>`;
  return `<div class="donut"><svg viewBox="0 0 140 140" role="img">${segs}<text x="70" y="68" text-anchor="middle" class="dn">${tot}</text><text x="70" y="86" text-anchor="middle" class="dl">إعلان</text></svg><ul>${items.map(i => `<li><i style="background:${i.c}"></i>${esc(i.l)}<b>${i.v}</b></li>`).join('')}</ul></div>`;
}
function hBars(items, color) {
  if (!items.length) return '<p class="na">لا توجد بيانات بعد</p>';
  const max = Math.max(...items.map(i => i.v), 1);
  return `<div class="hb">${items.map(i => `<div class="hb-r"><span>${esc(i.l)}</span><div class="hb-t"><i style="width:${(i.v / max * 100).toFixed(1)}%;background:${color}"></i></div><b>${i.v}</b></div>`).join('')}</div>`;
}


const AUDIT_LABELS = {
  listing_created: 'إنشاء إعلان', listing_deleted: 'حذف إعلان', listing_status_changed: 'تغيير حالة إعلان',
  listing_verified_changed: 'تغيير توثيق إعلان', listing_visibility_changed: 'إخفاء/إظهار إعلان',
  ownership_document_changed: 'تغيير مستند ملكية', user_suspended_changed: 'إيقاف/تفعيل مستخدم',
  report_created: 'بلاغ جديد', report_status_changed: 'تغيير حالة بلاغ',
  admin_note_created: 'إنشاء ملاحظة إدارة', admin_note_updated: 'تعديل ملاحظة إدارة', admin_note_deleted: 'حذف ملاحظة إدارة',
  contact_revealed: 'عرض رقم بائع', account_deletion_requested: 'طلب حذف حساب',
  account_deletion_cancelled: 'إلغاء طلب حذف حساب', account_deletion_completed: 'اكتمال حذف حساب',
  account_deletion_status_changed: 'تغيير حالة حذف حساب', retention_cleanup_run: 'تنظيف تلقائي للمنتهي'
};
function tabAudit() {
  const pending = A.deletionRequests.filter(r => r.status === 'pending');
  const reqRows = A.deletionRequests.map(r => `<tr><td>${esc(dtstr(r.requested_at))}</td><td><b dir="ltr">${esc(r.email_snapshot || '—')}</b><small dir="ltr">${esc(r.user_id)}</small>${r.reason ? `<small>${esc(r.reason)}</small>` : ''}</td><td>${r.status === 'pending' ? '<span class="vchip wait">قيد المعالجة</span>' : r.status === 'completed' ? '<span class="vchip ok">مكتمل</span>' : '<span class="vchip no">ملغي</span>'}</td><td class="a-act">${r.status === 'pending' ? `<button type="button" class="btn btn-o btn-s" data-delreq="${r.id}:cancelled">إلغاء واستعادة</button><button type="button" class="btn btn-d btn-s" data-delreq="${r.id}:completed">إكمال بعد حذف Auth</button>` : esc(dtstr(r.resolved_at))}</td></tr>`).join('');
  const auditRows = A.audit.map(e => {
    const actor = e.actor_id ? ((A.umap.get(e.actor_id) || {}).full_name || String(e.actor_id).slice(0, 8)) : 'النظام';
    return `<tr><td>${esc(dtstr(e.created_at))}</td><td><b>${esc(AUDIT_LABELS[e.event_type] || e.event_type)}</b><small>${esc(e.actor_role || '')}</small></td><td>${esc(actor)}</td><td>${esc(e.target_type || '—')}<small dir="ltr">${esc(e.target_id || '')}</small></td><td><code class="audit-details" dir="ltr">${esc(JSON.stringify(e.details || {}))}</code></td></tr>`;
  }).join('');
  $('#adb').innerHTML = `<div class="a-card"><h3>تنظيف الإعلانات المنتهية والصور</h3>
    <p>المباع/المؤجر يظهر يوماً واحداً ثم يُحذف مع بياناته وصوره. المخفي يُحذف بعد 7 أيام. قاعدة البيانات تُنظّف كل ساعة تلقائياً؛ هذا الزر ينفّذ الآن ويحذف ملفات Storage المنتظرة فعلياً عبر Storage API.</p>
    <div class="row"><button type="button" class="btn btn-o btn-s" id="retentionStatus">معاينة المستحق</button><button type="button" class="btn btn-p btn-s" id="retentionRun">تنظيف المنتهي الآن</button></div>
    <p id="retentionOut" aria-live="polite"></p></div>
    ${A.auditUnavailable ? '<div class="a-alert bad"><span>سجل التدقيق غير مفعّل بعد. شغّل SQL الإصلاح السابع ثم اضغط تحديث.</span></div>' : ''}
    <div class="a-card"><h3>طلبات حذف الحساب ${pending.length ? `<small>${pending.length} قيد المعالجة</small>` : ''}</h3>
    <p>عند الإكمال: احذف مستخدم Auth من Supabase Dashboard أولاً، وراجع ملفات Storage الخاصة به، ثم اضغط «إكمال بعد حذف Auth» لتجهيل البروفايل وإغلاق الطلب. الإلغاء يستعيد الإعلانات التي أُخفيت بسبب الطلب فقط.</p>
    ${A.deletionRequests.length ? `<div class="a-tw"><table class="a-tbl"><thead><tr><th>وقت الطلب</th><th>الحساب</th><th>الحالة</th><th>إجراء</th></tr></thead><tbody>${reqRows}</tbody></table></div>` : empty('لا توجد طلبات حذف', 'ستظهر هنا طلبات حذف الحساب.')}</div>
    <div class="a-card"><h3>آخر أحداث التدقيق <small>أحدث 100 حدث</small></h3>
    ${A.audit.length ? `<div class="a-tw"><table class="a-tbl"><thead><tr><th>الوقت</th><th>الحدث</th><th>الفاعل</th><th>الهدف</th><th>التفاصيل</th></tr></thead><tbody>${auditRows}</tbody></table></div>` : empty('لا توجد أحداث بعد', 'ستبدأ الأحداث بالظهور بعد تشغيل SQL الإصلاح السابع.')}</div>`;
  const retOut = $('#retentionOut');
  const retText = r => `مباع مستحق: ${(r.sold_cars_due||0)+(r.sold_properties_due||0)} · مخفي مستحق: ${(r.hidden_cars_due||0)+(r.hidden_properties_due||0)} · ملفات Storage منتظرة: ${r.storage_queue_pending||0}`;
  if ($('#retentionStatus')) $('#retentionStatus').onclick = async e => {
    e.currentTarget.disabled = true;
    const r = await sb.rpc('admin_retention_status');
    e.currentTarget.disabled = false;
    if (r.error) return toast('شغّل SQL الاحتفاظ أولاً: ' + errMsg(r.error), true);
    retOut.textContent = retText(r.data || {});
  };
  if ($('#retentionRun')) $('#retentionRun').onclick = async e => {
    if (!(await askConfirm('تنظيف كل ما تجاوز مدته الآن وحذف ملفاته من Storage نهائياً؟', 'تنظيف'))) return;
    const btn = e.currentTarget; btn.disabled = true; btn.textContent = 'جاري التنظيف…';
    try {
      const r = await sb.rpc('admin_retention_cleanup');
      if (r.error) throw r.error;
      const queue = (r.data && r.data.storage_queue) || [], done = [];
      for (const bucket of ['listing-images', 'ownership-docs']) {
        const rows = queue.filter(x => x.bucket_id === bucket);
        for (let i = 0; i < rows.length; i += 100) {
          const part = rows.slice(i, i + 100);
          const del = await sb.storage.from(bucket).remove(part.map(x => x.object_path));
          if (del.error) throw del.error;
          done.push(...part.map(x => x.id));
        }
      }
      if (done.length) {
        const mark = await sb.rpc('admin_retention_storage_done', { p_ids: done });
        if (mark.error) throw mark.error;
      }
      retOut.textContent = retText(r.data || {}) + ` · حُذف فعلياً من Storage: ${done.length} ملف`;
      toast('اكتمل تنظيف المنتهي والصور');
      await adminLoad(); drawAdmin();
    } catch (x) { toast(errMsg(x), true); btn.disabled = false; btn.textContent = 'تنظيف المنتهي الآن'; }
  };
  $$('[data-delreq]').forEach(b => b.onclick = async () => {
    const [id, status] = b.dataset.delreq.split(':');
    const msg = status === 'completed'
      ? 'هل حذفت مستخدم Auth وراجعت ملفات Storage؟ سيُجهّل البروفايل ويُغلق الطلب نهائياً.'
      : 'إلغاء طلب الحذف واستعادة الحساب وإعلاناته التي أُخفيت بسبب الطلب؟';
    if (!(await askConfirm(msg))) return;
    b.disabled = true;
    const r = await sb.rpc('admin_resolve_account_deletion', { p_request_id: id, p_status: status });
    if (r.error) { b.disabled = false; return toast(errMsg(r.error), true); }
    toast(status === 'completed' ? 'تم إغلاق طلب الحذف وتجهيل البروفايل' : 'تم إلغاء طلب الحذف واستعادة الحساب');
    await adminLoad(); drawAdmin();
  });
}

// ----- مؤشرات وسلاسل زمنية -----
function adminKpis() {
  const Ls = A.list, day = 864e5, now = Date.now(), st = A.stats || {}, n = f => Ls.filter(f).length;
  const re = n(i => i.type === 'real_estate'), sold = n(i => i.status === 'sold'), rent = n(i => i.status === 'rented'), pend = pendCount();
  return [
    { l: 'إجمالي الإعلانات', v: Ls.length, s: `عقارات ${re} · سيارات ${Ls.length - re}`, i: 'building', c: 'brand' },
    { l: 'منشورة الآن', v: n(i => i.status === 'available' && !i.is_hidden), s: `مخفية ${n(i => i.is_hidden)}`, i: 'eye', c: 'brand' },
    { l: 'تم بيعها / تأجيرها', v: sold + rent, s: `بيع ${sold} · إيجار ${rent}`, i: 'check', c: 'hot' },
    { l: 'إعلانات موثّقة', v: n(i => i.verified), s: pend ? `${pend} مستند بانتظار المراجعة` : 'لا مستندات معلّقة', i: 'shield', c: 'pop' },
    { l: 'المستخدمون', v: A.users.length, s: `+${A.users.filter(u => now - new Date(u.created_at) < 7 * day).length} خلال 7 أيام`, i: 'users', c: 'brand' },
    { l: 'إجمالي المشاهدات', v: Ls.reduce((a, i) => a + (i.views || 0), 0), s: 'على كل الإعلانات', i: 'eye', c: 'hot' },
    { l: 'الرسائل', v: st.messages_total || 0, s: `${st.messages_7d || 0} خلال 7 أيام`, i: 'msg', c: 'pop' },
    { l: 'عرض بيانات التواصل', v: st.contacts_total || 0, s: `${st.contacts_7d || 0} خلال 7 أيام`, i: 'phone', c: 'brand' },
    { l: 'بلاغات مفتوحة', v: openRepCount(), s: `من ${A.reps.length} بلاغ`, i: 'flag', c: 'danger' }
  ];
}
function adminSeries() {
  const day = 864e5, days = Array.from({ length: 30 }, (_, i) => new Date(Date.now() - (29 - i) * day).toISOString().slice(0, 10));
  const count = (arr, f) => { const m = Object.fromEntries(days.map(d => [d, 0])); arr.forEach(x => { const d = dstr(f(x)); if (d in m) m[d]++; }); return days.map(d => m[d]); };
  const daily = Object.fromEntries(((A.stats || {}).daily || []).map(x => [x.d, x]));
  return {
    days,
    listings: count(A.list, i => i.created_at), users: count(A.users, u => u.created_at),
    closed: count(A.list.filter(i => i.status !== 'available' && i.closed_at), i => i.closed_at),
    messages: days.map(d => (daily[d] || {}).messages || 0), contacts: days.map(d => (daily[d] || {}).contacts || 0)
  };
}
function tabOverview() {
  const k = adminKpis(), sr = adminSeries(), pend = pendCount(), openR = openRepCount();
  const n = f => A.list.filter(f).length;
  const cities = {}; A.list.forEach(i => { const c = String(i.location || '').split(/[-،,]/)[0].trim(); if (c) cities[c] = (cities[c] || 0) + 1; });
  const reasons = {}; A.reps.forEach(r => { const l = REPORT_REASONS[r.reason] || r.reason; reasons[l] = (reasons[l] || 0) + 1; });
  const top = A.list.slice().sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 5).map(i => ({ l: i.title, v: i.views || 0 }));
  const sortTop = o => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([l, v]) => ({ l, v }));
  $('#adb').innerHTML = `${(pend || openR) ? `<div class="a-alerts">${pend ? `<div class="a-alert">${ico('file')}<span>${pend} إعلان رفع مستند ملكية وينتظر مراجعتك</span><button class="btn btn-h btn-s" data-act="gopend">راجعها الآن</button></div>` : ''}${openR ? `<div class="a-alert bad">${ico('flag')}<span>${openR} بلاغ مفتوح</span><button class="btn btn-h btn-s" data-act="goreps">افتح البلاغات</button></div>` : ''}</div>` : ''}
    <div class="a-attention"><div><h3>يحتاج انتباهك</h3><p>${pend + openR ? 'ابدأ بالمستندات والبلاغات، وبعدها راجع الإعلانات المخفية أو الناقصة الصور.' : 'ما في مهام عاجلة الآن. راجع الإعلانات المخفية أو بدون صور لو حابب تحسّن جودة العرض.'}</p></div>
      <div class="a-quick">
        <button type="button" data-act="gopend"><b>${pend}</b><span>مستند للمراجعة</span></button>
        <button type="button" data-act="goreps"><b>${openR}</b><span>بلاغ مفتوح</span></button>
        <button type="button" data-act="gohidden"><b>${n(i => i.is_hidden)}</b><span>إعلان مخفي</span></button>
        <button type="button" data-act="gonoimg"><b>${n(i => !(i.images || []).length)}</b><span>بدون صورة</span></button>
      </div></div>
    <div class="a-kpis">${k.map(x => `<div class="a-kpi ${x.c}"><span class="ki">${ico(x.i)}</span><div><b>${fmt(x.v)}</b><span>${x.l}</span><small>${x.s}</small></div></div>`).join('')}</div>
    <div class="a-grid">
      <div class="a-card w2"><h3>إعلانات ومستخدمون جدد <small>آخر 30 يوماً</small></h3>${lineChart([{ name: 'إعلانات جديدة', color: ACOL.brand, data: sr.listings }, { name: 'مستخدمون جدد', color: ACOL.pop, data: sr.users }], sr.days)}</div>
      <div class="a-card"><h3>حالة الإعلانات</h3>${donut([{ l: 'منشور', v: n(i => i.status === 'available' && !i.is_hidden), c: ACOL.brand }, { l: 'تم البيع', v: n(i => i.status === 'sold'), c: ACOL.hot }, { l: 'تم الإيجار', v: n(i => i.status === 'rented'), c: ACOL.pop }, { l: 'مخفي', v: n(i => i.status === 'available' && i.is_hidden), c: ACOL.mut }])}</div>
      <div class="a-card w2"><h3>تم بيعه أو إيجاره <small>يومياً، آخر 30 يوماً</small></h3>${barChart(sr.closed, sr.days, ACOL.hot, 'عمليات')}</div>
      <div class="a-card"><h3>أكثر المدن إعلانات</h3>${hBars(sortTop(cities), ACOL.brand)}</div>
      <div class="a-card w2"><h3>نشاط التواصل <small>آخر 30 يوماً</small></h3>${lineChart([{ name: 'رسائل', color: ACOL.pop, data: sr.messages }, { name: 'طلبات عرض رقم البائع', color: ACOL.hot, data: sr.contacts }], sr.days)}</div>
      <div class="a-card"><h3>البلاغات حسب السبب</h3>${hBars(sortTop(reasons), ACOL.danger)}</div>
      <div class="a-card"><h3>الأكثر مشاهدة</h3>${hBars(top, ACOL.hot)}</div>
    </div>`;
}

// ----- الإعلانات -----
function filteredListings() {
  const f = A.lf, q = (f.q || '').trim().toLowerCase();
  return A.list.filter(i => {
    const u = sellerOf(i);
    if (f.t && i.type !== f.t) return false;
    if (f.s && i.status !== f.s) return false;
    if (f.v === 'ver' && !i.verified) return false;
    if (f.v === 'pend' && !(i.ownership_doc && !i.verified)) return false;
    if (f.v === 'none' && (i.verified || i.ownership_doc)) return false;
    if (f.h === 'hid' && !i.is_hidden) return false;
    if (f.h === 'vis' && i.is_hidden) return false;
    if (f.seller && i.seller_id !== f.seller) return false;
    if (q && ![i.title, i.location, u.full_name, u.phone, u.email, i.id].some(x => x && String(x).toLowerCase().includes(q))) return false;
    return true;
  });
}
function lrow(it) {
  const u = sellerOf(it), k = ik(it.type, it.id), n = noteOf(it.type, it.id), rc = A.rcount.get(k) || 0;
  const ver = it.verified ? '<span class="vchip ok">موثّق</span>' : it.ownership_doc ? '<span class="vchip wait">مستند بانتظار المراجعة</span>' : '';
  const stOpts = Object.entries(ST).filter(([x]) => it.type === 'real_estate' || x !== 'rented').map(([x, l]) => `<option value="${x}" ${it.status === x ? 'selected' : ''}>${l}</option>`).join('');
  return `<tr class="${it.is_hidden ? 'hid' : ''}"><td class="a-ti"><div class="a-it">${(it.images || [])[0] ? `<img src="${esc(it.images[0])}" alt="">` : placeholderHTML(it.type, true)}<div><b>${esc(it.title)}</b><small>${TYPES[it.type].one} · ${esc(it.location)} · ${price(it)}</small>${it.is_hidden ? '<small class="warn">مخفي من الموقع</small>' : ''}${rc ? `<small class="warn">${rc} بلاغ</small>` : ''}${n ? `<small class="a-note">${ico('file')}${esc(n)}</small>` : ''}</div></div></td>
    <td><button type="button" class="a-link" data-act="seller" data-k="${it.seller_id}">${esc(u.full_name || '—')}</button><small dir="ltr">${esc(u.phone || '')}</small>${u.suspended ? '<small class="warn">حسابه موقوف</small>' : ''}</td>
    <td>${ver}</td><td><select class="in a-sel" data-act="status" data-k="${k}">${stOpts}</select></td>
    <td>${it.views || 0}</td><td>${dstr(it.created_at)}</td>
    <td>${ratingMiniHTML(it.type, it.id)}</td>
    <td class="a-act"><a class="btn btn-o btn-s" target="_blank" rel="noopener" href="detail.html?type=${it.type}&id=${it.id}">عرض</a>
      ${it.ownership_doc ? `<button type="button" class="btn btn-o btn-s" data-act="doc" data-k="${k}">${ico('file')}المستند</button>` : ''}
      <button type="button" class="btn ${it.verified ? 'btn-o' : 'btn-p'} btn-s" data-act="verify" data-k="${k}">${it.verified ? 'إلغاء التوثيق' : 'توثيق'}</button>
      <button type="button" class="btn btn-o btn-s" data-act="hide" data-k="${k}">${it.is_hidden ? 'إظهار' : 'إخفاء'}</button>
      <button type="button" class="btn btn-o btn-s" data-act="nl" data-k="${k}">ملاحظة</button>
      <button type="button" class="btn btn-o btn-s" data-act="wl" data-k="${k}">${ico('warn')}تنبيه</button>
      <button type="button" class="btn btn-o btn-s" data-act="sus" data-k="${it.seller_id}">${u.suspended ? 'تفعيل الحساب' : 'إيقاف الحساب'}</button>
      <button type="button" class="btn btn-d btn-s" data-act="del" data-k="${k}">${ico('trash')}حذف</button></td></tr>`;
}
function tabListings() {
  const f = A.lf;
  $('#adb').innerHTML = `<div class="a-bar">
    <input class="in" id="lq" type="search" placeholder="بحث: عنوان، مدينة، اسم أو هاتف البائع…" value="${esc(f.q || '')}">
    <select class="in" id="lt">${opts({ '': 'النوع: الكل', real_estate: 'عقارات', car: 'سيارات' }, f.t || '')}</select>
    <select class="in" id="ls">${opts({ '': 'الحالة: الكل', ...ST }, f.s || '')}</select>
    <select class="in" id="lv">${opts({ '': 'التوثيق: الكل', ver: 'موثّق', pend: 'مستند بانتظار المراجعة', none: 'بدون مستند' }, f.v || '')}</select>
    <select class="in" id="lh">${opts({ '': 'الظهور: الكل', vis: 'ظاهر', hid: 'مخفي' }, f.h || '')}</select>
    ${f.seller ? `<button type="button" class="chip on" id="lsx">إعلانات: ${esc((A.umap.get(f.seller) || {}).full_name || 'مستخدم')} ×</button>` : ''}
    <button type="button" class="btn btn-o btn-s" id="lrs">مسح</button><span class="a-cnt" id="lcnt"></span>
    <button type="button" class="btn btn-o btn-s" id="lexp">${ico('download')}تنزيل المعروض</button></div><div id="atb"></div>`;
  const upd = () => { A.lf = { q: $('#lq').value, t: $('#lt').value, s: $('#ls').value, v: $('#lv').value, h: $('#lh').value, seller: A.lf.seller }; A.lim.l = 40; drawListings(); };
  ['lq', 'lt', 'ls', 'lv', 'lh'].forEach(id => $('#' + id).addEventListener('input', upd));
  if ($('#lsx')) $('#lsx').onclick = () => { A.lf.seller = null; tabListings(); };
  $('#lrs').onclick = () => { A.lf = {}; tabListings(); };
  $('#lexp').onclick = () => exportTable('listings');
  drawListings();
}
function drawListings() {
  const rows = filteredListings(), shown = rows.slice(0, A.lim.l);
  $('#lcnt').textContent = `${rows.length} إعلان`;
  $('#atb').innerHTML = rows.length ? `<div class="a-tw"><table class="a-tbl"><thead><tr><th>الإعلان</th><th>البائع</th><th>التوثيق</th><th>الحالة</th><th>مشاهدات</th><th>النشر</th><th>التقييم</th><th>إجراءات</th></tr></thead><tbody>${shown.map(lrow).join('')}</tbody></table></div>${rows.length > shown.length ? `<div class="a-more"><button class="btn btn-o" data-act="morel">عرض المزيد (${rows.length - shown.length})</button></div>` : ''}` : empty('لا توجد إعلانات مطابقة', 'غيّر الفلاتر أو امسحها.');
}

// ----- البلاغات -----
function filteredReports() {
  const f = A.rf, q = (f.q || '').trim().toLowerCase();
  return A.reps.filter(r => {
    const l = A.lmap.get(ik(r.item_type, r.item_id)), rep = A.umap.get(r.reporter_id) || {};
    if (f.st && r.status !== f.st) return false;
    if (f.rs && r.reason !== f.rs) return false;
    if (f.t && r.item_type !== f.t) return false;
    if (q && ![l && l.title, r.note, rep.full_name, rep.phone].some(x => x && String(x).toLowerCase().includes(q))) return false;
    return true;
  });
}
function rrow(r) {
  const k = ik(r.item_type, r.item_id), l = A.lmap.get(k), rep = A.umap.get(r.reporter_id) || {}, sl = l ? sellerOf(l) : null, n = noteOf('report', r.id);
  return `<tr><td>${dtstr(r.created_at)}</td>
    <td>${l ? `<a href="detail.html?type=${r.item_type}&id=${r.item_id}" target="_blank" rel="noopener"><b>${esc(l.title)}</b></a><small>${TYPES[r.item_type].one} · إجمالي بلاغات الإعلان: ${A.rcount.get(k) || 1}${l.is_hidden ? ' · <span class="warn">مخفي</span>' : ''}</small>` : '<span class="warn">الإعلان محذوف</span>'}</td>
    <td><span class="vchip no">${esc(REPORT_REASONS[r.reason] || r.reason)}</span></td>
    <td>${esc(r.note || '—')}${n ? `<small class="a-note">${ico('file')}${esc(n)}</small>` : ''}</td>
    <td>${esc(rep.full_name || '—')}<small dir="ltr">${esc(rep.phone || '')}</small></td>
    <td>${sl ? `${esc(sl.full_name || '—')}${sl.suspended ? '<small class="warn">موقوف</small>' : ''}` : '—'}</td>
    <td><select class="in a-sel" data-act="rst" data-k="${r.id}">${opts(RST, r.status)}</select></td>
    <td class="a-act">${l && l.ownership_doc ? `<button type="button" class="btn btn-o btn-s" data-act="doc" data-k="${k}">${ico('file')}المستند</button>` : ''}
      <button type="button" class="btn btn-o btn-s" data-act="rn" data-k="${r.id}">ملاحظة</button>
      ${l ? `<button type="button" class="btn btn-o btn-s" data-act="hide" data-k="${k}">${l.is_hidden ? 'إظهار' : 'إخفاء'}</button><button type="button" class="btn btn-o btn-s" data-act="wl" data-k="${k}">${ico('warn')}تنبيه البائع</button>${sl ? `<button type="button" class="btn btn-o btn-s" data-act="sus" data-k="${l.seller_id}">${sl.suspended ? 'تفعيل الحساب' : 'إيقاف الحساب'}</button>` : ''}` : ''}</td></tr>`;
}
function tabReports() {
  const f = A.rf;
  $('#adb').innerHTML = `<div class="a-bar">
    <input class="in" id="rq" type="search" placeholder="بحث: عنوان الإعلان، ملاحظة، اسم المبلّغ…" value="${esc(f.q || '')}">
    <select class="in" id="rst">${opts({ '': 'الحالة: الكل', ...RST }, f.st || '')}</select>
    <select class="in" id="rrs">${opts({ '': 'السبب: الكل', ...REPORT_REASONS }, f.rs || '')}</select>
    <select class="in" id="rt">${opts({ '': 'النوع: الكل', real_estate: 'عقارات', car: 'سيارات' }, f.t || '')}</select>
    <button type="button" class="btn btn-o btn-s" id="rrz">مسح</button><span class="a-cnt" id="rcnt"></span>
    <button type="button" class="btn btn-o btn-s" id="rexp">${ico('download')}تنزيل المعروض</button></div><div id="atb"></div>`;
  const upd = () => { A.rf = { q: $('#rq').value, st: $('#rst').value, rs: $('#rrs').value, t: $('#rt').value }; A.lim.r = 40; drawReports(); };
  ['rq', 'rst', 'rrs', 'rt'].forEach(id => $('#' + id).addEventListener('input', upd));
  $('#rrz').onclick = () => { A.rf = {}; tabReports(); };
  $('#rexp').onclick = () => exportTable('reports');
  drawReports();
}
function drawReports() {
  const rows = filteredReports(), shown = rows.slice(0, A.lim.r);
  $('#rcnt').textContent = `${rows.length} بلاغ`;
  $('#atb').innerHTML = rows.length ? `<div class="a-tw"><table class="a-tbl"><thead><tr><th>التاريخ</th><th>الإعلان</th><th>السبب</th><th>الملاحظة</th><th>المبلِّغ</th><th>البائع</th><th>الحالة</th><th>إجراءات</th></tr></thead><tbody>${shown.map(rrow).join('')}</tbody></table></div>${rows.length > shown.length ? `<div class="a-more"><button class="btn btn-o" data-act="morer">عرض المزيد (${rows.length - shown.length})</button></div>` : ''}` : empty('لا توجد بلاغات مطابقة', 'ممتاز، لا شيء يحتاج مراجعة.');
}

// ----- المستخدمون -----
function filteredUsers() {
  const f = A.uf, q = (f.q || '').trim().toLowerCase();
  return A.users.filter(u => {
    if (f.st === 'sus' && !u.suspended) return false;
    if (f.st === 'act' && u.suspended) return false;
    if (f.st === 'sell' && !(A.lcount.get(u.id) || {}).n) return false;
    if (q && ![u.full_name, u.email, u.phone].some(x => x && String(x).toLowerCase().includes(q))) return false;
    return true;
  });
}
function urow(u) {
  const c = A.lcount.get(u.id) || { n: 0, ver: 0, rep: 0 }, n = noteOf('user', u.id), me = u.id === S.user.id;
  return `<tr><td><b>${esc(u.full_name || '—')}</b><small dir="ltr">${esc(u.email || '')}</small>${n ? `<small class="a-note">${ico('file')}${esc(n)}</small>` : ''}</td>
    <td dir="ltr">${esc(u.phone || '')}</td><td>${dstr(u.created_at)}</td><td>${dstr(u.last_sign_in_at) || '—'}</td>
    <td>${c.n}${c.ver ? ` <small>(${c.ver} موثّق)</small>` : ''}</td><td>${c.rep ? `<span class="warn">${c.rep}</span>` : '0'}</td>
    <td>${u.suspended ? '<span class="vchip no">موقوف</span>' : '<span class="vchip ok">نشط</span>'}</td>
    <td class="a-act">${c.n ? `<button type="button" class="btn btn-o btn-s" data-act="seller" data-k="${u.id}">إعلاناته</button>` : ''}
      <button type="button" class="btn btn-o btn-s" data-act="nu" data-k="${u.id}">ملاحظة</button>
      ${me ? '' : `<button type="button" class="btn btn-o btn-s" data-act="wu" data-k="${u.id}">${ico('warn')}تنبيه</button><button type="button" class="btn ${u.suspended ? 'btn-o' : 'btn-d'} btn-s" data-act="sus" data-k="${u.id}">${u.suspended ? 'تفعيل الحساب' : 'إيقاف الحساب'}</button>`}</td></tr>`;
}
function tabUsers() {
  const f = A.uf;
  $('#adb').innerHTML = `<div class="a-bar">
    <input class="in" id="uq" type="search" placeholder="بحث: اسم، بريد، هاتف…" value="${esc(f.q || '')}">
    <select class="in" id="ust">${opts({ '': 'الكل', act: 'نشط', sus: 'موقوف', sell: 'لديهم إعلانات' }, f.st || '')}</select>
    <button type="button" class="btn btn-o btn-s" id="urz">مسح</button><span class="a-cnt" id="ucnt"></span>
    <button type="button" class="btn btn-o btn-s" id="uexp">${ico('download')}تنزيل المعروض</button></div><div id="atb"></div>`;
  const upd = () => { A.uf = { q: $('#uq').value, st: $('#ust').value }; A.lim.u = 40; drawUsers(); };
  ['uq', 'ust'].forEach(id => $('#' + id).addEventListener('input', upd));
  $('#urz').onclick = () => { A.uf = {}; tabUsers(); };
  $('#uexp').onclick = () => exportTable('users');
  drawUsers();
}
function drawUsers() {
  const rows = filteredUsers(), shown = rows.slice(0, A.lim.u);
  $('#ucnt').textContent = `${rows.length} مستخدم`;
  $('#atb').innerHTML = rows.length ? `<div class="a-tw"><table class="a-tbl"><thead><tr><th>المستخدم</th><th>الهاتف</th><th>انضم</th><th>آخر دخول</th><th>إعلانات</th><th>بلاغات مفتوحة</th><th>الحالة</th><th>إجراءات</th></tr></thead><tbody>${shown.map(urow).join('')}</tbody></table></div>${rows.length > shown.length ? `<div class="a-more"><button class="btn btn-o" data-act="moreu">عرض المزيد (${rows.length - shown.length})</button></div>` : ''}` : empty('لا يوجد مستخدمون مطابقون', 'غيّر الفلاتر أو امسحها.');
}

// ----- نافذة إدخال نص (ملاحظات وتنبيهات) -----
function askText({ title, label, value = '', placeholder = '', cta = 'حفظ', required = true }) {
  return new Promise(res => {
    const m = document.createElement('div'); m.className = 'modal open'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = `<div class="mc"><header><h2>${esc(title)}</h2><button type="button" class="x" data-x aria-label="إغلاق">${ico('x')}</button></header><form><div class="f"><label for="atx">${esc(label)}</label><textarea class="in" id="atx" maxlength="1500" style="min-height:110px" placeholder="${esc(placeholder)}">${esc(value)}</textarea></div><div class="err" id="aerr" role="alert"></div><div class="row"><button class="btn btn-p" type="submit">${esc(cta)}</button><button class="btn btn-o" type="button" data-x>إلغاء</button></div></form></div>`;
    document.body.append(m);
    const onKey = e => { if (e.key === 'Escape') done(null); };
    const done = v => { document.removeEventListener('keydown', onKey); m.remove(); res(v); };
    document.addEventListener('keydown', onKey);
    $$('[data-x]', m).forEach(b => b.onclick = () => done(null));
    m.onclick = e => { if (e.target === m) done(null); };
    $('form', m).onsubmit = e => { e.preventDefault(); const v = $('#atx', m).value.trim(); if (required && !v) { $('#aerr', m).textContent = 'اكتب نصاً أولاً'; return; } done(v); };
    setTimeout(() => { const t = $('#atx', m); if (t) t.focus(); }, 30);
  });
}

// ----- الإجراءات -----
async function aUpdateListing(it, patch) {
  const { error } = await sb.from(TYPES[it.type].table).update(patch).eq('id', it.id);
  if (error) { toast(errMsg(error), true); return false; }
  Object.assign(it, patch); return true;
}
async function aNote(kind, id, label) {
  const key = kind + ':' + id, cur = noteOf(kind, id);
  const v = await askText({ title: 'ملاحظة الإدارة', label: label + ' — داخلية، لا تظهر لأحد غيرك', value: cur, cta: 'حفظ الملاحظة', required: false });
  if (v === null) return;
  if (!v) { const { error } = await sb.from('admin_notes').delete().match({ item_type: kind, item_id: id }); if (error) return toast(errMsg(error), true); A.notes.delete(key); }
  else {
    const { data, error } = await sb.from('admin_notes').upsert({ item_type: kind, item_id: id, note: v, updated_by: S.user.id, updated_at: new Date().toISOString() }, { onConflict: 'item_type,item_id' }).select().single();
    if (error) return toast(errMsg(error), true); A.notes.set(key, data);
  }
  toast('تم حفظ الملاحظة'); renderTab();
}
async function aMessage(userId, content, it, subject) {
  const { error } = await sb.from('messages').insert({ receiver_id: userId, item_type: it ? it.type : null, item_id: it ? it.id : null, subject: subject || ('تنبيه من إدارة مباشر' + (it ? ' — ' + it.title : '')), content });
  if (error) { toast(errMsg(error), true); return false; } return true;
}
async function aWarn(userId, it) {
  const u = A.umap.get(userId) || {};
  const v = await askText({ title: 'إرسال تنبيه' + (u.full_name ? ' إلى ' + u.full_name : ''), label: 'نص التنبيه (يصل للمستخدم كرسالة في صندوق الوارد)', placeholder: it ? 'مثال: إعلانك مخالف لأن… يرجى تعديله خلال 48 ساعة.' : 'اكتب التنبيه…', cta: 'إرسال التنبيه' });
  if (v && await aMessage(userId, v, it)) toast('تم إرسال التنبيه');
}
async function aSuspend(userId) {
  const u = A.umap.get(userId); if (!u) return;
  if (userId === S.user.id) return toast('لا يمكنك إيقاف حسابك', true);
  const setHidden = async hidden => { await Promise.all(['real_estates', 'cars'].map(tb => sb.from(tb).update({ is_hidden: hidden }).eq('seller_id', userId))); A.list.forEach(i => { if (i.seller_id === userId) i.is_hidden = hidden; }); };
  if (!u.suspended) {
    const why = await askText({ title: 'إيقاف الحساب', label: 'سبب الإيقاف (يصل للمستخدم كرسالة، وتُخفى كل إعلاناته)', cta: 'إيقاف الحساب' }); if (why === null) return;
    const r = await sb.from('profiles').update({ suspended: true }).eq('id', userId); if (r.error) return toast(errMsg(r.error), true);
    u.suspended = true; await setHidden(true);
    await aMessage(userId, 'تم إيقاف حسابك مؤقتاً. السبب: ' + why, null, 'تم إيقاف حسابك');
    toast('تم إيقاف الحساب وإخفاء إعلاناته');
  } else {
    if (!(await askConfirm('رفع الإيقاف وإظهار إعلانات هذا المستخدم من جديد؟'))) return;
    const r = await sb.from('profiles').update({ suspended: false }).eq('id', userId); if (r.error) return toast(errMsg(r.error), true);
    u.suspended = false; await setHidden(false);
    await aMessage(userId, 'تم رفع الإيقاف عن حسابك، ويمكنك استخدام الموقع من جديد.', null, 'تم رفع الإيقاف عن حسابك');
    toast('تم تفعيل الحساب');
  }
  adminIndex(); renderTab();
}
async function aDoc(it) {
  const w = window.open('', '_blank');
  const { data, error } = await sb.storage.from('ownership-docs').createSignedUrl(it.ownership_doc, 300);
  if (error || !data) { if (w) w.close(); return toast('تعذّر فتح المستند: ' + errMsg(error || {}), true); }
  if (!w) return toast('اسمح بالنوافذ المنبثقة لهذا الموقع ثم حاول مرة أخرى', true);
  w.opener = null; w.location.href = data.signedUrl;
}
async function adminAct(act, key, el) {
  try {
    const it = key && key.includes(':') ? A.lmap.get(key) : null;
    switch (act) {
      case 'gopend': A.lf = { v: 'pend' }; setTab('listings'); break;
      case 'goreps': A.rf = { st: 'open' }; setTab('reports'); break;
      case 'gohidden': A.lf = { h: 'hid' }; setTab('listings'); break;
      case 'gonoimg': A.lf = { q: '' }; setTab('listings'); toast('راجع الإعلانات بدون صور من قائمة الإعلانات'); break;
      case 'morel': A.lim.l += 40; drawListings(); break;
      case 'morer': A.lim.r += 40; drawReports(); break;
      case 'moreu': A.lim.u += 40; drawUsers(); break;
      case 'seller': A.lf = { seller: key }; setTab('listings'); break;
      case 'status': {
        if (!it) return;
        if (await aUpdateListing(it, { status: el.value })) { it.closed_at = el.value === 'available' ? null : new Date().toISOString(); toast('تم تحديث الحالة'); }
        renderTab(); break;
      }
      case 'verify': {
        if (!it) return;
        if (!it.verified && !it.ownership_doc && !(await askConfirm('لا يوجد مستند ملكية مرفوع لهذا الإعلان. هل تريد توثيقه بدون مستند؟'))) return;
        const patch = it.verified ? { verified: false, verified_at: null, verified_by: null } : { verified: true, verified_at: new Date().toISOString(), verified_by: S.user.id };
        if (await aUpdateListing(it, patch)) { toast(it.verified ? 'تم توثيق الإعلان ✓' : 'تم إلغاء التوثيق'); refreshBadges(); renderTab(); }
        break;
      }
      case 'hide': if (it && await aUpdateListing(it, { is_hidden: !it.is_hidden })) { toast(it.is_hidden ? 'تم إخفاء الإعلان' : 'تم إظهار الإعلان'); renderTab(); } break;
      case 'del': {
        if (!it || !(await askConfirm('حذف الإعلان نهائياً؟ لا يمكن التراجع، وستُحذف صوره ومستنده.', 'حذف'))) return;
        const { error } = await sb.from(TYPES[it.type].table).delete().eq('id', it.id); if (error) return toast(errMsg(error), true);
        removeImages(it.images); removeDoc(it.ownership_doc);
        A.list = A.list.filter(x => x !== it); adminIndex(); refreshBadges(); toast('تم حذف الإعلان'); renderTab(); break;
      }
      case 'doc': if (it) await aDoc(it); break;
      case 'nl': if (it) await aNote(it.type, it.id, 'ملاحظة على الإعلان: ' + it.title); break;
      case 'wl': if (it) await aWarn(it.seller_id, it); break;
      case 'nu': await aNote('user', key, 'ملاحظة على المستخدم: ' + ((A.umap.get(key) || {}).full_name || '')); break;
      case 'wu': await aWarn(key); break;
      case 'sus': await aSuspend(key); refreshBadges(); break;
      case 'rn': await aNote('report', key, 'ملاحظة على البلاغ'); break;
      case 'rst': {
        const r = A.reps.find(x => x.id === key); if (!r) return;
        const { error } = await sb.from('reports').update({ status: el.value }).eq('id', key);
        if (error) { toast(errMsg(error), true); renderTab(); return; }
        r.status = el.value; adminIndex(); refreshBadges(); toast('تم تحديث حالة البلاغ'); break;
      }
    }
  } catch (x) { console.error(x); toast(errMsg(x), true); }
}

// ----- التصدير إلى Excel -----
function loadXLSX() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  return new Promise((res, rej) => {
    const sc = document.createElement('script'); sc.src = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js'; sc.integrity = 'sha384-EnyY0/GSHQGSxSgMwaIPzSESbqoOLSexfnSMN2AP+39Ckmn92stwABZynq1JyzdT'; sc.crossOrigin = 'anonymous'; sc.referrerPolicy = 'no-referrer';
    sc.onload = () => res(window.XLSX); sc.onerror = () => rej(new Error('تعذّر تحميل مكتبة Excel، تحقق من الاتصال بالإنترنت'));
    document.head.append(sc);
  });
}
async function exportXlsx(filename, sheets) {
  const X = await loadXLSX(), wb = X.utils.book_new();
  sheets.forEach(sh => {
    const rows = sh.rows.length ? sh.rows : [{ 'لا توجد بيانات': '' }], ws = X.utils.json_to_sheet(rows), keys = Object.keys(rows[0]);
    ws['!cols'] = keys.map(k => ({ wch: Math.min(48, Math.max(String(k).length, ...rows.slice(0, 300).map(r => String(r[k] == null ? '' : r[k]).length)) + 2) }));
    X.utils.book_append_sheet(wb, ws, sh.name.slice(0, 31));
  });
  wb.Workbook = { Views: [{ RTL: true }] };
  X.writeFile(wb, filename);
}
const todayStr = () => new Date().toISOString().slice(0, 10);
function lrowX(it) {
  const u = sellerOf(it), k = ik(it.type, it.id);
  return {
    'النوع': TYPES[it.type].one, 'العنوان': it.title, 'السعر': Number(it.price), 'العملة': it.currency, 'المدينة / المنطقة': it.location,
    'الحالة': ST[it.status] || it.status, 'الظهور': it.is_hidden ? 'مخفي' : 'ظاهر',
    'التوثيق': it.verified ? 'موثّق' : it.ownership_doc ? 'بانتظار المراجعة' : 'بدون مستند',
    'المشاهدات': it.views || 0, 'عدد البلاغات': A.rcount.get(k) || 0, 'تاريخ النشر': dtstr(it.created_at), 'تاريخ البيع/الإيجار': dtstr(it.closed_at),
    'المساحة م²': it.area_sqm || '', 'غرف النوم': it.bedrooms || '', 'الماركة': it.brand || '', 'الموديل': it.model || '', 'سنة الصنع': it.year || '',
    'البائع': u.full_name || '', 'هاتف البائع': u.phone || '', 'بريد البائع': u.email || '', 'حساب البائع': u.suspended ? 'موقوف' : 'نشط',
    'ملاحظة الإدارة': noteOf(it.type, it.id), 'رابط الإعلان': new URL(`detail.html?type=${it.type}&id=${it.id}`, location.href).href
  };
}
function rrowX(r) {
  const l = A.lmap.get(ik(r.item_type, r.item_id)), rep = A.umap.get(r.reporter_id) || {}, sl = l ? sellerOf(l) : {};
  return { 'تاريخ البلاغ': dtstr(r.created_at), 'الإعلان': l ? l.title : '(محذوف)', 'النوع': TYPES[r.item_type].one, 'السبب': REPORT_REASONS[r.reason] || r.reason, 'تفاصيل المبلّغ': r.note || '', 'الحالة': RST[r.status] || r.status, 'المبلِّغ': rep.full_name || '', 'هاتف المبلِّغ': rep.phone || '', 'البائع': sl.full_name || '', 'هاتف البائع': sl.phone || '', 'ملاحظة الإدارة': noteOf('report', r.id) };
}
function urowX(u) {
  const c = A.lcount.get(u.id) || { n: 0, ver: 0, rep: 0 };
  return { 'الاسم': u.full_name || '', 'البريد': u.email || '', 'الهاتف': u.phone || '', 'تاريخ الانضمام': dtstr(u.created_at), 'آخر دخول': dtstr(u.last_sign_in_at), 'عدد الإعلانات': c.n, 'إعلانات موثّقة': c.ver, 'بلاغات مفتوحة على إعلاناته': c.rep, 'الحالة': u.suspended ? 'موقوف' : 'نشط', 'ملاحظة الإدارة': noteOf('user', u.id) };
}
async function exportTable(which) {
  try {
    const map = { listings: ['الإعلانات', filteredListings().map(lrowX), 'listings'], reports: ['البلاغات', filteredReports().map(rrowX), 'reports'], users: ['المستخدمون', filteredUsers().map(urowX), 'users'] }[which];
    await exportXlsx(`mubashir-${map[2]}-${todayStr()}.xlsx`, [{ name: map[0], rows: map[1] }]); toast('تم تنزيل الملف');
  } catch (x) { toast(x.message || 'تعذّر التصدير', true); }
}
async function exportAll() {
  try {
    const sr = adminSeries();
    await exportXlsx(`mubashir-all-${todayStr()}.xlsx`, [
      { name: 'ملخص', rows: adminKpis().map(k => ({ 'المؤشر': k.l, 'القيمة': k.v, 'تفاصيل': k.s })) },
      { name: 'الإعلانات', rows: A.list.map(lrowX) }, { name: 'البلاغات', rows: A.reps.map(rrowX) }, { name: 'المستخدمون', rows: A.users.map(urowX) },
      { name: 'النشاط اليومي', rows: sr.days.map((d, i) => ({ 'التاريخ': d, 'إعلانات جديدة': sr.listings[i], 'مستخدمون جدد': sr.users[i], 'تم بيعه/إيجاره': sr.closed[i], 'رسائل': sr.messages[i], 'عرض أرقام البائعين': sr.contacts[i] })) }
    ]);
    toast('تم تنزيل ملف Excel');
  } catch (x) { toast(x.message || 'تعذّر التصدير', true); }
}

// ===== [جديد] المقارنة بين الإعلانات =====
function cmpMeta(type, id) {
  const it = findItem(type, id) || (S.cur && String(S.cur.id) === String(id) ? S.cur : null);
  return it ? { t: it.title, i: (it.images || [])[0] || '' } : { t: '', i: '' };
}
function toggleCmp(type, id) {
  id = String(id);
  if (S.cmp.type && S.cmp.type !== type && S.cmp.ids.length) return toast('المقارنة بين إعلانات من نفس النوع فقط: عقارات مع عقارات، أو سيارات مع سيارات', true);
  const i = S.cmp.ids.indexOf(id);
  if (i >= 0) { S.cmp.ids.splice(i, 1); delete S.cmp.meta[id]; }
  else {
    if (S.cmp.ids.length >= 3) return toast('يمكنك مقارنة 3 إعلانات كحد أقصى', true);
    S.cmp.ids.push(id); S.cmp.type = type; S.cmp.meta[id] = cmpMeta(type, id);
  }
  if (!S.cmp.ids.length) S.cmp.type = null;
  saveCmp(); syncCmpUI();
}
function syncCmpUI() {
  $$('[data-cmp]').forEach(b => {
    const [t, id] = b.dataset.cmp.split(':'), on = S.cmp.type === t && S.cmp.ids.includes(id);
    b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on));
    const sp = $('span', b); if (sp && b.id === 'dcmp') sp.textContent = on ? 'في المقارنة' : 'قارن';
  });
  renderCmpBar();
  if (IS_HOME && location.hash.startsWith('#/compare')) viewCompare();
}
function renderCmpBar() {
  const el = $('#cmpbar'); if (!el) return;
  const n = S.cmp.ids.length, onPage = IS_HOME && location.hash.startsWith('#/compare');
  if (!n || onPage) { el.className = ''; el.innerHTML = ''; return; }
  el.className = 'cmpbar';
  el.innerHTML = `<div class="wrap"><div class="cmp-items">${S.cmp.ids.map(id => { const m = S.cmp.meta[id] || {}; return `<span class="cmp-chip">${m.i ? `<img src="${esc(m.i)}" alt="">` : `<i>${ico(TYPES[S.cmp.type].icon)}</i>`}<b>${esc(m.t || 'إعلان')}</b><button type="button" data-cmpx="${esc(id)}" aria-label="إزالة من المقارنة">${ico('x')}</button></span>`; }).join('')}</div>
    <div class="cmp-act"><small>${n < 2 ? 'اختر إعلاناً آخر على الأقل' : `${n} من 3`}</small><button type="button" class="btn btn-o btn-s" data-cmpclear>مسح</button><a class="btn btn-h btn-s ${n < 2 ? 'dis' : ''}" href="${BASE}#/compare" ${n < 2 ? 'aria-disabled="true" tabindex="-1"' : ''}>${ico('cmp')}قارن الآن</a></div></div>`;
}
document.addEventListener('click', e => {
  const x = e.target.closest('[data-cmpx]');
  if (x) {
    e.preventDefault(); e.stopPropagation();
    const id = x.dataset.cmpx; S.cmp.ids = S.cmp.ids.filter(i => i !== id); delete S.cmp.meta[id];
    if (!S.cmp.ids.length) S.cmp.type = null;
    saveCmp(); syncCmpUI(); return;
  }
  if (e.target.closest('[data-cmpclear]')) { S.cmp = { type: null, ids: [], meta: {} }; saveCmp(); syncCmpUI(); return; }
  const b = e.target.closest('[data-cmp]');
  if (b) { e.preventDefault(); e.stopPropagation(); const [t, id] = b.dataset.cmp.split(':'); toggleCmp(t, id); }
});
async function viewCompare() {
  const root = $('#view'), type = S.cmp.type, ids = S.cmp.ids.slice();
  const back = type === 'car' ? '#/cars' : '#/real-estate';
  if (!ids.length) { root.innerHTML = `<div class="page"><div class="wrap"><h1>مقارنة الإعلانات</h1>${empty('لم تختر إعلانات للمقارنة', 'اضغط على أيقونة المقارنة في بطاقة أي إعلان لإضافته (حتى 3 إعلانات من نفس النوع).', `<a class="btn btn-p" href="#/real-estate">تصفّح العقارات</a> <a class="btn btn-o" href="#/cars">تصفّح السيارات</a>`)}</div></div>`; return; }
  root.innerHTML = `<div class="page"><div class="wrap"><h1>مقارنة الإعلانات</h1>${skeleton(1)}</div></div>`;
  let list;
  try {
    if (DEMO) list = DEMO_ITEMS.filter(i => ids.includes(String(i.id)));
    else { const { data, error } = await sb.from(TYPES[type].publicTable).select(PUBLIC_COLS[type]).in('id', ids); if (error) throw error; list = data.map(r => ({ ...r, type })); }
  } catch { root.innerHTML = `<div class="page"><div class="wrap">${empty('تعذّر تحميل المقارنة', 'حاول مرة أخرى.', `<a class="btn btn-p" href="${back}">رجوع</a>`)}</div></div>`; return; }
  list.sort((a, b) => ids.indexOf(String(a.id)) - ids.indexOf(String(b.id)));
  const found = list.map(i => String(i.id));
  if (found.length !== ids.length) { S.cmp.ids = found; ids.filter(i => !found.includes(i)).forEach(i => delete S.cmp.meta[i]); if (!found.length) S.cmp.type = null; saveCmp(); if (!found.length) return viewCompare(); }
  const same = new Set(list.map(i => i.currency)).size <= 1;
  const dash = v => (v == null || v === '') ? null : v;
  const rows = (type === 'car' ? [
    { l: 'السعر', v: i => price(i), n: i => Number(i.price), b: 'low', cur: true },
    { l: 'المدينة / المنطقة', v: i => i.location },
    { l: 'الماركة', v: i => i.brand }, { l: 'الموديل', v: i => i.model },
    { l: 'سنة الصنع', v: i => i.year, n: i => i.year, b: 'high' },
    { l: 'المسافة المقطوعة', v: i => i.mileage != null ? fmt(i.mileage) + ' كم' : null, n: i => i.mileage, b: 'low' },
    { l: 'الحالة', v: i => L.cond[i.condition] }, { l: 'الوقود', v: i => L.fuel[i.fuel_type] }, { l: 'ناقل الحركة', v: i => L.trans[i.transmission] }, { l: 'اللون', v: i => i.color },
    { l: 'التوثيق', v: i => i.verified ? 'موثّق ✓' : '—' },
    { l: 'تاريخ النشر', v: i => when(i.created_at) }
  ] : [
    { l: 'السعر', v: i => price(i), n: i => Number(i.price), b: 'low', cur: true },
    { l: 'العملية', v: i => L.deal[i.deal_type] }, { l: 'نوع العقار', v: i => L.prop[i.property_type] },
    { l: 'المدينة / المنطقة', v: i => i.location },
    { l: 'المساحة', v: i => i.area_sqm ? fmt(i.area_sqm) + ' م²' : null, n: i => i.area_sqm, b: 'high' },
    { l: 'سعر المتر', v: i => i.area_sqm ? fmt(Math.round(i.price / i.area_sqm)) + ' ' + (CUR[i.currency] || '') : null, n: i => i.area_sqm ? i.price / i.area_sqm : null, b: 'low', cur: true },
    { l: 'غرف النوم', v: i => i.bedrooms, n: i => i.bedrooms, b: 'high' },
    { l: 'الحمامات', v: i => i.bathrooms, n: i => i.bathrooms, b: 'high' },
    { l: 'الطابق', v: i => i.floor_number },
    { l: 'التوثيق', v: i => i.verified ? 'موثّق ✓' : '—' },
    { l: 'تاريخ النشر', v: i => when(i.created_at) }
  ]).filter(r => list.some(i => dash(r.v(i)) != null));
  const best = r => {
    if (!r.n || !r.b || (r.cur && !same)) return null;
    const vals = list.map(i => { const x = r.n(i); return x == null || isNaN(x) ? null : Number(x); }), nums = vals.filter(x => x != null);
    if (nums.length < 2 || nums.every(x => x === nums[0])) return null;
    const t = r.b === 'low' ? Math.min(...nums) : Math.max(...nums);
    return vals.map(x => x === t);
  };
  const head = list.map(i => `<th><div class="cmp-h">${(i.images || [])[0] ? `<img src="${esc(i.images[0])}" alt="">` : placeholderHTML(type, true)}<a href="detail.html?type=${type}&id=${i.id}"><b>${esc(i.title)}</b></a>${sealHTML(i)}<button type="button" class="cmp-rm" data-cmpx="${i.id}" aria-label="إزالة">${ico('x')}</button></div></th>`).join('');
  const body = rows.map(r => { const bs = best(r); return `<tr><th scope="row">${r.l}</th>${list.map((i, n) => { const v = dash(r.v(i)); return `<td class="${bs && bs[n] ? 'best' : ''}">${v == null ? '<span class="na">—</span>' : esc(v)}${bs && bs[n] ? `<small>${r.b === 'low' ? 'الأقل' : 'الأعلى'}</small>` : ''}</td>`; }).join('')}</tr>`; }).join('');
  root.innerHTML = `<div class="page"><div class="wrap"><div class="cmp-top"><div><h1>مقارنة الإعلانات</h1><p class="sub">${list.length} من 3 · الخانات الخضراء تعني الأفضل في تلك الخاصية</p></div><div class="row">${list.length < 3 ? `<a class="btn btn-o" href="${back}">${ico('plus')}أضف إعلاناً</a>` : ''}<button class="btn btn-o" data-cmpclear>مسح المقارنة</button></div></div>
    ${!same ? '<div class="unver">العملات مختلفة بين الإعلانات، لذلك لم نُبرز الأرخص.</div>' : ''}
    ${list.length < 2 ? '<div class="unver">أضف إعلاناً آخر على الأقل لتظهر المقارنة بشكل أوضح.</div>' : ''}
    <div class="cmp-wrap"><table class="cmp"><thead><tr><th></th>${head}</tr></thead><tbody>${body}</tbody></table></div></div></div>`;
}

// ===== [جديد] معرض الصور: تنقل + سحب + عرض كامل =====
function onSwipe(el, cb) {
  let sx = null, sy = 0;
  el.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
  el.addEventListener('pointerup', e => {
    if (sx == null) return;
    const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
    // في الواجهة العربية (RTL): السحب لليمين = الصورة التالية
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { el._swiped = true; setTimeout(() => { el._swiped = false; }, 60); cb(dx > 0 ? 1 : -1); }
  });
  el.addEventListener('pointercancel', () => { sx = null; });
}
function initGallery(imgs, title) {
  const gm = $('#gm'), gimg = $('#gimg'); if (!gm || !gimg) return;
  const cnt = $('#gcount'); let i = 0;
  const go = n => {
    i = (n + imgs.length) % imgs.length;
    gimg.classList.remove('gal-fade'); void gimg.offsetWidth; gimg.src = imgs[i]; gimg.alt = title || ''; gimg.classList.add('gal-fade');
    if (cnt) cnt.textContent = `${i + 1} / ${imgs.length}`;
    $$('[data-i]').forEach(x => x.classList.toggle('on', +x.dataset.i === i));
  };
  let autoTimer = null;
  const playAuto = () => { clearInterval(autoTimer); if (imgs.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) autoTimer = setInterval(() => { if (!document.hidden && gm.isConnected) go(i + 1); }, 3500); };
  $$('[data-i]').forEach(b => b.onclick = e => { e.stopPropagation(); go(+b.dataset.i); playAuto(); });
  $$('[data-gnav]').forEach(b => b.onclick = e => { e.stopPropagation(); go(i + +b.dataset.gnav); playAuto(); });
  gm.addEventListener('pointerenter', () => clearInterval(autoTimer));
  gm.addEventListener('pointerleave', playAuto);
  gm.addEventListener('focusin', () => clearInterval(autoTimer));
  gm.addEventListener('focusout', playAuto);
  playAuto();
  if (imgs.length > 1) onSwipe(gm, d => { go(i + d); playAuto(); });
  const open = () => openLightbox(imgs, i, go);
  gm.addEventListener('click', e => { if (gm._swiped || e.target.closest('[data-gnav]')) return; open(); });
  gm.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    else if (imgs.length > 1 && e.key === 'ArrowLeft') go(i + 1);
    else if (imgs.length > 1 && e.key === 'ArrowRight') go(i - 1);
  });
}
function openLightbox(imgs, start, onChange) {
  let i = start; const multi = imgs.length > 1;
  const el = document.createElement('div');
  el.className = 'lightbox'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'معرض الصور');
  el.innerHTML = `<button type="button" class="lightbox-x" data-lx aria-label="إغلاق">${ico('x')}</button>
    ${multi ? `<button type="button" class="gnav next" data-ld="1" aria-label="الصورة التالية">${ico('chevL')}</button><button type="button" class="gnav prev" data-ld="-1" aria-label="الصورة السابقة">${ico('chevR')}</button><span class="gcount" data-lc dir="ltr"></span>` : ''}
    <img class="lightbox-img" alt="" draggable="false">`;
  document.body.append(el); document.body.classList.add('noscroll');
  const img = $('.lightbox-img', el), cnt = $('[data-lc]', el);
  const show = n => {
    i = (n + imgs.length) % imgs.length; img.src = imgs[i];
    if (cnt) cnt.textContent = `${i + 1} / ${imgs.length}`;
    if (onChange) onChange(i);
  };
  const onKey = e => {
    if (e.key === 'Escape') close();
    else if (multi && e.key === 'ArrowLeft') show(i + 1);
    else if (multi && e.key === 'ArrowRight') show(i - 1);
  };
  const close = () => { document.removeEventListener('keydown', onKey); el.remove(); document.body.classList.remove('noscroll'); };
  $('[data-lx]', el).onclick = close;
  $$('[data-ld]', el).forEach(b => b.onclick = e => { e.stopPropagation(); show(i + +b.dataset.ld); });
  el.addEventListener('click', e => { if (e.target === el && !el._swiped) close(); });
  if (multi) onSwipe(el, d => show(i + d));
  document.addEventListener('keydown', onKey);
  show(i); $('[data-lx]', el).focus();
}

// ===== [جديد] إعلانات مشابهة =====
async function loadSimilar(it) {
  const wrap = $('#simWrap'); if (!wrap) return;
  try {
    let pool;
    if (DEMO) pool = DEMO_ITEMS.filter(x => x.type === it.type && x.id !== it.id);
    else {
      let q = sb.from(TYPES[it.type].publicTable).select(PUBLIC_COLS[it.type]).eq('status', 'available').eq('is_hidden', false).neq('id', it.id);
      if (it.type === 'real_estate' && it.deal_type) q = q.eq('deal_type', it.deal_type);
      const { data, error } = await q.order('created_at', { ascending: false }).limit(24);
      if (error) throw error;
      pool = data.map(r => ({ ...r, type: it.type }));
    }
    const same = (a, b) => a && b && String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
    const score = x => {
      let sc = 0;
      if (same(x.location, it.location)) sc += 3;
      if (it.type === 'car') {
        if (same(x.brand, it.brand)) sc += 3;
        if (same(x.model, it.model)) sc += 1;
        if (x.year && it.year && Math.abs(x.year - it.year) <= 2) sc += 1;
      } else if (x.property_type && x.property_type === it.property_type) sc += 3;
      const d = it.price ? Math.abs(Number(x.price) - Number(it.price)) / Number(it.price) : 9;
      if (d <= 0.3) sc += 2; else if (d <= 0.6) sc += 1;
      return sc;
    };
    const list = pool.map(x => ({ x, sc: score(x) })).filter(o => o.sc >= 2)
      .sort((a, b) => b.sc - a.sc || new Date(b.x.created_at) - new Date(a.x.created_at)).slice(0, 4).map(o => o.x);
    if (!list.length) return;
    mergeItems(it.type, list); // لتعمل "المعاينة" داخل البطاقات
    wrap.innerHTML = `<h2>${it.type === 'car' ? 'سيارات مشابهة' : 'عقارات مشابهة'}</h2><div class="grid">${list.map(card).join('')}</div>`;
    wrap.hidden = false; reveal(wrap);
  } catch (e) { console.warn('similar failed', e); }
}

// ===== [جديد] الإبلاغ عن إعلان =====
const REPORT_REASONS = { scam: 'احتيال أو نصب', duplicate: 'إعلان مكرر', wrong_info: 'بيانات أو صور غير صحيحة', unavailable: 'تم بيعه أو لم يعد متاحاً', abusive: 'محتوى مسيء أو مخالف', other: 'سبب آخر' };
function openReport(it, onDone) {
  let m = $('#reportModal');
  if (!m) { m = document.createElement('div'); m.className = 'modal'; m.id = 'reportModal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'rpT'); document.body.append(m); }
  m.innerHTML = `<div class="mc"><header><h2 id="rpT">الإبلاغ عن الإعلان</h2><button type="button" class="x" data-rx aria-label="إغلاق">${ico('x')}</button></header>
    <form id="rpForm" novalidate>
      <p style="color:var(--mut);font-size:.92rem">ساعدنا في إبقاء المنصة آمنة. اختر السبب وسنراجع الإعلان.</p>
      <div class="rr">${Object.entries(REPORT_REASONS).map(([k, v]) => `<label class="rro"><input type="radio" name="reason" value="${k}"><span>${v}</span></label>`).join('')}</div>
      <div class="f"><label for="rpN">تفاصيل إضافية (اختياري)</label><textarea class="in" id="rpN" maxlength="500" style="min-height:80px"></textarea></div>
      <div class="err" id="rpErr" role="alert"></div>
      <button class="btn btn-p btn-w" type="submit">إرسال البلاغ</button>
    </form></div>`;
  m.classList.add('open');
  const onKey = e => { if (e.key === 'Escape') close(); };
  const close = () => { m.classList.remove('open'); document.removeEventListener('keydown', onKey); };
  document.addEventListener('keydown', onKey);
  $('[data-rx]', m).onclick = close;
  m.onclick = e => { if (e.target === m) close(); };
  $('#rpForm').onsubmit = async e => {
    e.preventDefault();
    const err = $('#rpErr'), btn = $('button[type=submit]', e.target); err.textContent = '';
    const reason = new FormData(e.target).get('reason');
    if (!reason) { err.textContent = 'اختر سبب البلاغ'; return; }
    btn.disabled = true;
    const { error } = await sb.from('reports').insert({ item_type: it.type, item_id: it.id, reason, note: $('#rpN').value.trim() || null });
    btn.disabled = false;
    if (error) {
      if (/duplicate key|unique/i.test(error.message || '')) { close(); toast('سبق أن أبلغت عن هذا الإعلان'); if (onDone) onDone(); return; }
      err.textContent = errMsg(error); return;
    }
    close(); toast('شكراً لك، وصلنا بلاغك وسنراجعه'); if (onDone) onDone();
  };
}
async function setupReport(it) {
  const aside = $('aside'); if (!aside) return;
  aside.insertAdjacentHTML('beforeend', `<button type="button" class="report-btn" id="rpt">${ico('flag')}<span>بلّغ عن هذا الإعلان</span></button>`);
  const btn = $('#rpt');
  const mark = () => { btn.disabled = true; $('span', btn).textContent = 'تم الإبلاغ عن هذا الإعلان'; };
  btn.onclick = () => requireAuth(() => openReport(it, mark));
  if (sb && S.user) {
    try { const { data } = await sb.from('reports').select('id').eq('item_type', it.type).eq('item_id', it.id).maybeSingle(); if (data) mark(); } catch { }
  }
}

// ===== صفحة التفاصيل =====
async function viewDetail() {
  const p = new URLSearchParams(location.search), type = p.get('type') === 'car' ? 'car' : 'real_estate', id = p.get('id'), T = TYPES[type];
  const root = $('#view'); root.innerHTML = `<div class="page"><div class="wrap">${skeleton(1)}</div></div>`;
  let it;
  try {
    if (DEMO) it = DEMO_ITEMS.find(i => i.id === id) || DEMO_ITEMS.find(i => i.type === type);
    else { const { data, error } = await sb.from(T.publicTable).select(PUBLIC_COLS[type]).eq('id', id).single(); if (error) throw error; it = { ...data, type }; try { const vk = 'mubashir:v:' + id; if (!sessionStorage.getItem(vk)) { sessionStorage.setItem(vk, '1'); sb.rpc('increment_views', { p_type: type, p_id: id }); } } catch { } }
  } catch { it = null; }
  if (!it) { root.innerHTML = `<div class="page"><div class="wrap">${empty('الإعلان غير موجود', 'ربما تم حذفه أو بيعه.', `<a class="btn btn-p" href="index.html#/${type === 'car' ? 'cars' : 'real-estate'}">العودة للتصفح</a>`)}</div></div>`; return; }
  S.cur = it;
  document.title = `${it.title} - مباشر`;
  const imgs = it.images || [], k = type + ':' + it.id;
  const rows = type === 'car'
    ? [['car', 'الماركة', it.brand], ['car', 'الموديل', it.model], ['cal', 'سنة الصنع', it.year], ['gauge', 'المسافة', it.mileage != null ? fmt(it.mileage) + ' كم' : null], ['fuel', 'الوقود', L.fuel[it.fuel_type]], ['gear', 'القير', L.trans[it.transmission]], ['shield', 'الحالة', L.cond[it.condition]], ['image', 'اللون', it.color]]
    : [['building', 'النوع', L.prop[it.property_type]], ['shield', 'العملية', L.deal[it.deal_type]], ['area', 'المساحة', it.area_sqm && it.area_sqm + ' م²'], ['bed', 'غرف النوم', it.bedrooms], ['bath', 'الحمامات', it.bathrooms], ['building', 'الطابق', it.floor_number]];
  const isOwner = S.user && it.seller_id === S.user.id;
  const ownerWord = type === 'car' ? 'السيارة' : 'العقار';
  const sealBox = it.verified
    ? `<div class="seal-lg">${ico('shield')}<div><b>موثّق بمباشر</b><small>تم التحقق من أن البائع هو مالك ${ownerWord} وليس وسيطاً</small></div></div>`
    : '';
  // [جديد] النجوم في صفحة التفاصيل
  const closed = isClosedListing(it);
  const rateBox = closed ? `<div class="panel closed-panel" style="margin-top:16px">${ico('check')}<b>${closedLabel(it)}</b><p>هذا الإعلان انتهى، وسيختفي نهائياً خلال يوم من إغلاقه. التواصل والتقييم متوقفان.</p></div>` : `<div class="panel" data-rate-detail="${k}" style="margin-top:16px">${ratingDetailInner(it, k)}</div>`;
  root.innerHTML = `<div class="page"><div class="wrap">
  <div class="crumb"><a href="index.html#/">الرئيسية</a>${ico('arrowL')}<a href="index.html#/${type === 'car' ? 'cars' : 'real-estate'}">${T.label}</a>${ico('arrowL')}<span>${esc(it.title)}</span></div>
  <div class="dg"><div>
    <div class="gal"><div class="main" id="gm"${imgs[0] ? ' tabindex="0" role="button" aria-label="عرض الصورة بحجم كامل"' : ''}>${imgs[0] ? `<img id="gimg" src="${esc(imgs[0])}" alt="${esc(it.title)}" draggable="false">`  : placeholderHTML(type)}${imgs.length > 1 ? `<button type="button" class="gnav next" data-gnav="1" aria-label="الصورة التالية">${ico('chevL')}</button><button type="button" class="gnav prev" data-gnav="-1" aria-label="الصورة السابقة">${ico('chevR')}</button><span class="gcount" id="gcount" dir="ltr">1 / ${imgs.length}</span><div class="gal-dots">${imgs.map((u, i) => `<button type="button" class="${i ? '' : 'on'}" data-i="${i}" aria-label="صورة ${i + 1}"></button>`).join('')}</div>` : ''}${imgs[0] ? `<span class="gzoom" aria-hidden="true">${ico('expand')}</span>` : ''}${sealHTML(it)}${closedBadgeHTML(it)}</div></div>
    <div class="panel mobile-summary"><div class="big">${price(it)}</div><h1>${esc(it.title)}</h1><div class="loc">${ico('pin')}${esc(it.location)}</div>${sealBox}</div>
    <div class="panel" style="margin-top:16px"><h2>التفاصيل</h2><div class="sg">${rows.filter(r => r[2] != null && r[2] !== '').map(([i, l, v]) => `<div>${ico(i)}<span><small>${l}</small><b>${esc(v)}</b></span></div>`).join('')}</div></div>
    ${it.description ? `<div class="panel"><h2>الوصف</h2><p>${esc(it.description).replace(/\n/g, '<br>')}</p></div>` : ''}
    ${rateBox}</div>
  <aside><div class="panel summary-panel"><div class="big">${price(it)}</div><h1 style="font-size:1.3rem;margin:6px 0">${esc(it.title)}</h1>
    <div class="loc">${ico('pin')}${esc(it.location)}</div><small style="color:var(--mut)">نُشر في ${when(it.created_at)} · ${it.views || 0} مشاهدة</small>
    ${sealBox}<div class="row" style="margin-top:16px">${closed ? `<span class="closed-chip">${ico('check')}${closedLabel(it)}</span>` : `<button class="btn btn-o" data-cmp="${k}" id="dcmp" aria-pressed="false">${ico('cmp')}<span>قارن</span></button><button class="btn btn-o" data-fav="${k}" id="dfav" aria-pressed="${S.favs.has(k)}">${ico('heart')}<span>المفضلة</span></button>`}<button class="btn btn-o" id="shr">${ico('share')}مشاركة</button></div></div>
    <div class="panel" id="seller"><h2>التواصل مع البائع</h2>${closed ? `<p style="margin-bottom:12px">${closedLabel(it)}، والتواصل مع البائع متوقف.</p>` : isOwner ? `<p style="margin-bottom:12px">هذا إعلانك.</p><div class="row"><a class="btn btn-p" href="index.html#/edit/${type}/${it.id}">تعديل الإعلان</a><a class="btn btn-o" href="index.html#/account">حسابي</a></div>` : `<p style="color:var(--mut);margin-bottom:12px">سجّل دخولك لتظهر لك وسائل التواصل مع البائع.</p><button class="btn btn-p btn-w" id="showC">${ico('phone')}إظهار وسائل التواصل</button>`}</div></aside></div></div>${isOwner || closed ? '' : `<div class="mobile-contact"><div class="mc-price">${price(it)}</div><button type="button" class="btn btn-p" id="mobileContact">${ico('phone')}تواصل مع البائع</button></div>`}</div>`;
  initGallery(imgs, it.title);
  if ($('#dfav')) $('#dfav').classList.toggle('on', S.favs.has(k));
  $('#shr').onclick = async () => { const data = { title: it.title, text: 'شوف الإعلان ده في مباشر', url: location.href }; try { if (navigator.share && (!navigator.canShare || navigator.canShare(data))) await navigator.share(data); else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(location.href); toast('تم نسخ الرابط'); } else toast('انسخ رابط الإعلان من شريط العنوان'); } catch (x) { if (!x || x.name !== 'AbortError') toast('تعذّرت المشاركة، انسخ الرابط من شريط العنوان', true); } };
  syncCmpUI();
  $('.dg').insertAdjacentHTML('afterend', '<section class="similar" id="simWrap" hidden></section>');
  initUI(); reveal();
  loadSimilar(it);
  if (!isOwner && !closed) setupReport(it);
  // [جديد] جلب ملخص التقييم وتحديث النجوم
  window.__detailRatingKey = k;
  fetchRatingSummary(type, it.id).then(r => {
    S.ratings[k] = r;
    renderDetailRating(type, it.id);
  });
  if (isOwner || closed) return;
  const mc = $('#mobileContact');
  if (mc) mc.onclick = () => { const b = $('#showC'); if (b) b.click(); else $('#seller').scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  $('#showC').onclick = () => requireAuth(async () => {
    let s = { full_name: 'البائع', phone: '0000000000' };
    if (!DEMO) { const r = await sb.rpc('get_seller_contact', { p_item_type: type, p_item_id: it.id }); if (r.error) return toast(errMsg(r.error), true); s = (r.data && r.data[0]) || { full_name: 'البائع', phone: '' }; }
    const ph = (s.phone || '').trim();
    $('#seller').innerHTML = `<h2>${esc(s.full_name || 'البائع')}</h2>
      ${ph ? `<div class="row"><a class="btn btn-p" href="tel:${esc(phoneTel(ph))}">${ico('phone')}اتصال</a><a class="btn btn-o" target="_blank" rel="noopener" href="https://wa.me/${esc(phoneWa(ph))}?text=${encodeURIComponent('مرحباً، بخصوص إعلانك في مباشر: ' + it.title)}">${ico('chat')}واتساب</a></div>` : ''}
      <form id="mf" style="margin-top:14px;display:grid;gap:10px"><label class="lb" for="mt">أو أرسل رسالة داخل المنصة</label><textarea class="in" id="mt" required maxlength="2000" placeholder="مرحباً، هل الإعلان ما زال متاحاً؟"></textarea><button class="btn btn-h btn-w" type="submit">${ico('msg')}إرسال الرسالة</button></form>`;
    $('#mf').onsubmit = async e => {
      e.preventDefault(); if (DEMO) return toast('الإرسال يحتاج ربط Supabase', true);
      if (S.suspended) return toast('حسابك موقوف ولا يمكنك إرسال الرسائل', true);
      const { error } = await sb.from('messages').insert({ receiver_id: it.seller_id, item_type: type, item_id: it.id, subject: it.title, content: $('#mt').value.trim() });
      if (error) return toast(errMsg(error), true); $('#mt').value = ''; toast('تم إرسال رسالتك للبائع');
    };
  });
}


const __loaderStarted = performance.now();
function hideLoader() {
  const loader = document.getElementById('appLoader');
  if (!loader || loader.classList.contains('done')) return;
  const wait = Math.max(0, 420 - (performance.now() - __loaderStarted));
  setTimeout(() => {
    loader.classList.add('done');
    document.body.classList.add('app-ready');
    setTimeout(() => loader.remove(), 460);
  }, wait);
}

setTimeout(hideLoader, 2800);


// ===== إشعارات المنصة (إعلانات/رسائل/دعم/بحث محفوظ) — فحص محلي دوري
// + اشتراك لحظي للرسائل إن كان Realtime مفعّلاً على الجدول =====
function platformNotify(title, body, route, id) {
  if (!SET.notif) return;
  const en = SET.lang === 'en';
  const t = en && EN[title] ? EN[title] : title;
  let b = body;
  if (en) { for (const k in EN) { if (k.includes('{}')) { const re = new RegExp('^' + k.split('{}').map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(\\d+)') + '$'); const m = String(body).match(re); if (m) { b = EN[k].replace('{}', m[1]); break; } } else if (EN[body]) b = EN[body]; } }
  try {
    if (window.MopasherNative && window.MopasherNative.showNotification) { window.MopasherNative.showNotification(t, b, route || '#/', id || 10); return; }
    if ('Notification' in window && Notification.permission === 'granted') {
      const n = new Notification(t, { body: b, tag: 'mopasher-' + (id || 10) });
      n.onclick = () => { window.focus(); if (route) location.hash = route; n.close(); };
    }
  } catch { }
}
const notifWm = k => { try { return localStorage.getItem('mubashir:notif:' + k); } catch { return null; } };
const setNotifWm = (k, v) => { try { localStorage.setItem('mubashir:notif:' + k, String(v)); } catch { } };
function msgNotifId(id) {
  let h = 0; const s = String(id);
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return 1200 + (h % 600);
}
async function notifyNewMessage(m, senderName) {
  if (!m || !S.user || m.receiver_id !== S.user.id || m.read) return;
  const key = 'msgSeen:' + S.user.id;
  let seen = [];
  try { seen = JSON.parse(notifWm(key) || '[]'); } catch { }
  if (seen.includes(String(m.id))) return;
  seen.push(String(m.id));
  setNotifWm(key, JSON.stringify(seen.slice(-80)));
  if ((location.hash || '').startsWith('#/messages') && !document.hidden) return;
  let name = senderName || '';
  if (!name) {
    try {
      const { data } = await sb.rpc('get_inbox_sender_profiles');
      const p = (data || []).find(x => x.sender_id === m.sender_id);
      if (p && p.full_name) name = p.full_name;
    } catch { }
  }
  const body = String(m.content || '').trim().slice(0, 160) || 'عندك رسائل جديدة لم تقرأها بعد';
  platformNotify(name ? `رسالة جديدة من ${name}` : 'رسالة جديدة في مباشر', body, '#/messages', msgNotifId(m.id));
}
let _msgChannel = null;
function subscribeMessages() {
  try {
    if (!sb || !S.user || !sb.channel) return;
    if (_msgChannel) { try { sb.removeChannel(_msgChannel); } catch { } _msgChannel = null; }
    _msgChannel = sb.channel('mopasher-messages-' + S.user.id)
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: 'receiver_id=eq.' + S.user.id },
        payload => {
          const m = payload && payload.new;
          if (!m) return;
          S.unread = (S.unread || 0) + 1;
          notifyNewMessage(m);
        })
      .subscribe();
  } catch { }
}
async function checkSavedSearchAlerts() {
  const saved = getSavedSearch();
  if (!saved || !listingAlertAllowed()) return;
  try {
    const cols = saved.type === 'car'
      ? 'id,title,location,price,currency,brand,model,year,condition,transmission,fuel_type,created_at,images'
      : 'id,title,location,price,currency,deal_type,property_type,bedrooms,area_sqm,created_at,images';
    const { data, error } = await sb.from(TYPES[saved.type].publicTable)
      .select(cols).eq('is_hidden', false)
      .order('created_at', { ascending: false }).limit(60);
    if (error || !data) return;
    const notified = new Set((saved.notifiedIds || []).map(String));
    const fresh = data.map(r => ({ ...r, type: saved.type }))
      .filter(it => new Date(it.created_at).getTime() > (saved.ts || 0)
        && !notified.has(String(it.id)) && matchSavedSearch(it, saved));
    if (!fresh.length) return;
    const first = fresh[0];
    const q = saved.filters.q || saved.filters.loc || saved.filters.brand || '';
    platformNotify('عروض جديدة نزلت بالبحث اللي كنت عاوزه',
      `${fresh.length} عرض جديد${q ? ' عن «' + q + '»' : ''}: ${first.title}${first.location ? ' — ' + first.location : ''}`,
      '#/' + (saved.type === 'car' ? 'cars' : 'real-estate') + (q ? '?q=' + encodeURIComponent(q) : ''), 14);
    recordListingAlert();
    saved.notifiedIds = [...notified, ...fresh.map(i => String(i.id))].slice(-120);
    try { localStorage.setItem(SAVED_SEARCH_KEY, JSON.stringify(saved)); } catch { }
    try { if (window.MopasherNative && MopasherNative.setSavedSearch) MopasherNative.setSavedSearch(JSON.stringify(saved)); } catch { }
  } catch { }
}
let _notifBusy = false, _notifLast = 0;
async function checkPlatformNotifications(force) {
  if (_notifBusy || !SET.notif || DEMO) return;
  if (!force && Date.now() - _notifLast < 20000) return;
  _notifLast = Date.now();
  _notifBusy = true;
  try {
    // بحث محفوظ مطابق أولاً، وإلا تنبيه عام — وبسقف مرتين في اليوم
    const saved = getSavedSearch();
    if (saved) await checkSavedSearchAlerts();
    try {
      const [a, b] = await Promise.all([
        sb.from('cars_public').select('id', { count: 'exact', head: true }),
        sb.from('real_estates_public').select('id', { count: 'exact', head: true })]);
      const total = (a.count || 0) + (b.count || 0);
      const prev = notifWm('listings');
      if (prev != null && total > +prev && !saved) {
        if (listingAlertAllowed()) {
          platformNotify('نظرة على عروض جديدة في المنصة',
            `${total - (+prev)} إعلان جديد ظهر في المنصة`, '#/', 11);
          recordListingAlert();
          if (total) setNotifWm('listings', total);
        }
        // فوق السقف اليومي: لا نحدّث العلامة حتى يصل التنبيه لاحقاً مرة واحدة
      } else if (total) setNotifWm('listings', total);
    } catch { }
    if (!S.user) return;
    // رسائل جديدة: محتوى الرسالة نفسه يظهر في الإشعار
    try {
      const { data } = await sb.from('messages')
        .select('id,sender_id,receiver_id,subject,content,read,created_at')
        .eq('receiver_id', S.user.id).eq('read', false)
        .order('created_at', { ascending: false }).limit(5);
      const rows = data || [];
      S.unread = rows.length ? Math.max(S.unread || 0, rows.length) : S.unread;
      const firstRun = notifWm('msgSeen:' + S.user.id) == null;
      if (firstRun) {
        // أول فحص: نسجّل الموجود دون إزعاج، والجديد بعدها يُنبَّه بمحتواه
        setNotifWm('msgSeen:' + S.user.id, JSON.stringify(rows.map(m => String(m.id))));
      } else {
        for (const m of [...rows].reverse().slice(-3)) await notifyNewMessage(m);
      }
    } catch { }
    // حالة الدعم الفني
    try {
      const { data, error } = await sb.from('support_messages').select('id,status,created_at')
        .eq('user_id', S.user.id).order('created_at', { ascending: false }).limit(20);
      if (!error && data) {
        const sig = data.map(x => x.id + ':' + x.status).join(',');
        const prev = notifWm('support:' + S.user.id);
        if (prev != null && sig !== prev) {
          const prevMap = {}; String(prev).split(',').forEach(x => { const [i, st] = x.split(':'); prevMap[i] = st; });
          if (data.some(x => prevMap[x.id] && prevMap[x.id] !== x.status))
            platformNotify('تحديث من الدعم الفني', 'تغيّرت حالة رسالة الدعم الفني بتاعتك', '#/account/support', 13);
        }
        setNotifWm('support:' + S.user.id, sig);
      }
    } catch { }
  } finally { _notifBusy = false; }
}
setInterval(() => checkPlatformNotifications(), 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkPlatformNotifications(); });
addEventListener('focus', () => checkPlatformNotifications());

// ===== التشغيل =====
let initDone = false;
(async function init() {
  const authReturn = readAuthReturn();
  let passwordRecoveryEvent = false;
  chrome();
  const refresh = async () => {
    S.user = DEMO ? null : (await sb.auth.getSession()).data.session?.user || null;
    await loadFavs(); S.unread = 0;
    if (S.user) { const { count } = await sb.from('messages').select('id', { count: 'exact', head: true }).eq('receiver_id', S.user.id).eq('read', false); S.unread = count || 0; }
    S.admin = false; S.suspended = false;
    if (S.user) {
      try { const r = await sb.rpc('is_admin'); S.admin = r.data === true; } catch { }
      try { const r = await sb.from('profiles').select('suspended').eq('id', S.user.id).maybeSingle(); S.suspended = !!(r.data && r.data.suspended); } catch { }
    }
    chrome();
    if (S.user) subscribeMessages();
  };
  if (!DEMO) {
    sb.auth.onAuthStateChange((ev, session) => {
      if (ev === 'PASSWORD_RECOVERY') {
        passwordRecoveryEvent = true;
        // لو وصل الحدث بعد انتهاء التهيئة (رابط فتح التطبيق وهو يعمل)
        // نفتح شاشة تعيين كلمة المرور الجديدة مباشرة.
        if (initDone && session) { cleanAuthReturnUrl(); openRecoveryPassword(); }
        return;
      }
      if (ev !== 'SIGNED_IN' && ev !== 'SIGNED_OUT') return;
      if ((session?.user?.id || null) === (S.user?.id || null)) return;
      setTimeout(async () => {
        if (ev === 'SIGNED_IN' && session?.user) {
          try {
            const req = await sb.rpc('my_account_deletion_request');
            if (!req.error && req.data && req.data.status === 'pending') {
              const c = await sb.rpc('cancel_account_deletion');
              if (!c.error) toast('تم إلغاء حذف حسابك، أهلاً بعودتك');
              else if (/grace_expired/i.test(c.error.message || '')) { await sb.auth.signOut(); toast('انتهت مهلة الـ3 أيام، وحسابك في طريقه للحذف النهائي', true); }
            }
          } catch { }
        }
        await refresh(); IS_HOME ? route() : viewDetail();
      }, 0);
    });
    await refresh();
  }
  if (IS_HOME) {
    $('#view').innerHTML = `<div class="page"><div class="wrap"><div class="grid">${skeleton(4)}</div></div></div>`;
    try { await loadAll(); } catch (x) { $('#view').innerHTML = `<div class="page"><div class="wrap">${empty('تعذّر تحميل الإعلانات', errMsg(x), `<button type="button" class="btn btn-p" id="loadRetry">إعادة المحاولة</button>`)}</div></div>`; if ($('#loadRetry')) $('#loadRetry').onclick = () => location.reload(); hideLoader(); return; }
    addEventListener('hashchange', route); route(); hideLoader();
  } else { await viewDetail(); hideLoader(); }

  await handleAuthReturn(authReturn || (passwordRecoveryEvent ? { type: 'recovery' } : null), refresh);
  initDone = true;
  setTimeout(() => checkPlatformNotifications(), 1500);
  // داخل التطبيق قد يصل رابط التأكيد/الاستعادة بتغيير الـ hash فقط دون
  // إعادة تحميل الصفحة؛ نعالجه فوراً بدل انتظار إعادة فتح.
  addEventListener('hashchange', () => {
    const ret = readAuthReturn();
    if (ret) handleAuthReturn(ret, refresh);
  });

  try {
    const id = sessionStorage.getItem('mubashir:justPublished');
    if (id && IS_HOME) {
      sessionStorage.removeItem('mubashir:justPublished');
      ribbon('تم نشر إعلانك بنجاح 🎉', '#/account');
    }
  } catch { }

  initUI(); reveal();

})();