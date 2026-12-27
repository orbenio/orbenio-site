// Kitap sifreli durur; anahtar baglantinin # sonrasindadir ve sunucuya gitmez.
(async () => {
  const kapat = () => { document.getElementById('kapali').hidden = false; }, m = location.hash.match(/^#([a-z2-9]{10})(?:\/|$)/);
  addEventListener('hashchange', () => { const q = location.hash.match(/^#([a-z2-9]{10})(?:\/|$)/); if (q && (!m || q[1] !== m[1])) location.reload(); });
  if (!m || !window.crypto?.subtle) return kapat();
  try {
    const e = new TextEncoder(), s = crypto.subtle, p = await s.importKey('raw', e.encode(m[1]), 'PBKDF2', false, ['deriveKey']);
    const a = await s.deriveKey({name: 'PBKDF2', hash: 'SHA-256', salt: e.encode('orbenio-kitap-1'), iterations: 600000}, p, {name: 'AES-GCM', length: 256}, false, ['decrypt']);
    const al = async n => { const r = await fetch('k/' + n + '.bin'); if (!r.ok) throw n; const b = await r.arrayBuffer(); return s.decrypt({name: 'AES-GCM', iv: b.slice(0, 12)}, a, b.slice(12)); };
    const kod = await al('kitap'), c = new Map();
    const ver = n => { let x = c.get(n); if (!x) { x = al(n).then(b => URL.createObjectURL(new Blob([b], {type: 'image/webp'}))); x.catch(() => c.delete(n)); c.set(n, x); } return x; };
    window.Kasa = {kok: '#' + m[1], ver};
    ver('kucuk').then(u => document.documentElement.style.setProperty('--kucuk', `url(${u})`), () => {});
    const j = document.createElement('script'); j.src = URL.createObjectURL(new Blob([kod], {type: 'text/javascript'})); document.body.append(j);
  } catch { kapat(); }
})();
