#!/usr/bin/env node
// oyun/hikaye.js grafiğini denetler.
//  HATA : olmayan hedef, bilinmeyen tür, eksik/geçersiz alan, ulaşılamayan son
//  uyarı: ulaşılamayan düğüm, yarışma alt sınırı (3 seçim, 3 son)
//  Ayrıca henüz gelmemiş videoları listeler (hata sayılmaz).
// Kullanım: node araclar/zincir-kontrol.js
const fs = require('fs'), path = require('path');
const oyun = path.join(__dirname, '..', 'oyun');
global.window = {};
require(path.join(oyun, 'hikaye.js'));
const H = window.HIKAYE, d = H.dugumler;
let hata = 0, uyari = 0;
const HATA = m => { console.log(`HATA  ${m}`); hata++; };
const UYARI = m => { console.log(`uyarı ${m}`); uyari++; };
const hedefler = n => n.tur === 'klip' ? [n.sonraki] : n.tur === 'secim' ? (n.secenekler || []).map(s => s.hedef) : [];

if (!d[H.baslangic]) HATA(`baslangic: ${H.baslangic} düğümü yok`);
for (const [id, n] of Object.entries(d)) {
  if (!['klip', 'secim', 'son'].includes(n.tur)) HATA(`${id}: bilinmeyen tür "${n.tur}"`);
  if (n.tur !== 'son' && !(n.sure > 0)) HATA(`${id}: sure yok`);
  if (n.tur === 'klip' && !n.video) HATA(`${id}: video yolu yok`);
  if (n.tur === 'secim' && !n.secenekler?.[n.varsayilan]) HATA(`${id}: varsayilan geçerli bir seçenek değil`);
  for (const x of hedefler(n)) if (!d[x]) HATA(`${id} → ${x}: düğüm yok`);
}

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

const videolar = [...new Set(Object.values(d).flatMap(n => [n.video, n.bekleme]).filter(Boolean))];
const eksik = videolar.filter(v => !fs.existsSync(path.join(oyun, v)));
console.log(`video: ${videolar.length - eksik.length}/${videolar.length} hazır${eksik.length ? `, bekleyen: ${eksik.join(', ')}` : ''}`);
console.log(`${hata} hata, ${uyari} uyarı`);
process.exit(hata ? 1 : 0);
