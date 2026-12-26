// Dilucu sunucusu. Ek paket gerekmez: node server.js
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const { Oda } = require('./oyun.js');
const PORT = process.env.PORT || 3000;
const oku = f => fs.readFileSync(path.join(__dirname, f));
const ek = '<link rel="manifest" href="/manifest.webmanifest"><link rel="icon" href="/ikon.png"><link rel="apple-touch-icon" href="/ikon.png"><meta name="theme-color" content="#ffd23f"><script>window.SUNUCU=true</script></head>';
const DOSYA = {
  '/': ['text/html; charset=utf-8', oku('index.html').toString().replace('</head>', () => ek)],
  '/oyun.js': ['text/javascript; charset=utf-8', oku('oyun.js')],
  '/ikon.png': ['image/png', oku('ikon.png')],
  '/manifest.webmanifest': ['application/manifest+json', JSON.stringify({ name: 'Dilucu', short_name: 'Dilucu', lang: 'tr', start_url: '/', display: 'standalone', orientation: 'portrait', background_color: '#ffd23f', theme_color: '#ffd23f', icons: [{ src: '/ikon.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: '/ikon.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] })]
};
const odalar = new Map(); // kod -> { oda, akis: Map(gizli -> res), son }
const HARF = 'ABCDEFGHKLMNPRSTUVYZ';
function odaAc() {
  let kod; do kod = Array.from({ length: 4 }, () => HARF[crypto.randomInt(HARF.length)]).join(''); while (odalar.has(kod));
  const k = { akis: new Map(), son: Date.now(), bekle: false };
  k.oda = new Oda(kod, () => { if (k.bekle) return; k.bekle = true; setImmediate(() => { k.bekle = false; for (const [g, r] of k.akis) yaz(k, g, r); }); });
  odalar.set(kod, k); return k;
}
const yaz = (k, g, r) => r.write('data: ' + JSON.stringify(k.oda.gorunum(g)) + '\n\n');
setInterval(() => { // bağlantıyı canlı tut, boş odaları sil
  for (const [kod, k] of odalar) {
    if (k.akis.size) { k.son = Date.now(); for (const r of k.akis.values()) r.write(': \n\n'); }
    else if (Date.now() - k.son > 20 * 60e3) { k.oda.temizle(); odalar.delete(kod); }
  }
}, 20e3).unref();
function govde(req) {
  return new Promise((ok, hata) => { let s = ''; req.setEncoding('utf8'); req.on('data', d => { s += d; if (s.length > 4000) { hata(new Error('uzun')); req.destroy(); } }); req.on('end', () => { try { const v = JSON.parse(s); v && typeof v === 'object' ? ok(v) : hata(new Error('biçim')); } catch (e) { hata(e); } }); req.on('error', hata); });
}
const sunucu = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  const json = (kod, v) => { res.writeHead(kod, { 'content-type': 'application/json' }); res.end(JSON.stringify(v)); };
  if (req.method === 'GET' && Object.hasOwn(DOSYA, u.pathname)) { const [t, b] = DOSYA[u.pathname]; res.writeHead(200, { 'content-type': t, 'cache-control': 'no-cache' }); return res.end(b); }
  if (req.method === 'GET' && u.pathname === '/akis') {
    const k = odalar.get(u.searchParams.get('kod')), g = u.searchParams.get('g'), o = k && k.oda.bulOyuncu(g);
    if (!o) { res.writeHead(204); return res.end(); }
    res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache, no-transform', 'x-accel-buffering': 'no' });
    const eski = k.akis.get(g); k.akis.set(g, res); if (eski) eski.end();
    k.oda.baglanti(o, true); yaz(k, g, res);
    req.on('close', () => {
      if (k.akis.get(g) !== res) return; k.akis.delete(g);
      setTimeout(() => { if (!k.akis.has(g) && k.oda.oyuncular.includes(o)) k.oda.evre === 'lobi' ? k.oda.cikar(o) : k.oda.baglanti(o, false); }, 15e3);
    });
    return;
  }
  if (req.method === 'POST' && u.pathname === '/api') {
    let v; try { v = await govde(req); } catch { return json(400, { hata: 'Geçersiz istek' }); }
    if (v.eylem === 'kur' || v.eylem === 'katil') {
      if (v.eylem === 'kur' && odalar.size >= 500) return json(503, { hata: 'Sunucu dolu, biraz sonra dene' });
      const k = v.eylem === 'kur' ? odaAc() : odalar.get(String(v.kod || '').toUpperCase());
      if (!k) return json(404, { hata: 'Bu kodla açık bir oda yok' });
      const g = crypto.randomUUID(), o = k.oda.ekle(g, v.ad);
      return o ? json(200, { kod: k.oda.kod, g }) : json(409, { hata: 'Oda dolu (en fazla 8 kişi)' });
    }
    const k = odalar.get(v.kod), o = k && k.oda.bulOyuncu(v.g);
    if (!o) return json(404, { hata: 'Oda kapanmış' });
    const d = k.oda; let sonuc = null;
    if (v.eylem === 'cevap') sonuc = d.cevap(o, v.metin);
    else if (v.eylem === 'ipucu') sonuc = d.ipucu(o);
    else if (v.eylem === 'ayar') d.ayarla(o, v);
    else if (v.eylem === 'basla') d.basla(o);
    else if (v.eylem === 'oyla') d.oyla(o, String(v.anahtar));
    else if (v.eylem === 'hazir') d.hazirOl(o);
    else if (v.eylem === 'yeniden') d.yeniden(o);
    else if (v.eylem === 'cik') d.cikar(o);
    return json(200, { sonuc });
  }
  res.writeHead(404); res.end('Bulunamadı');
});
sunucu.listen(PORT, () => console.log('Dilucu hazır: http://localhost:' + PORT));
