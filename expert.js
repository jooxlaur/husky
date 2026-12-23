/* Husky — les dessins « Expert » : noir et blanc, poils en mèches, taches du pelage.
   Ordre des étapes : formes légères, contour, mèches, gomme, limites des taches, noir, détails, couleur.
   Dessins originaux : les modèles de l'auteur servent pour le style, jamais pour être recopiés. */
'use strict';
(function () {
  var circ = HK.circ;
  var SH = '#e3e6ee', BLU = '#6fb7e6', PNK = '#ecc9c6', BOLD = { w: 1.45 };
  function L(s, k, list, o) { return list.map(function (d) { return [s, k, d, o]; }); }
  function U(d, f) { return [99, 'u', d, { f: f || SH }]; }
  function X(d, f) { return [99, 'x', d, { f: f }]; }
  /* lk : une ligne de mèches. pts = les points (creux, pointe, creux, pointe…), bx/by = le sens où le poil se courbe.
     Rend d (le chemin entier), seg (sans le point de départ) et rev (le même chemin parcouru à l'envers). */
  function lk(pts, bx, by) {
    var seg = '', rev = '', i, a, p, len, c;
    function r(v) { return Math.round(v * 10) / 10; }
    for (i = 1; i < pts.length; i++) {
      a = pts[i - 1]; p = pts[i]; len = Math.sqrt((p[0] - a[0]) * (p[0] - a[0]) + (p[1] - a[1]) * (p[1] - a[1]));
      c = r((a[0] + p[0]) / 2 + bx * len) + ',' + r((a[1] + p[1]) / 2 + by * len);
      seg += ' Q' + c + ' ' + p[0] + ',' + p[1];
      rev = ' Q' + c + ' ' + a[0] + ',' + a[1] + rev;
    }
    return { d: 'M' + pts[0][0] + ',' + pts[0][1] + seg, seg: seg, rev: rev };
  }
  var tGomme = 'Gomme tous les traits légers. Il ne reste que ton contour.';

  /* 1. Tête de profil. Version de base : 16 étapes. Version plus poussée : 4 étapes de plus (base: 16). */
  var GRY = '#aab2c3';
  var EYE = 'M172,158 Q182,134 206,140 Q198,158 172,158 Z';
  var SPOT = 'M180,134 Q188,120 206,124 Q198,134 180,134 Z';
  var TOP = ' L152,166 Q160,164 164,150 Q168,124 188,110 Q206,100 228,96';
  var EAR_N = 'M228,96 Q226,56 248,26 Q256,18 264,30 Q288,66 298,112';
  var EAR_F = 'M204,102 Q198,70 210,50 Q216,44 222,52 Q228,60 230,67';
  var EAR_IN = 'M240,100 Q240,64 252,42 Q258,36 264,48 Q278,76 284,104';
  var EAR_T = lk([[240, 100], [246, 84], [252, 98], [259, 80], [265, 100], [273, 86], [278, 102], [284, 104]], 0.08, 0);
  var RUFF_A = lk([[272, 140], [286, 172], [266, 170], [276, 204], [254, 198], [260, 232], [238, 222], [238, 256], [218, 242], [210, 268]], 0.2, -0.1);
  var RUFF_B = lk([[210, 268], [198, 250], [180, 250]], 0.2, -0.1);
  var MASK_L = lk([[210, 160], [220, 178], [228, 163], [242, 183], [248, 164], [262, 174], [272, 140]], 0.12, 0.08);
  var MASK = 'M148,167 Q160,172 178,169 Q196,168 210,160' + MASK_L.seg;
  var MASK_R = MASK_L.rev + ' Q196,168 178,169 Q160,172 148,167';
  var NECK_B = ' Q330,130 344,170 L336,174 Q360,212 362,258 L354,262 Q366,296 364,332';
  var TUF_A = lk([[166, 354], [180, 380], [196, 356], [214, 386], [232, 358], [254, 388]], 0.14, 0);
  var TUF_B = lk([[254, 388], [276, 360], [300, 386], [320, 356], [342, 378], [352, 348], [364, 332]], 0.14, 0);
  var NECK_W = lk([[210, 268], [244, 292], [230, 294], [252, 322], [238, 326], [264, 352], [252, 358], [254, 388]], 0.2, -0.1);
  var STREAKS = ['M298,142 Q318,168 318,202 Q305,178 298,142 Z', 'M324,200 Q342,234 340,272 Q328,240 324,200 Z',
    'M288,216 Q306,250 304,290 Q292,256 288,216 Z', 'M316,280 Q332,310 328,344 Q318,314 316,280 Z', 'M270,276 Q288,306 284,340 Q274,310 270,276 Z'];
  var EAR_HOLE = EAR_IN + EAR_T.rev + ' Z';
  /* la version plus poussée : une bande de mèches grises entre le poitrail blanc et le cou noir, du gris sur le museau, du noir en plus, des traits fins */
  var GW = lk([[198, 250], [226, 294], [214, 296], [236, 326], [224, 330], [240, 352], [232, 358]], 0.2, -0.1);
  var G_BAND = GW.d + lk([[232, 358], [254, 388]], 0.14, 0).seg + NECK_W.rev + lk([[210, 268], [198, 250]], 0.2, -0.1).seg + ' Z';
  var G_NOSE = 'M148,167 L104,178.5 Q126,181 150,177 Q157,175 161,171 Z';
  var JAW_G = 'M100,224 Q102,236 116,238 Q146,241 180,250 L177,241 Q146,233 118,231 Q107,230 105,224 Z';
  var S16 = function (k, d, f) { return [16, k, d, { f: f }]; };
  HK.add({ id: 'e-profil', sty: 'e', fam: 'portrait', t: 'Tête de profil', vb: 400, g: 10, base: 16,
    e: [].concat(
      [S16('u', 'M180,250 Q188,274 180,300 L188,298 L206,272 L198,250 Z', SH), S16('u', 'M184,304 Q184,330 166,354 L180,380 L196,356 Q204,330 194,304 Z', SH),
        S16('u', 'M110,231 Q144,237 176,244 L180,250 Q146,241 116,238 Z', SH)],
      [[1, 'c', circ(228, 160, 66)], [1, 'c', 'M162,152 L72,182 L78,212 L176,246']],
      L(2, 'c', ['M228,96 L254,20 L298,112', 'M204,102 L214,46 L234,88', 'M298,112 Q350,180 364,332', 'M180,250 Q190,300 166,354']),
      /* le noir, posé sous les traits */
      [[13, 'f', 'M148,167' + TOP + ' L230,91 L297,106 L298,112 Q292,128 272,140' + MASK_R + ' Z'],
        [13, 'f', EAR_F + ' L228,96 L204,102 Z'], [13, 'f', EAR_N + ' Z'],
        [14, 'f', 'M270,138 Q289,125 296,109 L298,112' + NECK_B + TUF_B.rev + NECK_W.rev + RUFF_A.rev + ' Z']],
      /* le blanc gardé dans le noir */
      [[13, 'w', SPOT], [13, 'w', EYE], [13, 'w', EAR_HOLE]],
      L(14, 'w', STREAKS),
      [S16('x', circ(189, 148, 6), BLU), S16('x', EAR_HOLE, PNK)],
      /* le gris de la version plus poussée */
      [[20, 'x', G_BAND, { f: GRY }], [20, 'x', G_NOSE, { f: GRY }], [20, 'x', STREAKS[1], { f: GRY }], [20, 'x', STREAKS[3], { f: GRY }], [20, 'x', JAW_G, { f: GRY }],
        [20, 'x', 'M240,100' + EAR_T.seg + ' L282,92 Q262,84 242,88 Z', { f: '#c99a98' }]],
      /* les traits */
      [[3, 'l', 'M94,181' + TOP, BOLD],
        [3, 'f', 'M92,180 Q80,176 72,184 Q66,194 74,204 Q84,210 96,202 Q104,192 92,180 Z']],
      [[4, 'l', 'M84,208 Q86,220 98,221 Q130,219 152,226 Q166,230 176,218'], [4, 'l', 'M100,222 Q102,236 116,238 Q146,241 180,250', BOLD]],
      [[5, 'l', EYE], [5, 'h', circ(189, 148, 6)], [5, 'f', circ(189, 148, 2.6)], [5, 'l', 'M206,140 Q218,134 226,124'], [5, 'h', 'M172,158 L165,164']],
      L(6, 'l', [EAR_F, EAR_N], BOLD), [[6, 'l', EAR_IN], [6, 'h', EAR_T.d]],
      [[7, 'l', RUFF_A.d + RUFF_B.seg]],
      L(8, 'l', ['M298,112' + NECK_B, 'M180,250 Q188,274 180,300 L188,298 Q186,328 166,354'], BOLD),
      [[9, 'l', TUF_A.d + TUF_B.seg, BOLD]],
      L(11, 'l', [MASK, SPOT]),
      [[12, 'l', NECK_W.d]], L(12, 'h', STREAKS),
      [[15, 'f', circ(110, 200, 1.5)], [15, 'f', circ(120, 205, 1.5)], [15, 'f', circ(131, 201, 1.5)], [15, 'f', circ(120, 194, 1.5)], [15, 'f', circ(141, 206, 1.5)]],
      L(15, 'h', ['M250,98 L251,72', 'M259,98 L259,62', 'M268,100 L266,76', 'M196,196 q6,2 10,8', 'M206,208 q6,4 8,10', 'M184,214 q6,0 10,4', 'M152,186 Q162,192 174,190',
        'M212,282 q4,6 4,12', 'M190,306 q4,6 4,12', 'M118,178 l10,-3', 'M134,173 l10,-3']),
      [[17, 'l', GW.d], [17, 'h', 'M104,178.5 Q126,181 150,177 Q157,175 161,171']],
      L(18, 'f', ['M211,162 Q218,180 221,194 Q223,178 227,164 Z',
        'M268,166 Q258,166 252,160 Q260,168 266,174 Z', 'M256,194 Q246,194 240,188 Q248,196 254,202 Z', 'M240,218 Q230,218 224,212 Q232,220 238,226 Z', 'M220,238 Q211,238 206,232 Q213,240 218,246 Z',
        'M172,158 Q182,134 206,140 Q186,139 172,158 Z', 'M150,225 Q166,232 177,217 Q168,225 150,223 Z']),
      L(19, 'h', ['M120,205 Q116,218 106,228', 'M131,201 Q130,216 124,230', 'M141,206 Q142,220 138,232', 'M130,240 l-2,6', 'M146,242 l-2,6', 'M162,246 l-2,6',
        'M104,186 l8,-2', 'M146,176 l8,-2', 'M246,96 L247,82', 'M272,99 L271,86', 'M160,200 q8,2 12,8', 'M186,226 q6,2 8,8', 'M200,290 q4,6 4,12', 'M206,330 q4,6 4,12', 'M192,350 q3,5 3,10']),
      [[15, 'w', 'M76,190 Q80,183 88,185 Q82,187 80,193 Z'], [15, 'w', circ(187.2, 146.6, 1.4)]]),
    x: ['Au crayon, sans appuyer : un grand cercle pour le crâne. Devant, une forme de bec pour le museau, plus étroite au bout.',
      'Toujours léger : deux triangles pour les oreilles, celle de derrière plus petite. Puis deux lignes qui descendent pour le cou, bien large.',
      'Maintenant, appuie. Pars de la truffe : le museau monte tout droit, puis le front se redresse d’un coup devant l’œil et s’arrondit jusqu’à l’oreille. La truffe : une petite poire que tu noircis.',
      'La bouche : elle part sous la truffe, longe le museau et remonte un peu au coin, comme un sourire. Dessous, la mâchoire.',
      'L’œil en amande, penché. Dedans un rond, et au milieu un point noir. Ajoute un trait qui part du coin de l’œil vers l’oreille.',
      'Les oreilles : hautes, arrondies au bout, celle de derrière plus courte. Dans la grande, dessine l’intérieur et des poils pointus à la base.',
      'Les poils de la joue : des mèches pointues, comme des flammes, qui partent de sous l’oreille et descendent jusqu’à la mâchoire. Fais-les de tailles différentes.',
      'Le cou. Derrière, une ligne qui descend avec deux petits décrochés : ce sont des mèches. Devant, la gorge.',
      'Le bas du dessin : de grandes mèches pointues, un peu courbées, toutes dans le même sens.',
      tGomme,
      'La limite du masque : elle part du museau, passe sous l’œil, puis remonte en mèches vers l’oreille. Au-dessus de l’œil, un petit sourcil en forme de haricot.',
      'Sur le cou, une ligne de mèches qui descend : elle sépare le poitrail blanc du cou sombre. Dans le cou, dessine cinq mèches en forme de feuille.',
      'Noircis le dessus de la tête et les oreilles. Garde en blanc le sourcil, l’œil et l’intérieur de la grande oreille.',
      'Noircis le cou, sans toucher aux cinq mèches : elles restent blanches et font briller le poil.',
      'Les détails : les points des moustaches, des poils dans l’oreille, des petits traits courbés sur la joue et le poitrail. Un reflet blanc sur la truffe et dans l’œil.',
      'Pour finir : l’œil en bleu, l’intérieur de l’oreille en rose, un peu de gris sous la mâchoire et sur le poitrail.',
      'Pour aller plus loin. Sur le poitrail, trace une deuxième ligne de mèches, à côté de la première : entre les deux, ce sera gris. Sur le museau, une ligne fine juste sous le dessus.',
      'Du noir en plus. Allonge une mèche du masque vers la joue, glisse une petite pointe noire entre les mèches de la joue, épaissis le haut de l’œil et le coin de la bouche.',
      'Les traits fins, sans appuyer : trois moustaches, des petits poils sous la mâchoire, sur le museau, dans l’oreille et sur le poitrail.',
      'Au crayon gris : la bande de mèches du poitrail, le dessus du museau, le dessous de la mâchoire, le fond de l’oreille et deux des mèches du cou. Ton husky a maintenant du relief.'] });
})();
