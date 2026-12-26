// Dilucu sunucusu (Cloudflare Workers). Bütün odalar tek bir Durable Object'in belleğinde yaşar.
import Oyun from './public/oyun.js';
import { DurableObject } from 'cloudflare:workers';
const HARF = 'ABCDEFGHKLMNPRSTUVYZ';
const json = (kod, v) => Response.json(v, { status: kod });

export class Salon extends DurableObject {
  odalar = new Map(); // kod -> { oda, baglar: Map(gizli -> { ws, son }), son, bekle }
  saat = null;

  odaAc() {
    let kod; do kod = Array.from(crypto.getRandomValues(new Uint32Array(4)), n => HARF[n % HARF.length]).join(''); while (this.odalar.has(kod));
    const k = { baglar: new Map(), son: Date.now(), bekle: false };
    k.oda = new Oyun.Oda(kod, () => { if (k.bekle) return; k.bekle = true; queueMicrotask(() => { k.bekle = false; for (const [g, b] of k.baglar) this.yaz(k, g, b.ws); }); });
    this.odalar.set(kod, k); this.saat ??= setInterval(() => this.supur(), 20e3); return k;
  }
  yaz(k, g, ws) { try { ws.send(JSON.stringify(k.oda.gorunum(g))); } catch {} }
  supur() { // sessiz bağlantıları ve boş odaları temizle
    const an = Date.now();
    for (const [kod, k] of this.odalar) {
      for (const [g, b] of k.baglar) if (an - b.son > 90e3) { try { b.ws.close(4000, 'sessiz'); } catch {} this.koptu(k, g, b.ws); }
      if (k.baglar.size) k.son = an; else if (an - k.son > 20 * 60e3) { k.oda.temizle(); this.odalar.delete(kod); }
    }
    if (!this.odalar.size) { clearInterval(this.saat); this.saat = null; }
  }
  koptu(k, g, ws) {
    if (k.baglar.get(g)?.ws !== ws) return; k.baglar.delete(g);
    setTimeout(() => { // lobide davet gönderirken WhatsApp'a geçenleri hemen atma
      const o = k.oda.bulOyuncu(g); if (!o || k.baglar.has(g)) return;
      k.oda.baglanti(o, false);
      if (k.oda.evre === 'lobi') setTimeout(() => { if (!k.baglar.has(g) && k.oda.evre === 'lobi' && k.oda.bulOyuncu(g)) k.oda.cikar(o); }, 150e3);
    }, 15e3);
  }
  async fetch(req) {
    const u = new URL(req.url);
    if (u.pathname === '/akis') {
      if (req.headers.get('Upgrade') !== 'websocket') return json(426, { hata: 'WebSocket gerekli' });
      const [istemci, ws] = Object.values(new WebSocketPair()); ws.accept();
      const k = this.odalar.get(u.searchParams.get('kod')), g = u.searchParams.get('g'), o = k?.oda.bulOyuncu(g);
      if (!o) ws.close(4404, 'oda yok');
      else {
        const bag = { ws, son: Date.now() }, eski = k.baglar.get(g); k.baglar.set(g, bag);
        if (eski) try { eski.ws.close(4001, 'yenilendi'); } catch {}
        ws.addEventListener('message', () => { bag.son = Date.now(); try { ws.send('p'); } catch {} });
        ws.addEventListener('close', () => this.koptu(k, g, ws)); ws.addEventListener('error', () => this.koptu(k, g, ws));
        k.oda.baglanti(o, true); this.yaz(k, g, ws);
      }
      return new Response(null, { status: 101, webSocket: istemci });
    }
    if (u.pathname !== '/api' || req.method !== 'POST') return json(404, { hata: 'Bulunamadı' });
    let v; try { const s = await req.text(); if (s.length > 4000) throw 0; v = JSON.parse(s); if (!v || typeof v !== 'object') throw 0; } catch { return json(400, { hata: 'Geçersiz istek' }); }
    if (v.eylem === 'kur' || v.eylem === 'katil') {
      if (v.eylem === 'kur' && this.odalar.size >= 200) return json(503, { hata: 'Sunucu dolu, biraz sonra dene' });
      const k = v.eylem === 'kur' ? this.odaAc() : this.odalar.get(String(v.kod || '').toUpperCase());
      if (!k) return json(404, { hata: 'Bu kodla açık bir oda yok' });
      const g = crypto.randomUUID(), o = k.oda.ekle(g, v.ad);
      return o ? json(200, { kod: k.oda.kod, g }) : json(409, { hata: 'Oda dolu (en fazla 8 kişi)' });
    }
    const k = this.odalar.get(v.kod), o = k?.oda.bulOyuncu(v.g);
    if (!o) return json(404, { hata: 'Oda kapanmış' });
    const d = k.oda; let sonuc = null;
    if (v.eylem === 'durum') { // WebSocket'i engelleyen ağlar için yedek yol: istemci durumu düzenli sorar
      const b = k.baglar.get(v.g);
      if (b?.yedek) b.son = Date.now();
      else { k.baglar.set(v.g, { ws: { send() {}, close() {} }, yedek: true, son: Date.now() }); if (b) try { b.ws.close(4001, 'yenilendi'); } catch {} }
      d.baglanti(o, true); return json(200, d.gorunum(v.g));
    }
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
}
export default {
  fetch(req, env) {
    const p = new URL(req.url).pathname;
    if (p === '/api' || p === '/akis') return env.SALON.get(env.SALON.idFromName('salon')).fetch(req);
    return new Response('Bulunamadı', { status: 404 });
  }
};
