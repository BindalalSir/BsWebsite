/* Admin dashboard */
const sb = window.supabase.createClient('https://vpqfksmfimtfwsyehfmy.supabase.co', 'sb_publishable_iipj_pnWUOm-qhUxxEBMpw_-_VCQ5sB');
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const F = (key, label, type = 'text', req = false) => ({ key, label, type, req });
const pair = (k, l, req) => [F(k + '_en', l + ' (English)', 'text', req), F(k + '_ne', l + ' (Nepali)')];
const order = F('sort', 'Order (smaller shows first)', 'number');
const paid = [F('is_paid', 'Free or Paid', 'paid'), F('discount', 'Discount % (0 to 100)', 'number')];
const price = F('price', 'Price (Rs.)', 'number');
const linkFields = [F('link', 'When clicked, open', 'target'), F('custom', 'Or paste a web address')];
const TABS = {
  orders: { name: 'Orders', cols: ['course_title', 'amount', 'name', 'phone', 'email', 'txn_id', 'status'] },
  courses: { name: 'Courses', cols: ['title_en', 'price'], fields: [...pair('title', 'Title', true), ...pair('desc', 'Description'), F('url', 'Link (FREE courses only)'), F('price', 'Price (Rs.)', 'number', true), ...paid, order] },
  lessons: { name: 'Lessons', cols: ['course', 'title'], fields: [F('course_id', 'Course', 'course', true), F('title', 'Lesson title', 'text', true), F('url', 'Video or class link'), F('file_path', 'PDF or question set .json (under 10 MB)', 'private'), order] },
  news: { name: 'Flash news', cols: ['text_en', 'link'], fields: [...pair('text', 'News', true), ...linkFields, order] },
  ads: { name: 'Announcements', cols: ['text_en', 'link'], fields: [F('image_url', 'Photo (under 10 MB)', 'public'), ...pair('text', 'Heading', true), ...pair('sub', 'Details'), F('color', 'Colour', 'color'), ...linkFields, order] },
  gallery: { name: 'Gallery', cols: ['title_en'], fields: [F('image_url', 'Photo (under 10 MB)', 'public', true), ...pair('title', 'Heading', true), ...pair('sub', 'Subheading'), order] },
  downloads: { name: 'Downloads', cols: ['title_en', 'url'], fields: [...pair('title', 'Title', true), F('url', 'Upload a file', 'public'), F('custom', 'Or paste a link (e.g. paper.html)'), price, ...paid, order] },
  publications: { name: 'Publications', cols: ['title_en', 'url'], fields: [...pair('title', 'Title', true), ...pair('desc', 'Description'), F('url', 'Upload a file', 'public'), F('custom', 'Or paste a link'), price, ...paid, order] },
  videos: { name: 'Videos', cols: ['title_en', 'url'], fields: [...pair('title', 'Title', true), ...pair('desc', 'Description'), F('url', 'Video link'), price, ...paid, order] },
  messages: { name: 'Messages', cols: ['name', 'phone', 'message'] }
};
let tab = 'orders', rows = [], courses = [], downloads = [], page = 0, find = '', status = '';

async function start() {
  const { data } = await sb.auth.getSession();
  if (!data.session) return login();
  const me = await sb.from('admins').select('email').maybeSingle();
  if (!me.data) { await sb.auth.signOut(); return login('This account does not have admin access.'); }
  $('#side').innerHTML = Object.entries(TABS).map(([k, t]) => `<button data-tab="${k}">${t.name}</button>`).join('') + '<a href="index.html">View website</a><button id="out">Log out</button>';
  $('#side').onclick = async e => {
    if (e.target.id === 'out') { await sb.auth.signOut(); location.reload(); }
    if (e.target.dataset.tab) { tab = e.target.dataset.tab; page = 0; find = status = ''; load(); }
  };
  load();
}

function login(msg = '') {
  $('#main').innerHTML = `<form style="max-width:340px"><h1>Admin login</h1><label>Email<input name="email" type="email" required></label><label>Password<input name="password" type="password" required></label><button class="btn">Log in</button><p class="status err">${esc(msg)}</p></form>`;
  $('#main form').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.auth.signInWithPassword(Object.fromEntries(new FormData(e.target)));
    error ? login(error.message) : start();
  };
}

async function load(note = '') {
  document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  const inbox = tab === 'orders' || tab === 'messages';
  const [res, c, d] = await Promise.all([
    inbox ? sb.from(tab).select('*').order('created_at', { ascending: false }) : sb.from(tab).select('*').order('sort').order('id'),
    sb.from('courses').select('*').order('sort'), sb.from('downloads').select('*').order('sort')]);
  courses = c.data || []; downloads = d.data || [];
  rows = (res.data || []).map(r => tab === 'lessons' ? { ...r, course: courses.find(x => String(x.id) === r.course_id)?.title_en || 'Deleted course' } : r);
  const t = TABS[tab];
  $('#main').innerHTML = `<div class="bar"><h1>${t.name}</h1><input id="find" type="search" placeholder="Search" value="${esc(find)}">
    ${tab === 'orders' ? `<select id="st">${['', 'pending', 'verified'].map(s => `<option value="${s}" ${s === status ? 'selected' : ''}>${s || 'All orders'}</option>`).join('')}</select>` : ''}
    ${t.fields ? '<button class="btn" id="add">Add new</button>' : ''}</div>
    <p class="status ${res.error ? 'err' : 'ok'}">${esc(res.error?.message || note)}</p><div id="list"></div>`;
  $('#find').oninput = e => { find = e.target.value; page = 0; list(); };
  if ($('#st')) $('#st').onchange = e => { status = e.target.value; page = 0; list(); };
  if ($('#add')) $('#add').onclick = () => edit();
  list();
}

function list() {
  const t = TABS[tab];
  const hits = rows.filter(r => (!status || r.status === status) && t.cols.map(k => r[k]).join(' ').toLowerCase().includes(find.toLowerCase()));
  const pages = Math.max(1, Math.ceil(hits.length / 10));
  page = Math.min(page, pages - 1);
  $('#list').innerHTML = `<div class="scroll"><table class="tbl"><tr>${t.cols.map(k => `<th>${k.replace(/_(en|id)$/, '').replace('_', ' ')}</th>`).join('')}<th></th></tr>
    ${hits.slice(page * 10, page * 10 + 10).map(r => `<tr>${t.cols.map(k => `<td>${esc(r[k])}</td>`).join('')}<td style="white-space:nowrap">
    ${tab === 'orders' && r.status !== 'verified' ? `<button data-verify="${r.id}">Verify</button>` : ''}${r.proof_path ? `<button data-proof="${r.id}">Screenshot</button>` : ''}
    ${t.fields ? `<button data-edit="${r.id}">Edit</button>` : ''}<button data-del="${r.id}">Delete</button></td></tr>`).join('')}</table></div>
    <p><button id="prev" ${page ? '' : 'disabled'}>Previous</button> Page ${page + 1} of ${pages} (${hits.length}) <button id="next" ${page < pages - 1 ? '' : 'disabled'}>Next</button></p>`;
  $('#prev').onclick = () => { page--; list(); };
  $('#next').onclick = () => { page++; list(); };
  document.querySelectorAll('#list td button').forEach(b => b.onclick = async () => {
    const { verify, proof, edit: ed, del } = b.dataset;
    const r = rows.find(x => String(x.id) === (verify || proof || ed || del));
    if (ed) return edit(r);
    if (proof) {
      const s = await sb.storage.from('payment-proofs').createSignedUrl(r.proof_path, 600);
      if (s.data) $('#dlg').innerHTML = `<button onclick="dlg.close()">Close</button><img src="${esc(s.data.signedUrl)}" alt="Payment screenshot">`, $('#dlg').showModal();
      return;
    }
    if (verify) {
      const c = courses.find(c => String(c.id) === r.course_id) || downloads.find(d => 'downloads:' + d.id === r.course_id);
      const price = c ? Math.round(Number(c.price || 0) * (1 - Number(c.discount || 0) / 100)) : undefined;
      const bad = tab === 'orders' && price != r.amount;
      if (b.textContent === 'Verify') { b.textContent = bad ? `Price is ${price ?? 'unknown'}. Verify anyway?` : 'Confirm verify?'; return; }
      const v = await sb.from('orders').update({ status: 'verified' }).eq('id', r.id);
      return load(v.error?.message || 'Verified.');
    }
    if (b.textContent === 'Delete') { b.textContent = tab === 'orders' ? 'Delete and remove access?' : 'Confirm delete?'; return; }
    const x = await sb.from(tab).delete().eq('id', r.id).select();
    if (x.data?.length && r.proof_path) await sb.storage.from('payment-proofs').remove([r.proof_path]);
    load(x.data?.length ? 'Deleted.' : 'Not deleted. Run sql/update.sql in Supabase.');
  });
}

function input(f, row) {
  const v = row?.[f.key] ?? '', select = opts => `<select name="${f.key}">${opts.map(([val, text]) => `<option value="${esc(val)}" ${String(v) === String(val) ? 'selected' : ''}>${esc(text)}</option>`).join('')}</select>`;
  let el;
  if (f.type === 'course') el = select(courses.map(c => [c.id, c.title_en]));
  else if (f.type === 'paid') el = select(tab === 'courses' ? [['true', 'Paid'], ['false', 'Free']] : [['false', 'Free'], ['true', 'Paid']]);
  else if (f.type === 'target') el = select([['', 'Nothing'], ...['courses', 'downloads', 'videos', 'publications', 'contact'].map(s => ['#' + s, 'Section: ' + s]),
    ...courses.map(c => ['buy:' + c.id, 'Buy: ' + c.title_en]), ...downloads.filter(d => d.url).map(d => [d.url, 'Download: ' + d.title_en])]);
  else if (f.type === 'public' || f.type === 'private') el = `<input name="${f.key}" type="file" ${f.req && !row ? 'required' : ''}>${v ? '<small>A file is saved. Choose another to replace it.</small>' : ''}`;
  else el = `<input name="${f.key}" type="${f.type}" value="${esc(f.type === 'color' ? v || '#b3123a' : v)}" ${f.req ? 'required' : ''}>`;
  return `<label>${f.label}${el}</label>`;
}

function edit(row) {
  if (tab === 'lessons' && !courses.length) return load('Add a course first.');
  const d = $('#dlg'), fields = TABS[tab].fields;
  d.innerHTML = `<form><h3>${row ? 'Edit' : 'Add'}: ${TABS[tab].name}</h3>${fields.map(f => input(f, row)).join('')}
    <button class="btn">Save</button> <button type="button" id="cancel">Cancel</button><p class="status" role="status"></p></form>`;
  d.showModal();
  $('#cancel').onclick = () => d.close();
  d.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(e.target), out = {}, note = e.target.querySelector('.status'), save = e.target.querySelector('.btn');
    const fail = m => { note.textContent = m; note.className = 'status err'; save.disabled = false; };
    save.disabled = true; note.textContent = 'Saving…';
    const sell = ['downloads', 'publications', 'videos'].includes(tab);
    const isPaid = sell && fd.get('is_paid') === 'true';
    let privatePath = null, secret = null;
    for (const f of fields) {
      const v = fd.get(f.key);
      if (f.key === 'custom') continue;
      if (f.type === 'public' || f.type === 'private') {
        if (!v.size) continue;
        if (v.size > 10 * 1024 * 1024) return fail('File is larger than 10 MB.');
        const open = f.type === 'public' && !isPaid;
        const bucket = open ? 'site-images' : 'course-files', path = `${Date.now()}-${v.name.replace(/[^\w.-]/g, '_')}`;
        const up = await sb.storage.from(bucket).upload(path, v);
        if (up.error) return fail(up.error.message);
        if (!open) privatePath = path;
        out[f.key] = open ? sb.storage.from(bucket).getPublicUrl(path).data.publicUrl : path;
      } else out[f.key] = f.type === 'number' ? Number(v) : v.trim() || null;
    }
    const custom = fd.get('custom')?.trim();
    if (custom) out[fields.some(f => f.key === 'link') ? 'link' : 'url'] = custom;

    if (isPaid) {
      const value = out.url || row?.url;
      if (value) {
        if (value !== privatePath && value.includes('/site-images/')) return fail('This file is public. Choose the file again to save it privately.');
        secret = value === privatePath ? { file_path: value, url: null } : { file_path: null, url: value };
      } else if (!row) return fail('Add a file or link.');
      out.url = null;
    } else if (sell && row?.is_paid && !row.url && !out.url) {
      return fail('To make this free, add the file or link again.');
    }

    const q = row ? sb.from(tab).update(out).eq('id', row.id) : sb.from(tab).insert(out);
    const res = await q.select().single();
    if (res.error) return fail(res.error.message);
    row = res.data;

    if (sell) {
      const key = `${tab}:${row.id}`;
      let extra = {};
      if (secret) extra = await sb.from('paid_items').upsert({ item_key: key, ...secret });
      else if (!isPaid) extra = await sb.from('paid_items').delete().eq('item_key', key);
      if (extra.error) return fail(extra.error.message);
    }
    d.close(); load('Saved.');
  };
}
start();
