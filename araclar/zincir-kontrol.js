#!/usr/bin/env node
// oyun/hikaye.js grafiğini denetler:
//  1) kare zinciri: her "sonraki"/"hedef" düğümü var mı; bir düğümün giriş karesi,
//     önceki düğümün çıkış karesiyle aynı mı
//     (sonu "B" ile biten giriş kareleri, örn. F21B, bilinçli açı kesmesidir ve uyarı verilmez)
//  2) seçim kuralları: 1..6 şık, etki/kosul kaynak adları geçerli, sure/varsayılan tutarlı
//  3) sonlar: sonNo 1..sonSayisi, tekrar yok, kaç son yazıldığı
//  4) durum: kaynak adları geçerli mi
//  5) ulaşılamayan düğüm var mı
// Kullanım: node araclar/zincir-kontrol.js   (hata > 0 ise çıkış 1; uyarı normaldir —
// örn. henüz repoya eklenmemiş videolar uyarı verir, hata vermez)
const path = require('path');
global.window = {};
require(path.join(__dirname, '..', 'oyun', 'hikaye.js'));
const H = window.HIKAYE, d = H.dugumler || {};
let hata = 0, uyari = 0;
const hataYaz = m => { console.log(`HATA  ${m}`); hata++; };
const uyariYaz = m => { console.log(`uyarı ${m}`); uyari++; };

const KAYNAK = ['enerji', 'oksijen', 'zaman', 'parca'];
const MAX_SECENEK = 6;
const SON_SAYISI = H.sonSayisi || 5;

// (4) durum alanları
for (const [k, v] of Object.entries(H.durum || {}))
  if (!KAYNAK.includes(k)) hataYaz(`durum.${k}: bilinmeyen kaynak (geçerli: ${KAYNAK.join(', ')})`);
  else if (typeof v !== 'number') hataYaz(`durum.${k}: sayı olmalı`);
KAYNAK.forEach(k => { if (!(k in (H.durum || {}))) uyariYaz(`durum.${k} tanımlı değil (oynatıcı varsayılanla oynar)`); });

// seçeneklerin etki/kosul/metin/hedef denetimi
function secenekKontrol(n, id) {
  (n.secenekler || []).forEach((s, i) => {
    for (const [k, v] of Object.entries(s.etki || {})) {
      if (!KAYNAK.includes(k)) hataYaz(`${id} şık ${i + 1}: etki.${k} bilinmeyen kaynak`);
      else if (typeof v !== 'number') hataYaz(`${id} şık ${i + 1}: etki.${k} sayı olmalı`);
    }
    for (const [k, v] of Object.entries(s.kosul || {})) {
      if (!KAYNAK.includes(k)) hataYaz(`${id} şık ${i + 1}: kosul.${k} bilinmeyen kaynak`);
      else if (typeof v !== 'number' || v < 0) hataYaz(`${id} şık ${i + 1}: kosul.${k} geçersiz`);
    }
    if (!s.metin) hataYaz(`${id} şık ${i + 1}: metin yok`);
    if (!s.hedef) hataYaz(`${id} şık ${i + 1}: hedef yok`);
  });
}

// (1)-(3) düğüm denetimi + kare zinciri
const ulasilan = new Set([H.baslangic]);
for (const [id, n] of Object.entries(d)) {
  if (n.tur === 'klip') {
    if (!n.sonraki) hataYaz(`${id}: klip düğümünün "sonraki" alanı yok`);
    if (!n.video) uyariYaz(`${id}: video henüz yok (repoya eklenecek: oyun/videolar/)`);
  } else if (n.tur === 'secim') {
    const adet = (n.secenekler || []).length;
    if (!adet) hataYaz(`${id}: secim düğümünün secenekleri yok`);
    if (adet > MAX_SECENEK) hataYaz(`${id}: ${adet} şık var — en fazla ${MAX_SECENEK} olabilir`);
    if (n.sure != null && (typeof n.sure !== 'number' || n.sure <= 0)) hataYaz(`${id}: sure pozitif sayı olmalı`);
    if (n.varsayilan != null && (n.varsayilan < 0 || n.varsayilan >= adet)) hataYaz(`${id}: varsayilan geçersiz şık indeksi`);
    secenekKontrol(n, id);
  } else if (n.tur === 'son') {
    if (typeof n.sonNo !== 'number' || n.sonNo < 1 || n.sonNo > SON_SAYISI)
      uyariYaz(`${id}: sonNo 1..${SON_SAYISI} aralığında değil`);
    if (!n.baslik || !n.metin) uyariYaz(`${id}: son düğümünde baslik/metin eksik`);
    if (!n.video) uyariYaz(`${id}: son videosu henüz yok`);
  } else {
    hataYaz(`${id}: bilinmeyen tur "${n.tur}" (klip | secim | son)`);
  }

  const hedefler = n.tur === 'klip' ? [n.sonraki]
    : n.tur === 'secim' ? (n.secenekler || []).map(s => s.hedef).filter(Boolean) : [];
  const cikis = n.tur === 'klip' ? n.cikis : n.kare;
  for (const x of hedefler) {
    ulasilan.add(x);
    const m = d[x];
    if (!m) { hataYaz(`${id} → ${x}: düğüm yok`); continue; }
    const giris = m.tur === 'klip' ? m.giris : m.tur === 'secim' ? m.kare : null;
    if (!giris || cikis == null) continue;
    if (giris === cikis) console.log(`ok    ${id} [${cikis}] → ${x}`);
    else if (/B$/.test(giris)) { console.log(`kesme ${id} [${cikis}] → ${x} [${giris}] (açı kesmesi, durum eşleşmesini elle kontrol et)`); uyari++; }
    else hataYaz(`${id} [${cikis}] → ${x} [${giris}]: kareler farklı`);
  }
}

// (3) sonNo tekilliği + planla karşılaştırma
const noAdet = {};
for (const n of Object.values(d)) if (n.tur === 'son' && n.sonNo != null) noAdet[n.sonNo] = (noAdet[n.sonNo] || 0) + 1;
for (const [no, a] of Object.entries(noAdet)) if (a > 1) hataYaz(`sonNo ${no} ${a} kez kullanılmış`);
const yazilanSon = Object.values(noAdet).reduce((a, b) => a + b, 0);
if (yazilanSon && yazilanSon < SON_SAYISI) uyariYaz(`${yazilanSon}/${SON_SAYISI} son yazılmış (plan: ${SON_SAYISI})`);

// (5) ulaşılamayanlar
for (const id of Object.keys(d)) if (!ulasilan.has(id)) uyariYaz(`${id}: hiçbir yerden ulaşılamıyor`);

console.log(`\n${hata} hata, ${uyari} uyarı`);
process.exit(hata ? 1 : 0);
