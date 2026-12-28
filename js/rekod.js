/* ARKIB 00:04 — rekod jawapan murid (dimuatkan oleh kedua-dua permainan).
   Menyimpan: nama, kelas, misi, permainan, markah, masa dan setiap jawapan murid.
   Hantar ke Google Sheet guru melalui ARKIB_CONFIG.API_URL; jika gagal, disimpan dan dicuba semula. */
(function () {
  var C = window.ARKIB_CONFIG || {}, K_PLAYER = 'arkib0004.player', K_ALL = 'arkib0004.rekod', K_Q = 'arkib0004.queue';
  var q = new URLSearchParams(location.search);
  function jget(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || ''); return v == null ? d : v; } catch (e) { return d; } }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  var st = { id: '', t0: 0, logs: [], sent: false };
  function player() {
    var p = jget(K_PLAYER, {});
    return { nama: String(q.get('nama') || p.nama || '').trim(), kelas: String(q.get('kelas') || p.kelas || '').trim(), sekolah: String(p.sekolah || '').trim(), akaun: String(p.akaun || '').trim() };
  }
  function mula() { st = { id: uid(), t0: Date.now(), logs: [], sent: false }; }
  function log(x) { if (!st.id) mula(); x.at = Date.now(); st.logs.push(x); }
  function inQueue(id) { return jget(K_Q, []).some(function (r) { return r.id === id; }); }
  function enqueue(rec) { if (inQueue(rec.id)) return; var a = jget(K_Q, []); a.push(rec); jset(K_Q, a.slice(-200)); }
  function unqueue(id) { jset(K_Q, jget(K_Q, []).filter(function (r) { return r.id !== id; })); }
  function send(rec) {
    if (!C.API_URL || typeof fetch !== 'function') return;
    try {
      fetch(C.API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(rec), keepalive: true })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (!j || !j.ok) throw new Error('gagal'); unqueue(rec.id); })
        .catch(function () { enqueue(rec); });
    } catch (e) { enqueue(rec); }
  }
  function hantar(r) {
    if (!st.id) mula();
    if (st.sent) return; st.sent = true;
    var p = player();
    var rec = {
      jenis: 'rekod', id: st.id, tarikh: new Date().toISOString(), akaun: p.akaun.slice(0, 80), sekolah: p.sekolah.slice(0, 80),
      nama: String(r.nama || p.nama || 'Tanpa nama').slice(0, 60), kelas: p.kelas.slice(0, 30),
      misi: parseInt(q.get('misi') || '1', 10) || 1, game: r.game,
      markah: +r.markah || 0, jumlah: +r.jumlah || 0,
      masa: Math.round(r.masa != null ? r.masa : (Date.now() - st.t0) / 1000), menang: !!r.menang,
      butiran: st.logs
    };
    var all = jget(K_ALL, []); all.push(rec); jset(K_ALL, all.slice(-500));
    send(rec);
  }
  function flush() { if (!C.API_URL) return; jget(K_Q, []).forEach(send); }
  function prefill() {
    var n = document.getElementById('nama'), p = player();
    if (n && p.nama) n.value = p.nama;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', prefill); else prefill();
  setTimeout(flush, 1500);
  window.ArkibRekod = { mula: mula, log: log, hantar: hantar, player: player, flush: flush };
})();
