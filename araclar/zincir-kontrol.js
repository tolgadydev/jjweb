#!/usr/bin/env node
// oyun/hikaye.js grafiğinde kare zincirini denetler:
//  - her "sonraki" / "hedef" düğümü var mı
//  - bir düğümün giriş karesi, önceki düğümün çıkış karesiyle aynı mı
//    (sonu "B" ile biten giriş kareleri, örn. F21B, bilinçli açı kesmesidir ve uyarı verilmez)
//  - ulaşılamayan düğüm var mı
// Kullanım: node araclar/zincir-kontrol.js
const path = require('path');
global.window = {};
require(path.join(__dirname, '..', 'oyun', 'hikaye.js'));
const H = window.HIKAYE, d = H.dugumler;
let hata = 0, uyari = 0;
const ulasilan = new Set([H.baslangic]);
for (const [id, n] of Object.entries(d)) {
  const hedefler = n.tur === 'klip' ? [n.sonraki] : n.tur === 'secim' ? n.secenekler.map(s => s.hedef) : [];
  const cikis = n.tur === 'klip' ? n.cikis : n.kare;
  for (const x of hedefler) {
    ulasilan.add(x);
    const m = d[x];
    if (!m) { console.log(`HATA  ${id} → ${x}: düğüm yok`); hata++; continue; }
    const giris = m.tur === 'klip' ? m.giris : m.tur === 'secim' ? m.kare : null;
    if (!giris) continue;
    if (giris === cikis) console.log(`ok    ${id} [${cikis}] → ${x}`);
    else if (/B$/.test(giris)) { console.log(`kesme ${id} [${cikis}] → ${x} [${giris}] (açı kesmesi, durum eşleşmesini elle kontrol et)`); uyari++; }
    else { console.log(`HATA  ${id} [${cikis}] → ${x} [${giris}]: kareler farklı`); hata++; }
  }
}
for (const id of Object.keys(d)) if (!ulasilan.has(id)) { console.log(`uyarı ${id}: hiçbir yerden ulaşılamıyor`); uyari++; }
console.log(`\n${hata} hata, ${uyari} uyarı`);
process.exit(hata ? 1 : 0);
