#!/usr/bin/env node
// Sahne dosyasındaki ```veo Kxx bloklarını, karakterler/ekip.md içindeki DNA bloklarıyla
// BİREBİR doldurur ve prompts/Kxx.txt olarak yazar. Bilinmeyen {{AD}} varsa hata verir.
// Kullanım: node araclar/prompt-kur.js sahneler/Sxx-sahne.md
const fs = require('fs'), path = require('path');
const kok = path.join(__dirname, '..');
const sahne = process.argv[2];
if (!sahne) { console.error('Kullanım: node araclar/prompt-kur.js <sahne.md>'); process.exit(1); }

const ekip = fs.readFileSync(path.join(kok, 'karakterler', 'ekip.md'), 'utf8').replace(/\r\n/g, '\n');
const dna = {};
for (const m of ekip.matchAll(/```\n([\s\S]*?)\n```/g)) {
  const k = m[1].match(/^([A-Z]+)/);
  if (k) dna[k[1]] = m[1].trim();
}

const md = fs.readFileSync(path.resolve(sahne), 'utf8').replace(/\r\n/g, '\n');
const bloklar = [...md.matchAll(/```veo ([\w-]+)\n([\s\S]*?)\n```/g)];
if (!bloklar.length) { console.error('Sahnede ```veo bloğu yok.'); process.exit(1); }

const cikis = path.join(kok, 'prompts');
fs.mkdirSync(cikis, { recursive: true });
let hata = 0;
for (const [, id, govde] of bloklar) {
  const metin = govde.replace(/\{\{(\w+)\}\}/g, (_, ad) => {
    if (!dna[ad]) { console.error(`${id}: bilinmeyen blok {{${ad}}}. Mevcut: ${Object.keys(dna).join(', ')}`); hata++; return `{{${ad}}}`; }
    return dna[ad];
  });
  fs.writeFileSync(path.join(cikis, `${id}.txt`), metin + '\n');
  console.log(`prompts/${id}.txt  (${metin.length} karakter)`);
}
process.exit(hata ? 2 : 0);
