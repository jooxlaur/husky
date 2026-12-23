/* Husky — le moteur de dessin.
   Un dessin = une liste de traits. Chaque trait : [étape, sorte, chemin, options].
   Sortes : 'c' trait de construction (léger, gommé à l'étape D.g), 'l' contour, 'h' trait fin,
            'f' plein encre, 'w' plein blanc, 'u' couleur posée dessous, 'x' couleur posée dessus, 't' texte.
   Options : t = déplacement, k = échelle (pour garder la même épaisseur de trait), f = couleur, o = transparence, w = trait plus épais (1.5 = une fois et demie).
   L'étape 99 veut dire « la dernière étape ». */
'use strict';
var HK = (function () {
  var INK = '#27304a', RED = '#e5484d', CON = '#b7c3d8', PAPER = '#fffdf8';
  function circ(x, y, r) { return 'M' + (x - r) + ',' + y + 'a' + r + ',' + r + ' 0 1,0 ' + (2 * r) + ',0a' + r + ',' + r + ' 0 1,0 ' + (-2 * r) + ',0'; }
  function el(x, y, a, b) { return 'M' + (x - a) + ',' + y + 'a' + a + ',' + b + ' 0 1,0 ' + (2 * a) + ',0a' + a + ',' + b + ' 0 1,0 ' + (-2 * a) + ',0'; }
  /* T : déplace une liste de traits. k = échelle utilisée dans le déplacement. */
  function T(tf, list, k) {
    return list.map(function (e) {
      var o = Object.assign({}, e[3] || {});
      o.t = tf + (o.t ? ' ' + o.t : '');
      if (k) o.k = (o.k || 1) * k;
      return [e[0], e[1], e[2], o];
    });
  }
  /* at : donne la même étape à une liste de [sorte, chemin, options]. */
  function at(s, list) { return list.map(function (e) { return [s, e[0], e[1], e[2]]; }); }
  /* mir : ajoute le reflet (gauche-droite autour de x = 0). */
  function mir(list) { return list.concat(T('scale(-1,1)', list)); }
  /* mirX : reflet autour de x = 200 (dessins sur 400). */
  function mirX(list) { return list.concat(T('translate(400,0) scale(-1,1)', list)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  /* anim = vrai : les traits de l'étape en cours portent data-a, pour que l'app les anime
     (s = trait qui se trace, f = apparaît, c = couleur qui arrive, o = trait léger qui s'efface). */
  function inner(D, st, anim) {
    var n = D.n, big = D.vb === 400, wl = big ? 2.4 : 2.1, wh = big ? 1.4 : 1.25, a = '', b = '';
    for (var i = 0; i < D.e.length; i++) {
      var e = D.e[i], s = e[0] === 99 ? n : e[0], k = e[1], d = e[2], o = e[3] || {};
      if (s > st) continue;
      var out = false;
      if (k === 'c' && D.g && st >= D.g) { if (!(anim && st === D.g)) continue; out = true; }
      var cur = s === st && st < n, t = o.t ? ' transform="' + o.t + '"' : '', sc = o.k || 1, now = anim && s === st, fa = now ? ' data-a="f"' : '';
      if (k === 'u') { a += '<path d="' + d + '" fill="' + o.f + '"' + t + fa + '/>'; continue; }
      if (k === 'x') { b += '<path d="' + d + '" fill="' + o.f + '" opacity="' + (o.o || 1) + '"' + t + fa + '/>'; continue; }
      if (k === 'w') { b += '<path d="' + d + '" fill="#fff"' + t + fa + '/>'; continue; }
      if (k === 'f') { b += '<path d="' + d + '" fill="' + (cur ? RED : INK) + '"' + t + fa + '/>'; continue; }
      if (k === 't') { b += '<text x="' + o.x + '" y="' + o.y + '" font-size="' + o.z + '" font-weight="800" font-family="Nunito,ui-rounded,sans-serif" fill="' + (cur ? RED : (st >= n && o.f ? o.f : INK)) + '"' + fa + '>' + esc(d) + '</text>'; continue; }
      var fill = o.f ? (st >= n ? o.f : PAPER) : 'none';
      var w = (k === 'l' ? wl : wh) * (o.w || 1) / sc;
      b += '<path d="' + d + '" fill="' + fill + '" stroke="' + (cur ? RED : (k === 'c' ? CON : INK)) + '" stroke-width="' + w.toFixed(2) + '" stroke-linecap="round" stroke-linejoin="round"' + t +
        (out ? ' data-a="o"' : now ? ' data-a="s" data-k="' + sc + '"' : anim && o.f && st >= n ? ' data-a="c"' : '') + '/>';
    }
    return (D.tf ? '<g transform="' + D.tf + '">' : '<g>') + a + b + '</g>';
  }
  function svg(D, st, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 ' + D.vb + ' ' + D.vb + '" aria-hidden="true">' + inner(D, st == null ? D.n : st) + '</svg>';
  }
  var LIST = [];
  /* add : range un dessin. x = les phrases, une par étape. */
  function add(D) {
    D.n = D.x.length;
    var max = 0;
    D.e.forEach(function (e) { if (e[0] !== 99 && e[0] > max) max = e[0]; });
    if (max > D.n || (D.g && D.g > D.n)) console.error('Husky : étapes sans phrase dans', D.id, max, D.n);
    LIST.push(D);
  }
  return { circ: circ, el: el, T: T, at: at, mir: mir, mirX: mirX, inner: inner, svg: svg, add: add, LIST: LIST, PAPER: PAPER };
})();
