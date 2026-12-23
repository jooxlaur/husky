/* Husky — les écrans : accueil, liste, dessin pas à pas. */
'use strict';
(function () {
  var app = document.getElementById('app');
  var FAMS = [['portrait', 'Portraits'], ['calme', 'Au calme'], ['bouge', 'En mouvement'], ['jeu', 'Jeux'], ['enfant', 'Avec un enfant'], ['vie', 'La vie de husky']];
  var STY = { f: { t: 'Faciles', d: 'Des huskys tout ronds et souriants' }, r: { t: 'Réalistes', d: 'Comme un vrai dessinateur' }, e: { t: 'Expert', d: 'Noir et blanc, poils en mèches' } };
  var cur = null, st = 1, plus = false;
  /* fin : la dernière étape de la version de base. lim : la dernière étape à l'écran (base, ou tout si « plus loin »). */
  function fin(d) { return d.base || d.n; }
  function lim() { return plus ? cur.n : fin(cur); }
  function byId(id) { for (var i = 0; i < HK.LIST.length; i++) if (HK.LIST[i].id === id) return HK.LIST[i]; return null; }
  function ofSty(s) { return HK.LIST.filter(function (d) { return d.sty === s; }); }
  function plural(n, w) { return n + ' ' + w + (n > 1 ? 's' : ''); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  /* fmt : met un texte d'étape en forme. Une phrase par ligne, le nom de ce qu'on dessine en gras,
     et pas de « : », « ! » ou « ? » tout seul en début de ligne. */
  function fmt(t) {
    t = t.replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
    var parts = t.replace(/([.!?…])\s+(?=[A-ZÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŒ«])/g, '$1\n').split('\n');
    return parts.map(function (p, i) {
      var m = /^([^:.;!?]{3,34})\u00a0: /.exec(p), h = esc(p);
      if (m) h = '<b>' + esc(m[1]) + '</b>' + esc(p.slice(m[1].length));
      else if (i === 0 && parts.length > 1 && p.length <= 30) h = '<b>' + h + '</b>';
      return '<span class="ln">' + h + '</span>';
    }).join('');
  }
  /* animate : trace les traits de l'étape l'un après l'autre, à la vitesse d'un crayon. */
  var CALM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animate(pic, D) {
    if (CALM) return;
    var els = pic.querySelectorAll('[data-a]'), speed = D.vb * 0.6, t = 0, plan = [], i, e, a, len, d;
    for (i = 0; i < els.length; i++) {
      e = els[i]; a = e.getAttribute('data-a');
      if (a === 's') {
        len = e.getTotalLength ? e.getTotalLength() : 0;
        if (!len) continue;
        d = Math.max(0.2, Math.min(1.4, len * (+e.getAttribute('data-k') || 1) / speed));
        plan.push([e, a, t, d, len]); t += d + 0.06;
      } else if (a === 'f') { plan.push([e, a, t, 0.45]); t += 0.3; } else plan.push([e, a, 0, 0.8]);
    }
    var kf = t > 6 ? 6 / t : 1;
    plan.forEach(function (p) {
      var s = p[0].style, t0 = (p[2] * kf).toFixed(2) + 's ';
      if (p[1] === 's') {
        s.strokeDasharray = p[4] + ' ' + (p[4] + 10); s.setProperty('--l', p[4]);
        s.animation = 'hk-draw ' + (p[3] * kf).toFixed(2) + 's linear ' + t0 + 'both';
      } else if (p[1] === 'f') s.animation = 'hk-fade .45s ease ' + t0 + 'both';
      else if (p[1] === 'c') s.animation = 'hk-col .8s ease both';
      else s.animation = 'hk-out .8s ease forwards';
    });
  }
  var BACK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function home() {
    document.title = 'Husky';
    var h = '<section class="home"><h1>Husky</h1><div class="hero">' + HK.svg(byId('f-portrait')) + '</div>' +
      '<p class="sub">Apprends à dessiner des huskys, un trait après l’autre.</p><div class="choices">';
    ['f', 'r', 'e'].forEach(function (s) {
      var l = ofSty(s);
      if (!l.length) return;
      h += '<a class="choice" href="#' + s + '">' + HK.svg(l[s === 'f' ? 1 : s === 'r' ? 2 : 0], fin(l[s === 'f' ? 1 : s === 'r' ? 2 : 0])) + '<div><b>' + STY[s].t + '</b><span>' + STY[s].d + ' · ' + plural(l.length, 'dessin') + '</span></div></a>';
    });
    app.innerHTML = h + '</div><p class="foot">Il te faut une feuille, un crayon, une gomme… et des crayons de couleur.</p></section>';
  }

  function list(s) {
    document.title = 'Husky · ' + STY[s].t;
    var l = ofSty(s);
    var h = '<div class="top"><a class="back" href="#" aria-label="Retour à l’accueil">' + BACK + '</a><div><h2>' + STY[s].t + '</h2><div class="cnt">' + plural(l.length, 'dessin') + '</div></div></div>';
    FAMS.forEach(function (f) {
      var ds = l.filter(function (d) { return d.fam === f[0]; });
      if (!ds.length) return;
      h += '<h3 class="fam">' + f[1] + '</h3><div class="grid">';
      ds.forEach(function (d) { h += '<a class="card" href="#d-' + d.id + '">' + HK.svg(d, fin(d)) + '<b>' + d.t + '</b><span>' + fin(d) + ' étapes' + (d.base ? ' (+' + (d.n - d.base) + ')' : '') + '</span></a>'; });
      h += '</div>';
    });
    app.innerHTML = h;
  }

  function draw(D) {
    cur = D; st = 1; plus = false;
    document.title = 'Husky · ' + D.t;
    app.innerHTML = '<div class="top"><a class="back" href="#' + D.sty + '" aria-label="Retour à la liste">' + BACK + '</a><div><h2>' + D.t + '</h2><div class="cnt">' + STY[D.sty].t + '</div></div></div>' +
      '<div class="draw"><div class="sheet"><svg id="pic" viewBox="0 0 ' + D.vb + ' ' + D.vb + '" role="img"></svg></div>' +
      '<div class="side"><div class="bar"><i id="bar"></i></div><div class="steprow"><div class="step" id="step"></div>' + (CALM ? '' : '<button class="replay" id="replay" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>Revoir le tracé</button>') + '</div><div class="txt" id="txt" aria-live="polite"></div>' +
      '<div class="nav"><button class="prev" id="prev" type="button">Retour</button><button class="next" id="next" type="button">Suivant</button></div>' +
      '<div id="end"></div>' +
      '<div class="key"><span><i style="background:var(--red)"></i>le trait à faire maintenant</span>' + (D.g ? '<span><i style="background:#b7c3d8"></i>trait léger, à gommer plus tard</span>' : '') + '</div></div></div>';
    document.getElementById('prev').onclick = function () { go(-1); };
    document.getElementById('next').onclick = function () { go(1); };
    var rp = document.getElementById('replay');
    if (rp) rp.onclick = function () { var pic = document.getElementById('pic'); pic.innerHTML = HK.inner(cur, st, true); animate(pic, cur); };
    paint();
  }
  function go(d) {
    if (!cur) return;
    if (d > 0 && st >= lim()) { st = 1; plus = false; } else { st = Math.max(1, Math.min(lim(), st + d)); }
    paint();
  }
  function paint() {
    var D = cur, n = lim(), last = st >= n;
    var pic = document.getElementById('pic');
    pic.innerHTML = HK.inner(D, st, true);
    animate(pic, D);
    pic.setAttribute('aria-label', D.t + ', étape ' + st + ' sur ' + D.n);
    document.getElementById('bar').style.width = (100 * st / n) + '%';
    document.getElementById('step').textContent = 'Étape ' + st + ' sur ' + n + (plus ? ' · version plus poussée' : '');
    document.getElementById('txt').innerHTML = fmt(D.x[st - 1]);
    document.getElementById('prev').disabled = st === 1;
    document.getElementById('next').textContent = last ? 'Recommencer' : 'Suivant';
    var end = '';
    if (last) {
      var l = ofSty(D.sty), i = l.indexOf(D), nx = l[(i + 1) % l.length];
      end = '<div class="done">' + (plus ? 'Version plus poussée terminée. Bravo, c’est du travail d’artiste !' : 'Ton husky est terminé. Bravo !') + '</div>' +
        (D.base && !plus ? '<button class="plus" id="plus" type="button"><b>Aller plus loin</b><span>' + (D.n - D.base) + ' étapes de plus, pour un husky encore plus détaillé</span></button>' : '') + (nx === D ? '' : '<div class="more" style="margin-top:10px"><a href="#d-' + nx.id + '">Dessin suivant : ' + nx.t + '</a></div>');
    }
    document.getElementById('end').innerHTML = end;
    var pb = document.getElementById('plus');
    if (pb) pb.onclick = function () { plus = true; st = cur.base + 1; paint(); };
  }

  function route() {
    var h = location.hash.replace(/^#/, '');
    cur = null;
    if (STY[h]) list(h);
    else if (h.indexOf('d-') === 0 && byId(h.slice(2))) draw(byId(h.slice(2)));
    else home();
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  document.addEventListener('keydown', function (e) {
    if (!cur) return;
    if (e.key === 'ArrowRight') { if (st < lim()) go(1); } else if (e.key === 'ArrowLeft') go(-1);
  });
  route();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
})();
