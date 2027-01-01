// BUNKER365 užklausa: parinkimas pagal STR lygį ir užsakymo lapo PDF (be kainos).
// IT: įrašykite adresą, kuris priims POST (multipart/form-data): laukas "data" – JSON, laukas "pdf" – failas.
// Serveris tą patį PDF turi išsiųsti klientui (data.email) ir įmonei. Kol adresas tuščias, niekas nesiunčiama.
// Bendras failas bunker365.lt ir helstomm.lt/sleptuves/uzklausa/. Svetainę nurodo formos data-site.
const HEL = document.getElementById('form').dataset.site === 'helstomm';
const SEND_URL = document.getElementById('form').dataset.api ?? '/api/uzklausa';
const LIB = HEL ? 'jspdf.umd.min.js' : '/js/jspdf.umd.min.js', FONT = HEL ? '' : 'fonts/';
const BR = HEL ? {pre: 'H', file: 'Safe-Shelter', name: 'Safe Shelter by Helstomm', mail: 'projektai@helstomm.lt', ink: [14, 22, 40], main: [14, 22, 40], acc: [184, 205, 51], soft: [247, 251, 234], bg: '#F7FBEA'}
  : {pre: 'B', file: 'BUNKER365', name: 'BUNKER365', mail: 'info@bunker365.lt', ink: [26, 33, 69], main: [18, 48, 180], acc: [238, 107, 31], soft: [233, 237, 248], bg: '#E9EDF8'};
const TURNSTILE_KEY = '0x4AAAAAAHMZh8t2-aNPuaMp'; // Cloudflare Turnstile „Site key“ (viešas). Tuščias – patikra išjungta.
{
const $ = i => document.getElementById(i), f = $('form'), done = $('done');
const val = n => f.querySelector(`[name=${n}]:checked`)?.value;
const nf = n => n.toLocaleString('lt-LT', {maximumFractionDigits: 1});
const SIZES = {S3: [3, 2.4, 2], S4: [4, 2.4, 2.6], S5: [5, 2.4, 3.2], '10 vietų': [10, 2.4, 6.3], '20 vietų': [20, 3.6, 8.4], '40 vietų': [40, 3.6, 16.8]};
const LV = {III: {h: 5, q: 25, rei: 60}, II: {h: 24, q: 50, rei: 90}, I: {h: 72, q: 100, rei: 120}};
const people = () => Math.min(5000, Math.max(1, Math.round(+$('ppl').value || 1)));
// Ko reikia: 2 – reikia pagal lygį, 1 – rekomenduojame, 0 – pagal pageidavimą
const need = (id, l, t) => ({
  durys: 2, liukas: 2, elektra: 2, generatorius: 2, gaisras: 2, uzraktas: 2,
  ekranas: t === 'Požeminė' ? 0 : 2,
  rampa: t === 'Požeminė' ? 0 : l === 'III' ? 1 : 2,
  vedinimas: l === 'III' ? 1 : 2, sildymas: l === 'III' ? 0 : 2, vanduo: l === 'III' ? 1 : 2, wc: l === 'III' ? 0 : 2,
  tinklas: l === 'I' ? 2 : l === 'II' ? 1 : 0, pagalba: 1, suolai: 1, rinkinys: 0, filtras: 0, rysys: l === 'III' ? 0 : 1
})[id];
const amount = (id, l, n) => id === 'vedinimas' ? `bent ${nf(Math.ceil(n * 7.3))} m³/h` : id === 'vanduo' ? (l === 'III' ? '' : `bent ${nf(n * (l === 'I' ? 10 : 5))} l`) : id === 'wc' ? `${Math.ceil(n / 20)} vnt.` : id === 'suolai' ? `${n} vietoms` : '';
const boxes = [...f.querySelectorAll('[name=eq]')];
const state = () => {
  const l = val('level'), t = val('type'), n = people(), size = val('size'), s = SIZES[size];
  const eq = boxes.map(b => ({id: b.value, name: b.dataset.n, on: b.checked, need: need(b.value, l, t), amt: amount(b.value, l, n)}));
  const warn = [];
  if (!s) warn.push(`${n} žmonių priedangą projektuojame atskirai. Reikia bent ${nf(n * 1.5)} m² ploto.`);
  else if (n > s[0]) warn.push(`${size} skirta ${s[0]} žmonėms, o Jūsų bus ${n}. Rinkitės didesnę.`);
  if (l === 'I') warn.push('I lygiui sienas ir denginį darome storesnius, skaičiuojame 100 kPa apkrovai. Didėja masė ir išorės matmenys, todėl pastatymo būdą patikslinsime.');
  if (t === 'Požeminė') warn.push('Įėjimas per šachtą su kopėčiomis netinka riboto judumo žmonėms. Kitokį įėjimą suderinsime projekte.');
  return {level: l, type: t, people: n, size, dims: s, eq, warn, lv: LV[l]};
};
const TAG = ['Pagal norą', 'Rekomenduojame', 'Reikia'];
const draw = () => {
  const s = state();
  s.eq.forEach(e => {
    const r = $('eq-' + e.id).closest('.eqr'), g = r.querySelector('.tag');
    g.textContent = TAG[e.need]; g.className = 'tag t' + e.need; r.querySelector('.amt').textContent = e.amt;
  });
  const miss = s.eq.filter(e => e.need === 2 && !e.on), on = s.eq.filter(e => e.on), all = s.eq.filter(e => e.need === 2).length;
  $('fill').textContent = `Pažymėti viską, ko reikia ${s.level} lygiui`;
  $('sum1').textContent = `${s.level} lygis, iki ${s.lv.h} val.`;
  $('sum2').textContent = `${s.dims ? s.size : 'Didesnė nei 40 vietų'}, ${s.people} žm.`;
  $('sum3').textContent = s.type;
  $('bar').style.width = (all - miss.length) / all * 100 + '%';
  $('sum4').textContent = miss.length ? `Pažymėta ${all - miss.length} iš ${all} reikalingų` : 'Viskas, ko reikia šiam lygiui, pažymėta';
  $('miss').textContent = miss.length ? 'Dar nepažymėta: ' + miss.map(e => e.name.toLowerCase()).join(', ') : '';
  $('sum5').textContent = on.filter(e => e.need < 2).map(e => e.name).join(', ') || 'Nepasirinkta';
  $('warn').innerHTML = s.warn.map(x => `<li>${x}</li>`).join('');
  f.querySelectorAll('[data-plan]').forEach(p => p.hidden = p.dataset.plan !== s.size);
  $('plbox').hidden = !s.dims;
};
f.addEventListener('input', e => {
  if (e.target.id === 'ppl') { const n = people(), z = Object.keys(SIZES).find(k => SIZES[k][0] >= n) || 'Didesnė'; f.querySelector(`[name=size][value="${z}"]`).checked = true; }
  if (e.target.name === 'size' && SIZES[e.target.value]) $('ppl').value = SIZES[e.target.value][0];
  if (e.target.name === 'size' && !SIZES[e.target.value] && people() <= 40) $('ppl').value = 60;
  draw();
});
$('fill').addEventListener('click', () => { const s = state(); s.eq.forEach(e => { const b = $('eq-' + e.id); if (e.need === 2 && !b.checked) b.click(); }); });
document.querySelectorAll('[data-size]').forEach(a => a.addEventListener('click', () => { f.hidden = false; done.hidden = true; const e = f.querySelector(`[name=size][value="${a.dataset.size}"]`); if (!e.checked) e.click(); }));
// Dydis ar lygis iš nuorodos, pvz. uzklausa/?dydis=S3
const pick = (n, v) => { const e = [...f.querySelectorAll(`[name=${n}]`)].find(x => x.value === v); if (e && !e.checked) e.click(); };
{ const u = new URLSearchParams(location.search); if (u.get('dydis')) pick('size', u.get('dydis')); if (u.get('lygis')) pick('level', u.get('lygis')); }
document.querySelectorAll('[data-level]').forEach(a => a.addEventListener('click', () => { f.hidden = false; done.hidden = true; const e = f.querySelector(`[name=level][value="${a.dataset.level}"]`); if (!e.checked) e.click(); }));

// --- PDF ---
const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
const b64 = async u => { const r = await fetch(u); if (!r.ok) throw Error(u); const a = new Uint8Array(await r.arrayBuffer()); let s = ''; for (let i = 0; i < a.length; i += 32768) s += String.fromCharCode(...a.subarray(i, i + 32768)); return btoa(s); };
const planPng = async size => {
  const svg = f.querySelector(`[data-plan="${size}"] svg`); if (!svg) return null;
  const c = svg.cloneNode(true), v = svg.viewBox.baseVal, w = 1200, h = Math.round(w * v.height / v.width);
  c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', w); c.setAttribute('height', h);
  const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c)); await im.decode();
  const k = document.createElement('canvas'); k.width = w; k.height = h; const x = k.getContext('2d'); x.fillStyle = BR.bg; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h);
  return {d: k.toDataURL('image/jpeg', .9), r: h / w};
};
let fonts;
const makePdf = async o => {
  if (!window.jspdf) await script(LIB);
  fonts ??= Promise.all(['Regular', 'Bold'].map(x => b64(`${FONT}Poppins-${x}.ttf`)));
  const [R, B] = await fonts, p = new jspdf.jsPDF({unit: 'mm', format: 'a4', compress: true});
  p.addFileToVFS('r.ttf', R); p.addFont('r.ttf', 'P', 'normal'); p.addFileToVFS('b.ttf', B); p.addFont('b.ttf', 'P', 'bold');
  const INK = BR.ink, BL = BR.main, OR = BR.acc, GR = [69, 76, 104];
  const T = (s, x, y, z = 9, b = 0, c = INK, a) => { p.setFont('P', b ? 'bold' : 'normal'); p.setFontSize(z); p.setTextColor(...c); p.text(s, x, y, a); };
  const W = (s, w, z = 9, b = 0) => { p.setFont('P', b ? 'bold' : 'normal'); p.setFontSize(z); return p.splitTextToSize(String(s), w); };
  if (HEL) p.addImage('data:image/png;base64,' + await b64('logo.png'), 'PNG', 15, 11.5, 49.4, 12);
  else { T('BUNKER', 15, 20, 18, 1); let x = 15 + p.getTextWidth('BUNKER') + 1.8; p.setFillColor(...OR); p.roundedRect(x, 13.2, 15.5, 8.8, 1.6, 1.6, 'F'); T('365', x + 7.75, 20, 17, 1, [11, 34, 136], {align: 'center'}); }
  T('Užsakymo lapas Nr. ' + o.nr, 195, 16.5, 10, 1, INK, {align: 'right'}); T(o.date, 195, 21.5, 9, 0, GR, {align: 'right'});
  const s = o.s, title = `${s.type} priedanga` + (s.dims ? `, ${s.size}` : '') + `, ${s.level} lygis`;
  T(title, 15, 34, 16, 1);
  // kontaktai
  let y = 42; const kv = (k, v, X, w) => { T(k, X, y, 8, 0, GR); const q = W(v || '–', w, 10, 1).slice(0, 2); T(q, X, y + 4.6, 10, 1); };
  kv('Klientas', o.name, 15, 42); kv('El. paštas', o.email, 60, 62); kv('Telefonas', o.phone, 125, 30); kv('Vietovė', o.place, 158, 37);
  // planas ir reikalavimai
  y = 57; const pl = s.dims && await planPng(s.size); let ph = 0;
  if (pl) { ph = Math.min(52, 86 * pl.r); const pw = ph / pl.r; p.setFillColor(...BR.soft); p.rect(15, y, 86, ph, 'F'); p.addImage(pl.d, 'JPEG', 15 + (86 - pw) / 2, y, pw, ph); }
  const X = pl ? 108 : 15, n = s.people, lvl = s.level;
  const rows = [['Žmonių', String(n)], ['Apsaugos trukmė', `iki ${s.lv.h} val.`], ...(s.dims ? [['Vidus', `${nf(s.dims[1])} × ${nf(s.dims[2])} × 2,3 m`], ['Plotas', `${nf(s.dims[1] * s.dims[2])} m², reikia ${nf(n * 1.5)} m²`]] : [['Plotas', `bent ${nf(n * 1.5)} m²`]]),
    ['Sprogimo apkrova', n > 150 && lvl === 'I' ? '200–300 kN/m²' : s.lv.q + ' kN/m²'], ['Atsparumas ugniai', 'REI ' + s.lv.rei], ['Sienos ir denginys', lvl === 'I' ? 'storesni, pagal skaičiavimą' : s.dims ? '300 mm gelžbetonio' : 'pagal projektą']];
  let yy = y + 4; rows.forEach(([a, b]) => { T(a, X, yy, 9, 0, GR); T(b, X + 38, yy, 9, 1); p.setDrawColor(213, 219, 236); p.setLineWidth(.2); p.line(X, yy + 2.1, 195, yy + 2.1); yy += 6.8; });
  y = Math.max(y + ph, yy) + 7;
  // įranga
  T('Įranga', 15, y, 12, 1); T('Pažymėta tai, ką pasirinko klientas', 32, y, 8.5, 0, GR); y += 3;
  p.setFillColor(...BR.soft); p.rect(15, y, 180, 6.4, 'F'); T('Pavadinimas', 23, y + 4.4, 8.5, 1); T('Kiekis', 112, y + 4.4, 8.5, 1); T(`${lvl} lygiui`, 148, y + 4.4, 8.5, 1); y += 6.4;
  s.eq.forEach(e => {
    p.setDrawColor(...INK); p.setLineWidth(.3); p.rect(16.5, y + 1.3, 3.2, 3.2); if (e.on) { p.setLineWidth(.7); p.setDrawColor(...BL); p.lines([[1, 1.1], [1.9, -2.5]], 16.9, y + 2.9); }
    const bad = e.need === 2 && !e.on; T(e.name, 23, y + 4.1, 9, e.on); T(e.amt || '', 112, y + 4.1, 8.5); T(bad ? 'Reikia, bet nepasirinkta' : TAG[e.need], 148, y + 4.1, 8.5, bad, bad ? [176, 62, 6] : GR);
    p.setDrawColor(213, 219, 236); p.setLineWidth(.2); y += 5.7; p.line(15, y, 195, y);
  });
  y += 6.5;
  const notes = [...s.warn, ...(o.note ? ['Kliento pastaba: ' + o.note] : [])];
  if (notes.length) { T('Aptarti pokalbio metu', 15, y, 11, 1); y += 5; for (const t of notes) { const q = W('– ' + t, 180, 8.8); if (y + q.length * 4.3 > 272) { p.addPage(); y = 22; } T(q, 15, y, 8.8); y += q.length * 4.3 + .8; } }
  const foot = 'Tai kliento užklausa, ne pasiūlymas ir ne sutartis. Kainą pateikiame atskirai. Lygiai ir reikalavimai – pagal STR 2.07.02 naujos redakcijos projektą, numatomą nuo 2027-05-01. Mobilioms priedangoms jis rekomendacinis.';
  const pg = p.getNumberOfPages(); p.setPage(pg); p.setDrawColor(...OR); p.setLineWidth(.8); p.line(15, 277, 195, 277); T(W(foot, 180, 7.6), 15, 281.5, 7.6, 0, GR); T('UAB „Helstomm Group“ · Dūmų g. 3, LT-11119 Vilnius · +370 686 15499 · ' + BR.mail, 15, 290.5, 7.6, 1);
  p.setProperties({title: BR.name + ' užsakymo lapas ' + o.nr}); return p.output('blob');
};
let blob, name, tsId;
if (TURNSTILE_KEY) { window.b365ts = () => { tsId = turnstile.render('#ts', {sitekey: TURNSTILE_KEY, language: 'lt'}); }; script('https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=b365ts').catch(() => {}); }
const save = async () => {
  const m = $('dlmsg'); m.textContent = '';
  try {
    const d = null;
    if (d) await d.save({filename: name, data: blob});
    else { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
  } catch { m.textContent = 'Failas neišsaugotas. Paspauskite dar kartą ir patvirtinkite atsisiuntimą.'; }
};
f.addEventListener('submit', async e => {
  e.preventDefault(); const b = $('go'); b.disabled = true; b.textContent = 'Ruošiame lapą…'; $('err').textContent = '';
  try {
    const t = new Date(), q = x => String(x).padStart(2, '0'), date = `${t.getFullYear()}-${q(t.getMonth() + 1)}-${q(t.getDate())}`;
    const nr = `${BR.pre}${date.slice(2).replaceAll('-', '')}-${q(t.getHours())}${q(t.getMinutes())}${q(t.getSeconds())}`;
    const s = state(), o = {nr, date, s, name: $('who').value.trim(), email: $('mail').value.trim(), phone: $('tel').value.trim(), www: $('www').value, place: $('place').value.trim(), note: $('msg').value.trim()};
    blob = await makePdf(o); name = `${BR.file}-uzsakymo-lapas-${nr}.pdf`;
    let sent = false, mailed = false;
    if (SEND_URL) { const d = new FormData(); d.append('data', JSON.stringify(o)); d.append('pdf', blob, name); if (tsId !== undefined) d.append('turnstile', turnstile.getResponse(tsId) || ''); const r = await fetch(SEND_URL, {method: 'POST', body: d}); if (tsId !== undefined) turnstile.reset(tsId); if (!r.ok) throw Error('send'); sent = true; mailed = (await r.json()).client; }
    $('dnr').textContent = nr; $('dsent').textContent = sent ? mailed ? `Gavome Jūsų užklausą. Tą patį lapą išsiuntėme adresu ${o.email}. Susisieksime ir aptarsime kainą.` : 'Gavome Jūsų užklausą. Laiško Jums išsiųsti nepavyko, todėl lapą atsisiųskite čia. Susisieksime ir aptarsime kainą.' : 'Tai svetainės peržiūros versija: lapas parengtas, bet įmonei dar neišsiųstas. Siuntimą prijungs IT.';
    f.hidden = true; done.hidden = false; done.focus();
  } catch (x) { console.error(x); $('err').textContent = 'Lapo parengti ar išsiųsti nepavyko. Bandykite dar kartą arba skambinkite +370 686 15499.'; }
  b.disabled = false; b.textContent = 'Siųsti užklausą';
});
$('dl').addEventListener('click', save);
$('back').addEventListener('click', () => { done.hidden = true; f.hidden = false; });
draw(); window.B365 = {makePdf, state};
}
