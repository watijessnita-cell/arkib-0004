/* ============================================================
   ARKIB 00:04 — Misteri Bermula, Minat Membara
   Website: navigasi, halaman, popup, kesan tetikus, permainan & rekod.
   Gambar hanya digunakan sebagai LATAR BELAKANG; semua butang,
   tajuk dan kotak dibina dengan HTML/CSS.
   ============================================================ */
(function () {
  'use strict';
  const { MISI, GAMES, ARKIB_KAT, PANDUAN, BILANGAN } = window.ARKIB;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = matchMedia('(hover: none)').matches;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

  /* ---------------- REKOD KEMAJUAN ---------------- */
  const KEY = 'arkib0004.v1';
  const Store = {
    d: null,
    load() {
      try { this.d = JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { this.d = null; }
      if (!this.d) this.d = { player: 'Pemain', records: [], clues: {} };
      this.d.records = this.d.records || []; this.d.clues = this.d.clues || {};
      this.absorbPending();
    },
    save() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) { } },
    absorbPending() {
      try {
        const p = JSON.parse(localStorage.getItem('arkib0004.pending') || '[]');
        if (p.length) { p.forEach(r => this.addRecord(r, true)); localStorage.removeItem('arkib0004.pending'); this.save(); }
      } catch (e) { }
    },
    addRecord(r, silent) {
      if (!r || !r.game) return false;
      if (this.d.records.some(x => x.at === r.at && x.game === r.game)) return false;
      const num = v => { v = Number(v); return isFinite(v) ? v : 0; };
      const total = Math.max(0, Math.round(num(r.total))), correct = Math.min(total || Infinity, Math.max(0, Math.round(num(r.correct))));
      const score = typeof r.score === 'number' && isFinite(r.score) ? Math.round(r.score) : (total ? Math.round(correct / total * 100) : 100);
      const misi = Math.min(7, Math.max(1, Math.round(num(r.misi)) || 1));
      this.d.records.push({ player: this.d.player, game: String(r.game).slice(0, 32), misi, timeSec: Math.max(0, Math.round(num(r.timeSec))), correct, total, score, won: r.won !== false, at: num(r.at) || Date.now() });
      if (!silent) this.save();
      return true;
    },
    setPlayer(n) {
      const old = this.d.player, nu = (n || '').trim().slice(0, 24) || 'Pemain';
      // Murid yang bermain dahulu sebagai "Pemain" lalu menamakan diri: bawa kemajuannya ke nama baharu
      // (hanya jika nama baharu belum mempunyai rekod sendiri, supaya rekod orang lain tidak bercampur).
      if (old === 'Pemain' && nu !== old && !this.d.records.some(r => r.player === nu) && !this.d.clues[nu]) {
        this.d.records.forEach(r => { if (r.player === old) r.player = nu; });
        if (this.d.clues[old]) { this.d.clues[nu] = this.d.clues[old]; delete this.d.clues[old]; }
      }
      this.d.player = nu; this.save();
    },
    addClue(key) { const p = this.d.player; this.d.clues[p] = this.d.clues[p] || {}; if (this.d.clues[p][key]) return false; this.d.clues[p][key] = Date.now(); this.save(); return true; },
    hasClue(key) { return !!(this.d.clues[this.d.player] || {})[key]; },
    doneMissions() { return new Set(this.d.records.filter(r => r.player === this.d.player && r.won).map(r => r.misi)); },
    gameDone(misi, game) { return this.d.records.some(r => r.player === this.d.player && r.won && r.misi === misi && r.game === game); },
    board() {
      const by = {};
      const get = n => by[n] = by[n] || { nama: n, best: {}, misi: new Set(), main: 0 };
      this.d.records.forEach(r => {
        const p = get(r.player); p.main++;
        if (!r.won) return;
        p.misi.add(r.misi);
        const k = r.misi + ':' + r.game, b = p.best[k];
        if (!b || r.score > b.score || (r.score === b.score && r.timeSec < b.timeSec)) p.best[k] = r;
      });
      Object.keys(this.d.clues).forEach(get);
      return Object.values(by).map(p => {
        const bests = Object.values(p.best), clues = Object.keys(this.d.clues[p.nama] || {}).length;
        return { nama: p.nama, misi: p.misi.size, markah: bests.reduce((a, r) => a + r.score, 0) + clues * 10, masa: bests.reduce((a, r) => a + r.timeSec, 0), petunjuk: clues, main: p.main };
      }).filter(r => r.main > 0 || r.petunjuk > 0)
        .sort((a, b) => b.misi - a.misi || b.markah - a.markah || a.masa - b.masa);
    },
    clear() { this.d.records = []; this.d.clues = {}; this.save(); }
  };
  Store.load();
  const fmt = s => { s = Math.round(s); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(x).padStart(2, '0'); };

  /* ---------------- IKON ---------------- */
  const I = {
    book: '<path d="M3 5.5c3.2-1.7 6.3-1.7 9 0v14c-2.7-1.7-5.8-1.7-9 0z"/><path d="M21 5.5c-3.2-1.7-6.3-1.7-9 0v14c2.7-1.7 5.8-1.7 9 0z"/><path d="M5.5 9h4M5.5 11.5h4M5.5 14h4M14.5 9h4M14.5 11.5h4M14.5 14h4"/>',
    home: '<path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v10h5v-6h3v6h5V10"/>',
    folder: '<path d="M3 7.5V18a1.5 1.5 0 001.5 1.5h15A1.5 1.5 0 0021 18V9a1.5 1.5 0 00-1.5-1.5H11L9 5H4.5A1.5 1.5 0 003 6.5z"/><path d="M3 10h18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.2"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/><path d="M12 12l7.5-7.5M16.8 4.2h3v3"/>',
    trophy: '<path d="M8 3.5h8v5a4 4 0 01-8 0z"/><path d="M8 5H4.5a3.5 3.5 0 003.8 4.5M16 5h3.5a3.5 3.5 0 01-3.8 4.5"/><path d="M12 12.5V16M8.5 20.5h7M10 16h4v4.5h-4z"/>',
    play: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
    key: '<circle cx="7.5" cy="12" r="3.5"/><path d="M11 12h9.5M17.5 12v3M20 12v2.2"/>',
    quill: '<path d="M20 3C12 4 7 9 5.5 17.5"/><path d="M20 3c-1 6-5 10-11 11"/><path d="M4 21l1.5-3.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    chevL: '<path d="M14.5 5l-7 7 7 7"/>', chevR: '<path d="M9.5 5l7 7-7 7"/>'
  };
  const svg = (k, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
  const QUILL = '<svg class="quill" viewBox="0 0 120 120" aria-hidden="true"><path d="M114 4C70 10 34 40 18 94l9 2C43 46 78 18 114 4z" fill="#d1161d"/><path d="M114 4C93 30 66 53 29 71l-4 11C66 67 97 38 114 4z" fill="#8e0d10"/><path d="M60 46c10-6 22-16 34-30" stroke="#ff6b6b" stroke-width="2" fill="none" opacity=".6"/><path d="M18 94l-8 22 4 1 11-22z" fill="#4a0808"/></svg>';
  const REDBOOKS = '<svg class="redbooks" viewBox="0 0 160 110" aria-hidden="true"><g fill="none" stroke="#ff2a1f" stroke-width="3" stroke-linejoin="round"><path d="M14 78h112l20 10H34z"/><path d="M14 78v12l20 10h112V88"/><path d="M24 50h110l14 10H38z"/><path d="M24 50v12l14 10h110V60"/><path d="M18 22h108l18 10H36z"/><path d="M18 22v12l18 10h108V32"/><path d="M50 27h60M54 55h56M48 83h66" opacity=".7"/></g></svg>';

  /* ---------------- NAVIGASI (komponen tunggal, sama di semua halaman) ---------------- */
  const NAV = [['home', '#/', 'Laman Utama', 'home'], ['arkib', '#/arkib', 'Arkib', 'folder'], ['panduan', '#/panduan', 'Panduan', 'info'], ['misi', '#/misi', 'Misi', 'target'], ['papan', '#/papan', 'Papan Kedudukan', 'trophy']];
  const nav = $('#nav');
  nav.innerHTML = `<div class="nav-frame">
      <a class="brand" href="#/" aria-label="ARKIB 00:04 – Laman Utama">${svg('book', 'brand-ic')}<span>ARKIB <b>00:04</b></span></a>
      <span class="nav-sep"></span>
      <ul class="nav-list">${NAV.map(([k, h, t, ic], i) => `${i === 4 ? '<li class="nav-sep" aria-hidden="true"></li>' : ''}<li><a class="nav-link" data-k="${k}" href="${h}">${svg(ic)}<span>${t}</span></a></li>`).join('')}</ul>
      <button class="nav-burger" aria-label="Menu">${svg('menu')}</button>
    </div>`;
  $('.nav-burger', nav).addEventListener('click', () => nav.classList.toggle('open'));
  function setNav(k) { $$('.nav-link', nav).forEach(a => { const on = a.dataset.k === k; a.classList.toggle('active', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); }); nav.classList.remove('open'); }

  /* ---------------- KERANGKA HALAMAN ---------------- */
  // Semua halaman guna kerangka yang sama: latar gambar + lapisan cahaya + kandungan
  function shell(key, bg, side, inner, focus) {
    const p = el('section', `page pg-${key} side-${side}`);
    p.innerHTML = `<div class="bg" style="background-image:url('${bg}');background-position:${focus || 'center'}"></div>
      <div class="shade"></div><div class="orbs" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="wrap">${inner}</div>`;
    const b = $('.bg', p);
    if (!isTouch && !reduce) p.addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      b.style.transform = `translate3d(${x * -22}px,${y * -14}px,0) scale(1.06)`;
      p.style.setProperty('--mx', x.toFixed(3)); p.style.setProperty('--my', y.toFixed(3));
    });
    return p;
  }
  const heading = (title, kicker, extra = '') => `<header class="head reveal"><h1 class="h-title">${title}${extra}</h1><p class="kicker">${kicker}</p><div class="rule"><i></i></div></header>`;

  function tilt(node, max = 10) {
    if (isTouch || reduce) return;
    node.addEventListener('pointermove', e => {
      const r = node.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      node.style.setProperty('--rx', ((.5 - py) * max).toFixed(2) + 'deg');
      node.style.setProperty('--ry', ((px - .5) * max).toFixed(2) + 'deg');
      node.style.setProperty('--gx', (px * 100).toFixed(1) + '%'); node.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
    });
    node.addEventListener('pointerleave', () => { node.style.setProperty('--rx', '0deg'); node.style.setProperty('--ry', '0deg'); });
  }
  function typewriter(node, html, speed = 26) {
    if (reduce) { node.innerHTML = html; return; }
    const tmp = el('div'); tmp.innerHTML = html;
    const parts = []; // [text, wrapperTag|null]
    tmp.childNodes.forEach(n => parts.push(n.nodeType === 3 ? [n.textContent, null] : [n.textContent, n.cloneNode(false)]));
    node.innerHTML = ''; const caret = el('span', 'caret'); let pi = 0, ci = 0, cur = null;
    node.appendChild(caret);
    (function step() {
      if (!node.isConnected) return;
      if (pi >= parts.length) { setTimeout(() => caret.remove(), 1400); return; }
      const [txt, wrap] = parts[pi];
      if (ci === 0) { cur = wrap ? wrap : document.createTextNode(''); node.insertBefore(cur, caret); }
      const ch = txt[ci++];
      if (wrap) cur.textContent += ch; else cur.textContent += ch;
      if (ci >= txt.length) { pi++; ci = 0; }
      setTimeout(step, ch === '\n' || ch === '.' ? speed * 8 : speed);
    })();
  }

  /* ---------------- POPUP ---------------- */
  const modal = $('#modal'), modalBox = $('#modal .mbox'), modalBody = $('#modal .mbody');
  let modalOnClose = null, modalHideTimer = 0;
  function openModal(html, opts = {}) {
    clearTimeout(modalHideTimer); // jangan biar penutupan popup sebelum ini menyembunyikan popup baharu
    modalBody.innerHTML = html; modalBox.className = 'mbox ' + (opts.cls || '');
    modal.hidden = false; modal.classList.remove('out');
    requestAnimationFrame(() => modal.classList.add('in'));
    modalOnClose = opts.onClose || null;
    const f = modalBody.querySelector('.btn'); if (f) setTimeout(() => f.focus({ preventScroll: true }), 60);
    return modalBody;
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.classList.remove('in'); modal.classList.add('out');
    clearTimeout(modalHideTimer);
    modalHideTimer = setTimeout(() => { modal.hidden = true; modal.classList.remove('out'); }, 260);
    const cb = modalOnClose; modalOnClose = null; if (cb) cb();
  }
  modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('[data-close]')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!modal.hidden) closeModal(); else if (!gameView.hidden) (pendingWin ? exitGame() : askExitGame()); } });
  function confirmBox(title, text, yes, no, onYes) {
    const b = openModal(`<div class="mhead"><span class="mkicker">Pengesahan</span><h3>${title}</h3></div><p class="mtext center">${text}</p>
      <div class="mactions"><button class="btn ghost" data-close>${no}</button><button class="btn red" data-yes>${yes}</button></div>`, { cls: 'small' });
    b.querySelector('[data-yes]').addEventListener('click', () => { closeModal(); onYes(); });
  }
  function toast(msg) {
    const t = el('div', 'toast', msg); document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add('on'));
    setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 500); }, 3200);
  }

  /* ---------------- PERMAINAN ---------------- */
  const gameView = $('#gameview'), gameFrame = $('#gameframe'), gameTitle = $('#gametitle');
  let gameCtx = null, pendingWin = null;
  function showGameIntro(misi, key) {
    const g = GAMES[key], m = MISI[misi - 1], done = Store.gameDone(misi, key);
    const b = openModal(`<div class="mhead"><span class="mkicker">Misi ${misi} · ${g.label}</span><h3>${g.nama}</h3><span class="msub">${esc(m.tajuk)}</span></div>
      <ol class="steps">${g.arahan.map(a => `<li>${a}</li>`).join('')}</ol>
      ${done ? '<p class="mnote">✔ Anda pernah menyelesaikan permainan ini. Main lagi untuk memperbaiki markah.</p>' : ''}
      <div class="mactions"><button class="btn ghost" data-close>Kembali</button><button class="btn red" data-go>Mula ›</button></div>`);
    b.querySelector('[data-go]').addEventListener('click', () => { closeModal(); setTimeout(() => launchGame(misi, key), 280); });
  }
  function launchGame(misi, key) {
    const g = GAMES[key];
    if (g.ada === false) {
      openModal(`<div class="mhead"><span class="mkicker">${g.label}</span><h3>${g.nama}</h3></div><p class="mtext center">Fail permainan <b>${g.nama}</b> belum dimasukkan ke dalam folder projek (<code>${g.fail}</code>).</p><div class="mactions"><button class="btn red" data-close>Faham</button></div>`, { cls: 'small' });
      return;
    }
    gameCtx = { misi, key }; pendingWin = null;
    gameTitle.textContent = `Misi ${misi} · ${g.nama}`;
    gameFrame.src = g.fail + '?misi=' + misi;
    gameView.hidden = false; document.body.classList.add('in-game');
    requestAnimationFrame(() => gameView.classList.add('on'));
    setTimeout(() => { try { gameFrame.focus(); } catch (e) { } }, 300);
  }
  function askExitGame() { confirmBox('Keluar daripada permainan?', 'Kemajuan permainan yang belum selesai tidak akan disimpan.', 'Ya, keluar', 'Teruskan bermain', exitGame); }
  function exitGame() {
    gameView.classList.remove('on'); document.body.classList.remove('in-game');
    setTimeout(() => { gameView.hidden = true; gameFrame.src = 'about:blank'; }, 350);
    const w = pendingWin; pendingWin = null; gameCtx = null;
    rerender(); if (w) setTimeout(() => showWin(w), 200);
  }
  $('#gameexit').addEventListener('click', () => pendingWin ? exitGame() : askExitGame());
  function showWin(r) {
    const m = MISI[r.misi - 1], g = GAMES[r.game] || { nama: r.game };
    openModal(`<div class="win-burst"></div><div class="mhead"><span class="mkicker">Cabaran Selesai</span><h3>Tahniah!</h3><span class="msub">Misi ${r.misi} — ${esc(m.tajuk)}</span></div>
      <div class="winstats"><div><b>${r.total ? r.correct + '/' + r.total : '✔'}</b><span>Jawapan tepat</span></div><div><b>${fmt(r.timeSec)}</b><span>Masa</span></div><div><b>${Store.doneMissions().size}/7</b><span>Misi selesai</span></div></div>
      <p class="mtext center">${esc(g.nama)} telah direkodkan dalam Papan Kedudukan.</p>
      <div class="mactions"><a class="btn ghost" href="#/papan" data-close>Papan Kedudukan</a><a class="btn red" href="#/misi" data-close>Misi Seterusnya ›</a></div>`, { cls: 'win' });
  }
  addEventListener('message', e => {
    const r = e.data;
    if (!r || typeof r !== 'object' || r.type !== 'arkib-result') return;
    // terima keputusan hanya daripada permainan yang sedang dibuka dalam bingkai
    if (!gameCtx || e.source !== gameFrame.contentWindow) return;
    if (gameCtx) { r.misi = r.misi || gameCtx.misi; r.game = r.game || gameCtx.key; }
    r.at = r.at || Date.now();
    if (Store.addRecord(r)) {
      try { localStorage.setItem('arkib0004.pending', JSON.stringify(JSON.parse(localStorage.getItem('arkib0004.pending') || '[]').filter(x => x.at !== r.at))); } catch (er) { }
      pendingWin = Store.d.records[Store.d.records.length - 1];
      toast(`✔ Misi ${pendingWin.misi} direkodkan — tekan <b>Keluar</b> bila selesai`);
    }
  });
  addEventListener('focus', () => { const n = Store.d.records.length; Store.absorbPending(); if (Store.d.records.length !== n && gameView.hidden) rerender(); });

  /* ================================================================
     HALAMAN
     ================================================================ */
  const P = {};
  let pageKeys = null;

  /* ---------- LAMAN UTAMA ---------- */
  P.home = () => {
    const p = shell('home', 'assets/bg/laman-utama.webp', 'right', `
      <div class="col">
        <div class="digiclock reveal" aria-hidden="true"><span>00</span><i>:</i><span>04</span></div>
        <header class="head reveal">
          <h1 class="h-title hero">Arkib <span class="red">00:04</span></h1>
          <p class="slogan">Misteri Bermula, Minat Membara.</p>
          <div class="rule red"><i></i></div>
        </header>
        <div class="parch home-parch reveal"><p class="tw"></p></div>
      </div>`, 'left center');
    setTimeout(() => typewriter($('.tw', p), 'Sebuah perpustakaan lama.\nSebuah arkib rahsia.\nDan satu misteri yang hanya dapat diselesaikan dengan ... <a href="#/panduan" class="redword">membaca</a>.', 30), 900);
    return p;
  };

  /* ---------- ARKIB ---------- */
  P.arkib = () => {
    const keys = Object.keys(ARKIB_KAT);
    const card = (k, i) => {
      const read = ARKIB_KAT[k].items.filter((_, j) => Store.hasClue(k + j)).length;
      return `<button class="kcard reveal" data-k="${k}" style="--i:${i}" aria-label="Kategori ${ARKIB_KAT[k].nama}">
        <span class="kframe"></span><span class="kart"><img src="assets/art/kat-${k}.webp" alt=""></span>
        <span class="kname">${ARKIB_KAT[k].nama}</span><span class="kcount">(${BILANGAN[k]})</span>
        ${read ? `<span class="seal" title="Petunjuk dikumpul">${read}/${ARKIB_KAT[k].items.length}</span>` : ''}</button>`;
    };
    const p = shell('arkib', 'assets/bg/arkib.webp', 'right', `
      <div class="col">
        ${heading('Arkib', 'Koleksi Dokumen Rahsia', REDBOOKS)}
        <div class="parch reveal"><p>Terokai koleksi dokumen, surat, gambar dan artifak yang tersembunyi dalam arkib. Setiap helaian menyimpan cebisan <a href="#/panduan" class="redword">misteri</a>.</p></div>
        <div class="kgrid"><div class="krow">${keys.slice(0, 4).map(card).join('')}</div><div class="krow">${keys.slice(4).map((k, i) => card(k, i + 4)).join('')}</div></div>
      </div>`, 'left center');
    $$('.kcard', p).forEach(c => { tilt(c); c.addEventListener('click', () => openCategory(c.dataset.k)); });
    return p;
  };
  function openCategory(k) {
    const c = ARKIB_KAT[k];
    const b = openModal(`<div class="mhead"><span class="mkicker">Arkib · Koleksi Dokumen Rahsia</span><img class="mart" src="assets/art/kat-${k}.webp" alt=""><h3>${c.nama}</h3><span class="msub">${c.desc}</span></div>
      <div class="doclist">${c.items.map((it, j) => `<button class="docitem${Store.hasClue(k + j) ? ' done' : ''}" data-j="${j}"><span class="dt">${esc(it.t)}</span><span class="dm">${esc(it.m)}</span><span class="dgo">${Store.hasClue(k + j) ? '✔ Petunjuk dikumpul' : 'Baca ›'}</span></button>`).join('')}</div>
      <div class="mactions"><button class="btn ghost" data-close>‹ Kembali ke Arkib</button></div>`, { onClose: rerender });
    $$('.docitem', b).forEach(d => d.addEventListener('click', () => openDoc(k, +d.dataset.j)));
  }
  function openDoc(k, j) {
    const c = ARKIB_KAT[k], it = c.items[j], key = k + j, had = Store.hasClue(key);
    const b = openModal(`<div class="mhead"><span class="mkicker">${c.nama} · ${esc(it.m)}</span><h3>${esc(it.t)}</h3></div>
      <article class="parchment">${esc(it.p)}</article>
      <div class="quiz"><p class="qq">Soalan kefahaman: ${esc(it.q)}</p>
      ${it.o.map((o, i) => `<button class="qopt" data-i="${i}">${String.fromCharCode(65 + i)}. ${esc(o)}</button>`).join('')}
      <p class="qfb" aria-live="polite">${had ? '✔ Petunjuk ini sudah ada dalam rekod anda.' : ''}</p></div>
      <div class="mactions"><button class="btn ghost" data-back>‹ Kembali ke ${c.nama}</button><button class="btn ghost" data-close>Kembali ke Arkib</button></div>`, { cls: 'wide', onClose: rerender });
    b.querySelector('[data-back]').addEventListener('click', () => { modalOnClose = null; openCategory(k); });
    const fb = b.querySelector('.qfb');
    $$('.qopt', b).forEach(o => o.addEventListener('click', () => {
      if (+o.dataset.i === it.a) {
        $$('.qopt', b).forEach(x => x.disabled = true); o.classList.add('right');
        const n = Store.addClue(key);
        fb.innerHTML = n ? '✔ Tepat! <b>+1 petunjuk</b> (+10 markah) dikumpul.' : '✔ Tepat! Petunjuk ini sudah ada dalam rekod.';
        if (n) toast('🔑 Petunjuk baharu dikumpul');
      } else { o.classList.add('wrong'); o.disabled = true; fb.textContent = 'Belum tepat. Baca semula petikan dan cari ayat yang berkaitan.'; }
    }));
  }

  /* ---------- MISI (7 kotak, scroll mendatar) ---------- */
  // Keadaan seret karusel misi. Pendengar window dipasang SEKALI di sini, bukan setiap kali halaman Misi dibina.
  let stripDrag = null;
  addEventListener('pointermove', e => {
    const d = stripDrag; if (!d) return; const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) { d.moved = true; d.strip.classList.add('dragging'); }
    if (d.moved) { const t = performance.now(); d.v = (e.clientX - d.lx) / Math.max(1, t - d.lt); d.lx = e.clientX; d.lt = t; d.strip.scrollLeft = d.sl - dx; }
  });
  addEventListener('pointerup', () => {
    const d = stripDrag; if (!d) return; stripDrag = null;
    if (d.moved) { const s = d.strip; s.dataset.dragged = '1'; setTimeout(() => { delete s.dataset.dragged; s.classList.remove('dragging'); }, 40); s.scrollBy({ left: -d.v * 220, behavior: 'smooth' }); }
  });
  P.misi = () => {
    const done = Store.doneMissions(), n = done.size;
    const p = shell('misi', 'assets/bg/misi.webp', 'left', `
      <div class="col">
        ${heading('Misi', 'Selesaikan Misteri', QUILL)}
        <div class="parch reveal"><p>Lengkapkan setiap misi untuk membuka helaian baharu dalam arkib. Baca, fikir, dan temui <a href="#/panduan" class="redword">kebenaran</a> di sebalik setiap rahsia.</p></div>
      </div>
      <div class="carousel reveal">
        <button class="navbtn prev" aria-label="Misi sebelumnya"><span class="ring"></span>${svg('chevL')}</button>
        <div class="strip" tabindex="0" aria-label="Senarai misi">
          ${MISI.map((m, i) => `<button class="mcard${done.has(m.n) ? ' done' : ''}" data-n="${m.n}" style="--i:${i}">
            <span class="mframe"></span><span class="mnum">Misi ${m.n}</span><span class="mtitle">${esc(m.tajuk)}</span>
            <span class="mart"><img src="assets/art/misi-${m.n}.webp" alt="" draggable="false"></span>
            <span class="mstat">${done.has(m.n) ? '✔ Selesai' : 'Mula ›'}</span></button>`).join('')}
        </div>
        <button class="navbtn next" aria-label="Misi seterusnya"><span class="ring"></span>${svg('chevR')}</button>
        <div class="dots">${MISI.map((_, i) => `<i data-i="${i}"></i>`).join('')}</div>
      </div>
      <div class="progress reveal">${svg('book', 'pico')}<div class="pbody"><span class="plabel">Kemajuan Misi</span><div class="pbar"><i style="width:0"></i></div></div><span class="pcount">${n} / 7</span></div>`, 'right 18%');
    setTimeout(() => { const f = $('.pbar i', p); if (f) f.style.width = (n / 7 * 100) + '%'; }, 500);

    const strip = $('.strip', p), cards = $$('.mcard', p), dots = $$('.dots i', p), prev = $('.prev', p), next = $('.next', p);
    const step = () => cards[0].offsetWidth + parseFloat(getComputedStyle(strip).columnGap || 18);
    const update = () => {
      const max = strip.scrollWidth - strip.clientWidth;
      prev.classList.toggle('off', strip.scrollLeft < 4); next.classList.toggle('off', strip.scrollLeft > max - 4);
      const first = Math.round(strip.scrollLeft / step()), vis = Math.max(1, Math.round(strip.clientWidth / step()));
      dots.forEach((d, i) => d.classList.toggle('on', i >= first && i < first + vis));
    };
    const go = d => { strip.scrollBy({ left: d * step(), behavior: reduce ? 'auto' : 'smooth' }); };
    [prev, next].forEach((b, i) => b.addEventListener('click', () => { b.classList.remove('kick'); void b.offsetWidth; b.classList.add('kick'); go(i ? 1 : -1); }));
    dots.forEach(d => d.addEventListener('click', () => strip.scrollTo({ left: +d.dataset.i * step(), behavior: 'smooth' })));
    strip.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    strip.addEventListener('wheel', e => {
      if (strip.scrollWidth <= strip.clientWidth) return;
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const max = strip.scrollWidth - strip.clientWidth;
      if ((d < 0 && strip.scrollLeft <= 0) || (d > 0 && strip.scrollLeft >= max)) return;
      strip.scrollLeft += d; e.preventDefault();
    }, { passive: false });
    // seret dengan tetikus (dengan momentum) — pendengar window dipasang sekali sahaja (lihat stripDrag di bawah)
    strip.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; stripDrag = { strip, x: e.clientX, sl: strip.scrollLeft, moved: false, v: 0, lx: e.clientX, lt: performance.now() }; });
    cards.forEach(c => { tilt(c, 12); c.addEventListener('click', () => { if (strip.dataset.dragged) return; openMission(+c.dataset.n); }); });
    pageKeys = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    requestAnimationFrame(update); setTimeout(update, 400);
    return p;
  };
  function openMission(n) {
    const m = MISI[n - 1], d1 = Store.gameDone(n, 'rentas'), d2 = Store.gameDone(n, 'eksplorasi');
    const b = openModal(`<div class="mhead"><span class="mkicker">Misi ${n}</span><img class="mart" src="assets/art/misi-${n}.webp" alt=""><h3>${esc(m.tajuk)}</h3><span class="msub">${esc(m.tema)}</span></div>
      <p class="mtext center">${esc(m.ringkas)}</p>
      <div class="mgames"><span class="${d1 ? 'ok' : ''}">${d1 ? '✔' : '○'} Game 1 · Rentas Pustaka</span><span class="${d2 ? 'ok' : ''}">${d2 ? '✔' : '○'} Game 2 · Eksplorasi Arkib</span></div>
      <div class="mactions"><button class="btn ghost" data-close>Kembali</button><button class="btn red" data-go>Buka Misi ›</button></div>`);
    b.querySelector('[data-go]').addEventListener('click', () => { closeModal(); go('#/misi/' + n); });
  }

  /* ---------- HALAMAN MISI 1–7 ---------- */
  P.mission = n => {
    const m = MISI[n - 1];
    const gc = (key, img) => {
      const g = GAMES[key], d = Store.gameDone(n, key);
      return `<div class="gcard reveal" data-g="${key}">
        <span class="gtab">${g.label}</span>
        <div class="gart"><img src="assets/art/${img}.webp" alt="" draggable="false"><span class="gshine"></span></div>
        <div class="gname">${key === 'rentas' ? 'Rentas<br>Pustaka' : 'Eksplorasi<br>Arkib'}</div>
        ${d ? '<span class="seal big">✔ Selesai</span>' : ''}
        <button class="btn red play" data-play="${key}">Main Sekarang ${svg('chevR', 'sm')}</button>
      </div>`;
    };
    const p = shell('mission', `assets/bg/misi-${n}.webp`, 'right', `
      <div class="col">
        <header class="head reveal"><span class="badge">Misi ${n}</span><h1 class="h-title">${esc(m.tajuk)}${QUILL}</h1><div class="rule red"><i></i></div></header>
        <div class="parch reveal"><p>${esc(m.ringkas)}<br><em>Lengkapkan cabaran melalui dua permainan berikut.</em></p></div>
        <div class="games">${gc('rentas', 'game-rentas')}${gc('eksplorasi', 'game-eksplorasi')}</div>
        <div class="mnav reveal">
          ${n > 1 ? `<a class="btn ghost small" href="#/misi/${n - 1}">‹ Misi ${n - 1}</a>` : '<span></span>'}
          <a class="btn ghost small" href="#/misi">Semua Misi</a>
          ${n < 7 ? `<a class="btn ghost small" href="#/misi/${n + 1}">Misi ${n + 1} ›</a>` : '<span></span>'}
        </div>
      </div>`, 'left center');
    p.classList.add('m' + n);
    $$('.gcard', p).forEach(c => {
      tilt(c, 7);
      c.addEventListener('click', e => { const b = c.querySelector('.play'); b.classList.remove('pressed'); void b.offsetWidth; b.classList.add('pressed'); setTimeout(() => showGameIntro(n, c.dataset.g), 160); });
    });
    pageKeys = e => { if (e.key === 'ArrowRight' && n < 7) go('#/misi/' + (n + 1)); if (e.key === 'ArrowLeft' && n > 1) go('#/misi/' + (n - 1)); };
    return p;
  };

  /* ---------- PANDUAN ---------- */
  P.panduan = () => {
    const p = shell('panduan', 'assets/bg/misi-3.webp', 'right', `
      <div class="col">
        ${heading('Panduan', 'Cara Bermain', QUILL)}
        <div class="parch reveal"><p>Setiap misteri di Arkib 00:04 hanya dapat diselesaikan dengan <a class="redword">membaca</a>. Tekan setiap kad untuk membuka panduan lengkap.</p></div>
        <div class="gcards">${PANDUAN.map((g, i) => `<button class="gdcard reveal" data-i="${i}" style="--i:${i}"><span class="gnum">${ROMAN[i]}</span><span class="gico">${svg(g.ikon)}</span><span class="gt">${g.t}</span><span class="gs">${g.s}</span><span class="gmore">Baca ›</span></button>`).join('')}</div>
      </div>`, 'left center');
    $$('.gdcard', p).forEach(c => {
      tilt(c, 9);
      c.addEventListener('click', () => {
        const i = +c.dataset.i, g = PANDUAN[i];
        openModal(`<div class="mhead"><span class="mkicker">Panduan ${ROMAN[i]}</span><div class="mico">${svg(g.ikon)}</div><h3>${g.t}</h3><span class="msub">${g.s}</span></div>
          <ol class="steps">${g.p.map(x => `<li>${x}</li>`).join('')}</ol><div class="mactions"><button class="btn red" data-close>Faham</button></div>`);
      });
    });
    return p;
  };

  /* ---------- PAPAN KEDUDUKAN ---------- */
  P.papan = () => {
    const rows = Store.board(), me = Store.d.player;
    const medal = i => i < 3 ? `<span class="medal m${i}">${i + 1}</span>` : `<span class="rk">${i + 1}</span>`;
    const recent = Store.d.records.slice().sort((a, b) => b.at - a.at).slice(0, 6);
    const p = shell('papan', 'assets/bg/misi-7.webp', 'right', `
      <div class="col">
        ${heading('Papan Kedudukan', 'Rekod Pencapaian Pemain', QUILL)}
        <form class="player reveal" autocomplete="off"><label for="pname">Nama pemain</label><input id="pname" maxlength="24" value="${esc(me)}"><button class="btn red small" type="submit">Simpan</button></form>
        <div class="board reveal">
          <div class="brow bhead"><span>Kedudukan</span><span>Nama Pemain</span><span>Misi</span><span>Markah</span><span>Masa</span></div>
          ${rows.length ? rows.map((r, i) => `<div class="brow${r.nama === me ? ' me' : ''}"><span>${medal(i)}</span><span class="bn">${esc(r.nama)}${r.nama === me ? ' <em>(anda)</em>' : ''}</span><span><b>${r.misi}</b>/7</span><span><b>${r.markah}</b>${r.petunjuk ? `<small>${r.petunjuk} petunjuk</small>` : ''}</span><span>${r.masa ? fmt(r.masa) : '—'}</span></div>`).join('')
            : `<div class="bempty">Belum ada rekod permainan.<br>Selesaikan permainan dalam <a href="#/misi">Misi</a> atau kumpul petunjuk di <a href="#/arkib">Arkib</a>.</div>`}
        </div>
        ${recent.length ? `<div class="recent reveal"><h2>Rekod Terkini</h2>${recent.map(r => `<div><span>${new Date(r.at).toLocaleDateString('ms-MY', { day: 'numeric', month: 'short' })}</span><span>${esc(r.player)}</span><span>Misi ${r.misi} · ${GAMES[r.game] ? GAMES[r.game].nama : esc(r.game)}</span><span>${r.score} markah</span><span>${fmt(r.timeSec)}</span></div>`).join('')}</div>` : ''}
        <p class="fine reveal">Markah = markah terbaik setiap permainan bagi setiap misi + 10 markah setiap petunjuk Arkib. ${Store.d.records.length || Object.keys(Store.d.clues).length ? '<button class="linkbtn" data-clear>Padam semua rekod</button>' : ''}</p>
      </div>`, 'left center');
    $('.player', p).addEventListener('submit', e => { e.preventDefault(); Store.setPlayer($('#pname', p).value); toast('Nama pemain disimpan: <b>' + esc(Store.d.player) + '</b>'); rerender(); });
    const c = $('[data-clear]', p);
    if (c) c.addEventListener('click', () => confirmBox('Padam semua rekod?', 'Semua rekod permainan dan petunjuk pada komputer ini akan dipadam.', 'Padam', 'Batal', () => { Store.clear(); rerender(); toast('Rekod dipadam'); }));
    return p;
  };

  /* ================================================================
     PENGHALA + PERALIHAN
     ================================================================ */
  const view = $('#view'), turn = $('#turn');
  function parse() {
    const h = (location.hash || '#/').replace(/^#/, ''); let m;
    if (h === '/arkib') return ['arkib']; if (h === '/panduan') return ['panduan']; if (h === '/misi') return ['misi'];
    if ((m = h.match(/^\/misi\/([1-7])$/))) return ['mission', +m[1]]; if (h === '/papan') return ['papan'];
    return ['home'];
  }
  const NAVKEY = { home: 'home', arkib: 'arkib', panduan: 'panduan', misi: 'misi', mission: 'misi', papan: 'papan' };
  const TITLES = { home: 'Laman Utama', arkib: 'Arkib', panduan: 'Panduan', misi: 'Misi', papan: 'Papan Kedudukan' };
  function render(animate) {
    const [name, arg] = parse();
    pageKeys = null;
    const build = () => {
      const pg = P[name](arg);
      view.replaceChildren(pg); setNav(NAVKEY[name]);
      document.title = (name === 'mission' ? `Misi ${arg} – ${MISI[arg - 1].tajuk}` : TITLES[name]) + ' · ARKIB 00:04';
      scrollTo(0, 0);
      requestAnimationFrame(() => pg.classList.add('enter'));
      reveal(pg);
    };
    if (!animate || reduce) return build();
    turn.classList.remove('play'); void turn.offsetWidth; turn.classList.add('play');
    setTimeout(build, 330);
  }
  function rerender() { const y = scrollY; render(false); scrollTo(0, y); $$('.reveal', view).forEach(r => r.classList.add('shown', 'instant')); }
  function go(h) { if (location.hash === h) rerender(); else location.hash = h; }
  addEventListener('hashchange', () => { closeModal(); render(true); });
  document.addEventListener('keydown', e => { if (pageKeys && modal.hidden && gameView.hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) pageKeys(e); });
  function reveal(root) {
    const items = $$('.reveal', root);
    items.forEach((it, i) => it.style.setProperty('--d', (i * 70) + 'ms'));
    if (!('IntersectionObserver' in window) || reduce) { items.forEach(i => i.classList.add('shown')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('shown'); io.unobserve(e.target); } }), { threshold: 0.1 });
    items.forEach(i => io.observe(i));
  }

  /* ---------------- HABUK EMAS & CAHAYA TETIKUS ---------------- */
  (function dust() {
    if (reduce) return;
    const cv = $('#dust'), cx = cv.getContext('2d'), light = $('#cursorlight');
    let mx = -999, my = -999; const parts = [], N = isTouch ? 24 : 55;
    const rs = () => { const d = Math.min(devicePixelRatio || 1, 1.5); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); };
    rs(); addEventListener('resize', rs);
    for (let i = 0; i < N; i++) parts.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.6 + .4, vx: (Math.random() - .5) * .15, vy: -Math.random() * .25 - .05, a: Math.random() * .6 + .2, t: Math.random() * 6.28 });
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; light.style.transform = `translate3d(${mx}px,${my}px,0)`; });
    (function f() {
      cx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of parts) {
        p.t += .02; p.x += p.vx + Math.sin(p.t) * .12; p.y += p.vy;
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 9000) { const k = (9000 - d2) / 9000 * .9; p.x += dx / 60 * k; p.y += dy / 60 * k; }
        if (p.y < -10) { p.y = innerHeight + 10; p.x = Math.random() * innerWidth; }
        if (p.x < -10) p.x = innerWidth + 10; if (p.x > innerWidth + 10) p.x = -10;
        cx.beginPath(); cx.fillStyle = `rgba(255,${190 + (p.r * 20 | 0)},120,${p.a * (.6 + .4 * Math.sin(p.t * 1.7))})`;
        cx.shadowColor = 'rgba(255,170,60,.9)'; cx.shadowBlur = 6; cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      }
      if (!document.hidden && gameView.hidden) requestAnimationFrame(f); else setTimeout(() => requestAnimationFrame(f), 400);
    })();
  })();

  /* ---------------- MULA ---------------- */
  const loader = $('#loader'); let started = false;
  const start = () => { if (started) return; started = true; render(false); setTimeout(() => loader.classList.add('done'), reduce ? 0 : 900); setTimeout(() => loader.remove(), 1800); };
  const first = (() => { const [n, a] = parse(); return { home: 'laman-utama', arkib: 'arkib', misi: 'misi', mission: 'misi-' + a, panduan: 'misi-3', papan: 'misi-7' }[n]; })();
  const pre = new Image(); pre.onload = pre.onerror = start; pre.src = `assets/bg/${first}.webp`; setTimeout(start, 2500);
  setTimeout(() => ['laman-utama', 'arkib', 'misi', 'misi-1', 'misi-2', 'misi-3', 'misi-4', 'misi-5', 'misi-6', 'misi-7'].forEach(k => { const i = new Image(); i.src = `assets/bg/${k}.webp`; }), 2500);
})();
