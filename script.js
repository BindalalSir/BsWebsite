/* ===== Configuration ===== */
const SUPABASE_URL = 'https://vpqfksmfimtfwsyehfmy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_iipj_pnWUOm-qhUxxEBMpw_-_VCQ5sB';

// Replace with your real QR images (upload to this folder or Supabase Storage) and bank details.
const PAYMENT = {
  qrs: [
    { label: 'Scan this esewa QR Code to Pay', src: 'esewa.jpg' }
  ],
  bank: {
    en: { 'Account name': 'Binda Lal Sah', 'Bank': 'NIC ASIA', 'Account no.': '4687965995152401', 'Branch': 'Gaur, Rautahat' },
    ne: { 'खाताको नाम': 'बिन्दा लाल साह', 'बैंक': 'एनआईसी एसिया', 'खाता नं.': '४६८७९६५९९५१५२४०१', 'शाखा': 'गाैर, राैतहट' }
  }
};

/* ===== Default content (replaced by Supabase tables when they have rows) ===== */
const DEFAULTS = {
  news: [    
    { en: 'Free model question sets are now available in Downloads.', ne: 'निःशुल्क नमुना प्रश्नसेटहरू डाउनलोडमा उपलब्ध छन्।' },
    { en: 'New batch registration is open for all courses.', ne: 'सबै कोर्सहरूका लागि नयाँ ब्याच दर्ता खुला छ।' },
    { en: 'Pay by QR or bank transfer and get access to our Courses, Videos and Publications.', ne: 'QR वा बैंक ट्रान्सफरबाट भुक्तानी गर्नुहोस्, सबै कोर्स र भिडियोमा पहुँच पाउनुहोस्।' }
  ],
  ads: [
    { img: '/images/12345.png', en: 'Early-bird discount on new batches', ne: 'नयाँ ब्याचमा अग्रिम छुट', color: '#b3123a', link: '#courses' },
    { img: 'math.png', en: 'Free demo class every Saturday', ne: 'हरेक शनिबार निःशुल्क डेमो क्लास', color: '#22345c', link: '#contact' },
    { img: 'Desktop.png', en: 'Download free study notes', ne: 'निःशुल्क अध्ययन नोट डाउनलोड गर्नुहोस्', color: '#8a5a00', link: '#downloads' }
  ],
  slides: [
    { img: '/images/12345.png', bg: 'linear-gradient(135deg,#14213d,#3a5a98)',
      en: ['Learn with clarity', 'Step-by-step lessons for every level.'], ne: ['स्पष्ट रूपमा सिक्नुहोस्', 'हरेक तहका लागि चरणबद्ध पाठहरू।'] },
    { img: 'math.png', bg: 'linear-gradient(135deg,#6b0f2a,#b3123a)',
      en: ['Practice that counts', 'Model questions and mock tests you can trust.'], ne: ['अर्थपूर्ण अभ्यास', 'भरपर्दा नमुना प्रश्न र मक अभ्यास।'] },
    { img: '', bg: 'linear-gradient(135deg,#1e3d2f,#4a8a68)',
      en: ['From every corner of Nepal', 'Study from home, anywhere in the country.'], ne: ['नेपालको कुना कुनाबाट', 'देशको जुनसुकै ठाउँबाट घरमै बसेर पढ्नुहोस्।'] }
  ],
  courses: [
    { id: 'c1', price: 100, en: ['Foundation Course', 'Core concepts and basics to start strong.'], ne: ['आधार कोर्स', 'बलियो सुरुवातका लागि आधारभूत अवधारणा।'] },
    { id: 'c2', price: 100, en: ['Exam Preparation', 'Full syllabus coverage with weekly tests.'], ne: ['परीक्षा तयारी', 'साप्ताहिक परीक्षासहित पूर्ण पाठ्यक्रम।'] },
    { id: 'c3', price: 100, en: ['Crash Course', 'Quick revision before the exam.'], ne: ['क्र्यास कोर्स', 'परीक्षाअघि छिटो दोहोर्याइ।'] }
  ],
  publications: [
    { en: ['Practice Question Bank', 'Chapter-wise questions with answers.'], ne: ['अभ्यास प्रश्न बैंक', 'अध्यायअनुसार प्रश्न र उत्तर।'] },
    { en: ['Short Notes', 'Key points for last-minute revision.'], ne: ['छोटो नोट', 'अन्तिम समयको दोहोर्याइका मुख्य बुँदा।'] }
  ],
  videos: [
    { url: '#', en: ['Introduction to the course', 'What you will learn and how.'], ne: ['कोर्सको परिचय', 'के र कसरी सिकिन्छ।'] },
    { url: '#', en: ['Introduction to the course', 'What you will learn and how.'], ne: ['कोर्सको परिचय', 'के र कसरी सिकिन्छ।'] },
    { url: 'https://youtu.be/Cwt3h7kQqZI?si=xdEJKJCBC3WPrKzl', en: ['Sample lesson', 'Watch a free class.'], ne: ['नमुना पाठ', 'निःशुल्क कक्षा हेर्नुहोस्।'] }
  ],
  downloads: [
    { url: '#', en: 'Textbooks (PDF)', ne: 'पाठ्यपुस्तक (PDF)' },
    { url: '#', en: 'Syllabus (PDF)', ne: 'पाठ्यक्रम (PDF)' },
    { url: '#', en: 'Model question set 1 (PDF)', ne: 'नमुना प्रश्नसेट १ (PDF)' }
  ]
};

/* ===== Interface text ===== */
const I18N = {
  en: { flash:'Highlights', home:'Home', about:'About', courses:'Courses', publications:'Publications', videos:'Videos', downloads:'Downloads', contact:'Contact', search:'Search', student:'Student Portal', admin:'Admin', slogan:'Empowering Aspirations Across Nepal', ads:'Announcements', browse:'Browse courses',
    aboutText:'Bindalal Sir helps students from every corner of Nepal prepare for exams and build the careers they want, with clear lessons, practice material and guidance you can follow at your own pace.',
    courseNote:'Choose a course, pay by QR or bank transfer, and send us your payment details. We confirm your access after verification.',
    buy:'Buy now', watch:'Watch', open:'Open', download:'Download', phone:'Phone', email:'Email', address:'Address', name:'Name', message:'Message', send:'Send message',
    payStep1:'1. Pay using any one option', payStep2:'2. Send your payment details', txn:'Transaction / reference ID', proof:'Payment screenshot (optional)', submitOrder:'Submit payment',
    sending:'Sending…', sent:'Message sent. We will contact you soon.', orderDone:'Payment details received. We will confirm your access after verification.', fail:'Could not send. Check your connection and try again.' },
  ne: { flash:'मुख्य समाचार', home:'गृहपृष्ठ', about:'हाम्रो बारेमा', courses:'कोर्सहरू', publications:'प्रकाशनहरू', videos:'भिडियोहरू', downloads:'डाउनलोड', contact:'सम्पर्क', search:'खोज', student:'विद्यार्थी पोर्टल', admin:'एडमिन', slogan:'सम्पूर्ण नेपालभर आकांक्षाहरूलाई सशक्त बनाउँदै', ads:'सूचना', browse:'कोर्सहरू हेर्नुहोस्',
    aboutText:'बिन्दालाल सरले नेपालको कुना कुनाका विद्यार्थीहरूलाई स्पष्ट पाठ, अभ्यास सामग्री र मार्गदर्शनमार्फत परीक्षाको तयारी गर्न र चाहेको करिअर बनाउन मद्दत गर्नुहुन्छ।',
    courseNote:'कोर्स छान्नुहोस्, QR वा बैंक ट्रान्सफरबाट भुक्तानी गर्नुहोस् र भुक्तानी विवरण पठाउनुहोस्। प्रमाणीकरणपछि हामी तपाईंको पहुँच खुला गर्छौं।',
    buy:'अहिले किन्नुहोस्', watch:'हेर्नुहोस्', open:'खोल्नुहोस्', download:'डाउनलोड', phone:'फोन', email:'इमेल', address:'ठेगाना', name:'नाम', message:'सन्देश', send:'सन्देश पठाउनुहोस्',
    payStep1:'१. कुनै एक विकल्पबाट भुक्तानी गर्नुहोस्', payStep2:'२. भुक्तानी विवरण पठाउनुहोस्', txn:'ट्रान्जेक्सन / रेफरेन्स नम्बर', proof:'भुक्तानीको स्क्रिनसट (ऐच्छिक)', submitOrder:'भुक्तानी पेश गर्नुहोस्',
    sending:'पठाउँदै…', sent:'सन्देश पठाइयो। हामी छिट्टै सम्पर्क गर्नेछौं।', orderDone:'भुक्तानी विवरण प्राप्त भयो। प्रमाणीकरणपछि पहुँच खुला गरिनेछ।', fail:'पठाउन सकिएन। इन्टरनेट जाँचेर फेरि प्रयास गर्नुहोस्।' }
};

/* ===== State ===== */
let lang = 'en';
try { lang = localStorage.getItem('lang') || 'en'; } catch (e) {}
let data = JSON.parse(JSON.stringify(DEFAULTS));
let sb = null;
try { sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY); } catch (e) { console.warn('Supabase unavailable', e); }

const $ = (s, r = document) => r.querySelector(s);
const t = k => (I18N[lang][k] ?? I18N.en[k] ?? k);
const pick = o => (typeof o === 'string' ? o : (o && (o[lang] ?? o.en)));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const money = n => (lang === 'ne' ? 'रू ' : 'Rs. ') + Number(n).toLocaleString(lang === 'ne' ? 'ne-NP' : 'en-IN');

/* ===== Render ===== */
function applyStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $('#langBtn').textContent = lang === 'en' ? 'नेपाली' : 'English';
  $('#langBtn').setAttribute('aria-label', lang === 'en' ? 'Switch to Nepali' : 'Switch to English');
  document.title = 'Bindalal Sir – ' + t('slogan');
}

// "buy:ID" opens the payment box; other links must be a section, web address or file
function linkAttrs(link) {
  if (/^buy:/.test(link || '')) return `href="#courses" data-buy="${esc(link.slice(4))}"`;
  return /^(#|https?:\/\/|[\w-]+\.(html|pdf))/i.test(link || '') ? `href="${esc(link)}"` : '';
}

function renderNews() {
  $('#newsTrack').innerHTML = data.news.map(n => {
    const a = linkAttrs(n.link);
    return a ? `<span><a ${a}>● ${esc(pick(n))}</a></span>` : `<span>● ${esc(pick(n))}</span>`;
  }).join('');
}

function renderAds() {
  if (adIdx >= data.ads.length) adIdx = 0;
  $('#adStage').innerHTML = data.ads.map((a, i) => {
    const title = pick(a), text = a.sub?.[lang] || '';
    return `<a class="ad${i === adIdx ? ' on' : ''}" ${linkAttrs(a.link) || 'href="#courses"'} style="background:${esc(a.color || '#22345c')}">
      ${a.img ? `<img src="${esc(a.img)}" alt="${esc(title)}">` : ''}
      ${title || text ? `<div><b>${esc(title)}</b><p>${esc(text)}</p></div>` : ''}</a>`;
  }).join('');
}

function renderGallery() {
  $('#slides').innerHTML = data.slides.map((s, i) => {
    const bg = s.img ? `url('${esc(s.img)}') center/cover, ${s.bg || '#14213d'}` : (s.bg || '#14213d');
    return `<div class="slide${i === slideIdx ? ' on' : ''}" style="background:${bg}"></div>`;
  }).join('');
  $('#dots').innerHTML = data.slides.map((_, i) =>
    `<button class="${i === slideIdx ? 'on' : ''}" data-i="${i}" aria-label="Slide ${i + 1}"></button>`).join('');
  const s = data.slides[slideIdx], txt = s[lang] || s.en;
  $('#heroTitle').textContent = txt[0];
  $('#heroSub').textContent = txt[1];
  [$('#heroTitle'), $('#heroSub')].forEach(el => { el.classList.remove('swap'); void el.offsetWidth; el.classList.add('swap'); });
}

function card(title, desc, extra) {
  return `<article class="card"><h3>${esc(title)}</h3><p>${esc(desc)}</p>${extra || ''}</article>`;
}

const finalPrice = x => Math.round(Number(x.price || 0) * (1 - Number(x.discount || 0) / 100));

function priceTag(x, paid) {
  if (!paid) return `<span class="price">${lang === 'ne' ? 'निःशुल्क' : 'Free'}</span>`;
  if (!Number(x.discount)) return `<span class="price">${money(x.price || 0)}</span>`;
  return `<span class="price"><s>${money(x.price || 0)}</s> (${Number(x.discount)}% ${lang === 'ne' ? 'छुट' : 'off'}) ${money(finalPrice(x))}</span>`;
}

function renderLists() {
  $('#courseGrid').innerHTML = data.courses.map(c => {
    const x = c[lang] || c.en, paid = c.is_paid !== false;
      const button = paid
      ? `<button class="btn" data-buy="${esc(c.id)}">${t('buy')}</button>`
      : c.url ? `<a class="btn" style="display:block;text-align:center;text-decoration:none" href="${esc(c.url)}" target="_blank" rel="noopener">${t('open')}</a>` : '';
    return card(x[0], x[1], priceTag(c, paid) + button);
  }).join('');
  $('#pubGrid').innerHTML = data.publications.map(p => {
    const x = p[lang] || p.en;
    return card(x[0], x[1], priceTag(p, p.is_paid) + (!p.is_paid && p.url ? ` <a class="link" href="${esc(p.url)}">${t('open')}</a>` : ''));
  }).join('');
  $('#videoGrid').innerHTML = data.videos.map(v => {
    const x = v[lang] || v.en;
    return card(x[0], x[1], priceTag(v, v.is_paid) + (!v.is_paid ? ` <a class="link" href="${esc(v.url || '#')}" target="_blank" rel="noopener">${t('watch')}</a>` : ''));
  }).join('');
  $('#dlList').innerHTML = data.downloads.map(d => {
    const page = /\.html/i.test(d.url || '');
    const link = d.is_paid ? `<button class="btn" data-buy="downloads:${esc(d.id)}">${t('buy')}</button>` : `<a href="${esc(d.url || '#')}" ${page ? '' : 'download'}>${page ? t('open') : t('download')}</a>`;
    return `<li><span>${esc(pick(d))}</span><span>${priceTag(d, d.is_paid)} ${link}</span></li>`;
  }).join('');
}

function renderAll() { applyStatic(); renderNews(); renderAds(); renderGallery(); renderLists(); }

/* ===== Language ===== */
$('#langBtn').addEventListener('click', () => {
  lang = lang === 'en' ? 'ne' : 'en';
  try { localStorage.setItem('lang', lang); } catch (e) {}
  renderAll();
});

/* ===== Rotating ads and gallery ===== */
let adIdx = 0, slideIdx = 0, galleryTimer;
setInterval(() => {
  adIdx = (adIdx + 1) % data.ads.length;
  document.querySelectorAll('.ad').forEach((el, i) => el.classList.toggle('on', i === adIdx));
}, 4000);

function startGallery() {
  clearInterval(galleryTimer);
  galleryTimer = setInterval(() => { slideIdx = (slideIdx + 1) % data.slides.length; renderGallery(); }, 5500);
}
$('#dots').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  slideIdx = +b.dataset.i; renderGallery(); startGallery();
});

/* ===== Header behaviour ===== */
const hdr = $('.hdr');
$('#burger').addEventListener('click', () => {
  const open = hdr.classList.toggle('open');
  $('#burger').setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => hdr.classList.remove('open')));
function setTop() { document.documentElement.style.setProperty('--top', $('#top').offsetHeight + 8 + 'px'); }
addEventListener('resize', setTop);
hdr.addEventListener('transitionend', setTop);

/* ===== Dialogs ===== */
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
});

/* ===== Buy a course ===== */
let currentCourse = null;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-buy]'); if (!b) return;
  if (b.dataset.buy.startsWith('downloads:')) {
    const d = data.downloads.find(d => 'downloads:' + d.id === b.dataset.buy); if (!d) return;
    currentCourse = { id: b.dataset.buy, price: d.price, discount: d.discount, en: [d.en], ne: [d.ne] };
  } else {
    currentCourse = data.courses.find(c => String(c.id) === b.dataset.buy);
  }
  if (!currentCourse) return;
  const x = currentCourse[lang] || currentCourse.en;
  $('#payTitle').textContent = x[0];
  $('#payPrice').textContent = money(finalPrice(currentCourse));
  $('#qrs').innerHTML = PAYMENT.qrs.map(q => `<figure style="margin:0"><img src="${esc(q.src)}" alt="${esc(q.label)} QR" loading="lazy"><figcaption>${esc(q.label)}</figcaption></figure>`).join('');
  $('#bank').innerHTML = Object.entries(PAYMENT.bank[lang]).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  $('#orderStatus').textContent = '';
  $('#payDlg').showModal();
});

function setStatus(el, key, ok) { el.textContent = t(key); el.className = 'status ' + (ok ? 'ok' : 'err'); }

$('#orderForm').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, st = $('#orderStatus'), fd = new FormData(f);
  if (!sb) return setStatus(st, 'fail', false);
  st.textContent = t('sending'); st.className = 'status';
  try {
    let proofUrl = null;
    const file = fd.get('proof');
    if (file && file.size) {
      const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
      const up = await sb.storage.from('payment-proofs').upload(path, file);
      if (!up.error) proofUrl = path;
    }
    const { error } = await sb.from('orders').insert({
      course_id: String(currentCourse.id), course_title: (currentCourse.en || [])[0], amount: finalPrice(currentCourse),
      name: fd.get('name'), phone: fd.get('phone'), email: String(fd.get('email')).toLowerCase(),
      txn_id: fd.get('txn'), proof_path: proofUrl, status: 'pending'
    });
    if (error) throw error;
    f.reset(); setStatus(st, 'orderDone', true);
  } catch (err) { console.error(err); setStatus(st, 'fail', false); }
});

$('#contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const st = $('#contactStatus'), fd = new FormData(e.target);
  if (!sb) return setStatus(st, 'fail', false);
  st.textContent = t('sending'); st.className = 'status';
  const { error } = await sb.from('messages').insert({ name: fd.get('name'), phone: fd.get('phone'), message: fd.get('message') });
  if (error) { console.error(error); return setStatus(st, 'fail', false); }
  e.target.reset(); setStatus(st, 'sent', true);
});

/* ===== Search ===== */
$('#searchBtn').addEventListener('click', () => { $('#searchDlg').showModal(); $('#searchInput').focus(); });
$('#searchInput').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase(), out = $('#searchResults');
  if (!q) { out.innerHTML = ''; return; }
  const pool = [
    ...data.courses.map(c => ({ x: c, href: '#courses' })),
    ...data.publications.map(c => ({ x: c, href: '#publications' })),
    ...data.videos.map(c => ({ x: c, href: '#videos' }))
  ];
  const hits = pool.filter(p => [...(p.x.en || []), ...(p.x.ne || [])].join(' ').toLowerCase().includes(q));
  out.innerHTML = hits.length
    ? hits.map(h => { const x = h.x[lang] || h.x.en; return `<li><a href="${h.href}" data-go>${esc(x[0])}</a><br><small>${esc(x[1])}</small></li>`; }).join('')
    : `<li>${lang === 'ne' ? 'केही फेला परेन।' : 'No results found.'}</li>`;
});
$('#searchResults').addEventListener('click', e => { if (e.target.closest('[data-go]')) $('#searchDlg').close(); });

/* ===== Student portal & Admin (Supabase Auth) ===== */
async function openPortal(mode) {
  const body = $('#authBody');
  $('#authDlg').showModal();
  if (!sb) { body.innerHTML = `<p class="status err">${t('fail')}</p>`; return; }
  const { data: s } = await sb.auth.getSession();
  if (s.session) return showPortal(mode, s.session.user);
  const title = mode === 'admin' ? t('admin') : t('student');
  body.innerHTML = `<h3>${esc(title)}</h3>
    <form id="authForm">
      <label>${t('email')}<input name="email" type="email" required autocomplete="email"></label>
      <label>${lang === 'ne' ? 'पासवर्ड' : 'Password'}<input name="password" type="password" required minlength="6" autocomplete="current-password"></label>
      <div class="tabs">
        <button class="btn" type="submit" data-act="in">${lang === 'ne' ? 'लगइन' : 'Log in'}</button>
        ${mode === 'admin' ? '' : `<button class="btn" type="submit" data-act="up" formnovalidate>${lang === 'ne' ? 'खाता बनाउनुहोस्' : 'Create account'}</button>`}
      </div>
      <p class="status" id="authStatus" role="status"></p>
    </form>`;
  let act = 'in';
  $('#authForm').addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) act = b.dataset.act; });
  $('#authForm').addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(e.target), st = $('#authStatus');
    const creds = { email: fd.get('email'), password: fd.get('password') };
    const res = act === 'up' ? await sb.auth.signUp(creds) : await sb.auth.signInWithPassword(creds);
    if (res.error) { st.textContent = res.error.message; st.className = 'status err'; return; }
    if (!res.data.session) { st.textContent = lang === 'ne' ? 'इमेल पुष्टि गरेर लगइन गर्नुहोस्।' : 'Check your email to confirm, then log in.'; st.className = 'status ok'; return; }
    showPortal(mode, res.data.user);
  });
}

async function showPortal(mode, user) {
  const body = $('#authBody');
  const logout = `<button class="btn" id="logoutBtn" type="button">${lang === 'ne' ? 'लगआउट' : 'Log out'}</button>`;
  let isAdmin = false;
  if (mode === 'admin') {
    const r = await sb.from('admins').select('email').eq('email', user.email).maybeSingle();
    isAdmin = !!r.data;
    if (!isAdmin) { body.innerHTML = `<h3>${t('admin')}</h3><p class="status err">${lang === 'ne' ? 'यो खातालाई एडमिन पहुँच छैन।' : 'This account does not have admin access.'}</p>${logout}`; return bindLogout(); }
  }
  const q = sb.from('orders').select('*').order('created_at', { ascending: false }).limit(100);
  const { data: rows, error } = isAdmin ? await q : await q.eq('email', user.email);
  const list = error ? `<p class="status err">${t('fail')}</p>` : !rows.length
    ? `<p>${lang === 'ne' ? 'अहिलेसम्म कुनै अर्डर छैन।' : 'No orders yet.'}</p>`
    : `<table class="tbl"><tr><th>${lang === 'ne' ? 'कोर्स' : 'Course'}</th>${isAdmin ? `<th>${t('name')}</th><th>Txn</th>` : ''}<th>Status</th></tr>` +
      rows.map(o => `<tr><td>${esc(o.course_title)}</td>${isAdmin ? `<td>${esc(o.name)}<br>${esc(o.phone)}</td><td>${esc(o.txn_id)}</td>` : ''}
        <td>${esc(o.status)}${isAdmin && o.status !== 'verified' ? ` <button class="btn" data-verify="${o.id}">✓</button>` : ''}</td></tr>`).join('') + '</table>';
  body.innerHTML = `<h3>${isAdmin ? t('admin') : t('student')}</h3><p>${esc(user.email)}</p>${list}<p>${logout}</p>`;
  body.querySelectorAll('[data-verify]').forEach(b => b.addEventListener('click', async () => {
    await sb.from('orders').update({ status: 'verified' }).eq('id', b.dataset.verify); showPortal(mode, user);
  }));
  if (!isAdmin) { const box = document.createElement('div'); body.appendChild(box); myCourses(box, user); }
  bindLogout();
}
function bindLogout() { const b = $('#logoutBtn'); if (b) b.addEventListener('click', async () => { await sb.auth.signOut(); $('#authDlg').close(); }); }

$('#studentBtn').addEventListener('click', () => openPortal('student'));
$('#adminBtn').addEventListener('click', () => { location.href = 'admin.html'; });

/* ===== Load live content from Supabase (falls back to defaults) ===== */
async function loadRemote() {
  if (!sb) return;
  data = JSON.parse(JSON.stringify(DEFAULTS));
  const get = async table => { try { const r = await sb.from(table).select('*').order('sort', { ascending: true }); return r.error ? null : r.data; } catch (e) { return null; } };
  const shape = r => ({ ...r, en: r.title_en ? [r.title_en, r.desc_en || ''] : r.en, ne: r.title_ne ? [r.title_ne, r.desc_ne || ''] : r.ne });
  const [news, ads, slides, courses, pubs, videos, dls] = await Promise.all(['news', 'ads', 'gallery', 'courses', 'publications', 'videos', 'downloads'].map(get));
  if (news?.length) data.news = news.map(r => ({ en: r.text_en, ne: r.text_ne || r.text_en, link: r.link }));
  if (ads?.length) data.ads = ads.map(r => ({ en: r.text_en, ne: r.text_ne || r.text_en, color: r.color, link: r.link, img: r.image_url, sub: { en: r.sub_en || '', ne: r.sub_ne || r.sub_en || '' } }));
  if (slides?.length) data.slides = slides.map(r => ({ img: r.image_url, bg: '#14213d', en: [r.title_en, r.sub_en || ''], ne: [r.title_ne || r.title_en, r.sub_ne || r.sub_en || ''] }));
  if (courses?.length) data.courses = courses.map(shape);
  if (pubs?.length) data.publications = pubs.map(shape);
  if (videos?.length) data.videos = videos.map(shape);
 if (dls?.length) data.downloads = [
  ...dls.map(r => ({ ...r, en: r.title_en, ne: r.title_ne || r.title_en })),
  ...data.downloads.filter(d => d.url !== '#')
];
  slideIdx = 0; adIdx = 0; renderAll();
}

const webLink = u => /^https?:\/\//i.test(u || '');

async function myCourses(box, user) {
  box.innerHTML = '<h4>My Courses</h4><p>Loading…</p>';
  const orders = await sb.from('orders').select('course_id,course_title').eq('status', 'verified').ilike('email', user.email.replace(/[\\%_]/g, '\\$&'));
  const lessons = await sb.from('lessons').select('*').order('sort').order('id');
  if (orders.error || lessons.error) { box.innerHTML = '<h4>My Courses</h4><p class="status err">Could not load your courses. Please try again.</p>'; return; }
  const mine = new Map(orders.data.map(o => [String(o.course_id), o.course_title]));
  let html = '';
  for (const [id, title] of mine) {
    if (id.startsWith('downloads:')) {
      const item = (await sb.from('paid_items').select('file_path,url').eq('item_key', id).maybeSingle()).data;
      let link = item?.url || '';
      if (item?.file_path) link = (await sb.storage.from('course-files').createSignedUrl(item.file_path, 3600)).data?.signedUrl || '';
      html += `<h4>${esc(title)}</h4>${link ? `<p><a class="link" href="${esc(link)}" target="_blank" rel="noopener">Download / open</a></p>` : '<p>File is not available yet. Please contact us.</p>'}`;
      continue;
    }
    let items = '';
    for (const l of lessons.data.filter(x => x.course_id === id)) {
      let file = '';
      const isPaper = /\.json$/i.test(l.file_path || '');
      if (l.file_path && !isPaper) file = (await sb.storage.from('course-files').createSignedUrl(l.file_path, 3600)).data?.signedUrl || '';
      items += `<li>${esc(l.title)} ${webLink(l.url) ? `<a href="${esc(l.url)}" target="_blank" rel="noopener">Watch / open</a>` : ''} ${file ? `<a href="${esc(file)}" target="_blank" rel="noopener">PDF</a>` : ''} ${isPaper ? `<a href="qa.html?f=${encodeURIComponent(l.file_path)}">Open questions</a>` : ''}</li>`;
    }
    html += `<h4>${esc(title)}</h4>${items ? `<ul class="results">${items}</ul>` : '<p>Lessons will appear here soon.</p>'}`;
  }
  box.innerHTML = '<h4>My Courses</h4>' + (html || '<p>Your courses appear here after your payment is verified.</p>');
}

/* ===== Init ===== */
$('#year').textContent = new Date().getFullYear();
$('#logo').addEventListener('error', e => { e.target.style.display = 'none'; });
renderAll(); setTop(); startGallery(); loadRemote();
