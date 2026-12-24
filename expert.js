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
  var NECK_B = ' Q324,132 334,170 L326,174 Q346,212 348,258 L340,262 Q352,296 350,332';
  var TUF_A = lk([[166, 354], [180, 380], [196, 356], [214, 386], [232, 358], [254, 388]], 0.14, 0);
  var TUF_B = lk([[254, 388], [276, 360], [300, 386], [318, 356], [334, 378], [342, 350], [350, 332]], 0.14, 0);
  var NECK_W = lk([[210, 268], [244, 292], [230, 294], [252, 322], [238, 326], [264, 352], [252, 358], [254, 388]], 0.2, -0.1);
  var STREAKS = ['M298,142 Q318,168 318,202 Q305,178 298,142 Z', 'M312,200 Q330,234 328,272 Q316,240 312,200 Z',
    'M288,216 Q306,250 304,290 Q292,256 288,216 Z', 'M308,280 Q324,310 320,344 Q310,314 308,280 Z', 'M270,276 Q288,306 284,340 Q274,310 270,276 Z'];
  var EAR_HOLE = EAR_IN + EAR_T.rev + ' Z';
  /* la version plus poussée : une bande de mèches grises entre le poitrail blanc et le cou noir, du gris sur le museau, du noir en plus, des traits fins */
  var GW = lk([[198, 250], [226, 294], [214, 296], [236, 326], [224, 330], [240, 352], [232, 358]], 0.2, -0.1);
  var G_BAND = GW.d + lk([[232, 358], [254, 388]], 0.14, 0).seg + NECK_W.rev + lk([[210, 268], [198, 250]], 0.2, -0.1).seg + ' Z';
  var G_NOSE = 'M148,167 L110,177 Q130,180 150,177 Q157,175 161,171 Z';
  var JAW_G = 'M107,226 Q108,241 124,244 Q150,246 180,250 L177,242 Q150,238 126,236 Q114,235 112,226 Z';
  var S16 = function (k, d, f) { return [16, k, d, { f: f }]; };
  /* le museau : assez court et épais (aussi long que le crâne, pas pointu) */
  var P_TOP0 = 'M102,179', P_NOSE = 'M100,178 Q88,174 80,182 Q74,192 82,202 Q92,208 104,200 Q112,190 100,178 Z';
  var P_MOUTH = 'M92,206 Q93,221 106,223 Q134,222 154,229 Q167,233 177,221', P_JAW = 'M107,224 Q108,241 124,244 Q150,246 180,250';
  var P_CORNER = 'M152,228 Q167,235 178,220 Q169,228 152,226 Z', P_SHINE = 'M84,188 Q88,181 96,183 Q90,185 88,191 Z';
  HK.add({ id: 'e-profil', sty: 'e', fam: 'portrait', t: 'Tête de profil', vb: 400, g: 10, base: 16,
    e: [].concat(
      [S16('u', 'M180,250 Q188,274 180,300 L188,298 L206,272 L198,250 Z', SH), S16('u', 'M184,304 Q184,330 166,354 L180,380 L196,356 Q204,330 194,304 Z', SH),
        S16('u', 'M116,236 Q146,240 176,244 L180,250 Q150,246 124,244 Z', SH)],
      [[1, 'c', circ(228, 160, 66)], [1, 'c', 'M162,152 L80,180 L84,224 L176,248']],
      L(2, 'c', ['M228,96 L254,20 L298,112', 'M204,102 L214,46 L234,88', 'M298,112 Q338,180 350,332', 'M180,250 Q190,300 166,354']),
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
      [[3, 'l', P_TOP0 + TOP, BOLD], [3, 'f', P_NOSE]],
      [[4, 'l', P_MOUTH], [4, 'l', P_JAW, BOLD]],
      [[5, 'l', EYE], [5, 'h', circ(189, 148, 6)], [5, 'f', circ(189, 148, 2.6)], [5, 'l', 'M206,140 Q218,134 226,124'], [5, 'h', 'M172,158 L165,164']],
      L(6, 'l', [EAR_F, EAR_N], BOLD), [[6, 'l', EAR_IN], [6, 'h', EAR_T.d]],
      [[7, 'l', RUFF_A.d + RUFF_B.seg]],
      L(8, 'l', ['M298,112' + NECK_B, 'M180,250 Q188,274 180,300 L188,298 Q186,328 166,354'], BOLD),
      [[9, 'l', TUF_A.d + TUF_B.seg, BOLD]],
      L(11, 'l', [MASK, SPOT]),
      [[12, 'l', NECK_W.d]], L(12, 'h', STREAKS),
      [[15, 'f', circ(116, 203, 1.5)], [15, 'f', circ(126, 208, 1.5)], [15, 'f', circ(137, 204, 1.5)], [15, 'f', circ(126, 197, 1.5)], [15, 'f', circ(146, 209, 1.5)]],
      L(15, 'h', ['M250,98 L251,72', 'M259,98 L259,62', 'M268,100 L266,76', 'M196,196 q6,2 10,8', 'M206,208 q6,4 8,10', 'M184,214 q6,0 10,4', 'M152,186 Q162,192 174,190',
        'M212,282 q4,6 4,12', 'M190,306 q4,6 4,12', 'M124,177 l10,-3', 'M138,172 l10,-3']),
      [[17, 'l', GW.d], [17, 'h', 'M110,177 Q130,180 150,177 Q157,175 161,171']],
      L(18, 'f', ['M211,162 Q218,180 221,194 Q223,178 227,164 Z',
        'M268,166 Q258,166 252,160 Q260,168 266,174 Z', 'M256,194 Q246,194 240,188 Q248,196 254,202 Z', 'M240,218 Q230,218 224,212 Q232,220 238,226 Z', 'M220,238 Q211,238 206,232 Q213,240 218,246 Z',
        'M172,158 Q182,134 206,140 Q186,139 172,158 Z', P_CORNER]),
      L(19, 'h', ['M126,208 Q122,221 112,231', 'M137,204 Q136,219 130,233', 'M146,209 Q147,223 143,235', 'M134,246 l-2,6', 'M148,247 l-2,6', 'M162,248 l-2,6',
        'M112,185 l8,-2', 'M146,176 l8,-2', 'M246,96 L247,82', 'M272,99 L271,86', 'M160,200 q8,2 12,8', 'M186,226 q6,2 8,8', 'M200,290 q4,6 4,12', 'M206,330 q4,6 4,12', 'M192,350 q3,5 3,10']),
      [[15, 'w', P_SHINE], [15, 'w', circ(187.2, 146.6, 1.4)]]),
    x: ['Au crayon, sans appuyer : un grand cercle pour le crâne. Devant, une forme de coin pour le museau : assez courte, épaisse, à peine plus étroite au bout.',
      'Toujours léger : deux triangles pour les oreilles, celle de derrière plus petite. Puis deux lignes qui descendent pour le cou, bien large.',
      'Maintenant, appuie. Pars de la truffe : le dessus du museau monte un peu, tout droit, puis le front se redresse d’un coup devant l’œil et s’arrondit jusqu’à l’oreille. La truffe : une petite poire que tu noircis.',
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

  /* remap : reprend des traits en changeant leurs étapes (map = { ancienne: nouvelle }) ; les étapes absentes de map sont laissées de côté. */
  function remap(list, map) {
    var out = [];
    list.forEach(function (e) { if (map[e[0]] != null) out.push([map[e[0]], e[1], e[2], e[3]]); });
    return out;
  }

  /* 2. Tête de face. On dessine la moitié gauche, mirX fait l'autre. Base 16, puis 4 étapes.
     HEAD = la tête seule (reprise en petit par « Assis, de face »), BUST = le cou et le poitrail. */
  var mirX = HK.mirX;
  var F_R2 = [[108, 212], [98, 242], [118, 240], [124, 268]], F_BOW = [-0.14, -0.07];
  var HEAD = (function () {
    var EAR = 'M118,150 Q102,92 120,40 Q124,32 132,40 Q164,70 178,106';
    var EAR_IN = 'M132,132 Q120,92 128,62 Q150,84 164,116';
    var EAR_T = lk([[132, 132], [138, 116], [144, 130], [150, 110], [156, 126], [160, 108], [164, 116]], 0, -0.06);
    var HOLE = EAR_IN + EAR_T.rev + ' Z';
    var R1 = lk([[118, 150], [94, 174], [110, 180], [90, 208], [108, 212]], F_BOW[0], F_BOW[1]);
    var R2 = lk(F_R2, F_BOW[0], F_BOW[1]);
    var R3 = lk([[124, 268], [140, 258], [152, 282]], F_BOW[0], F_BOW[1]);
    var CHIN = lk([[152, 282], [168, 302], [180, 286], [200, 308]], -0.14, 0);
    var EYE = 'M178,182 Q164,160 142,166 Q154,186 178,182 Z';
    var MASK = 'M112,157 Q126,140 148,134 Q172,130 186,152 Q190,172 200,198';
    var NOSE = 'M184,210 Q200,203 216,210 Q217,222 200,232 Q183,222 184,210 Z';
    return [].concat(
      [[1, 'c', circ(200, 184, 84)], [1, 'c', 'M200,96 L200,300'], [1, 'c', 'M116,174 L284,174']],
      [[2, 'c', circ(200, 234, 36)]], mirX([[2, 'c', 'M118,150 L122,34 L178,106']]),
      mirX([[13, 'f', 'M201,99 L178,105 L119,148 L112,157 Q126,140 148,134 Q172,130 186,152 Q190,172 200,198 L201,198 Z'], [13, 'f', EAR + ' Z']]),
      mirX([[13, 'w', HOLE], S16('x', circ(160, 173, 7.5), BLU), S16('x', HOLE, PNK)]),
      mirX([[20, 'x', 'M132,132' + EAR_T.seg + ' L160,102 Q146,98 134,114 Z', { f: '#c99a98' }]]),
      mirX([[3, 'l', EAR, BOLD]]),
      mirX([[4, 'l', 'M178,106 Q190,100 200,100', BOLD], [4, 'l', R1.d + R2.seg + R3.seg, BOLD]]),
      mirX([[5, 'l', CHIN.d]]),
      mirX([[6, 'l', EYE], [6, 'h', circ(160, 173, 7.5)], [6, 'f', circ(160, 173, 3.2)], [6, 'l', 'M142,166 Q134,162 128,154']]),
      [[7, 'f', NOSE], [7, 'l', 'M200,232 L200,244'], [7, 'l', 'M180,256 Q200,274 220,256']], mirX([[7, 'l', 'M200,244 Q188,258 170,248']]),
      mirX([[8, 'l', EAR_IN], [8, 'h', EAR_T.d]]),
      mirX([[11, 'l', MASK]]),
      mirX([[15, 'f', circ(178, 238, 1.5)], [15, 'f', circ(169, 232, 1.5)], [15, 'f', circ(181, 228, 1.5)]]),
      mirX(L(15, 'h', ['M140,128 L140,112', 'M148,124 L149,104', 'M156,122 L157,106', 'M124,196 q6,6 6,14', 'M134,222 q6,4 8,12', 'M150,238 q4,6 4,12', 'M170,248 Q162,238 166,222'])),
      mirX(L(18, 'f', ['M178,182 Q164,160 142,166 Q162,167 178,182 Z', 'M142,166 Q134,160 126,152 Q136,165 145,170 Z', 'M116,236 Q126,236 134,244 Q124,242 118,244 Z',
        'M170,248 Q178,257 190,254 Q178,252 172,246 Z'])),
      [[18, 'f', 'M193,188 Q200,206 200,216 Q200,206 207,188 Z']],
      mirX(L(19, 'h', ['M176,239 Q156,246 138,258', 'M168,233 Q148,234 130,240', 'M160,290 l-2,8', 'M172,298 l-1,8', 'M190,300 l-1,8', 'M134,142 L132,126', 'M162,120 L163,110', 'M120,160 q4,6 4,12'])),
      [[15, 'w', 'M190,210 Q196,207 204,208 Q196,211 192,215 Z']], mirX([[15, 'w', circ(157.4, 170.4, 1.7)]]));
  })();
  (function () {
    var R2 = lk(F_R2, F_BOW[0], F_BOW[1]);
    var T1 = lk([[56, 330], [72, 364], [90, 338], [110, 374], [128, 346]], -0.14, 0);
    var T2 = lk([[128, 346], [150, 382], [172, 352], [200, 386]], -0.14, 0);
    var BIB = lk([[124, 268], [108, 298], [126, 300], [112, 330], [128, 346]], -0.2, -0.1);
    var STREAK = 'M92,262 Q82,292 88,322 Q98,292 92,262 Z';
    var GW = lk([[140, 258], [124, 292], [142, 296], [128, 326], [144, 334], [150, 382]], -0.2, -0.1);
    var G_BAND = GW.d + lk([[128, 346], [150, 382]], -0.14, 0).rev + BIB.rev + lk([[124, 268], [140, 258]], F_BOW[0], F_BOW[1]).seg + ' Z';
    /* l'ordre compte : le gris et le noir du buste d'abord, puis la tête, puis les traits du buste */
    var BUST_UNDER = [].concat(
      mirX([S16('u', 'M152,282 L168,302 L180,286 L200,308 L201,332 Q170,324 150,298 Z', SH)]),
      mirX([[14, 'f', 'M108,212' + R2.seg + BIB.seg + T1.rev + ' Q76,268 108,212 Z']]),
      mirX([[14, 'w', STREAK]]),
      mirX([[20, 'x', G_BAND, { f: GRY }], [20, 'x', STREAK, { f: GRY }]]));
    var BUST_OVER = [].concat(
      mirX([[9, 'l', 'M108,212 Q76,268 56,330', BOLD], [9, 'l', T1.d + T2.seg, BOLD]]),
      mirX([[12, 'l', BIB.d], [12, 'h', STREAK]]),
      mirX(L(15, 'h', ['M166,318 q-2,8 2,14', 'M184,336 q-2,8 2,14', 'M150,330 q-2,8 2,14'])),
      mirX([[17, 'l', GW.d]]),
      mirX(L(19, 'h', ['M186,360 q-2,8 2,14', 'M160,352 q-2,8 2,14'])));
    HK.add({ id: 'e-face', sty: 'e', fam: 'portrait', t: 'Tête de face', vb: 400, g: 10, base: 16,
      e: [].concat(BUST_UNDER, HEAD, BUST_OVER),
      x: ['Au crayon, sans appuyer : un grand cercle pour la tête. Une ligne droite au milieu, de haut en bas, et une ligne couchée à la hauteur des yeux.',
        'Toujours léger : un petit cercle en bas pour le museau, et deux triangles pour les oreilles, bien écartés.',
        'Maintenant, appuie. Les deux oreilles : le bord de dehors monte presque droit, le bout est arrondi, le bord de dedans redescend vers le milieu de la tête.',
        'Le dessus de la tête entre les oreilles. Puis les joues : de chaque côté, des mèches pointues qui descendent, comme des flammes.',
        'Sous le museau, les poils du menton : deux mèches de chaque côté qui se rejoignent en pointe au milieu.',
        'Les yeux, posés sur la ligne couchée : deux amandes penchées vers le nez. Dedans un rond et un point noir. Un petit trait part du coin vers l’oreille.',
        'La truffe, au milieu du petit cercle : un triangle arrondi que tu noircis. Dessous, un petit trait, puis la bouche en forme de W très ouvert, et le menton.',
        'L’intérieur des oreilles, avec des poils pointus à la base.',
        'Le cou de chaque côté, qui s’élargit vers les épaules. En bas, de grandes mèches pointues qui se rejoignent au milieu.',
        tGomme,
        'Le masque : une ligne qui part de la joue, fait une arche au-dessus de l’œil, redescend entre les yeux et finit en pointe sur le nez. Pareil de l’autre côté : on dirait un cœur.',
        'Sur le cou, une ligne de mèches de chaque côté : au milieu, le poitrail restera blanc. Dans chaque côté sombre, une mèche en forme de feuille.',
        'Noircis le dessus de la tête et les oreilles, jusqu’à la ligne du masque. Garde l’intérieur des oreilles en blanc.',
        'Noircis les deux côtés du cou, sans toucher aux deux mèches en forme de feuille.',
        'Les détails : les points des moustaches, des poils dans les oreilles, des petits traits courbés sur les joues et le poitrail. Un reflet blanc sur la truffe et dans chaque œil.',
        'Pour finir : les yeux en bleu, l’intérieur des oreilles en rose, un peu de gris sous le menton.',
        'Pour aller plus loin. Sur le poitrail, trace une deuxième ligne de mèches de chaque côté, à côté de la première : entre les deux, ce sera gris.',
        'Du noir en plus. Épaissis le haut des yeux et le trait du coin, allonge la pointe du masque sur le nez, épaissis les coins de la bouche et glisse une pointe noire sous chaque joue.',
        'Les traits fins, sans appuyer : deux moustaches de chaque côté, des petits poils sous le menton, dans les oreilles et sur le poitrail.',
        'Au crayon gris : les deux bandes de mèches du poitrail, le fond des oreilles et les deux mèches du cou. Ton husky a maintenant du relief.'] });
  })();

  /* 3. Assis, de face. La tête est celle de « Tête de face », en petit. Base 14, puis 4 étapes. */
  (function () {
    var K = 0.54, TX = 92, TY = -2, TF = 'translate(' + TX + ',' + TY + ') scale(' + K + ')';
    function F(p) { return [Math.round((TX + K * p[0]) * 10) / 10, Math.round((TY + K * p[1]) * 10) / 10]; }
    function FS(p) { return F(p).join(','); }
    var R2 = lk(F_R2.map(F), F_BOW[0], F_BOW[1]);
    var head = HK.T(TF, remap(HEAD, { 1: 1, 2: 2, 3: 3, 4: 3, 5: 3, 6: 4, 7: 4, 8: 4, 11: 10, 13: 11, 15: 13, 16: 14, 18: 16, 20: 18 }), K);
    var SHOULDER = 'M' + FS([108, 212]) + ' Q134,142 128,188 Q124,216 126,240';
    var HAUNCH = 'M126,240 Q94,258 90,306 Q90,330 100,342';
    var PAW_H = 'M100,340 Q94,350 100,358 Q106,366 126,366 L146,366 Q156,364 154,352 Q152,344 144,340';
    var LEG = 'M162,250 L160,334 Q150,342 152,356 Q154,366 166,366 L184,366 Q194,366 193,354 L190,336 L190,264';
    var BIB = lk([F([124, 268]), [147, 170], [160, 174], [148, 202], [161, 206], [153, 232], [162, 250]], -0.2, -0.1);
    var H_IN = lk([[126, 244], [132, 268], [121, 272], [126, 298], [117, 304], [108, 338]], 0.14, -0.04);
    var TAIL = 'M309,292 Q326,266 346,270 L342,278 Q366,280 372,306 L364,306 Q374,330 360,348 L354,342 Q342,364 312,366';
    var T_STREAKS = ['M330,290 Q350,296 356,318 Q340,306 330,290 Z', 'M330,348 Q346,340 352,324 Q336,332 330,348 Z'];
    var GW = lk([F([140, 258]), [161, 166], [173, 170], [161, 198], [173, 202], [166, 228], [174, 250]], -0.2, -0.1);
    var G_BAND = GW.d + ' L162,250' + BIB.rev + ' Z';
    HK.add({ id: 'e-assis', sty: 'e', fam: 'calme', t: 'Assis, de face', vb: 400, g: 9, base: 14,
      e: [].concat(
        [[14, 'u', 'M190,264 Q200,274 210,264 L210,334 L190,334 Z', { f: SH }]],
        mirX([[14, 'u', 'M' + FS([152, 282]) + ' L' + FS([168, 302]) + ' L' + FS([180, 286]) + ' L' + FS([200, 308]) + ' L201,192 Q184,186 172,158 Z', { f: SH }]]),
        [[1, 'c', HK.el(200, 250, 78, 112)], [1, 'c', 'M60,367 L340,367']],
        mirX([[2, 'c', 'M176,250 L176,360'], [2, 'c', circ(122, 304, 34)]]),
        /* le noir du corps */
        mirX([[12, 'f', 'M' + FS([108, 212]) + R2.seg + BIB.seg + ' Q142,254 126,240 Q124,216 128,188 Q134,142 ' + FS([108, 212]) + ' Z'],
          [12, 'f', HAUNCH + ' L108,338' + H_IN.rev + ' Z']]),
        [[12, 'f', TAIL + ' L306,346 Q314,330 314,306 L313,294 Z']], L(12, 'w', T_STREAKS),
        mirX([[18, 'x', G_BAND, { f: GRY }]]), [[18, 'x', T_STREAKS[1], { f: GRY }]],
        head,
        mirX([[5, 'l', SHOULDER, BOLD]]),
        mirX([[6, 'l', LEG, BOLD], [6, 'h', 'M168,366 l0,-8'], [6, 'h', 'M178,366 l0,-8']]), [[6, 'l', 'M190,264 Q200,274 210,264']],
        mirX([[7, 'l', HAUNCH, BOLD], [7, 'l', PAW_H, BOLD], [7, 'h', 'M116,366 l0,-8'], [7, 'h', 'M132,366 l0,-8'], [7, 'l', 'M146,338 Q152,300 138,272']]),
        [[8, 'l', TAIL, BOLD], [8, 'l', 'M330,334 Q346,320 340,302']],
        mirX([[10, 'l', BIB.d], [10, 'l', 'M126,240 Q142,254 162,250'], [10, 'l', H_IN.d]]), L(10, 'h', T_STREAKS),
        mirX(L(13, 'h', ['M182,198 q-2,8 2,14', 'M190,216 q-2,8 2,14', 'M176,228 q-2,8 2,14', 'M170,290 l0,12', 'M182,310 l0,12'])),
        [[13, 'h', 'M52,367 L348,367']],
        mirX([[15, 'l', GW.d]]),
        mirX(L(16, 'f', ['M155,184 Q165,187 173,200 Q161,194 151,196 Z', 'M124,294 Q132,299 136,314 Q128,307 119,306 Z'])),
        mirX(L(17, 'h', ['M186,236 q-2,8 2,14', 'M192,196 q-2,6 2,10', 'M166,270 l0,12', 'M184,280 l0,12', 'M134,300 q4,8 2,16', 'M126,352 l8,0'])),
        L(17, 'h', ['M350,300 q8,6 8,16', 'M340,352 q8,-4 10,-12'])),
      x: ['Au crayon, sans appuyer : en haut un cercle pour la tête, avec ses deux lignes en croix. Dessous, un grand œuf pour le corps, et le sol.',
        'Toujours léger : les triangles des oreilles, le petit cercle du museau, une ligne pour chaque patte avant et un rond de chaque côté pour les cuisses.',
        'Maintenant, appuie. Le contour de la tête : les deux oreilles, le dessus du crâne, les joues en mèches pointues et les poils du menton.',
        'Le visage : les yeux en amande sur la ligne couchée, la truffe noire, la bouche et l’intérieur des oreilles.',
        'Les épaules : de chaque côté, une ligne qui part de sous la joue et descend en s’écartant.',
        'Les deux pattes avant, bien droites, avec une patte ronde en bas et deux petits traits pour les doigts. Un arc relie les deux pattes en haut.',
        'Les cuisses : un grand arrondi de chaque côté, puis la patte arrière posée devant, et un trait pour le devant de la cuisse.',
        'La queue, enroulée à droite contre la cuisse : un gros panache avec trois décrochés, et une petite spirale au milieu.',
        tGomme,
        'Les limites du pelage. Sur la tête, le masque en forme de cœur. Sur le poitrail, une ligne de mèches de chaque côté. Une ligne sur chaque cuisse et deux mèches en feuille dans la queue.',
        'Noircis le dessus de la tête et les oreilles. Garde l’intérieur des oreilles en blanc.',
        'Noircis les épaules, le dehors des cuisses et la queue, sans toucher aux deux mèches en feuille. Laisse un fil blanc entre la queue et la cuisse.',
        'Les détails : les points des moustaches, des poils dans les oreilles, des petits traits sur les joues, le poitrail et les pattes. Les reflets blancs. Le sol.',
        'Pour finir : les yeux en bleu, l’intérieur des oreilles en rose, un peu de gris sous le menton et entre les pattes.',
        'Pour aller plus loin. Sur le poitrail, trace une deuxième ligne de mèches de chaque côté, à côté de la première : entre les deux, ce sera gris.',
        'Du noir en plus. Épaissis le haut des yeux et les coins de la bouche, allonge la pointe du masque, et fais dépasser une pointe noire sur le poitrail et sur chaque cuisse.',
        'Les traits fins, sans appuyer : des petits poils sur le poitrail, les pattes, les cuisses et la queue.',
        'Au crayon gris : les deux bandes de mèches du poitrail, le fond des oreilles et une mèche de la queue. Ton husky a maintenant du relief.'] });
  })();
  /* >>> hurle-debout */
  /* 4. Il hurle. Tête de profil levée vers le ciel : ces chemins sont calculés par outils/gen_expert.py (tête à plat, tournée de 70 degrés). Base 14, puis 4 étapes. */
  HK.add({ id: 'e-hurle', sty: 'e', fam: 'bouge', t: 'Il hurle à la lune', vb: 400, g: 9, base: 14,
    e: [
      [14, 'u', 'M103.4,161.7 Q92,206 100,252 L107,250 Q103,206 116,176 Z', { f: SH }], [14, 'u', circ(332, 74, 36), { f: '#f7e9ae' }],
      [1, 'c', circ(215, 170, 66)], [1, 'c', 'M199.9,105.2 L141,30.9 L75.4,84.6 L103.4,161.7'],
      [2, 'c', 'M274.2,148.5 L312.2,232.5 L251.9,201.3'], [2, 'c', 'M103.4,161.7 Q94,250 124,338'], [2, 'c', 'M304.6,228.9 Q350,270 358,334'],
      [11, 'f', 'M226.9,106.1 Q238.3,108.3 248.3,115.3 Q263.9,128.8 275.1,148.1 L279.9,149.6 L256.4,204.9 L248.8,204.5 Q240.3,205.4 233,201.8 Q235.1,196.6 238.2,187.1 Q228.1,190 219.3,187.6 Q225.4,181 233.3,167.6 Q224.8,168.5 217.4,164.9 Q223.5,160 230.9,149.3 Q232.2,129.7 226.9,106.1 Z'], [11, 'f', 'M274.2,148.5 Q307.4,172.5 315.1,222.9 Q314.8,233.7 304.6,228.9 Q278.2,215.1 251.9,201.3 Z'], [11, 'f', 'M266.6,136.3 Q301.8,151.2 317.5,194.4 Q319.1,204.5 313.9,210.6 L310.1,212 Q307.4,172.5 274.2,148.5 Z'],
      [12, 'f', 'M255,198 Q281.3,211.8 306.7,226 L304.6,228.9 Q334,256 344,292 L336,296 Q354,314 358,334 Q354,342 344,350 Q340.5,364 328,378 Q320.8,366 304,354 Q297.4,369 280,384 Q272.3,370 254,356 Q247.4,371 230,386 Q223.1,353.4 190,334 Q197.6,328.7 200,326 Q192.9,303 166,290 Q174.7,285.7 178,284 Q172.1,262.5 148,250 Q156.5,246.7 160,246 Q153.3,227.9 130.3,217.9 Q150.2,216.4 159.6,205 Q163.4,220.4 159.7,228.5 Q180.3,225.1 189.6,211.2 Q194.2,226.1 191.4,233.9 Q211.2,228 219.3,211 Q226,223.5 226.1,229.8 Q243,222.4 248.8,204.5 Z'],
      [11, 'w', 'M273.8,167.8 Q295.8,187.4 304.2,216.3 Q283.7,206.7 264.4,194.6 Z'],
      [12, 'w', 'M270,236 Q296,262 304,300 Q284,270 270,236 Z'], [12, 'w', 'M232,252 Q256,282 262,322 Q244,290 232,252 Z'], [12, 'w', 'M300,292 Q322,316 326,348 Q310,322 300,292 Z'], [12, 'w', 'M214,262 Q234,292 238,330 Q222,300 214,262 Z'], [12, 'w', 'M305.3,234 Q278.3,218.3 247.9,204.8 Q272.2,224.7 305.3,234 Z'],
      [14, 'x', 'M273.8,167.8 Q295.8,187.4 304.2,216.3 Q283.7,206.7 264.4,194.6 Z', { f: PNK }],
      [18, 'x', 'M150,236 Q174.8,246.6 182,266 Q178.7,267.7 170,272 Q195.1,283.5 202,304 Q198.9,306.6 190,312 Q215.1,323.5 222,344 Q220.3,346.9 214,352 Q242,350 254,356 Q247.4,371 230,386 Q223.1,353.4 190,334 Q197.6,328.7 200,326 Q192.9,303 166,290 Q174.7,285.7 178,284 Q172.1,262.5 148,250 Q156.5,246.7 160,246 Q153.3,227.9 130.3,217.9 L150,236 Z', { f: GRY }], [18, 'x', 'M270,236 Q296,262 304,300 Q284,270 270,236 Z', { f: GRY }], [18, 'x', 'M300,292 Q322,316 326,348 Q310,322 300,292 Z', { f: GRY }], [18, 'x', circ(344, 84, 8), { f: '#e0cf8e' }], [18, 'x', circ(320, 62, 6), { f: '#e0cf8e' }], [18, 'x', circ(338, 54, 3), { f: '#e0cf8e' }],
      [3, 'l', 'M149.4,51.3 L183.4,100.6 Q188,107.5 202.5,106.4 Q228.3,101.3 248.3,115.3 Q263.9,128.8 275.1,148.1', BOLD],
      [3, 'f', 'M149.7,49 Q149.3,36.4 139.1,31.6 Q127.6,29.4 121,40.3 Q118.8,51.8 130.4,60.3 Q142.5,64.4 149.7,49 Z'],
      [4, 'f', 'M114.2,68.4 Q127.7,99.6 133,131.7 Q110.2,110.2 89.4,88 Q103.2,85.1 114.2,68.4 Z'],
      [4, 'w', 'M116.2,74 L107.2,81.5 L119.3,82.5 Z'],
      [14, 'x', 'M99.1,97.2 Q116.6,110.1 128.1,127.1 Q110.4,116.5 95.8,102.7 Z', { f: '#e79a9a' }],
      [4, 'l', 'M120.6,51.1 Q111,56.7 114.2,68.4 Q127.7,99.6 133,131.7 Q133.8,140 142.7,141'], [4, 'l', 'M133,131.7 Q110.2,110.2 89.4,88'],
      [4, 'l', 'M89.4,88 Q82.2,80 76.7,88.4 Q85.3,123.6 103.4,161.7', BOLD],
      [5, 'l', 'M203.8,118.7 Q210.5,131.2 224.4,143.2'], [5, 'l', 'M224.4,143.2 Q231.6,151.2 241.8,156'],
      [5, 'l', 'M266.6,136.3 Q301.8,151.2 317.5,194.4 Q319.1,204.5 313.9,210.6', BOLD], [5, 'l', 'M274.2,148.5 Q307.4,172.5 315.1,222.9 Q314.8,233.7 304.6,228.9 Q278.2,215.1 251.9,201.3', BOLD],
      [5, 'l', 'M273.8,167.8 Q295.8,187.4 304.2,216.3 Q283.7,206.7 264.4,194.6'],
      [6, 'l', 'M248.8,204.5 Q243,222.4 226.1,229.8 Q226,223.5 219.3,211 Q211.2,228 191.4,233.9 Q194.2,226.1 189.6,211.2 Q180.3,225.1 159.7,228.5 Q163.4,220.4 159.6,205 Q150.2,216.4 130.3,217.9 Q135.1,209.5 132.1,193.8 Q124.9,196.7 110.6,193.1 Q116.7,185.9 115.7,172.1 Q112.2,169.3 103.4,161.7'],
      [7, 'l', 'M103.4,161.7 Q92,206 100,252 L107,250 Q112,300 124,338', BOLD], [7, 'l', 'M304.6,228.9 Q334,256 344,292 L336,296 Q354,314 358,334', BOLD],
      [8, 'l', 'M124,338 Q138.4,355 142,372 Q155.4,359 160,346 Q177.8,363 184,380 Q198.8,366 204,352 Q223,369 230,386 Q247.4,371 254,356 Q272.3,370 280,384 Q297.4,369 304,354 Q320.8,366 328,378 Q340.5,364 344,350 Q354,342 358,334', BOLD],
      [10, 'l', 'M226.9,106.1 Q232.2,129.7 230.9,149.3 Q223.5,160 217.4,164.9 Q224.8,168.5 233.3,167.6 Q225.4,181 219.3,187.6 Q228.1,190 238.2,187.1 Q235.1,196.6 233,201.8 Q240.3,205.4 248.8,204.5'], [10, 'l', 'M130.3,217.9 Q153.3,227.9 160,246 Q156.5,246.7 148,250 Q172.1,262.5 178,284 Q174.7,285.7 166,290 Q192.9,303 200,326 Q197.6,328.7 190,334 Q223.1,353.4 230,386'],
      [10, 'h', 'M270,236 Q296,262 304,300 Q284,270 270,236 Z'], [10, 'h', 'M232,252 Q256,282 262,322 Q244,290 232,252 Z'], [10, 'h', 'M300,292 Q322,316 326,348 Q310,322 300,292 Z'], [10, 'h', 'M214,262 Q234,292 238,330 Q222,300 214,262 Z'],
      [13, 'f', circ(135.9, 75.4, 1.5)], [13, 'f', circ(134.6, 86.5, 1.5)], [13, 'f', circ(142.1, 95.4, 1.5)], [13, 'f', circ(144.9, 82.7, 1.5)], [13, 'f', circ(140.8, 106.5, 1.5)],
      [13, 'w', 'M134.8,37.4 Q142.8,38.8 143.6,47 Q139.7,42 133.4,42.2 Z'],
      [13, 'h', 'M126,250 q-2,8 2,14'], [13, 'h', 'M150,292 q-2,8 2,14'], [13, 'h', 'M134,304 q-2,8 2,14'], [13, 'h', 'M166,332 q-2,8 2,14'], [13, 'h', 'M200,198 q-4,6 -2,14'], [13, 'h', 'M222,202 q-4,6 -2,14'], [13, 'h', 'M180,190 q-4,6 -2,12'],
      [13, 'l', circ(332, 74, 36)], [13, 'h', circ(344, 84, 8)], [13, 'h', circ(320, 62, 6)], [13, 'h', circ(338, 54, 3)],
      [15, 'l', 'M150,236 Q174.8,246.6 182,266 Q178.7,267.7 170,272 Q195.1,283.5 202,304 Q198.9,306.6 190,312 Q215.1,323.5 222,344 Q220.3,346.9 214,352 Q242,350 254,356'],
      [16, 'f', 'M223.7,211.5 Q220.3,202.1 223.9,194.4 Q219.1,204.7 215.5,212.4 Z'], [16, 'f', 'M194,211.7 Q190.6,202.3 194.2,194.6 Q189.4,204.9 185.8,212.6 Z'], [16, 'f', 'M164.1,205.6 Q160.7,196.2 164.3,188.5 Q159.5,198.7 155.9,206.4 Z'], [16, 'f', 'M203.8,118.7 Q210.5,131.2 224.4,143.2 Q205.8,132.9 203.8,118.7 Z'],
      [17, 'h', 'M114,206 q-2,8 2,14'], [17, 'h', 'M118,268 q-2,8 2,14'], [17, 'h', 'M146,322 q-2,8 2,14'], [17, 'h', 'M160,360 q-2,6 2,12'], [17, 'h', 'M186,350 q-2,6 2,12'], [17, 'h', 'M270,36 l10,0 M275,31 l0,10'], [17, 'h', 'M378,128 l10,0 M383,123 l0,10'], [17, 'h', 'M384,30 l8,0 M388,26 l0,8']],
    x: ['Au crayon, sans appuyer : un grand cercle pour le crâne. En haut à gauche, une forme de bec ouvert pour le museau, levé vers le ciel.',
      'Toujours léger : un triangle couché vers l’arrière pour l’oreille, et deux lignes qui descendent pour le cou, bien large.',
      'Maintenant, appuie. Pars de la truffe, tout en haut : le museau descend tout droit, puis le front s’arrondit jusqu’à l’oreille. La truffe : une petite poire que tu noircis.',
      'La gueule ouverte : la lèvre du haut longe le museau. La mâchoire du bas s’écarte, comme un bec qui s’ouvre. Noircis l’intérieur et garde un petit croc blanc.',
      'L’œil fermé : un simple trait courbé, avec un petit trait qui part du coin. Puis les oreilles couchées vers l’arrière, comme deux feuilles posées sur le cou.',
      'Les poils de la joue : des mèches pointues qui pendent sous la tête, de l’oreille jusqu’à la gorge.',
      'Le cou. Devant, la gorge bien tendue, avec un petit décroché. Derrière, une ligne qui part du bout de l’oreille et descend.',
      'Le bas du dessin : de grandes mèches pointues, un peu courbées, toutes dans le même sens.',
      tGomme,
      'Les limites du pelage. Sur la tête, une ligne qui passe au-dessus de l’œil et rejoint l’oreille en mèches. Sur le cou, une ligne de mèches qui sépare le poitrail blanc du cou sombre, et quatre mèches en forme de feuille.',
      'Noircis le dessus de la tête et les oreilles. Garde l’intérieur de l’oreille en blanc.',
      'Noircis le cou, sans toucher aux quatre mèches. Laisse aussi un fil blanc sous l’oreille, pour qu’on la voie bien.',
      'Les détails : les points des moustaches, des petits traits sur la joue et le poitrail, un reflet blanc sur la truffe. Et dans le ciel, la lune : un grand rond avec trois petits cratères.',
      'Pour finir : l’oreille et la langue en rose, la lune en jaune pâle, un peu de gris sous la mâchoire.',
      'Pour aller plus loin. Sur le poitrail, trace une deuxième ligne de mèches, à côté de la première : entre les deux, ce sera gris.',
      'Du noir en plus. Glisse une petite pointe noire entre les mèches de la joue, et épaissis le trait de l’œil fermé.',
      'Les traits fins, sans appuyer : des petits poils sur la gorge et le poitrail. Autour de la lune, trois étoiles : des petites croix.',
      'Au crayon gris : la bande de mèches du poitrail, deux des mèches du cou et les cratères de la lune. Ton husky chante sous la lune !'] });

  /* 5. Debout, de profil. La tête est celle de « Tête de profil », en petit (PT). Base 14, puis 4 étapes. */
  (function () {
    var K = 0.5, TF = 'translate(-8,14) scale(0.5)';
    function P(p) { return [Math.round((-8 + K * p[0]) * 10) / 10, Math.round((14 + K * p[1]) * 10) / 10]; }
    var head = HK.T(TF, [].concat(
      [[11, 'f', 'M148,167' + TOP + ' L230,91 L297,106 L298,112 Q292,128 272,140' + MASK_R + ' Z'], [11, 'f', EAR_F + ' L228,96 L204,102 Z'], [11, 'f', EAR_N + ' Z']],
      [[11, 'w', SPOT], [11, 'w', EYE], [11, 'w', EAR_HOLE], [14, 'x', circ(189, 148, 6), { f: BLU }], [14, 'x', EAR_HOLE, { f: PNK }]],
      [[3, 'l', P_TOP0 + TOP, BOLD], [3, 'f', P_NOSE], [3, 'l', P_MOUTH], [3, 'l', P_JAW, BOLD]],
      L(3, 'l', [EAR_F, EAR_N], BOLD),
      [[4, 'l', EYE], [4, 'h', circ(189, 148, 6)], [4, 'f', circ(189, 148, 2.6)], [4, 'l', 'M206,140 Q218,134 226,124'], [4, 'l', EAR_IN], [4, 'h', EAR_T.d], [4, 'l', RUFF_A.d + RUFF_B.seg]],
      L(10, 'l', [MASK, SPOT]),
      [[13, 'f', circ(116, 203, 2)], [13, 'f', circ(128, 208, 2)], [13, 'f', circ(140, 204, 2)]],
      L(16, 'f', ['M172,158 Q182,134 206,140 Q186,139 172,158 Z', P_CORNER]),
      [[13, 'w', P_SHINE], [13, 'w', circ(187.2, 146.6, 1.6)]]), K);
    var RUFF = lk([[272, 140], [286, 172], [266, 170], [276, 204], [254, 198], [260, 232], [238, 222], [238, 256], [218, 242], [210, 268]].map(P), 0.2, -0.1);
    var BACKSEG = ' Q160,90 182,112 Q236,128 296,124';
    var CHEST = lk([[82, 139], [74, 160], [84, 164], [78, 186], [90, 190], [88, 208], [98, 224]], -0.12, 0);
    /* dn : ne fait plus rien (il allongeait les pattes de 10, c'était trop) */
    function dn(d) { return d; }
    /* fit : raccourcit les pattes (tout ce qui est sous y = 240 est resserré, le sol remonte de 362 à 352) :
       un husky est un peu plus long que haut */
    function fit(d) { return d.replace(/(-?[\d.]+),(-?[\d.]+)/g, function (m, x, y) { return x + ',' + (+y > 240 ? Math.round((240 + (+y - 240) * 0.917) * 10) / 10 : y); }); }
    /* patte avant : le coude en haut derrière, puis elle s'affine jusqu'au poignet (petit coussinet derrière), et le pied */
    var FRONT = fit('M140,232 Q143,246 138,260 L135,318 Q139,326 135,333 L136,346 Q139,360 128,361 L104,361 Q97,352 110,347 L112,320 Q108,270 98,224');
    var FAR_F = fit('M97,225 Q90,280 94,320 L92,346 Q82,350 80,361 L104,361');
    var BELLY = 'M140,232 Q198,236 262,222';
    /* patte arrière : cuisse large, genou vers l'avant, jarret (le coude) vers l'arrière, puis le bas de la patte bien droit */
    var HIND = fit('M314,158 Q326,196 318,232 Q312,258 305,278 Q319,284 319,298 L311,344 Q313,360 299,361 L275,361 Q268,351 284,346 L297,304 Q278,282 260,252 Q252,236 262,222');
    /* patte arrière du fond : elle part du ventre et suit la même forme que la patte proche, un peu en avant ; on ne voit que son bord avant */
    var FAR_H = fit('M243,226 Q234,240 240,254 Q256,282 275,306 L263,346 Q251,350 249,361 L275,361');
    var TAIL = 'M314,158 Q346,150 358,122 L364,126 Q372,96 356,74 L362,70 Q340,46 304,50 Q282,54 268,70 Q262,78 270,86 Q290,74 312,82 Q330,92 322,112 Q314,124 296,124';
    var FLANK = lk([[97, 148], [116, 180], [108, 184], [132, 208], [152, 196], [178, 216], [204, 200], [232, 216], [258, 200], [286, 218], [300, 198], [318, 232]], 0.08, 0.1);
    var STREAKS = ['M176,136 Q200,150 214,176 Q192,160 176,136 Z', 'M226,140 Q250,154 262,180 Q242,164 226,140 Z', 'M150,100 Q164,124 164,152 Q152,128 150,100 Z', 'M278,142 Q296,156 300,180 Q286,164 278,142 Z'];
    var T_STREAKS = ['M338,72 Q352,86 350,108 Q340,92 338,72 Z', 'M288,63 Q306,58 322,68 Q304,66 288,63 Z'];
    var GW = lk([[104, 162], [120, 194], [114, 198], [136, 220], [154, 208], [180, 225], [206, 211], [234, 223], [260, 210], [288, 230], [304, 212], [317, 240]], 0.08, 0.1);
    HK.add({ id: 'e-debout', sty: 'e', fam: 'calme', t: 'Debout, de profil', vb: 400, g: 9, base: 14,
      e: [].concat(
        [[14, 'u', BELLY + ' Q200,228 150,220 Z', { f: SH }], [14, 'u', FAR_F + fit(' Q97,352 110,347 L112,320 Q108,270 98,224 Z'), { f: SH }],
          [14, 'u', FAR_H + fit(' Q268,351 284,346 L297,304 Q278,282 260,252 Q252,236 262,222 Z'), { f: SH }]],
        [[1, 'c', circ(106, 94, 33)], [1, 'c', circ(126, 178, 50)], [1, 'c', circ(280, 178, 46)], [1, 'c', 'M40,352 L384,352']],
        L(2, 'c', ['M73,90 L32,104 L34,126 L80,138', 'M106,62 L119,24 L141,70', 'M141,72 L250,130', 'M134,228 Q200,240 270,218', 'M124,226 L122,350', 'M102,226 L94,350',
          fit('M292,186 L264,246 L314,292 L298,360'), fit('M262,226 L244,250 L290,296 L276,360'), 'M300,130 Q372,120 352,64 Q320,40 270,78']),
        [[12, 'f', 'M127,83 Q136.5,76.5 140,68.5 L141,70' + BACKSEG + ' L310,126 L320,154 L314,158 Q326,196 318,232' + FLANK.rev + RUFF.rev + ' Z'], [12, 'f', TAIL + ' Z']],
        L(12, 'w', STREAKS.concat(T_STREAKS)),
        [[18, 'x', GW.d + ' L318,232' + FLANK.rev + ' L104,162 Z', { f: GRY }], [18, 'x', STREAKS[1], { f: GRY }], [18, 'x', STREAKS[2], { f: GRY }], [18, 'x', T_STREAKS[0], { f: GRY }]],
        head,
        [[5, 'l', 'M141,70' + BACKSEG, BOLD], [5, 'l', CHEST.d, BOLD]],
        [[6, 'l', FRONT, BOLD], [6, 'l', FAR_F], [6, 'l', BELLY, BOLD]],
        [[7, 'l', HIND, BOLD], [7, 'l', FAR_H]],
        [[8, 'l', TAIL, BOLD]],
        [[10, 'l', FLANK.d]], L(10, 'h', STREAKS.concat(T_STREAKS)),
        L(13, 'h', ['M88,174 q-2,8 2,14', 'M94,198 q-2,8 2,14', 'M112,351 l0,-7', 'M120,351 l0,-7', 'M282,351 l0,-7', 'M290,351 l0,-7', 'M86,351 l0,-6', 'M93,351 l0,-6',
          'M256,351 l0,-6', 'M264,351 l0,-6', 'M124,262 l-1,12', 'M128,292 l0,12', 'M296,256 q5,8 3,16', 'M180,235 q4,4 10,4', 'M220,232 q4,4 10,3', 'M40,352 L384,352'].map(dn)),
        [[15, 'l', GW.d]],
        L(16, 'f', ['M126,202 Q133,214 136,230 Q139,214 140,203 Z', 'M226,211 Q233,221 236,230 Q239,221 240,211 Z', 'M280,213 Q287,226 290,240 Q293,226 293,208 Z']),
        L(17, 'h', ['M100,214 q-2,8 2,14', 'M116,300 l0,12', 'M130,316 l0,10', 'M304,308 l-2,12', 'M302,328 l-1,10', 'M160,235 q4,4 10,4', 'M240,229 q4,4 10,2', 'M200,235 q4,4 10,3', 'M88,150 q-2,8 2,14'].map(dn))),
      x: ['Au crayon, sans appuyer : un petit cercle pour la tête, un grand rond pour la poitrine, un autre pour l’arrière, et le sol.',
        'Toujours léger : le museau en coin, le triangle de l’oreille, le dos et le ventre qui relient les deux ronds, une ligne pour chaque patte (en zigzag pour celles de derrière) et une grande boucle pour la queue.',
        'Maintenant, appuie. La tête : pars de la truffe noire, le museau monte tout droit, le front se redresse et s’arrondit. Puis la bouche, la mâchoire et les deux oreilles, hautes et arrondies au bout.',
        'L’œil en amande avec son rond et son point noir, l’intérieur de l’oreille, et les poils de la joue : des mèches pointues qui descendent jusqu’à la mâchoire.',
        'Le dos : une longue ligne qui part de l’oreille, descend le long du cou et file jusqu’à la queue. Devant, le poitrail : trois mèches qui descendent.',
        'Les pattes avant, bien droites : larges en haut, un peu plus fines au poignet, avec un pied rond au bout. Celle de derrière dépasse un peu, plus fine. Puis le ventre, qui remonte vers l’arrière.',
        'Les pattes arrière ne sont pas droites comme celles de devant. La cuisse est large, le genou avance sous le ventre, puis la patte repart vers l’arrière jusqu’au jarret (son coude pointu) et descend tout droit. L’autre patte arrière est derrière : un seul trait, qui part du ventre, juste devant la première, et suit la même forme.',
        'La queue en faucille : elle monte, se recourbe au-dessus du dos et sa pointe redescend. Fais deux décrochés sur le dehors, comme des mèches.',
        tGomme,
        'Les limites du pelage. Sur la tête, le masque qui passe sous l’œil, et un petit sourcil. Sur le corps, une ligne de mèches qui part de la joue, longe le flanc et finit sur la cuisse. Puis six mèches en feuille : quatre sur le dos, deux sur la queue.',
        'Noircis le dessus de la tête et les oreilles. Garde en blanc le sourcil, l’œil et l’intérieur de l’oreille.',
        'Noircis le dos, de la joue à la cuisse, et la queue. Ne touche pas aux mèches en feuille : elles font briller le poil.',
        'Les détails : les points des moustaches, des petits traits sur le poitrail, le ventre et les pattes, les doigts, les reflets blancs. Et le sol.',
        'Pour finir : l’œil en bleu, l’intérieur de l’oreille en rose, et du gris sur les deux pattes de derrière et sous le ventre.',
        'Pour aller plus loin. Sous la ligne de mèches du flanc, trace une deuxième ligne de mèches, toute pareille : entre les deux, ce sera gris.',
        'Du noir en plus. Allonge trois mèches noires du flanc vers le bas, épaissis le haut de l’œil et le coin de la bouche.',
        'Les traits fins, sans appuyer : des petits poils sur le poitrail, les pattes et le ventre.',
        'Au crayon gris : la bande de mèches du flanc, deux mèches du dos et une de la queue. Ton husky a maintenant du relief.'] });
  })();
  /* <<< hurle-debout */
})();
