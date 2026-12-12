#!/usr/bin/env node
// oyun/hikaye.js grafiğini denetler.
//  HATA : olmayan hedef/başlangıç, bilinmeyen tür, eksik/geçersiz alan, 6'dan çok şık,
//         bilinmeyen etki/kosul kaynağı, tekrarlanan sonNo, sonSayisi üst sınırının aşılması,
//         ulaşılamayan son, geçersiz ses alanı (seviye 0-1, efekt anı sahne süresinin içinde)
//  uyarı: ulaşılamayan düğüm, yarışma alt sınırı (3 seçim, 3 son)
//  Ayrıca henüz gelmemiş video ve sesleri listeler (hata sayılmaz) ve son doluluk bilgisini verir:
//  sonSayisi bir ÜST SINIRdir; hepsi yazılmamış olabilir (boş kalabilir).
// Kullanım: node araclar/zincir-kontrol.js
const fs = require('fs'), path = require('path');
const oyun = path.join(__dirname, '..', 'oyun');
global.window = {};
require(path.join(oyun, 'hikaye.js'));
const H = window.HIKAYE, d = H.dugumler;
let hata = 0, uyari = 0;
const HATA = m => { console.log(`HATA  ${m}`); hata++; };
const UYARI = m => { console.log(`uyarı ${m}`); uyari++; };
const hedefler = n => n.tur === 'klip' ? [n.sonraki] : n.tur === 'secim' ? (n.secenekler || []).filter(s => !s.kilit).map(s => s.hedef) : n.tur === 'sans' ? (n.sans || []).map(s => s.hedef) : [];
const KAYNAK = ['enerji', 'oksijen', 'zaman', 'parca'];
const MAX_SECENEK = 6;                  // şıklar genelde 3; en fazla 6
const SON_SINIRI = H.sonSayisi || 5;    // sonların üst sınırı

if (!d[H.baslangic]) HATA(`baslangic: ${H.baslangic} düğümü yok`);
for (const [k, v] of Object.entries(H.durum || {})) {
  if (!KAYNAK.includes(k)) HATA(`durum.${k}: bilinmeyen kaynak (geçerli: ${KAYNAK.join(', ')})`);
  else if (typeof v !== 'number') HATA(`durum.${k}: sayı olmalı`);
}
const sesler = new Set();
const sesKontrol = (yer, s) => {
  const { ses, seviye = 0.5 } = typeof s === 'string' ? { ses: s } : s || {};
  if (typeof ses !== 'string' || !ses) HATA(`${yer}: ses yolu yok`); else sesler.add(ses);
  if (!(typeof seviye === 'number' && seviye >= 0 && seviye <= 1)) HATA(`${yer}: seviye 0 ile 1 arasında olmalı`);
};
if (H.secimSesi) sesKontrol('secimSesi', H.secimSesi);
for (const [id, n] of Object.entries(d)) {
  if (n.muzik) sesKontrol(`${id} muzik`, n.muzik);
  if (n.efektler && n.tur !== 'klip') HATA(`${id}: efektler yalnız klipte çalışır`);
  (n.efektler || []).forEach((e, i) => {
    sesKontrol(`${id} efekt ${i + 1}`, e);
    if (!(e.an >= 0 && e.an < n.sure)) HATA(`${id} efekt ${i + 1}: an 0 ile ${n.sure} arasında olmalı`);
  });
  if (n.videoSesi !== undefined && !(n.videoSesi >= 0 && n.videoSesi <= 1)) HATA(`${id}: videoSesi 0 ile 1 arasında olmalı`);
  if (!['klip', 'secim', 'son', 'sans'].includes(n.tur)) HATA(`${id}: bilinmeyen tür "${n.tur}"`);
  if (n.tur !== 'son' && n.tur !== 'sans' && !(n.sure > 0)) HATA(`${id}: sure yok`);
  if (n.tur === 'klip' && !n.video) HATA(`${id}: video yolu yok`);
  if (n.tur === 'secim') {
    if (n.secenekler?.[n.varsayilan] === undefined) HATA(`${id}: varsayilan geçerli bir seçenek değil`);
    if (n.secenekler?.[n.varsayilan]?.kilit) HATA(`${id}: varsayilan şık kilitli`);
    if ((n.secenekler || []).length > MAX_SECENEK) HATA(`${id}: ${(n.secenekler || []).length} şık var — en fazla ${MAX_SECENEK} olabilir`);
    (n.secenekler || []).forEach((s, i) => {
      if (!s.metin) HATA(`${id} şık ${i + 1}: metin yok`);
      if (s.kilit) UYARI(`${id} şık ${i + 1} (${s.metin}): kilitli, "${s.kilit}"`);
      for (const [k, v] of Object.entries(s.etki || {})) {
        if (!KAYNAK.includes(k)) HATA(`${id} şık ${i + 1}: etki.${k} bilinmeyen kaynak`);
        else if (typeof v !== 'number') HATA(`${id} şık ${i + 1}: etki.${k} sayı olmalı`);
      }
      for (const [k, v] of Object.entries(s.kosul || {})) {
        if (!KAYNAK.includes(k)) HATA(`${id} şık ${i + 1}: kosul.${k} bilinmeyen kaynak`);
        else if (typeof v !== 'number' || v < 0) HATA(`${id} şık ${i + 1}: kosul.${k} geçersiz`);
      }
    });
  }
  if (n.tur === 'sans') {
    if (!(n.sans || []).length) HATA(`${id}: sans listesi boş`);
    const toplam = (n.sans || []).reduce((a, s) => a + (s.o || 0), 0);
    if (Math.round(toplam) !== 100) UYARI(`${id}: sans olasilik toplami ${toplam} — 100 olmali`);
    (n.sans || []).forEach((s, i) => { if (!s.hedef) HATA(`${id} sans ${i + 1}: hedef yok`); });
  }
  if (n.tur === 'son' && n.sonNo != null && (n.sonNo < 1 || n.sonNo > SON_SINIRI))
    UYARI(`${id}: sonNo 1..${SON_SINIRI} aralığında değil`);
  for (const x of hedefler(n)) if (!d[x]) HATA(`${id} → ${x}: düğüm yok`);
}
const noAdet = {};
for (const n of Object.values(d)) if (n.tur === 'son' && n.sonNo != null) noAdet[n.sonNo] = (noAdet[n.sonNo] || 0) + 1;
for (const [no, a] of Object.entries(noAdet)) if (a > 1) HATA(`sonNo ${no} ${a} kez kullanılmış`);

const ulasilan = new Set(), sira = [H.baslangic];
while (sira.length) {
  const id = sira.pop();
  if (!d[id] || ulasilan.has(id)) continue;
  ulasilan.add(id);
  sira.push(...hedefler(d[id]));
}
for (const id of Object.keys(d)) if (!ulasilan.has(id)) (d[id].tur === 'son' ? HATA : UYARI)(`${id}: başlangıçtan ulaşılamıyor`);

const say = tur => [...ulasilan].filter(id => d[id].tur === tur).length;
for (const [tur, ad] of [['secim', 'seçim'], ['son', 'son']])
  if (say(tur) < 3) UYARI(`${say(tur)} ${ad} var, yarışma listesi en az 3 istiyor (docs/yarisma.md)`);
const sonAdedi = say('son');
if (sonAdedi > SON_SINIRI) HATA(`${sonAdedi} son var — üst sınır ${SON_SINIRI} (hikaye.js sonSayisi)`);
else console.log(`son: ${sonAdedi} yazılı, üst sınır ${SON_SINIRI} (hepsi yazılmamış olabilir)`);

const videolar = [...new Set(Object.values(d).flatMap(n => [n.video, n.bekleme]).filter(Boolean))];
const eksik = videolar.filter(v => !fs.existsSync(path.join(oyun, v)));
console.log(`video: ${videolar.length - eksik.length}/${videolar.length} hazır${eksik.length ? `, bekleyen: ${eksik.join(', ')}` : ''}`);
const eksikSes = [...sesler].filter(s => !fs.existsSync(path.join(oyun, s)));
if (sesler.size) console.log(`ses: ${sesler.size - eksikSes.length}/${sesler.size} hazır${eksikSes.length ? `, bekleyen: ${eksikSes.join(', ')}` : ''}`);
console.log(`${hata} hata, ${uyari} uyarı`);
process.exit(hata ? 1 : 0);
