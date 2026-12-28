/* ============================================================
   ARKIB 00:04 — enjin paparan halaman
   Memaparkan setiap halaman tepat seperti reka bentuk kanvas
   (templat + logik), menyesuaikan saiz ke skrin, peralihan halaman,
   permainan dan rekod kemajuan.
   ============================================================ */
(function () {
  'use strict';
  var SESI = null; try { SESI = JSON.parse(localStorage.getItem('arkib0004.sesi') || 'null'); } catch (e) { }
  if (!SESI || !SESI.peranan) { location.replace('Masuk.html'); return; }
  var REG = {"Nav": {"tpl": "\n<helmet>\n<link href=\"https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&amp;family=Oswald:wght@400;500&amp;family=IM+Fell+English:ital@0;1&amp;family=Special+Elite&amp;display=swap\" rel=\"stylesheet\">\n<style>body{margin:0}</style>\n</helmet>\n<div style=\"width: 100%; height: 84px; padding: 0 14px; box-sizing: border-box; position: relative; z-index: 10\">\n<nav aria-label=\"Navigasi utama\" style=\"position: relative; height: 76px; max-width: 1560px; margin: 0 auto; display: flex; align-items: center; justify-content: center; gap: 10px; padding: 0 40px; box-sizing: border-box; background: linear-gradient(180deg, #0d0805 0%, #030201 100%); border: 2px solid #d6ae5c; border-top: 0; border-radius: 0 0 24px 24px; box-shadow: 0 0 0 1px #000, 0 0 0 4px rgba(214,174,92,.25), 0 10px 30px rgba(0,0,0,.8), 0 0 26px rgba(255,180,70,.18)\">\n<a href=\"Main.dc.html\" style=\"display: flex; align-items: center; gap: 12px; margin-right: 8px; text-decoration: none; color: #ffffff; font-family: Cinzel, Georgia, serif; font-size: 26px; letter-spacing: .04em; white-space: nowrap; width: 276px; height: 78px\">\n<svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#f3d48a\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 5.5c3.2-1.7 6.3-1.7 9 0v14c-2.7-1.7-5.8-1.7-9 0z\"></path><path d=\"M21 5.5c-3.2-1.7-6.3-1.7-9 0v14c2.7-1.7 5.8-1.7 9 0z\"></path><path d=\"M5.5 9h4M5.5 11.5h4M5.5 14h4M14.5 9h4M14.5 11.5h4M14.5 14h4\"></path></svg>\n<span style=\"font-family: &quot;Special Elite&quot;\">ARKIB <span style=\"font-family: Oswald, sans-serif; font-weight: 500; color: #e0231a; text-shadow: 0 0 12px rgba(255,30,20,.65)\">00:04</span></span>\n</a>\n<span aria-hidden=\"true\" style=\"width: 2px; height: 32px; margin: 0 8px; background: linear-gradient(transparent, #d6ae5c, transparent)\"></span>\n<div style=\"display: flex; align-items: center; gap: 8px; width: 561px; height: 44px\">\n<a href=\"Main.dc.html\" style=\"{{home}}\">\n<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11.5L12 4l9 7.5\"></path><path d=\"M5.5 10v10h5v-6h3v6h5V10\"></path></svg>\n<span>Laman Utama</span></a>\n<a href=\"Arkib.dc.html\" style=\"{{arkib}}\">\n<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 7.5V18a1.5 1.5 0 001.5 1.5h15A1.5 1.5 0 0021 18V9a1.5 1.5 0 00-1.5-1.5H11L9 5H4.5A1.5 1.5 0 003 6.5z\"></path><path d=\"M3 10h18\"></path></svg>\n<span>Arkib</span></a>\n<a href=\"Misi.dc.html\" style=\"{{misi}}\">\n<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"></circle><circle cx=\"12\" cy=\"12\" r=\"5\"></circle><circle cx=\"12\" cy=\"12\" r=\"1.4\"></circle><path d=\"M12 12l7.5-7.5M16.8 4.2h3v3\"></path></svg>\n<span>Misi</span></a>\n<a href=\"Maklum.dc.html\" style=\"{{maklum}}\">\n<svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5h16v11H9l-5 4z\"></path><path d=\"M8 9h8M8 12h5\"></path></svg>\n<span>Maklum Balas</span></a>\n\n\n</div>\n<span aria-hidden=\"true\" style=\"width: 2px; height: 32px; margin: 0 8px; background: linear-gradient(transparent, #d6ae5c, transparent)\"></span></nav>\n</div>\n", "js": "\nclass Component extends DCLogic {\n  renderVals() {\n    const active = this.props.active ?? 'home';\n    const base = { display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 16px', borderRadius: '10px', textDecoration: 'none', color: '#ffffff', whiteSpace: 'nowrap', fontFamily: 'Oswald, sans-serif', fontWeight: 500, fontSize: '20px' };\n    const on = Object.assign({}, base, { color: '#fff6dd', background: 'linear-gradient(180deg, rgba(214,166,70,.26), rgba(110,74,18,.2))', boxShadow: 'inset 0 0 0 1px rgba(232,190,100,.75), 0 0 16px rgba(214,166,70,.3)' });\n    const s = k => (k === active ? on : base);\n    return { home: s('home'), arkib: s('arkib'), misi: s('misi'), maklum: s('maklum'), papan: s('papan') };\n  }\n}\n"}, "MisiPage": {"tpl": "\n<helmet>\n<link href=\"https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&amp;family=Oswald:wght@400;500&amp;family=IM+Fell+English:ital@0;1&amp;family=Special+Elite&amp;display=swap\" rel=\"stylesheet\">\n<style>body{margin:0}</style>\n</helmet>\n<div style=\"position: relative; width: 100%; height: 900px; overflow: hidden; background: #070403; font-family: 'IM Fell English', Georgia, serif; color: #f4e6c6\">\n<img src=\"{{bg}}\" alt=\"\" style=\"position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: left center\">\n<div style=\"position: absolute; inset: 0; background: linear-gradient(90deg, rgba(5,3,2,0) 18%, rgba(5,3,2,.45) 48%, rgba(5,3,2,.55) 100%)\"><main style=\"position: absolute; top: 131px; left: 20px; display: flex; align-items: flex-end; justify-content: flex-end; padding: 0 4% 30px 4%; box-sizing: border-box; width: 1400px; height: 639px\">\n<div style=\"width: 980px; max-width: 64%; display: flex; flex-direction: column; align-items: center; gap: 16px; text-align: center\">\n<div style=\"display: flex; flex-direction: column; align-items: center\">\n\n<h1 style=\"margin: 0; font-family: Cinzel, Georgia, serif; font-weight: 700; font-size: 80px; line-height: 1.02; white-space: nowrap; display: flex; align-items: center; gap: 14px; filter: drop-shadow(0 3px 0 rgba(0,0,0,.85))\"><span style=\"background: linear-gradient(180deg, #ffffff 0%, #f6e7c4 40%, #d6b77a 75%, #b38b45 100%); -webkit-background-clip: text; background-clip: text; color: transparent; font-size: 50px\">{{judul}}</span><svg width=\"56\" height=\"56\" viewBox=\"0 0 120 120\" aria-hidden=\"true\" style=\"filter: drop-shadow(0 0 10px rgba(230,20,20,.65))\"><path d=\"M114 4C70 10 34 40 18 94l9 2C43 46 78 18 114 4z\" fill=\"#d1161d\"></path><path d=\"M114 4C93 30 66 53 29 71l-4 11C66 67 97 38 114 4z\" fill=\"#8e0d10\"></path><path d=\"M18 94l-8 22 4 1 11-22z\" fill=\"#4a0808\"></path></svg></h1>\n<div style=\"position: relative; width: 520px; height: 2px; margin-top: 14px; background: linear-gradient(90deg, transparent, #c4161c 20%, #c4161c 80%, transparent)\"><div style=\"position: absolute; left: 50%; top: 50%; width: 13px; height: 13px; transform: translate(-50%,-50%) rotate(45deg); background: #f3d48a; box-shadow: 0 0 12px rgba(255,200,100,.9)\"></div></div>\n</div>\n<div style=\"width: 100%; max-width: 760px; box-sizing: border-box; padding: 24px 44px; color: #2a1a0c; font-family: 'Special Elite', 'Courier New', monospace; font-size: 19px; line-height: 1.65; background: radial-gradient(ellipse at 30% 20%, #f6eacc, #e6d3a8 55%, #cdb282); box-shadow: inset 0 0 40px rgba(110,70,20,.4), 0 14px 34px rgba(0,0,0,.65); clip-path: polygon(0 6%,3% 0,12% 4%,24% 0,37% 3%,50% 0,63% 4%,76% 0,88% 3%,97% 0,100% 8%,98.5% 50%,100% 92%,96% 100%,84% 96%,70% 100%,56% 97%,42% 100%,28% 96%,14% 100%,3% 97%,0 92%,1.5% 50%)\">\n<p style=\"margin: 0\"><span style=\"opacity: 0.8\">Selesaikan cabaran melalui dua permainan berikut.</span></p>\n</div>\n<div style=\"display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 30px; width: 100%; margin-top: 8px\">\n<div style=\"position: relative; display: flex; flex-direction: column; align-items: center; margin-bottom: 22px; padding: 28px 14px 0; border-radius: 16px; background: radial-gradient(ellipse at 50% 0%, #3b2210, #120904 80%); border: 2px solid #d6ae5c; box-shadow: 0 18px 40px rgba(0,0,0,.8), 0 0 22px rgba(255,180,70,.35), inset 0 0 0 5px #0b0503, inset 0 0 0 6px rgba(214,174,92,.35)\">\n<span style=\"position: absolute; top: -17px; left: 50%; transform: translateX(-50%); padding: 3px 22px; white-space: nowrap; font-family: Cinzel, Georgia, serif; font-weight: 700; font-size: 17px; color: #fbf0d6; border-radius: 999px; background: linear-gradient(#6d0b0b, #2c0303); border: 1.5px solid #d6ae5c; box-shadow: 0 0 14px rgba(160,10,10,.6)\">permainan 1</span>\n<div style=\"margin-bottom: 10px; font-family: Cinzel, Georgia, serif; font-weight: 700; font-size: 32px; line-height: 1.05; text-transform: uppercase; letter-spacing: .02em; background: linear-gradient(180deg, #fff0bd, #f0c262 50%, #b47a22); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 2px 0 #000)\">Rentas<br>Pustaka</div>\n<img src=\"assets/ikon-game-rentas.webp\" alt=\"\" style=\"width: 382px; height: 209px; object-fit: cover; border-radius: 10px; box-shadow: 0 0 0 1px rgba(214,174,92,.55)\">\n<a href=\"#\" data-game=\"rentas\" data-misi=\"{{n}}\" style=\"display: inline-flex; align-items: center; gap: 8px; position: relative; z-index: 2; margin: -22px 0 -22px; padding: 11px 28px; border-radius: 999px; border: 1.5px solid #d6ae5c; text-decoration: none; font-family: Cinzel, Georgia, serif; font-weight: 700; font-size: 18px; letter-spacing: .05em; color: #f4e6c6; background: linear-gradient(180deg, #8a1010, #4a0505 60%, #300303); box-shadow: 0 0 16px rgba(150,8,8,.7), inset 0 1px 0 rgba(255,210,150,.35)\">Main Sekarang <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9.5 5l7 7-7 7\"></path></svg></a>\n</div>\n<div style=\"position: relative; display: flex; flex-direction: column; align-items: center; margin-bottom: 22px; padding: 28px 14px 0; border-radius: 16px; background: radial-gradient(ellipse at 50% 0%, #3b2210, #120904 80%); border: 2px solid #d6ae5c; box-shadow: 0 18px 40px rgba(0,0,0,.8), 0 0 22px rgba(255,180,70,.35), inset 0 0 0 5px #0b0503, inset 0 0 0 6px rgba(214,174,92,.35)\">\n<span style=\"position: absolute; top: -17px; left: 50%; transform: translateX(-50%); padding: 3px 22px; white-space: nowrap; font-family: Cinzel, Georgia, serif; font-weight: 700; font-size: 17px; color: #fbf0d6; border-radius: 999px; background: linear-gradient(#6d0b0b, #2c0303); border: 1.5px solid #d6ae5c; box-shadow: 0 0 14px rgba(160,10,10,.6)\">permainan 2</span>\n<div style=\"margin-bottom: 10px; font-family: Cinzel, Georgia, serif; font-weight: 700; font-size: 32px; line-height: 1.05; text-transform: uppercase; letter-spacing: .02em; background: linear-gradient(180deg, #fff0bd, #f0c262 50%, #b47a22); -webkit-background-clip: text; background-clip: text; color: transparent; filter: drop-shadow(0 2px 0 #000)\">Eksplorasi<br>Arkib</div>\n<img src=\"assets/ikon-game-eksplorasi.webp\" alt=\"\" style=\"width: 378px; height: 211px; object-fit: cover; border-radius: 10px; box-shadow: 0 0 0 1px rgba(214,174,92,.55)\">\n<a href=\"#\" data-game=\"eksplorasi\" data-misi=\"{{n}}\" style=\"display: inline-flex; align-items: center; gap: 8px; position: relative; z-index: 2; margin: -22px 0 -22px; padding: 11px 28px; border-radius: 999px; border: 1.5px solid #d6ae5c; text-decoration: none; font-family: Cinzel, Georgia, serif; font-weight: 700; font-size: 18px; letter-spacing: .05em; color: #f4e6c6; background: linear-gradient(180deg, #8a1010, #4a0505 60%, #300303); box-shadow: 0 0 16px rgba(150,8,8,.7), inset 0 1px 0 rgba(255,210,150,.35)\">Main Sekarang <svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9.5 5l7 7-7 7\"></path></svg></a>\n</div>\n</div>\n<a href=\"Misi.dc.html\" style=\"display: inline-flex; align-items: center; gap: 8px; padding: 9px 26px; border-radius: 999px; border: 1.5px solid #d6ae5c; text-decoration: none; font-family: Cinzel, Georgia, serif; font-weight: 700; font-size: 15px; letter-spacing: .05em; color: #f4e6c6; background: linear-gradient(180deg, rgba(40,24,12,.92), rgba(16,9,4,.92)); box-shadow: 0 0 14px rgba(255,180,70,.3)\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M14.5 5l-7 7 7 7\"></path></svg> Kembali</a>\n</div>\n</main></div>\n<div style=\"position: absolute; top: 0; left: 0; right: 0; z-index: 5\">\n<dc-import name=\"Nav\" active=\"misi\" hint-size=\"100%,84px\"></dc-import>\n</div>\n\n</div>\n", "js": "\nclass Component extends DCLogic {\n  renderVals() {\n    const n = this.props.n ?? 1;\n    return {\n      n, judul: this.props.judul ?? 'Helaian Pertama',\n      desc: this.props.desc ?? 'Sebuah helaian lama ditemui di dalam arkib, tetapi maklumatnya belum lengkap. Baca dengan teliti dan cari bahagian yang hilang.',\n      bg: this.props.bg ?? 'assets/latar-misi-1-asal.webp',\n      hasPrev: n > 1, hasNext: n < 7, prevN: n - 1, nextN: n + 1,\n      prevHref: 'Misi' + (n - 1) + '.dc.html', nextHref: 'Misi' + (n + 1) + '.dc.html'\n    };\n  }\n}\n"}};            // komponen kongsi: Nav, MisiPage
  var REC_KEY = 'arkib0004.v1';

  /* ---------------- Logik komponen ---------------- */
  var queue = [];
  function schedule(inst) {
    if (queue.indexOf(inst) < 0) queue.push(inst);
    if (queue.length === 1) Promise.resolve().then(function () {
      var q = queue.slice(); queue.length = 0;
      q.forEach(function (i) { i.__root && i.__root.__update(); });
    });
  }
  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (p, cb) {
    var prev = this.state;
    var n = typeof p === 'function' ? p(this.state, this.props) : p;
    this.state = Object.assign({}, this.state, n);
    this.__prevState = this.__prevState || prev;
    schedule(this);
    if (cb) setTimeout(cb, 0);
  };
  DCLogic.prototype.forceUpdate = function () { schedule(this); };
  DCLogic.prototype.renderVals = function () { return {}; };
  window.DCLogic = DCLogic;
  var classCache = {};
  function compile(key, js) {
    if (!classCache[key]) classCache[key] = new Function('DCLogic', js + '\n;return typeof Component!=="undefined"?Component:DCLogic;')(DCLogic);
    return classCache[key];
  }
  function parseTpl(str) { var t = document.createElement('template'); t.innerHTML = str; return t.content; }

  /* ---------------- Penilaian {{ }} ---------------- */
  function lookup(scope, name) {
    for (var i = scope.length - 1; i >= 0; i--) if (scope[i] && Object.prototype.hasOwnProperty.call(scope[i], name)) return scope[i][name];
    return undefined;
  }
  function ev(expr, scope) {
    expr = expr.trim();
    if (/^-?\d+(\.\d+)?$/.test(expr)) return +expr;
    if (expr === 'true') return true; if (expr === 'false') return false;
    if (expr === 'null') return null; if (expr === 'undefined') return undefined;
    var m = expr.match(/^(['"])(.*)\1$/); if (m) return m[2];
    var parts = expr.split('.'); var v = lookup(scope, parts[0]);
    for (var i = 1; i < parts.length && v != null; i++) v = v[parts[i]];
    return v;
  }
  var WHOLE = /^\s*\{\{([^}]*)\}\}\s*$/, HOLE = /\{\{([^}]*)\}\}/g;
  function interp(str, scope) {
    var w = str.match(WHOLE); if (w) return ev(w[1], scope);
    return str.replace(HOLE, function (_, e) { var v = ev(e, scope); return v == null ? '' : String(v); });
  }
  function cssText(o) {
    return Object.keys(o).map(function (k) {
      var v = o[k]; if (v == null || v === false) return '';
      return k.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); }) + ':' + v;
    }).filter(Boolean).join(';');
  }

  /* ---------------- Paparan templat ---------------- */
  var helmetDone = {};
  function addHelmet(frag) {
    frag.querySelectorAll('helmet').forEach(function (h) {
      Array.prototype.forEach.call(h.children, function (c) {
        var key = c.outerHTML; if (helmetDone[key]) return; helmetDone[key] = 1;
        document.head.appendChild(c.cloneNode(true));
      });
    });
  }
  function renderNodes(nodes, scope, ctx, out) {
    for (var i = 0; i < nodes.length; i++) renderNode(nodes[i], scope, ctx, out);
    return out;
  }
  function renderNode(node, scope, ctx, out) {
    if (node.nodeType === 3) {
      out.push(document.createTextNode(node.data.indexOf('{{') >= 0 ? String(valOr(interp(node.data, scope))) : node.data));
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'helmet') return;
    if (tag === 'sc-if') { if (interp(node.getAttribute('value') || '', scope)) renderNodes(node.childNodes, scope, ctx, out); return; }
    if (tag === 'sc-for') {
      var list = interp(node.getAttribute('list') || '', scope) || [], as = node.getAttribute('as') || 'item';
      for (var j = 0; j < list.length; j++) { var s = {}; s[as] = list[j]; s.$index = j; renderNodes(node.childNodes, scope.concat([s]), ctx, out); }
      return;
    }
    if (tag === 'dc-import') {
      var name = node.getAttribute('name'), def = REG[name];
      if (!def) return;
      var props = {};
      Array.prototype.forEach.call(node.attributes, function (a) {
        if (a.name === 'name' || a.name.indexOf('hint-') === 0 || a.name === 'style') return;
        props[a.name.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); })] = interp(a.value, scope);
      });
      var key = name + '#' + (ctx.n++), inst = ctx.kids[key];
      if (!inst) {
        var C = compile(name, def.js); inst = ctx.kids[key] = new C(props);
        inst.__root = ctx.root; if (!def.frag) { def.frag = parseTpl(def.tpl); addHelmet(def.frag); }
      }
      inst.props = props;
      renderNodes(def.frag.childNodes, [inst.renderVals() || {}], ctx, out);
      return;
    }
    var el = node.cloneNode(false);
    Array.prototype.forEach.call(node.attributes, function (a) {
      if (a.value.indexOf('{{') < 0) return;
      var v = interp(a.value, scope); el.removeAttribute(a.name);
      if (/^on/i.test(a.name)) { if (typeof v === 'function') { el._dcOn = el._dcOn || {}; el._dcOn[a.name.slice(2).toLowerCase()] = v; } return; }
      if (a.name === 'style' && v && typeof v === 'object') { el.setAttribute('style', cssText(v)); return; }
      if (v === false || v == null) return;
      el.setAttribute(a.name, v === true ? '' : String(v));
    });
    var kids = renderNodes(node.childNodes, scope, ctx, []);
    for (var k = 0; k < kids.length; k++) el.appendChild(kids[k]);
    if (tag === 'template') { /* tiada */ }
    out.push(el);
  }
  function valOr(v) { return v == null ? '' : (typeof v === 'object' ? '' : v); }

  /* ---------------- Kemas kini tanpa membina semula (animasi kekal) ---------------- */
  function same(o, n) { return o.nodeType === n.nodeType && (o.nodeType !== 1 || (o.namespaceURI === n.namespaceURI && o.localName === n.localName)); }
  function morphChildren(parent, news) {
    var olds = Array.prototype.slice.call(parent.childNodes);
    for (var i = 0; i < news.length; i++) {
      var o = olds[i], n = news[i];
      if (!o) parent.appendChild(n);
      else if (same(o, n)) morphNode(o, n);
      else parent.replaceChild(n, o);
    }
    for (var j = news.length; j < olds.length; j++) parent.removeChild(olds[j]);
  }
  function morphNode(o, n) {
    if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; return; }
    if (o.nodeType !== 1) return;
    Array.prototype.slice.call(o.attributes).forEach(function (a) { if (!n.hasAttribute(a.name)) o.removeAttribute(a.name); });
    Array.prototype.forEach.call(n.attributes, function (a) { if (o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value); });
    o._dcOn = n._dcOn;
    morphChildren(o, Array.prototype.slice.call(n.childNodes));
  }
  ['click', 'input', 'change', 'keydown', 'keyup', 'submit', 'pointerdown', 'pointerup', 'mouseenter', 'mouseleave', 'focus', 'blur'].forEach(function (type) {
    document.addEventListener(type, function (e) {
      for (var el = e.target; el && el !== document; el = el.parentNode) {
        if (el._dcOn && el._dcOn[type]) { el._dcOn[type](e); if (type === 'submit') e.preventDefault(); return; }
      }
    }, true);
  });

  /* ---------------- Pasang halaman ---------------- */
  function mount() {
    var tplEl = document.getElementById('dc-tpl'), jsEl = document.getElementById('dc-js'), host = document.getElementById('dc-root');
    if (!tplEl || !host) return;
    var frag = parseTpl(tplEl.textContent); addHelmet(frag);
    var C = compile('page', jsEl ? jsEl.textContent : ''), inst = new C({});
    var root = { kids: {}, first: true };
    inst.__root = root;
    root.__update = function () {
      var ctx = { n: 0, kids: root.kids, root: root };
      var prevState = inst.__prevState || inst.state; inst.__prevState = null;
      var nodes = renderNodes(frag.childNodes, [inst.renderVals() || {}], ctx, []);
      morphChildren(host, nodes);
      if (root.first) { root.first = false; inst.componentDidMount && inst.componentDidMount(); }
      else inst.componentDidUpdate && inst.componentDidUpdate(inst.props, prevState);
    };
    root.__update();
    window.addEventListener('pagehide', function () { inst.componentWillUnmount && inst.componentWillUnmount(); });
  }

  /* ---------------- Saiz ikut skrin (reka bentuk 1440 × 900) ---------------- */
  function fit() {
    var st = document.getElementById('dc-stage'); if (!st) return;
    var z = Math.min(window.innerWidth / 1440, window.innerHeight / 900);
    st.style.zoom = z;
    st.style.marginTop = Math.max(0, (window.innerHeight / z - 900) / 2) + 'px';
  }
  window.addEventListener('resize', fit);

  /* ---------------- Peralihan halaman ---------------- */
  function veil() { var v = document.getElementById('dc-veil'); if (!v) { v = document.createElement('div'); v.id = 'dc-veil'; document.body.appendChild(v); } return v; }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || a.target === '_blank' || e.ctrlKey || e.metaKey) return;
    var h = a.getAttribute('href');
    if (!/\.html(\?|#|$)/.test(h) || /^https?:/.test(h)) return;
    e.preventDefault();
    document.body.classList.add('dc-leave');
    setTimeout(function () { location.href = h; }, 380);
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('dc-leave'); });

  /* ---------------- Permainan ---------------- */
  function modal(title, body, buttons) {
    var m = document.createElement('div'); m.className = 'dc-modal';
    m.innerHTML = '<div class="dc-mbox"><h3></h3><p></p><div class="dc-mact"></div></div>';
    m.querySelector('h3').textContent = title; m.querySelector('p').textContent = body;
    buttons.forEach(function (b) {
      var x = document.createElement('button'); x.textContent = b.t; x.className = b.red ? 'red' : '';
      x.onclick = function () { close(); b.f && b.f(); }; m.querySelector('.dc-mact').appendChild(x);
    });
    function close() { m.classList.remove('in'); setTimeout(function () { m.remove(); }, 250); }
    document.body.appendChild(m); requestAnimationFrame(function () { m.classList.add('in'); });
  }
  var GAMES = { eksplorasi: { nama: 'Eksplorasi Arkib', fail: { 1: 'games/eksplorasi-misi1/index.html', 2: 'games/eksplorasi-misi2/index.html', 3: 'games/eksplorasi-misi3/index.html', 4: 'games/eksplorasi-misi4/index.html', 5: 'games/eksplorasi-misi5/index.html', 6: 'games/eksplorasi-misi6/index.html', 7: 'games/eksplorasi-misi7/index.html' }, asal: 'games/eksplorasi-arkib.html' }, rentas: { nama: 'Rentas Pustaka', fail: { 1: 'games/rentas-pustaka-misi1.html', 2: 'games/rentas-pustaka-misi2.html', 3: 'games/rentas-pustaka-misi3.html', 4: 'games/rentas-pustaka-misi4.html', 5: 'games/rentas-pustaka-misi5.html', 6: 'games/rentas-pustaka-misi6.html', 7: 'games/rentas-pustaka-misi7.html' } } };
  var pending = null;
  function askPlayer(cb) {
    var P = {}; try { P = JSON.parse(localStorage.getItem('arkib0004.player') || '{}') || {}; } catch (e) { }
    var m = document.createElement('div'); m.className = 'dc-modal';
    var st = 'width:100%;box-sizing:border-box;margin-top:10px;padding:11px 12px;border-radius:8px;border:1.5px solid #8a6a2f;background:#140a04;color:#f4e6c6;font:inherit;font-size:18px;text-align:center';
    m.innerHTML = '<div class="dc-mbox"><h3>Siapa yang bermain?</h3><p style="font-size:16px">Nama anda direkodkan bersama markah supaya guru dapat melihatnya.</p>' +
      '<input class="pn" maxlength="40" placeholder="Nama penuh" autocomplete="off" style="' + st + '"><input class="pk" maxlength="20" placeholder="Kelas (cth. 5 Cekap)" autocomplete="off" style="' + st + '">' +
      '<div class="pe" style="color:#ff8a7a;min-height:22px;font-size:15px;margin-top:6px"></div><div class="dc-mact"></div></div>';
    var n = m.querySelector('.pn'), k = m.querySelector('.pk'), e = m.querySelector('.pe');
    n.value = P.nama || ''; k.value = P.kelas || '';
    function close() { m.classList.remove('in'); setTimeout(function () { m.remove(); }, 250); }
    function go() {
      var nama = n.value.trim(), kelas = k.value.trim();
      if (!nama) { e.textContent = 'Sila taip nama anda.'; n.focus(); return; }
      try { localStorage.setItem('arkib0004.player', JSON.stringify({ nama: nama, kelas: kelas })); } catch (x) { }
      close(); cb({ nama: nama, kelas: kelas });
    }
    [{ t: 'Batal', f: close }, { t: 'Mula ›', red: 1, f: go }].forEach(function (b) {
      var x = document.createElement('button'); x.textContent = b.t; x.className = b.red ? 'red' : ''; x.onclick = b.f; m.querySelector('.dc-mact').appendChild(x);
    });
    [n, k].forEach(function (i) { i.addEventListener('keydown', function (ev) { ev.stopPropagation(); if (ev.key === 'Enter') go(); }); });
    document.body.appendChild(m); requestAnimationFrame(function () { m.classList.add('in'); n.focus(); });
  }
  function openGame(key, misi, pl) {
    var g = GAMES[key]; if (!g) return;
    var fail = typeof g.fail === 'string' ? g.fail : (g.fail[misi] || g.asal);
    if (!fail) { modal(g.nama + ' · Misi ' + misi, 'Soalan ' + g.nama + ' untuk Misi ' + misi + ' belum dimasukkan. Buat masa ini, cubalah Eksplorasi Arkib.', [{ t: 'Faham', red: true }]); return; }
    if (!pl && SESI.peranan !== 'admin' && SESI.nama) pl = { nama: SESI.nama, kelas: SESI.kelas || '' };
    if (!pl) { askPlayer(function (p) { openGame(key, misi, p); }); return; }
    var ov = document.createElement('div'); ov.id = 'dc-game';
    ov.innerHTML = '<div class="bar"><button class="keluar">‹ Keluar</button><span></span><b>ARKIB <em>00:04</em></b></div><iframe allow="autoplay; fullscreen" allowfullscreen></iframe>';
    ov.querySelector('span').textContent = 'Misi ' + misi + ' · ' + g.nama;
    ov.querySelector('iframe').src = fail + '?misi=' + encodeURIComponent(misi) + '&nama=' + encodeURIComponent(pl.nama) + '&kelas=' + encodeURIComponent(pl.kelas || '');
    ov.querySelector('.keluar').onclick = function () {
      if (pending) return shut();
      modal('Keluar daripada permainan?', 'Kemajuan permainan yang belum selesai tidak akan disimpan.', [{ t: 'Teruskan bermain' }, { t: 'Ya, keluar', red: true, f: shut }]);
    };
    function shut() {
      ov.remove(); document.body.classList.remove('dc-ingame'); kunci();
      if (pending) { var r = pending; pending = null; modal('Tahniah!', 'Misi ' + r.misi + ' selesai — ' + (r.total ? r.correct + '/' + r.total + ' jawapan tepat, ' : '') + 'masa ' + Math.floor(r.timeSec / 60) + ' min ' + (r.timeSec % 60) + ' saat. Rekod telah disimpan.', [{ t: 'Teruskan', red: true }]); }
    }
    document.body.appendChild(ov); document.body.classList.add('dc-ingame');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-game]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var gk = b.getAttribute('data-game'), gm = b.getAttribute('data-misi') || '1';
    if (gk === 'eksplorasi' && !boleh(gm, 'rentas')) { modal('Permainan 2 masih berkunci', 'Selesaikan Permainan 1 (Rentas Pustaka) dahulu untuk membuka Permainan 2.', [{ t: 'Faham', red: true }]); return; }
    openGame(gk, gm);
  }, true);
  function saveRecord(r) {
    try {
      var d = JSON.parse(localStorage.getItem(REC_KEY) || 'null') || { records: [] };
      if (d.records.some(function (x) { return x.at === r.at; })) return false;
      d.records.push({ game: r.game, misi: +r.misi || 1, timeSec: Math.round(r.timeSec || 0), correct: r.correct || 0, total: r.total || 0, won: r.won !== false, at: r.at || Date.now() });
      localStorage.setItem(REC_KEY, JSON.stringify(d)); return true;
    } catch (e) { return false; }
  }
  window.addEventListener('message', function (e) {
    var r = e.data; if (!r || r.type !== 'arkib-result') return;
    r.at = r.at || Date.now(); if (saveRecord(r)) pending = r;
  });
  function absorbPending() {
    try { var p = JSON.parse(localStorage.getItem('arkib0004.pending') || '[]'); p.forEach(saveRecord); localStorage.removeItem('arkib0004.pending'); } catch (e) { }
  }

  /* ---------------- Kunci misi: Permainan 1 -> Permainan 2 -> Pengakhiran ---------------- */
  // Letak video pengakhiran setiap misi di sini, cth. 1: 'assets/pengakhiran-misi1.mp4'
  var PENGAKHIRAN = {};
  function gameDone(misi, key) {
    try { var d = JSON.parse(localStorage.getItem(REC_KEY) || 'null') || { records: [] }; return d.records.some(function (r) { return r.game === key && String(r.misi) === String(misi) && r.won !== false; }); } catch (e) { return false; }
  }
  var ADMIN_H = '23808dc83eacc025d55825572f56564620c7b7cd77ecc8dc745d846e04a70c9c', ADMIN_K = 'arkib0004.admin';
  function isAdmin() { try { return SESI.peranan === 'admin' && localStorage.getItem(ADMIN_K) === ADMIN_H; } catch (e) { return false; } }
  function sha(t) { return crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)).then(function (b) { return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join(''); }); }
  function mintaPin() {
    var m = document.createElement('div'); m.className = 'dc-modal';
    m.innerHTML = '<div class="dc-mbox"><h3>Mod Admin</h3><p style="font-size:16px">Masukkan PIN admin untuk membuka semua permainan dan pengakhiran pada peranti ini.</p>' +
      '<input class="pp" type="password" inputmode="numeric" maxlength="12" autocomplete="off" style="width:100%;box-sizing:border-box;margin-top:12px;padding:11px 12px;border-radius:8px;border:1.5px solid #8a6a2f;background:#140a04;color:#f4e6c6;font:inherit;font-size:20px;letter-spacing:.3em;text-align:center">' +
      '<div class="pe" style="color:#ff8a7a;min-height:22px;font-size:15px;margin-top:6px"></div><div class="dc-mact"></div></div>';
    var i = m.querySelector('.pp'), e = m.querySelector('.pe');
    function close() { m.classList.remove('in'); setTimeout(function () { m.remove(); }, 250); }
    function go() {
      sha('arkib0004:' + i.value.trim()).then(function (h) {
        if (h !== ADMIN_H) { e.textContent = 'PIN salah.'; i.value = ''; i.focus(); return; }
        try { localStorage.setItem(ADMIN_K, h); } catch (x) { }
        close(); kunci();
      }).catch(function () { e.textContent = 'Pelayar ini tidak dapat menyemak PIN.'; });
    }
    [{ t: 'Batal', f: close }, { t: 'Masuk', red: 1, f: go }].forEach(function (b) { var x = document.createElement('button'); x.textContent = b.t; x.className = b.red ? 'red' : ''; x.onclick = b.f; m.querySelector('.dc-mact').appendChild(x); });
    i.addEventListener('keydown', function (ev) { ev.stopPropagation(); if (ev.key === 'Enter') go(); });
    document.body.appendChild(m); requestAnimationFrame(function () { m.classList.add('in'); i.focus(); });
  }
  function boleh(misi, key) { return isAdmin() || gameDone(misi, key); }
  var IKON_KUNCI = '<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#f3d48a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="2" fill="rgba(60,30,10,.9)"></rect><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"></path><circle cx="12" cy="15.5" r="1.3" fill="#f3d48a"></circle></svg>';
  function kunci() {
    var a = document.querySelector('a[data-game="eksplorasi"]'); if (!a) return;
    var misi = a.getAttribute('data-misi') || '1', kad = a.parentElement, grid = kad.parentElement;
    var adm = isAdmin(), buka2 = boleh(misi, 'rentas'), siap = buka2 && boleh(misi, 'eksplorasi');
    var tb = kad.querySelector('.dc-kunci');
    if (!buka2 && !tb) {
      tb = document.createElement('div'); tb.className = 'dc-kunci';
      tb.style.cssText = 'position:absolute;inset:0;z-index:3;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(8,4,2,.78);backdrop-filter:grayscale(1);-webkit-backdrop-filter:grayscale(1);cursor:not-allowed;text-align:center;font-family:Cinzel,Georgia,serif;color:#f3d48a';
      tb.innerHTML = IKON_KUNCI + '<b style="font-size:24px;letter-spacing:.06em">BERKUNCI</b><span style="font-family:\'IM Fell English\',Georgia,serif;font-size:18px;color:#f4e6c6">Selesaikan Permainan 1 dahulu</span>';
      tb.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); modal('Permainan 2 masih berkunci', 'Selesaikan Permainan 1 (Rentas Pustaka) dahulu untuk membuka Permainan 2.', [{ t: 'Faham', red: true }]); });
      kad.appendChild(tb);
    } else if (buka2 && tb) tb.remove();
    var pg = grid.parentElement.querySelector('.dc-akhir');
    if (!pg) {
      pg = document.createElement('button'); pg.type = 'button'; pg.className = 'dc-akhir';
      pg.style.cssText = 'display:inline-flex;align-items:center;gap:10px;margin-top:-4px;padding:10px 30px;border-radius:999px;font-family:Cinzel,Georgia,serif;font-weight:700;font-size:18px;letter-spacing:.05em;cursor:pointer;transition:filter .2s';
      pg.addEventListener('click', function () {
        if (!boleh(misi, 'eksplorasi') || !boleh(misi, 'rentas')) { modal('Pengakhiran masih berkunci', 'Selesaikan Permainan 1 dan Permainan 2 dahulu untuk menonton pengakhiran Misi ' + misi + '.', [{ t: 'Faham', red: true }]); return; }
        tontonAkhir(misi);
      });
      grid.parentElement.appendChild(pg);
    }
    pg.innerHTML = siap ? '&#9654; Tonton Pengakhiran' : '&#128274; Pengakhiran &middot; berkunci';
    pg.style.color = siap ? '#3a1204' : 'rgba(244,230,198,.6)';
    pg.style.background = siap ? 'linear-gradient(180deg,#fbe18a,#e0aa3f 52%,#a8701a)' : 'rgba(10,5,2,.75)';
    pg.style.border = siap ? '1.5px solid #fff1b8' : '1.5px dashed rgba(214,174,92,.6)';
    pg.style.boxShadow = siap ? '0 0 22px rgba(255,200,90,.65)' : 'none';
  }
  function tontonAkhir(misi) {
    var src = PENGAKHIRAN[misi];
    if (!src) { modal('Tahniah! Misi ' + misi + ' selesai', 'Animasi pengakhiran untuk misi ini belum dimasukkan oleh guru.', [{ t: 'Faham', red: true }]); return; }
    var ov = document.createElement('div'); ov.id = 'dc-game';
    ov.innerHTML = '<div class="bar"><button class="keluar">&lsaquo; Keluar</button><span></span><b>ARKIB <em>00:04</em></b></div><video controls autoplay playsinline style="flex:1;width:100%;min-height:0;background:#000;object-fit:contain"></video>';
    ov.querySelector('span').textContent = 'Misi ' + misi + ' · Pengakhiran';
    ov.querySelector('video').src = src;
    ov.querySelector('.keluar').onclick = function () { ov.remove(); document.body.classList.remove('dc-ingame'); };
    document.body.appendChild(ov); document.body.classList.add('dc-ingame');
  }
  addEventListener('focus', function () { absorbPending(); kunci(); });
  addEventListener('pageshow', function () { kunci(); });

  /* ---------------- Cip sesi + Log keluar ---------------- */
  function cipSesi() {
    if (document.getElementById('dc-sesi')) return;
    var c = document.createElement('div'); c.id = 'dc-sesi';
    c.style.cssText = 'position:fixed;left:150px;bottom:14px;z-index:60;display:flex;align-items:center;gap:8px;padding:4px 4px 4px 12px;border-radius:999px;border:1px solid rgba(214,174,92,.7);background:rgba(20,10,5,.88);color:#f3d48a;font:700 13px Cinzel,Georgia,serif;letter-spacing:.03em;max-width:calc(100vw - 170px)';
    var lbl = { pelajar: 'Pelajar', guru: 'Guru', admin: 'Admin' }[SESI.peranan] || '';
    var t = document.createElement('span'); t.style.cssText = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
    t.textContent = lbl + (SESI.peranan === 'admin' ? '' : ' · ' + (SESI.nama || '') + (SESI.kelas ? ' (' + SESI.kelas + ')' : ''));
    var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Log keluar';
    b.style.cssText = 'flex:none;padding:5px 12px;border-radius:999px;border:1px solid #d6ae5c;background:linear-gradient(180deg,#8a1010,#4a0505);color:#f4e6c6;font:700 12px Cinzel,Georgia,serif;cursor:pointer';
    b.onclick = function () { modal('Log keluar?', 'Anda perlu log masuk semula untuk menggunakan laman ini.', [{ t: 'Batal' }, { t: 'Log keluar', red: true, f: function () { try { ['arkib0004.sesi', 'arkib0004.admin', 'arkib0004.player', 'arkib0004.pin'].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) { } location.replace('Masuk.html'); } }]); };
    c.appendChild(t); c.appendChild(b); document.body.appendChild(c);
  }

  /* ---------------- Habuk emas ---------------- */
  function dust() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = document.createElement('canvas'); cv.id = 'dc-dust'; document.body.appendChild(cv);
    var cx = cv.getContext('2d'), P = [], mx = -999, my = -999;
    function rs() { cv.width = innerWidth; cv.height = innerHeight; }
    rs(); addEventListener('resize', rs);
    for (var i = 0; i < 45; i++) P.push({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.5 + .4, vy: -Math.random() * .25 - .05, t: Math.random() * 6, a: Math.random() * .5 + .25 });
    addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; });
    (function f() {
      cx.clearRect(0, 0, cv.width, cv.height);
      P.forEach(function (p) {
        p.t += .02; p.y += p.vy; p.x += Math.sin(p.t) * .15;
        var dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy; if (d2 < 8000) { p.x += dx / 70; p.y += dy / 70; }
        if (p.y < -10) { p.y = innerHeight + 10; p.x = Math.random() * innerWidth; }
        cx.beginPath(); cx.fillStyle = 'rgba(255,205,130,' + (p.a * (.6 + .4 * Math.sin(p.t * 1.7))) + ')';
        cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
      });
      if (!document.body.classList.contains('dc-ingame')) requestAnimationFrame(f); else setTimeout(function () { requestAnimationFrame(f); }, 500);
    })();
  }

  document.addEventListener('DOMContentLoaded', function () {
    fit(); mount(); veil(); absorbPending(); kunci(); cipSesi(); dust();
    requestAnimationFrame(function () { document.body.classList.add('dc-ready'); });
  });
})();
