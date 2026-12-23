/* Husky — les dessins réalistes (grille de 400).
   Méthode : construction légère, contour, gomme, pelage. */
'use strict';
(function () {
  var circ = HK.circ, el = HK.el, T = HK.T, mirX = HK.mirX;
  var GR = '#aab2c3', SH = '#e3e6ee', BLU = '#6fb7e6', PNK = '#ead9d3';
  function L(s, k, arr) { return arr.map(function (d) { return [s, k, d]; }); }
  function U(d, f) { return [99, 'u', d, { f: f || GR }]; }

  /* La tête de profil (crâne autour de 95,115, museau vers la gauche). */
  var HC = [circ(95, 115, 32), 'M68,104 L30,120 L32,138 L74,140'];
  var FRONT = 'M100,84 Q80,88 70,104 L36,118 Q26,121 27,130 Q28,136 34,136';
  var NOSE = 'M27,122 Q33,118 38,122 Q38,130 30,131 Q26,128 27,122 Z';
  var CHK = 'M112,118 L104,128 L114,128 L108,138 L118,136 L114,146';
  var THROAT = 'M78,146 Q86,160 96,172';
  var MASKL = 'M88,106 Q100,108 112,118';
  var HFILL = 'M70,104 Q80,88 100,84 Q104,62 114,48 Q124,68 128,92 L135,120 L114,146 L118,136 L108,138 L114,128 L104,128 L112,118 Q100,108 88,106 Q80,100 72,108 Z';
  /* o : c = étape de construction, a = front et museau, b = oreilles et œil, m = limite du masque,
         howl = gueule ouverte et œil fermé. */
  function headR(o) {
    var E = L(o.c, 'c', HC);
    E.push([o.a, 'l', FRONT], [o.a, 'f', NOSE], [o.a, 'l', 'M34,136 Q52,141 74,135'], [o.a, 'l', o.howl ? 'M38,139 Q48,160 80,150' : 'M40,138 Q54,149 78,146']);
    /* back : oreilles couchées vers l'arrière (chien détendu ou en plein effort). */
    var earF = o.back ? 'M99,88 Q109,77 121,74 L117,83' : 'M94,85 Q96,66 102,56 L106,68';
    if (o.back) E.push([o.b, 'l', 'M103,87 Q121,77 137,79 Q131,91 121,99'], [o.b, 'l', earF]);
    else E.push([o.b, 'l', 'M100,84 Q104,62 114,48 Q124,68 128,92'], [o.b, 'h', 'M106,82 Q109,68 114,58'], [o.b, 'l', earF]);
    if (o.howl) E.push([o.b, 'l', 'M72,107 Q80,112 88,106']);
    else E.push([o.b, 'l', 'M72,108 Q80,100 88,106 Q80,112 72,108 Z'], [o.b, 'f', circ(80, 106, 2.6)], U(circ(80, 106, 3.6), BLU));
    E.push([o.m, 'l', MASKL], U(o.back ? 'M70,104 Q80,88 100,84 L103,87 Q121,77 137,79 Q131,91 121,99 L135,120 L114,146 L118,136 L108,138 L114,128 L104,128 L112,118 Q100,108 88,106 Q80,100 72,108 Z' : HFILL), U(earF + ' Z'));
    return E;
  }
  var tHead = 'Maintenant, appuie. Le front, le creux devant l’œil, le dessus du museau, la truffe noire, la bouche et la mâchoire.';
  var tGomme = 'Gomme doucement les traits de construction.';

  /* 1. Portrait de face */
  HK.add({ id: 'r-face', sty: 'r', fam: 'portrait', t: 'Portrait de face', vb: 400, g: 11,
    e: [].concat(
      [[1, 'c', circ(200, 190, 95)], [2, 'c', 'M200,80 L200,300'], [2, 'c', 'M105,182 Q200,196 295,182'], [3, 'c', el(200, 238, 50, 44)]],
      mirX(L(4, 'c', ['M124,132 L112,42 L178,100'])),
      mirX(L(5, 'l', ['M122,140 Q104,84 114,42 Q152,62 180,102', 'M134,120 Q124,86 126,64 Q146,80 162,104'])), [[5, 'l', 'M180,102 Q200,95 220,102']],
      mirX(L(6, 'l', ['M142,183 Q158,166 178,181 Q162,193 142,183 Z', circ(161, 180, 7.5), 'M178,181 L184,187'])), mirX(L(6, 'f', [circ(161, 180, 3.4)])),
      [[7, 'f', 'M183,217 Q200,208 217,217 Q215,233 200,239 Q185,233 183,217 Z'], [7, 'l', 'M200,239 L200,252'], [7, 'l', 'M183,266 Q200,282 217,266']],
      mirX(L(7, 'l', ['M200,252 Q187,266 170,256'])),
      mirX(L(8, 'l', ['M185,190 Q187,205 184,216', 'M170,256 Q157,246 160,228'])), mirX(L(8, 'f', [circ(172, 240, 1.6), circ(178, 247, 1.6), circ(166, 248, 1.6)])),
      mirX(L(9, 'l', ['M122,140 Q102,168 104,200 L92,210 L108,214 L100,228 L118,230 L114,244 L132,244 Q150,266 183,266'])),
      mirX(L(10, 'l', ['M124,246 L110,270 L122,272 L104,298 L118,300 L96,330 L110,333 L98,362'])), L(10, 'h', ['M190,300 L200,312 L210,300', 'M186,330 L200,344 L214,330']),
      mirX(L(12, 'l', ['M105,201 Q128,196 140,172 Q146,150 170,146 Q190,146 200,170'])),
      mirX(L(13, 'h', ['M170,120 l-3,-12', 'M185,116 l-2,-12', 'M158,130 l-5,-10', 'M192,135 l-1,-11', 'M128,160 l-6,-9', 'M122,180 l-7,-7', 'M120,215 l-8,3', 'M130,230 l-7,5', 'M146,246 l-5,7', 'M136,112 l6,-14', 'M144,106 l5,-12', 'M152,104 l3,-9', 'M140,280 l-4,12', 'M160,295 l-2,12', 'M180,285 l0,12', 'M150,320 l-3,12', 'M175,325 l-1,12', 'M176,238 l-6,2'])),
      [U('M105,201 Q128,196 140,172 Q146,150 170,146 Q190,146 200,170 Q210,146 230,146 Q254,150 260,172 Q272,196 295,201 Q298,168 278,140 Q296,84 286,42 Q248,62 220,102 Q200,95 180,102 Q152,62 114,42 Q104,84 122,140 Q102,168 105,201 Z')],
      mirX([U('M134,120 Q124,86 126,64 Q146,80 162,104 Z', PNK), U(circ(161, 180, 7.5), BLU)]),
      [U('M150,268 Q200,300 250,268 Q200,286 150,268 Z', SH)]),
    x: ['Trace un grand cercle, très léger : c’est le crâne. Appuie à peine, tous les traits gris seront gommés plus tard.',
      'Un trait droit au milieu, puis une ligne courbe un peu sous le milieu du cercle : c’est là que seront les yeux.',
      'Un ovale en bas du cercle, qui dépasse un peu : le museau.',
      'Deux grands triangles pour les oreilles. Chez le husky, elles sont hautes et assez proches l’une de l’autre.',
      'Maintenant, appuie. Arrondis les oreilles, dessine le creux à l’intérieur, et relie-les par un petit trait.',
      'Les yeux en amande, posés sur la ligne. Un rond pour l’iris, un point noir pour la pupille, un petit trait au coin intérieur.',
      'La truffe : un triangle aux coins ronds, bien noir. Un trait vers le bas, puis la bouche en deux courbes, et le menton.',
      'Deux traits descendent des yeux vers la truffe. Ajoute les babines et trois points de moustache de chaque côté.',
      'Le contour des joues, en pointes de poils. Les pointes partent vers l’extérieur et vers le bas.',
      'La fourrure du cou, en grands zigzags, et deux V sur le poitrail.',
      'Gomme doucement les traits de construction. Il ne reste que ton husky.',
      'Le masque : une ligne qui part de la joue, passe au-dessus de l’œil et redescend en pointe entre les deux yeux.',
      'Des petits traits courts pour les poils. Ils suivent toujours le sens où le poil pousse : en éventail sur le front, vers le bas sur le cou.',
      'Grise tout ce qui est au-dessus du masque, laisse le reste blanc. Les yeux en bleu clair, l’intérieur des oreilles en rose pâle, une ombre sous le menton.'] });

  /* 2. Portrait de profil (la tête agrandie) */
  HK.add({ id: 'r-profil', sty: 'r', fam: 'portrait', t: 'Portrait de profil', vb: 400, g: 8,
    e: T('translate(-18,-95) scale(2.6)', [].concat(
      [[1, 'c', HC[0]], [2, 'c', HC[1]], [3, 'l', FRONT],
        [4, 'f', NOSE], [4, 'l', 'M34,136 Q52,141 74,135'], [4, 'l', 'M40,138 Q54,149 78,146'],
        [5, 'l', 'M100,84 Q104,62 114,48 Q124,68 128,92'], [5, 'h', 'M104,84 Q108,66 114,56 Q120,70 122,90'], [5, 'l', 'M94,85 Q96,66 102,56 L106,68'],
        [6, 'l', 'M72,108 Q80,100 88,106 Q80,112 72,108 Z'], [6, 'f', circ(80, 106, 2.4)], [6, 'w', circ(79.2, 105.2, 0.8)], [6, 'h', 'M70,104 Q80,96 91,103'],
        [7, 'l', CHK], [7, 'l', THROAT], [7, 'l', 'M128,92 Q142,130 150,172'], [7, 'l', 'M96,172 L91,182'],
        [9, 'l', MASKL], [9, 'f', circ(50, 131, 0.8)], [9, 'f', circ(56, 134, 0.8)], [9, 'f', circ(62, 130, 0.8)], [9, 'h', 'M86,98 l5,-3']],
      L(10, 'h', ['M108,96 l4,6', 'M116,104 l4,6', 'M122,116 l4,7', 'M100,92 l3,5', 'M112,72 l1,-6', 'M116,76 l1,-6', 'M120,140 l5,6', 'M126,150 l5,6', 'M132,162 l4,6', 'M104,150 l-2,7', 'M100,160 l-2,7', 'M110,158 l-1,7', 'M60,113 l5,-1', 'M50,117 l5,-1']),
      [U('M70,104 Q80,88 100,84 Q104,62 114,48 Q124,68 128,92 Q142,130 150,172 L128,172 L114,146 L118,136 L108,138 L114,128 L104,128 L112,118 Q100,108 88,106 Q80,100 72,108 Z'),
        U('M94,85 Q96,66 102,56 L106,68 Z'), U('M104,84 Q108,66 114,56 Q120,70 122,90 Z', PNK), U(circ(80, 106, 3.6), BLU)]), 2.6),
    x: ['Un grand cercle léger pour le crâne.',
      'Devant, une forme en coin pour le museau. Il est à peu près aussi long que la moitié du cercle.',
      'Maintenant, appuie. Le front descend, fait un petit creux devant l’œil (on l’appelle le stop), puis file jusqu’au bout du museau.',
      'La truffe noire au bout, la bouche, et la mâchoire en dessous.',
      'L’oreille dressée, avec son creux, et le bout de l’autre oreille derrière.',
      'L’œil en amande, la pupille avec un tout petit reflet, et un trait fin au-dessus pour la paupière.',
      'Les poils de la joue en zigzag, la gorge, et la nuque qui descend.',
      tGomme,
      'La limite du masque, de l’œil à la joue. Trois points de moustache, et un petit sourcil.',
      'Les poils : courts sur le museau, plus longs sur le cou. Suis toujours le sens du poil.',
      'Grise le dessus de la tête et la nuque. Le museau, la joue et la gorge restent blancs. L’œil en bleu clair.'] });

  /* 3. Debout, de profil */
  var S_LEG_F = 'M130,246 L134,300 L130,324 Q118,328 116,338 L146,338 Q150,332 148,324 L154,296 L160,252 Q164,246 172,246';
  var S_BELLY = 'M172,246 Q210,240 248,226';
  var S_LEG_R = 'M304,170 Q318,205 306,240 Q300,262 304,284 L296,326 Q296,338 284,338 L264,338 Q260,328 272,324 L284,290 Q262,276 252,256 Q246,240 248,226';
  var S_FAR_R = 'M246,236 Q240,262 250,288 L244,326 Q236,330 234,338 L258,338 Q260,330 258,324 L266,296 L264,276';
  var S_TAIL = 'M300,166 Q352,150 346,100 Q338,62 296,72 Q280,78 284,94 Q308,90 314,112 Q318,136 292,152';
  var S_BACK = 'M176,152 Q225,160 272,152 Q292,153 304,170';
  var S_SKEL = ['M150,215 L156,252 L152,300 L140,336', 'M275,205 L254,256 L294,290 L282,336', 'M302,172 Q348,150 338,104 Q328,76 292,86', circ(150, 215, 4), circ(156, 252, 4), circ(152, 300, 4), circ(275, 205, 4), circ(254, 256, 4), circ(294, 290, 4)];
  var S_HAIR = ['M190,243 l-3,7', 'M210,241 l-3,7', 'M230,235 l-3,7', 'M308,215 l7,5', 'M306,232 l7,5', 'M346,120 l8,-2', 'M340,84 l7,-6', 'M318,70 l3,-8', 'M350,140 l7,3', 'M200,170 l8,3', 'M230,172 l8,2'];
  HK.add({ id: 'r-debout', sty: 'r', fam: 'calme', t: 'Debout, de profil', vb: 400, g: 12, tf: 'translate(20,10)',
    e: [].concat(
      [[1, 'c', circ(150, 200, 48)], [1, 'c', circ(270, 195, 40)]],
      headR({ c: 2, a: 5, b: 6, m: 13 }),
      L(3, 'c', ['M122,98 Q150,128 172,156', 'M84,146 Q98,176 108,210', 'M172,156 Q220,162 270,156', 'M165,246 Q215,238 250,228']),
      L(4, 'c', S_SKEL),
      L(7, 'l', [CHK, THROAT, 'M96,172 L90,184 L102,186 L98,200 L110,202 Q112,228 130,246', 'M128,92 Q150,125 176,152', S_BACK]),
      L(8, 'l', [S_LEG_F, S_BELLY]), L(8, 'h', ['M124,338 l1,-6', 'M132,338 l1,-6']),
      [[9, 'l', S_LEG_R]], L(9, 'h', ['M272,338 l1,-6', 'M280,338 l1,-6']),
      L(10, 'l', ['M126,250 L110,300 L103,324 Q93,328 90,338 L114,338 Q118,332 116,324 L126,300 L132,286', S_FAR_R]),
      [[11, 'l', S_TAIL]],
      [[13, 'l', 'M114,146 Q140,175 152,200 Q200,216 250,206 Q286,200 302,236']],
      L(13, 'h', S_HAIR.concat(['M112,215 l-5,8', 'M120,228 l-4,9', 'M140,130 l6,10', 'M150,150 l6,9', 'M60,340 L340,340'])),
      [U('M128,92 Q150,125 176,152 Q225,160 272,152 Q292,153 304,170 Q318,205 306,240 L302,236 Q286,200 250,206 Q200,216 152,200 Q140,175 114,146 L135,120 Z'), U(S_TAIL + ' Z'), U(el(205, 343, 115, 5), SH)]),
    x: ['Deux cercles légers : un gros pour la poitrine, un plus petit pour l’arrière-train. Laisse entre eux la largeur d’un cercle.',
      'Un cercle plus petit pour la tête, en haut à gauche, et une forme en coin pour le museau.',
      'Relie tout : deux traits pour le cou, un pour le dos, un pour le ventre qui remonte vers l’arrière.',
      'Le squelette des pattes : des traits, avec un petit rond à chaque articulation. La patte arrière fait un zigzag. Ajoute la queue en crosse.',
      tHead, 'Les deux oreilles dressées et l’œil en amande.',
      'Les poils de la joue, la gorge, le poitrail en zigzag, puis la nuque et le dos jusqu’à la croupe.',
      'La patte avant la plus proche, bien droite, puis le ventre.',
      'La patte arrière : une cuisse large, le jarret qui pointe vers l’arrière, puis le pied.',
      'Les deux pattes de l’autre côté. Elles sont en partie cachées : arrête ton trait quand il touche l’autre patte.',
      'La queue touffue, enroulée au-dessus du dos.', 'Gomme les cercles et le squelette.',
      'La limite du pelage : une ligne de l’œil à la joue, puis de la joue jusqu’à la cuisse. Ajoute des petits poils et le sol.',
      'Grise le dessus : tête, dos, queue. Le ventre, le poitrail et les pattes restent blancs. Une ombre fine sous les pattes.'] });

  /* 4. Assis */
  var A_LEGS = ['M97,260 L95,333 Q85,339 81,351 L121,351 Q125,343 121,335 L128,280 Q129,274 131,272', 'M94,285 L85,335 Q75,341 73,351 L81,351'];
  var A_THIGH = ['M131,272 Q140,282 146,288', 'M173,247 Q141,271 145,311 Q147,329 159,337 L141,339 Q129,343 129,351 L207,351 Q221,351 225,340'];
  var A_TAIL = 'M229,311 Q275,305 289,331 Q292,351 268,351 L207,351';
  var A_RUFF = 'M96,172 L90,184 L102,186 L98,200 L110,202 Q95,230 97,260';
  var A_HAIR = ['M104,225 l-4,9', 'M108,245 l-3,9', 'M175,215 l6,9', 'M200,265 l5,9', 'M262,318 l8,-3', 'M276,332 l8,0', 'M40,351 L330,351', 'M90,351 l1,-6', 'M98,351 l1,-6', 'M140,351 l1,-6', 'M150,351 l1,-6'];
  HK.add({ id: 'r-assis', sty: 'r', fam: 'calme', t: 'Assis', vb: 400, g: 10, tf: 'translate(40,10)',
    e: [].concat(
      headR({ c: 1, a: 4, b: 5, m: 11 }),
      [[2, 'c', el(120, 215, 42, 55)], [2, 'c', circ(180, 285, 50)]],
      L(3, 'c', ['M125,98 Q190,200 228,330', 'M105,250 L100,345']),
      L(6, 'l', [CHK, THROAT, A_RUFF, 'M128,92 Q160,135 180,185 Q207,230 227,285 Q237,315 225,340']),
      L(7, 'l', A_LEGS), L(8, 'l', A_THIGH), [[9, 'l', A_TAIL]],
      L(11, 'l', ['M114,146 Q135,185 150,215 Q160,238 173,247', 'M159,337 Q175,340 185,351']),
      L(11, 'h', A_HAIR.concat(['M150,170 l7,9'])),
      [U('M128,92 Q160,135 180,185 Q207,230 227,285 Q237,315 225,340 Q221,351 207,351 L185,351 Q175,340 159,337 Q147,329 145,311 Q141,271 173,247 Q160,238 150,215 Q135,185 114,146 L135,120 Z'),
        U('M229,311 Q275,305 289,331 Q292,351 268,351 L215,351 Q226,340 229,311 Z'), U(el(180, 355, 130, 5), SH)]),
    x: ['Un cercle léger pour la tête, et le coin du museau.',
      'Un ovale debout pour la poitrine, et un gros cercle plus bas pour l’arrière-train.',
      'Une grande ligne en pente pour le dos, et un trait droit pour la patte avant.',
      tHead, 'Les oreilles et l’œil.',
      'Les poils de la joue, la gorge, le poitrail, puis le dos qui descend jusqu’au sol.',
      'Les pattes avant, bien droites. On voit juste un bout de la deuxième.',
      'Le ventre, puis la cuisse repliée : une grande courbe, et le pied posé à plat.',
      'La queue posée au sol, derrière lui.', tGomme,
      'La limite du pelage, de l’œil à la cuisse, le talon, des petits poils et le sol.',
      'Grise le dos, la cuisse et la queue. Le poitrail et les pattes restent blancs.'] });

  /* 5. Couché */
  HK.add({ id: 'r-couche', sty: 'r', fam: 'calme', t: 'Couché, aux aguets', vb: 400, g: 9, tf: 'translate(0,-20)',
    e: [].concat(
      T('translate(0,90)', headR({ c: 1, a: 3, b: 4, m: 10 }).concat(L(5, 'l', [CHK, THROAT]))),
      [[2, 'c', el(140, 245, 55, 45)], [2, 'c', circ(270, 255, 45)], [2, 'c', 'M30,300 L380,300']],
      L(5, 'l', ['M96,262 L90,272 L102,274 L98,282 L104,280', 'M128,182 Q170,200 230,205 Q290,208 320,250 Q330,275 318,300']),
      L(6, 'l', ['M104,280 L60,283 Q44,285 44,293 Q45,300 54,300 L196,300', 'M60,283 Q52,274 40,276 Q30,278 30,286 Q31,292 44,292']),
      L(6, 'h', ['M52,300 l1,-6', 'M60,300 l1,-6', 'M150,300 Q160,286 150,270']),
      L(7, 'l', ['M262,232 Q232,246 236,276 Q238,294 256,300', 'M240,286 L212,287 Q202,289 202,295 Q203,300 210,300 L318,300']),
      [[8, 'l', 'M318,272 Q356,266 372,284 Q378,300 356,300 L318,300']],
      [[10, 'l', 'M114,236 Q160,250 200,246 Q240,240 262,232']],
      L(10, 'h', ['M150,215 l8,3', 'M190,218 l8,2', 'M240,222 l8,3', 'M290,236 l6,6', 'M340,278 l8,0', 'M352,290 l8,1', 'M112,290 l-3,6', 'M6,300 L28,300', 'M376,300 L396,300']),
      [U('M128,182 Q170,200 230,205 Q290,208 320,250 Q330,275 318,300 L256,300 Q238,294 236,276 Q232,246 262,232 Q240,240 200,246 Q160,250 114,236 L135,210 Z'),
        U('M318,272 Q356,266 372,284 Q378,300 356,300 L318,300 Z'), U(el(200, 304, 172, 5), SH)]),
    x: ['Un cercle léger pour la tête et le coin du museau. La tête reste haute : il surveille.',
      'Un ovale pour la poitrine, un cercle pour l’arrière-train, et la ligne du sol : le ventre est posé dessus.',
      tHead, 'Les oreilles bien droites et l’œil.',
      'Les poils de la joue, la gorge, le poitrail, puis le dos, presque plat, qui redescend jusqu’au sol.',
      'Les pattes avant allongées devant lui, posées par terre. On voit le bout de la deuxième, et le coude.',
      'La cuisse repliée : une grande courbe. Le pied arrière dépasse vers l’avant.',
      'La queue posée au sol.', tGomme,
      'La limite du pelage, de la joue à la cuisse, quelques poils et le sol.',
      'Grise le dos, la cuisse et la queue. Une ombre sous le corps.'] });

  /* 6. Qui hurle */
  var ROT = 'rotate(55,118,125)';
  HK.add({ id: 'r-hurle', sty: 'r', fam: 'bouge', t: 'Il hurle comme un loup', vb: 400, g: 10, tf: 'translate(40,10)',
    e: [].concat(
      T(ROT, headR({ c: 1, a: 4, b: 5, m: 11, howl: true }).concat(L(6, 'l', [CHK]))),
      [[2, 'c', el(120, 215, 42, 55)], [2, 'c', circ(180, 285, 50)]],
      L(3, 'c', ['M150,116 Q190,200 228,330', 'M105,250 L100,345']),
      L(6, 'l', ['M76,108 Q84,140 96,172', A_RUFF, 'M151,114 Q168,150 180,185 Q207,230 227,285 Q237,315 225,340']),
      L(7, 'l', A_LEGS), L(8, 'l', A_THIGH), [[9, 'l', A_TAIL]],
      L(11, 'l', ['M104,138 Q130,180 150,215 Q160,238 173,247', 'M159,337 Q175,340 185,351']),
      L(11, 'h', A_HAIR.concat(['M46,40 q-8,-6 -8,-16', 'M34,48 q-12,-6 -14,-20', 'M22,58 q-14,-8 -18,-26', circ(300, 60, 30)])),
      [U('M151,114 Q168,150 180,185 Q207,230 227,285 Q237,315 225,340 Q221,351 207,351 L185,351 Q175,340 159,337 Q147,329 145,311 Q141,271 173,247 Q160,238 150,215 Q130,180 104,138 Z'),
        U('M229,311 Q275,305 289,331 Q292,351 268,351 L215,351 Q226,340 229,311 Z'), U(circ(300, 60, 30), '#fbe9a6'), U(el(180, 355, 130, 5), SH)]),
    x: ['Un cercle léger pour la tête, et le coin du museau pointé vers le ciel.',
      'Un ovale debout pour la poitrine, et un gros cercle plus bas pour l’arrière-train.',
      'La ligne du dos et le trait de la patte avant.',
      'Maintenant, appuie. Le front, le museau levé, la truffe, et la gueule entrouverte.',
      'Les oreilles couchées vers l’arrière et l’œil fermé : il se concentre.',
      'Les poils de la joue, la gorge bien tendue, le poitrail, puis le dos jusqu’au sol.',
      'Les pattes avant, bien droites.', 'Le ventre, la cuisse repliée et le pied.',
      'La queue posée au sol.', tGomme,
      'La limite du pelage, les poils, le sol. Puis la lune, et trois petites vagues devant le museau : c’est son chant.',
      'Grise le dos, la cuisse et la queue. La lune en jaune pâle. Les huskys hurlent plus qu’ils n’aboient : c’est leur façon de parler.'] });

  /* 7. En pleine course */
  HK.add({ id: 'r-course', sty: 'r', fam: 'bouge', t: 'En pleine course', vb: 400, g: 12, tf: 'translate(0,20)',
    e: [].concat(
      [[1, 'c', circ(150, 180, 42)], [1, 'c', circ(265, 180, 36)]],
      L(2, 'c', [circ(88, 140, 28), 'M64,128 L26,144 L28,156 L70,160', 'M112,124 Q140,134 165,142', 'M76,164 Q92,180 112,198']),
      L(3, 'c', ['M165,142 Q215,150 265,144', 'M170,220 Q215,224 262,214']),
      L(4, 'c', ['M140,200 L120,225 L80,240 L50,250', 'M150,210 L125,245 L95,265 L66,280', 'M275,190 L300,222 L338,232 L372,248', 'M265,200 L292,240 L322,262 L356,278', 'M298,162 Q340,146 380,160', circ(120, 225, 4), circ(80, 240, 4), circ(300, 222, 4), circ(338, 232, 4)]),
      L(5, 'l', ['M96,112 Q78,114 66,128 L30,142 Q22,146 24,153', 'M24,153 Q44,158 68,154', 'M42,158 Q54,172 76,166', 'M50,160 Q47,177 57,179 Q65,176 63,165', 'M70,136 Q78,129 86,135 Q78,140 70,136 Z']),
      [[5, 'f', 'M24,145 Q30,141 35,146 Q34,153 27,153 Q23,150 24,145 Z'], [5, 'f', circ(78, 135, 2.4)]],
      L(6, 'l', ['M96,112 Q114,102 130,104 Q124,116 114,124', 'M92,113 Q102,102 114,99 L110,108', 'M108,146 L102,156 L112,155 L108,166', 'M76,166 Q92,180 110,196']),
      [[7, 'l', 'M114,124 Q140,136 165,142 Q215,150 265,144 Q285,144 298,160']],
      L(8, 'l', ['M110,196 Q92,214 76,228 L46,240 Q37,244 41,251 L54,255 L84,245 Q106,236 124,220 Q146,214 170,219', 'M170,219 Q215,225 262,214']),
      [[9, 'l', 'M302,182 Q318,205 340,223 L372,239 Q382,246 375,253 L362,254 L334,246 Q312,240 296,224 Q280,220 262,214']],
      L(10, 'l', ['M100,239 L84,257 L62,271 Q54,277 60,283 L72,283 L96,269 Q116,254 136,221', 'M308,239 L330,256 L360,270 Q368,276 362,283 L350,283 L322,271 Q300,258 286,222']),
      [[11, 'l', 'M298,160 Q340,140 382,158 L366,167 L371,172 L350,174 L353,180 L330,178 L331,185 L302,182']],
      L(13, 'l', ['M86,135 Q98,138 108,146', 'M108,166 Q130,178 150,186 Q205,200 255,192 Q285,188 310,200']),
      L(13, 'h', ['M330,120 L385,120', 'M345,208 L395,208', 'M300,100 L350,100', 'M36,264 q6,-8 12,0', 'M52,292 q6,-8 12,0', 'M356,294 q6,-8 12,0', 'M374,264 q6,-8 12,0', 'M190,222 l-3,7', 'M215,224 l-3,7', 'M240,220 l-3,7', 'M130,150 l8,4', 'M200,160 l9,2']),
      [U('M66,128 Q78,114 96,112 Q114,102 130,104 Q124,116 114,124 Q140,136 165,142 Q215,150 265,144 Q285,144 298,160 Q340,140 382,158 L366,167 L371,172 L350,174 L353,180 L330,178 L331,185 L302,182 Q308,192 310,200 Q285,188 255,192 Q205,200 150,186 Q130,178 108,166 L112,155 L102,156 L108,146 Q98,138 86,135 Q78,129 70,136 Z'),
        U(circ(78, 135, 3.3), BLU), U('M50,160 Q47,177 57,179 Q65,176 63,165 Z', '#f2a3b3'), U(el(210, 300, 150, 6), SH)]),
    x: ['Deux cercles légers, plus écartés que pour le husky debout : en course, le corps s’allonge.',
      'La tête, plus basse et tendue vers l’avant, le coin du museau et les deux traits du cou.',
      'Le dos, presque droit, et le ventre.',
      'Le squelette des pattes : deux lancées vers l’avant, deux vers l’arrière. La queue file derrière.',
      'Maintenant, appuie. Le front, le museau, la truffe, la gueule ouverte, la langue et l’œil.',
      'Les oreilles couchées vers l’arrière par la vitesse, les poils de la joue et la gorge.',
      'La nuque et le dos, d’un seul grand trait.',
      'La patte avant la plus proche, tendue loin devant, puis le ventre.',
      'La patte arrière la plus proche, tendue loin derrière.',
      'Les deux autres pattes, un peu plus bas, à moitié cachées.',
      'La queue, droite comme un panache, avec des pointes en dessous.', tGomme,
      'La limite du pelage, quelques poils, puis le mouvement : des traits de vitesse derrière, et de la neige qui saute sous les pattes.',
      'Grise le dessus du corps et la queue. Dessine l’ombre au sol sans que les pattes la touchent : on voit que le husky vole au-dessus de la neige.'] });

  /* 8. Position de jeu */
  HK.add({ id: 'r-jeu', sty: 'r', fam: 'jeu', t: 'Prêt à jouer', vb: 400, g: 10, tf: 'translate(0,10)',
    e: [].concat(
      [[1, 'c', circ(160, 255, 42)], [1, 'c', circ(275, 170, 40)]],
      T('translate(-5,125)', headR({ c: 2, a: 4, b: 5, m: 11 }).concat(L(6, 'l', [CHK, THROAT]))),
      L(3, 'c', ['M125,215 Q220,190 290,135', 'M190,290 L130,315 L70,322', 'M285,180 L268,240 L302,284 L292,326', 'M300,146 Q322,100 362,84']),
      L(6, 'l', ['M91,297 L88,306 L98,306', 'M123,217 Q150,222 185,205 Q235,170 262,135 Q285,125 305,150 L314,172']),
      L(7, 'l', ['M98,306 L70,313 Q56,316 56,323 Q57,330 68,330 L200,330 Q208,310 190,290', 'M70,313 Q60,304 46,306 Q36,308 36,316 Q37,322 50,322 L57,322']),
      L(7, 'h', ['M64,330 l1,-6', 'M72,330 l1,-6']),
      L(8, 'l', ['M252,212 Q215,250 190,290', 'M314,172 Q322,210 312,240 Q306,262 312,282 L306,318 Q306,330 294,330 L274,330 Q270,320 282,316 L292,284 Q272,270 262,248 Q256,230 252,212']),
      L(9, 'l', ['M252,236 Q250,262 260,284 L254,318 Q246,322 244,330 L268,330 Q270,322 268,316 L274,292', 'M298,142 Q318,96 360,80 Q374,80 370,96 Q350,134 314,172']),
      [[11, 'l', 'M109,271 Q150,262 190,240 Q235,205 262,190 Q292,180 312,240'], [11, 'l', circ(18, 319, 10), { f: '#f5a742' }]],
      L(11, 'h', ['M378,70 l8,-6', 'M384,90 l10,-2', 'M366,62 l3,-9', 'M160,222 l8,-2', 'M210,196 l7,-5', 'M250,160 l6,-6', 'M335,120 l8,-2', 'M345,104 l8,-4', 'M204,330 L242,330', 'M308,330 L392,330', 'M11,315 Q18,322 25,315']),
      [U('M123,217 Q150,222 185,205 Q235,170 262,135 Q285,125 305,150 L314,172 Q322,210 312,240 Q292,180 262,190 Q235,205 190,240 Q150,262 109,271 L130,245 Z'),
        U('M298,142 Q318,96 360,80 Q374,80 370,96 Q350,134 314,172 Z'), U(el(200, 334, 180, 5), SH)]),
    x: ['Deux cercles légers : la poitrine tout en bas, l’arrière-train tout en haut. C’est la position qui veut dire « on joue ? ».',
      'La tête, près du sol, et le coin du museau.',
      'La ligne du dos qui monte, les pattes avant couchées, la patte arrière en zigzag, et la queue levée.',
      tHead, 'Les oreilles dressées et l’œil : il te regarde.',
      'Les poils de la joue, la gorge, puis le dos qui grimpe jusqu’à la croupe.',
      'Les pattes avant, posées à plat par terre jusqu’au coude. On voit le bout de la deuxième.',
      'Le ventre qui remonte, puis la patte arrière bien droite.',
      'L’autre patte arrière, à moitié cachée, et la queue dressée.', tGomme,
      'La limite du pelage, les poils, le sol, des petits traits près de la queue qui remue… et une balle.',
      'Grise le dos et la queue, colorie la balle. Quand un chien fait cette révérence, il t’invite toujours à jouer.'] });

  /* 9. Qui boit — tête dessinée exprès pour cette pose (museau vers le bas, oreilles vers le ciel, queue au repos).
     Les tracés de la tête sont calculés : voir le journal de NOTES.md (23 décembre 2026). */
  var B_TAIL = 'M304,170 Q332,180 338,222 Q340,258 320,284 Q316,260 320,236 Q322,214 311,194';
  HK.add({ id: 'r-boit', sty: 'r', fam: 'vie', t: 'Il boit dans sa gamelle', vb: 400, g: 12, tf: 'translate(20,10)',
    e: [].concat(
      [[1, 'c', circ(150, 200, 48)], [1, 'c', circ(270, 195, 40)]],
      L(2, 'c', [circ(84, 246, 32), 'M58,262 L35,299 L54,305 L92,281', 'M92,213 Q138,190 172,156', 'M94,280 Q116,268 130,248']),
      L(3, 'c', ['M172,156 Q220,162 270,156', 'M165,246 Q215,238 250,228', 'M302,170 Q336,186 330,280'].concat(S_SKEL.filter(function (d) { return d.indexOf('M302,172') !== 0; }))),
      [[4, 'l', 'M61,224 Q46,245 58,262 L37,295'], [4, 'f', 'M38,293 Q31,301 37,305 Q43,309 48,302 Q44,296 38,293 Z'], [4, 'l', 'M47,302 Q59,290 74,280'], [4, 'l', 'M51,303 Q56,304 60,299 Q74,288 94,280'], [4, 'l', 'M49,302 Q44,317 52,321 Q60,318 56,304']],
      L(5, 'l', ['M55,227 Q47,212 60,185 L63,198', 'M61,224 Q62,199 71,177 Q86,197 92,213', 'M64,258 Q59,244 70,240 Q76,252 64,258 Z']), [[5, 'h', 'M71,214 Q70,203 72,190'], [5, 'f', circ(67, 249, 2.8)]],
      L(6, 'l', ['M92,213 Q130,177 176,152', S_BACK, 'M96,233 L107,234 L101,243 L110,248 L100,257 L107,265 L94,280', 'M94,280 Q118,270 130,246']),
      L(7, 'l', [S_LEG_F, S_BELLY]), L(7, 'h', ['M124,338 l1,-6', 'M132,338 l1,-6']),
      [[8, 'l', S_LEG_R]], L(8, 'h', ['M272,338 l1,-6', 'M280,338 l1,-6']),
      L(9, 'l', ['M176,246 L178,300 L176,326 Q168,330 166,338 L192,338 Q194,330 192,324 L196,298 L192,243', S_FAR_R]),
      [[10, 'l', B_TAIL]],
      [[11, 'l', 'M14,316 L22,340 L78,340 L86,316 Z'], [11, 'h', 'M16,323 L84,323'], [11, 'h', 'M20,306 l-4,-7'], [11, 'h', 'M12,312 l-7,-3']],
      L(13, 'l', ['M57,258 Q56,244 68,237 Q79,230 96,233', 'M101,243 Q128,224 152,202 Q200,216 250,206 Q286,200 302,236']),
      L(13, 'h', ['M190,243 l-3,7', 'M210,241 l-3,7', 'M230,235 l-3,7', 'M308,215 l7,5', 'M200,170 l8,3', 'M230,172 l8,2', 'M124,200 l8,-7', 'M146,180 l8,-6', 'M112,258 l6,-6', 'M120,250 l6,-6', 'M330,226 l6,2', 'M328,254 l6,3', 'M92,340 L360,340']),
      [U('M92,213 Q130,177 176,152 Q225,160 272,152 Q292,153 304,170 Q318,205 306,240 L302,236 Q286,200 250,206 Q200,216 152,202 Q128,224 101,243 L107,234 L96,233 Z'), U('M61,224 Q46,245 57,258 Q56,244 68,237 Q79,230 96,233 L92,213 L76,218 Z'), U('M61,224 Q62,199 71,177 Q86,197 92,213 Z'), U('M55,227 Q47,212 60,185 L63,198 Z'), U('M69,216 Q66,201 72,187 Q81,203 86,215 Z', PNK), U(B_TAIL + ' Z'),
        U(circ(67, 249, 4.2), BLU), U('M49,302 Q44,317 52,321 Q60,318 56,304 Z', '#f2a3b3'),
        U('M14,316 L22,340 L78,340 L86,316 Z', '#ef6a5b'), U('M14,316 L16.3,323 L83.7,323 L86,316 Z', '#bfe3f7'), U(el(215, 343, 125, 5), SH)]),
    x: ['Deux cercles légers : la poitrine et l’arrière-train, comme pour le husky debout.',
      'La tête : un cercle plus bas que la poitrine, à gauche. Le museau est un coin qui pointe vers le sol. Deux traits pour le cou, épais, qui descend.',
      'Le dos, le ventre, le squelette des pattes. Cette fois la queue pend : un chien qui boit est tranquille.',
      'Maintenant, appuie. Le front bombé, un petit creux, puis le dessus du museau tout droit jusqu’à la truffe. En dessous : la bouche, la mâchoire et la langue qui lape.',
      'Les oreilles restent dressées : elles pointent vers le ciel, même quand la tête est baissée. Puis l’œil en amande, penché comme la tête.',
      'La nuque remonte jusqu’aux épaules, puis le dos. Sous l’oreille, les poils de la joue en zigzag, et le dessous du cou jusqu’à la patte.',
      'La patte avant et le ventre.', 'La patte arrière.',
      'Les deux pattes de l’autre côté, à moitié cachées.',
      'La queue au repos : elle tombe derrière la cuisse, touffue, un peu courbée.',
      'La gamelle sous son museau : plus large en haut, avec le niveau de l’eau et deux gouttes qui sautent.',
      tGomme, 'La limite du masque au-dessus de l’œil, la limite du pelage du cou à la cuisse, des petits poils et le sol.',
      'Grise le dessus de la tête, les oreilles, le cou, le dos et la queue. Colorie la gamelle, l’eau et la langue. Un husky doit toujours avoir de l’eau fraîche.'] });

  /* 10. De dos, avec un enfant */
  HK.add({ id: 'r-dos', sty: 'r', fam: 'enfant', t: 'Côte à côte', vb: 400, g: 10,
    e: [].concat(
      [[1, 'c', circ(280, 165, 46)], [1, 'c', el(280, 275, 68, 68)], [2, 'c', circ(130, 150, 34)], [2, 'c', el(130, 270, 48, 70)]],
      L(3, 'l', ['M236,200 Q222,160 245,135 Q280,112 315,135 Q338,160 324,200', 'M236,200 l-10,2 l8,6', 'M324,200 l10,2 l-8,6']),
      L(4, 'l', ['M245,137 Q240,100 252,82 Q270,100 276,122', 'M315,137 Q320,100 308,82 Q290,100 284,122']),
      L(5, 'l', [circ(130, 150, 34), 'M96,148 q-7,5 0,13', 'M164,148 q7,5 0,13', 'M100,166 Q130,186 160,166']),
      L(6, 'l', ['M119,182 L117,193', 'M141,182 L143,193', 'M92,202 Q80,260 86,340 L176,340 Q180,290 170,240', 'M92,202 Q130,186 164,208']),
      L(7, 'l', ['M164,208 Q210,196 262,214 Q300,224 318,232 Q328,240 318,250 Q290,246 250,238 Q205,230 170,240']), L(7, 'h', ['M319,237 l-8,0', 'M319,244 l-8,0']),
      L(8, 'l', ['M213,238 Q208,275 210,310 Q212,335 235,340 L325,340 Q348,335 350,310 Q355,250 328,206', 'M222,320 Q230,292 254,298', 'M338,320 Q330,292 306,298']),
      [[9, 'l', 'M346,318 Q386,306 390,330 Q388,342 362,340']],
      L(11, 'h', ['M270,270 l8,8 l8,-8', 'M258,300 l8,8 l8,-8', 'M288,300 l8,8 l8,-8', 'M270,150 l4,8', 'M290,150 l-4,8', 'M112,130 q6,14 2,30', 'M130,122 q4,18 0,40', 'M148,130 q-2,14 -2,30',
        'M8,292 L48,236 L82,286', 'M356,288 L384,250 L396,268', circ(196, 66, 24), 'M196,30 l0,-12', 'M160,66 l-12,0', 'M232,66 l12,0', 'M170,40 l-8,-8', 'M222,40 l8,-8', 'M10,340 L84,340', 'M178,340 L208,340', 'M352,340 L392,340']),
      [U('M213,238 Q208,275 210,310 Q212,335 235,340 L325,340 Q348,335 350,310 Q355,250 328,206 L324,200 Q338,160 315,135 Q320,100 308,82 Q290,100 284,122 L276,122 Q270,100 252,82 Q240,100 245,137 Q222,160 236,200 L226,202 Z'),
        U('M346,318 Q386,306 390,330 Q388,342 362,340 Z'), U(circ(130, 150, 34), '#f6d2b8'), U('M119,182 L117,196 L143,196 L141,182 Z', '#f6d2b8'),
        U('M96,150 a34,34 0 0,1 68,0 Q164,160 160,166 Q130,186 100,166 Q96,160 96,150 Z', '#6b4a3a'),
        U('M92,202 Q80,260 86,340 L176,340 Q180,290 170,240 L164,208 Q130,186 92,202 Z', '#e98b5a'),
        U('M164,208 Q210,196 262,214 Q300,224 318,232 Q328,240 318,250 Q290,246 250,238 Q205,230 170,240 Z', '#e98b5a'),
        U(el(320, 241, 7, 9), '#f6d2b8'), U(circ(196, 66, 24), '#fbe08a')]),
    x: ['À droite, un cercle léger pour la tête du husky et un gros ovale pour son corps. On le voit de dos.',
      'À gauche, un cercle pour la tête de l’enfant et un ovale pour son corps. Les deux se touchent presque.',
      'Maintenant, appuie. L’arrière de la tête du husky, avec deux touffes de poils sur les joues.',
      'Ses deux oreilles dressées. De dos, on ne voit pas le creux.',
      'La tête de l’enfant : le rond, les deux oreilles, et la ligne des cheveux sur la nuque.',
      'Son cou, ses épaules et son dos jusqu’au sol.',
      'Son bras passe derrière le husky et l’entoure. Dessine-le maintenant : il sera devant le dos du chien.',
      'Le dos du husky. Commence sous le bras et descends jusqu’au sol des deux côtés. Deux petites courbes en bas : ce sont ses cuisses repliées.',
      'La queue posée au sol.', tGomme,
      'Des V de poils sur le dos du husky, quelques mèches de cheveux. Au loin : deux montagnes et le soleil.',
      'Grise le husky, colorie les cheveux, le pull et le soleil. Choisis tes couleurs : c’est toi, avec ton husky.'] });
  /* ---------- Série 2 ---------- */
  var SKIN = '#f6d2b8', HAIR = '#6b4a3a', PULL = '#e98b5a', WOOD = '#b07a45', BALL = '#f5a742';
  function dr(id) { for (var i = 0; i < HK.LIST.length; i++) if (HK.LIST[i].id === id) return HK.LIST[i]; }
  /* remap : reprend les traits d'un dessin en changeant les numéros d'étapes (une étape absente de m disparaît). */
  function remap(list, m) { return list.map(function (e) { if (e[0] === 99) return e; var s = m[e[0]]; return s ? [s, e[1], e[2], e[3]] : null; }).filter(Boolean); }
  function same(n, from, shift) { var m = {}; for (var i = 1; i <= n; i++) m[i] = (from && i >= from) ? i + shift : i; return m; }
  function keep(list, f) { return list.filter(f); }
  var FACE = dr('r-face'), PROF = dr('r-profil'), DEB = dr('r-debout'), RUNR = dr('r-course');
  var noShade = function (e) { return !(e[1] === 'u' && e[3] && e[3].f === SH); };
  var RUNBASE = keep(RUNR.e, function (e) { return noShade(e) && e[2].indexOf(' q6,-8 ') < 0; });

  HK.add({ id: 'r-penche', sty: 'r', fam: 'portrait', t: 'La tête penchée', vb: 400, g: 11,
    e: T('rotate(10,200,215)', FACE.e),
    x: ['Tourne un peu ta feuille : toute la tête est penchée. Trace le grand cercle du crâne, très léger.'].concat(FACE.x.slice(1, 13), ['Grise le dessus du masque, les yeux en bleu clair, les oreilles en rose pâle. Remets ta feuille droite : ton husky penche la tête, comme quand il t’écoute.']) });

  HK.add({ id: 'r-langue', sty: 'r', fam: 'portrait', t: 'Content, langue pendue', vb: 400, g: 8,
    e: keep(PROF.e, function (e) { return e[2] !== 'M40,138 Q54,149 78,146'; }).concat(T('translate(-18,-95) scale(2.6)', [
      [4, 'l', 'M38,140 Q50,158 80,150'], [4, 'l', 'M44,142 Q45,160 55,161 Q64,159 62,144'], [4, 'h', 'M53,146 L54,156'], U('M44,142 Q45,160 55,161 Q64,159 62,144 Z', '#f2a3b3')], 2.6)),
    x: PROF.x.slice(0, 3).concat(['La truffe noire, la lèvre du haut, puis la mâchoire ouverte et la langue qui pend, avec un petit trait au milieu.'], PROF.x.slice(4, 10), ['Grise le dessus de la tête et la nuque, la langue en rose, l’œil en bleu clair. Un chien qui halète la gueule ouverte se rafraîchit : il ne transpire pas comme nous.']) });

  HK.add({ id: 'r-boule', sty: 'r', fam: 'calme', t: 'Roulé en boule', vb: 400, g: 9,
    e: T('translate(-72,-110) scale(1.3)', [].concat(
      [[1, 'c', el(210, 245, 120, 68)], [1, 'c', 'M40,308 L370,308'], [2, 'c', circ(135, 258, 40)],
        [3, 'l', 'M92,262 Q84,200 150,176 Q225,152 290,182 Q340,208 326,268 Q318,300 262,308'],
        [4, 'l', 'M92,262 Q88,238 110,228 Q134,220 152,236 L196,270 Q206,280 196,288 Q180,294 160,292'], [4, 'l', 'M96,270 Q98,290 112,292 L160,292'],
        [5, 'l', 'M104,232 Q96,212 100,200 Q114,208 124,224'], [5, 'l', 'M128,222 Q128,204 134,194 Q146,208 150,234'],
        [6, 'l', 'M146,256 Q155,263 164,256'], [6, 'f', el(197, 279, 6, 5)], [6, 'l', 'M190,288 Q178,289 168,284'],
        [7, 'l', 'M322,270 Q300,296 250,294 Q222,292 206,285'], [7, 'l', 'M140,308 L262,308'],
        [8, 'l', 'M250,292 Q236,250 262,226 Q286,212 306,226'], [8, 'l', 'M112,292 Q104,300 114,308 L140,308'],
        [10, 'l', 'M170,250 Q140,262 96,270']],
      L(10, 'h', ['M150,196 l8,-3', 'M200,180 l9,0', 'M250,186 l8,3', 'M296,206 l6,6', 'M180,220 l8,2', 'M230,230 l8,3', 'M280,270 l8,-4', 'M240,298 l10,0', 'M270,300 l8,-2', 'M108,214 l3,7', 'M134,210 l1,8', 'M20,308 L92,308', 'M330,308 L392,308']),
      [U('M92,262 Q84,200 150,176 Q225,152 290,182 Q340,208 326,268 Q318,300 262,308 L140,308 L160,292 L196,288 Q206,280 196,270 L152,236 Q134,220 110,228 Q88,238 92,262 Z'),
        U('M92,262 Q88,238 110,228 Q134,220 152,236 L170,250 Q140,262 96,270 Z'), U('M104,232 Q96,212 100,200 Q114,208 124,224 Z'), U('M128,222 Q128,204 134,194 Q146,208 150,234 Z'), U(el(205, 312, 150, 5), SH)]), 1.3),
    x: ['Un grand ovale léger, posé sur la ligne du sol : c’est tout le corps enroulé.',
      'Un cercle à gauche, à moitié dans l’ovale : la tête.',
      'Maintenant, appuie. Le dos : une grande courbe ronde qui part de la tête et redescend jusqu’au sol.',
      'La tête couchée : le crâne, le museau allongé vers la droite, et le dessous de la mâchoire.',
      'Les deux oreilles, un peu couchées.',
      'L’œil fermé (une petite cuvette), la truffe au bout du museau et la bouche.',
      'La queue fait tout le tour et vient se poser juste sous sa truffe. Puis le sol.',
      'La courbe de la cuisse, et une patte avant qui dépasse sous le menton.',
      tGomme,
      'La limite du masque sur la tête, des poils qui suivent l’arrondi du dos, et le sol.',
      'Grise tout le corps, sauf le museau et la joue. Dans la neige, un husky dort ainsi, la queue sur la truffe pour respirer de l’air chaud.'] });

  HK.add({ id: 'r-saut', sty: 'r', fam: 'bouge', t: 'Le saut', vb: 400, g: 12, tf: 'translate(0,10)',
    e: T('rotate(14,200,190)', RUNBASE).concat(
      [[14, 'l', 'M70,300 L160,300 Q172,300 172,315 Q172,330 160,330 L70,330 Q58,330 58,315 Q58,300 70,300 Z', { f: WOOD }]],
      L(14, 'h', ['M70,304 Q62,315 70,326', 'M92,310 l20,0', 'M120,320 l24,0', 'M10,331 L392,331']), [U(el(215, 335, 150, 5), SH)]),
    x: ['Tourne un peu ta feuille : tout le husky monte vers la gauche. Deux cercles légers, bien écartés.'].concat(RUNR.x.slice(1, 12),
      ['La limite du pelage, quelques poils et des traits de vitesse.', 'Sous ses pattes avant, un gros tronc couché, et le sol.',
        'Grise le dessus du corps et la queue, colorie le tronc. Ses pattes arrière sont encore près du sol : il vient juste de décoller.']) });

  HK.add({ id: 'r-traineau', sty: 'r', fam: 'vie', t: 'Au traîneau', vb: 400, g: 12, tf: 'translate(0,10)',
    e: T('translate(-10,70) scale(0.68)', keep(RUNBASE, function (e) { return ['M330,120 L385,120', 'M345,208 L395,208', 'M300,100 L350,100'].indexOf(e[2]) < 0; }).concat(
      L(14, 'l', ['M128,128 Q120,170 132,214', 'M165,143 Q158,182 170,219']), L(14, 'h', ['M165,150 Q215,158 292,166'])), 0.68).concat(
      [[14, 'l', 'M190,183 Q240,206 284,254']],
      L(15, 'l', ['M392,276 L300,276 Q282,276 284,254', 'M300,262 L388,262', 'M312,262 L312,276', 'M378,262 L378,276', 'M388,262 L394,206 L374,206']),
      [[15, 'l', 'M316,262 L316,236 Q316,228 324,228 L362,228 Q370,228 370,236 L370,262 Z', { f: '#ef6a5b' }], [15, 'h', 'M343,228 L343,262']],
      L(15, 'h', ['M10,279 L392,279', circ(60, 60, 5), circ(140, 40, 4), circ(250, 70, 5), circ(330, 110, 4), circ(200, 120, 3.5), circ(40, 150, 4)]),
      [U(el(130, 282, 105, 4), SH)]),
    x: ['Dessine le husky en course, mais plus petit et à gauche de ta feuille : il faut de la place pour le traîneau. Deux cercles légers.'].concat(RUNR.x.slice(1, 12),
      ['La limite du pelage et quelques poils.',
        'Le harnais : deux sangles autour de la poitrine, une le long du dos. Puis le trait, la corde qui part de la croupe vers l’arrière.',
        'Le traîneau au bout de la corde : un patin recourbé, une planche, deux pieds, une poignée et un gros sac. Le sol et des flocons.',
        'Grise le husky, colorie le sac. Un husky de traîneau peut courir des dizaines de kilomètres par jour… et il adore ça.']) });

  HK.add({ id: 'r-balle', sty: 'r', fam: 'jeu', t: 'Il rapporte la balle', vb: 400, g: 13, tf: 'translate(20,10)',
    e: remap(DEB.e, same(13, 7, 1)).concat([[7, 'l', circ(46, 143, 11), { f: BALL }], [7, 'h', 'M38,139 Q46,147 54,139']]),
    x: DEB.x.slice(0, 6).concat(['La balle dans sa gueule : un rond qui cache le bout de la mâchoire, avec une petite ligne courbe.'], DEB.x.slice(6, 13),
      ['Grise le dessus : tête, dos, queue. Colorie la balle. Quand il la rapporte, félicite-le toujours : c’est comme ça qu’il apprend.']) });

  HK.add({ id: 'r-brosse', sty: 'r', fam: 'enfant', t: 'Le brossage', vb: 400, g: 13, tf: 'translate(20,10)',
    e: remap(DEB.e, same(13, 12, 1)).concat(
      L(12, 'l', ['M212,10 L206,112', 'M246,10 L238,116', 'M204,100 L240,104', 'M206,112 Q200,130 212,138 L238,140 Q246,128 238,116']),
      [[12, 'l', 'M188,136 L256,142 L255,153 L187,147 Z', { f: WOOD }]],
      L(12, 'h', ['M196,149 l-1,6', 'M206,150 l-1,6', 'M216,151 l-1,6', 'M226,152 l-1,6', 'M236,153 l-1,5', 'M246,154 l-1,5']),
      [[14, 'l', 'M150,84 q8,-9 16,0 q-8,5 -16,0 Z', { f: GR }], [14, 'l', 'M118,50 q7,-8 14,0 q-7,5 -14,0 Z', { f: GR }], [14, 'l', 'M170,40 q6,-7 12,0 q-6,4 -12,0 Z', { f: GR }], [14, 'l', 'M276,30 q7,-8 14,0 q-7,5 -14,0 Z', { f: GR }]],
      [U('M212,10 L206,112 L238,116 L246,10 Z', PULL), U('M206,112 Q200,130 212,138 L238,140 Q246,128 238,116 Z', SKIN)]),
    x: DEB.x.slice(0, 11).concat(['Au-dessus du dos, un bras qui descend : la manche, le poignet, la main. Dans la main, la brosse posée sur le dos, avec ses poils.'], [DEB.x[11]],
      ['La limite du pelage, des petits poils, le sol… et des touffes de poils qui s’envolent.',
        'Grise le husky, colorie la manche et la brosse. Deux fois par an, le husky change de fourrure : il faut alors le brosser tous les jours.']) });

  HK.add({ id: 'r-assisface', sty: 'r', fam: 'calme', t: 'Assis, de face', vb: 400, g: 10,
    e: T('translate(100,10) scale(0.5)', remap(FACE.e, { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 4, 7: 5, 8: 5, 9: 6, 12: 11 }), 0.5).concat(
      [[2, 'c', el(200, 250, 60, 92)]],
      mirX(L(7, 'l', ['M166,138 Q146,180 148,236 Q126,262 130,312 Q132,338 152,340 L158,340', 'M178,152 L172,174 L184,174 L178,198 L192,196 L190,216 L200,212'])),
      mirX(L(8, 'l', ['M168,236 L166,320 Q156,328 156,340 L196,340 Q198,330 194,322 L194,250'])), [[8, 'l', 'M194,250 Q200,258 206,250']], mirX(L(8, 'h', ['M170,340 l0,-6', 'M182,340 l0,-6'])),
      [[9, 'l', 'M268,322 Q310,302 322,326 Q324,342 298,340 L246,340']],
      mirX(L(11, 'l', ['M160,172 Q170,220 166,300'])),
      L(11, 'h', ['M196,270 l4,8 l4,-8', 'M196,295 l4,8 l4,-8', 'M150,200 l-5,8', 'M250,200 l5,8', 'M138,290 l-3,9', 'M262,290 l3,9', 'M296,318 l8,-3', 'M60,340 L150,340', 'M326,340 L350,340']),
      mirX([U('M166,138 Q146,180 148,236 Q126,262 130,312 Q132,338 152,340 L158,340 L166,300 Q170,220 160,172 Z')]),
      [U('M268,322 Q310,302 322,326 Q324,342 298,340 L246,340 Z'), U(el(200, 344, 130, 5), SH)]),
    x: ['En haut de ta feuille, un cercle léger pour le crâne, avec son axe et la ligne des yeux.',
      'L’ovale du museau, les deux triangles des oreilles, et un grand ovale debout sous la tête pour le corps.',
      'Maintenant, appuie. Les oreilles arrondies, avec leur creux.',
      'Les yeux en amande, l’iris et la pupille.',
      'La truffe, la bouche, le menton, les deux traits du museau et les points de moustache.',
      'Le contour des joues, en pointes de poils.',
      'Le corps : de chaque côté, l’épaule qui descend puis la cuisse qui s’arrondit. Au milieu, le poitrail en zigzag.',
      'Les deux pattes avant, bien droites et serrées.',
      'La queue qui dépasse sur le côté.',
      tGomme,
      'Le masque sur la tête, la limite du pelage de chaque côté du corps, des V de poils sur le poitrail, et le sol.',
      'Grise le dessus de la tête, les côtés du corps et la queue. Le poitrail et les pattes restent blancs.'] });

  /* Avec un enfant, vus de dos */
  var KID_BACK = ['M119,182 L117,193', 'M141,182 L143,193', 'M92,202 Q80,260 86,340 L176,340 Q180,290 170,240', 'M92,202 Q130,186 164,208'];
  var KID_HEAD = [circ(130, 150, 34), 'M96,148 q-7,5 0,13', 'M164,148 q7,5 0,13', 'M100,166 Q130,186 160,166'];
  var KID_ARM = 'M164,208 Q210,196 262,214 Q300,224 318,232 Q328,240 318,250 Q290,246 250,238 Q205,230 170,240';
  var KID_FILL = [U(circ(130, 150, 34), SKIN), U('M119,182 L117,196 L143,196 L141,182 Z', SKIN), U('M96,150 a34,34 0 0,1 68,0 Q164,160 160,166 Q130,186 100,166 Q96,160 96,150 Z', HAIR),
    U('M92,202 Q80,260 86,340 L176,340 Q180,290 170,240 L164,208 Q130,186 92,202 Z', PULL), U(KID_ARM + ' Z', PULL), U(el(320, 241, 7, 9), SKIN)];
  HK.add({ id: 'r-calin', sty: 'r', fam: 'enfant', t: 'Le câlin', vb: 400, g: 12,
    e: [].concat(
      [[1, 'c', circ(130, 150, 34)], [1, 'c', el(130, 270, 48, 70)]],
      T('translate(150,46) scale(0.6)', remap(FACE.e, { 1: 2, 2: 2, 3: 3, 4: 3, 5: 6, 6: 7, 7: 8, 8: 8, 9: 9, 12: 13 }), 0.6),
      L(4, 'l', KID_HEAD), L(5, 'l', KID_BACK), [[10, 'l', KID_ARM]], L(10, 'h', ['M319,237 l-8,0', 'M319,244 l-8,0']),
      L(11, 'l', ['M228,248 Q208,295 214,340', 'M326,254 Q346,300 340,340', 'M258,292 L256,340', 'M296,292 L298,340', 'M214,340 L340,340']),
      L(13, 'h', ['M262,268 l10,10 l10,-10', 'M262,298 l10,10 l10,-10', 'M240,290 l-3,10', 'M306,290 l3,10', 'M112,130 q6,14 2,30', 'M130,122 q4,18 0,40', 'M148,130 q-2,14 -2,30', 'M10,340 L84,340', 'M178,340 L212,340', 'M342,340 L392,340',
        'M196,60 C186,50 182,42 188,38 C192,36 196,39 196,43 C196,39 200,36 204,38 C210,42 206,50 196,60 Z']),
      KID_FILL, [U('M196,60 C186,50 182,42 188,38 C192,36 196,39 196,43 C196,39 200,36 204,38 C210,42 206,50 196,60 Z', '#ef5b6b')]),
    x: ['À gauche, un cercle léger pour la tête de l’enfant et un ovale pour son corps. On le voit de dos.',
      'À droite, un cercle pour la tête du husky, qui nous regarde. Trace son axe et la ligne des yeux.',
      'L’ovale du museau et les deux triangles des oreilles.',
      'Maintenant, appuie. La tête de l’enfant : le rond, les deux oreilles, la ligne des cheveux sur la nuque.',
      'Son cou, ses épaules et son dos jusqu’au sol.',
      'Les oreilles du husky, arrondies, avec leur creux.',
      'Ses yeux en amande, l’iris et la pupille.',
      'Sa truffe, sa bouche, son menton, les traits du museau et les points de moustache.',
      'Le contour de ses joues, en pointes de poils.',
      'Le bras de l’enfant passe sous le menton du husky et le serre contre lui.',
      'Sous le bras, le poitrail du husky : deux lignes qui s’écartent jusqu’au sol et, entre elles, ses deux pattes avant.',
      tGomme,
      'Le masque du husky, des V de poils sur son poitrail, des mèches de cheveux, le sol… et un cœur.',
      'Grise le haut de la tête du husky, colorie les cheveux, le pull et le cœur. Un husky est très câlin : il déteste rester seul.'] });

  HK.add({ id: 'r-balade', sty: 'r', fam: 'enfant', t: 'La balade', vb: 400, g: 11,
    e: [].concat(
      [[1, 'c', circ(120, 95, 30)], [1, 'c', 'M92,135 L148,135 L150,350 L90,350 Z'], [2, 'c', circ(290, 215, 26)], [2, 'c', el(290, 292, 42, 58)]],
      L(3, 'l', [circ(120, 95, 30), 'M90,93 q-6,5 0,12', 'M150,93 q6,5 0,12', 'M94,110 Q120,128 146,110']),
      L(4, 'l', ['M111,124 L110,133', 'M129,124 L130,133', 'M92,140 Q84,200 90,262 L150,262 Q156,200 148,140 Q120,128 92,140 Z']),
      L(5, 'l', ['M92,142 Q76,190 82,234 L95,234', 'M148,142 Q168,180 172,222 Q176,234 166,236 L158,232 Q156,200 148,172']),
      L(6, 'l', ['M98,262 L96,335 L117,335 L119,262', 'M123,262 L125,335 L146,335 L144,262', 'M94,335 L94,350 L119,350 L119,335', 'M123,335 L123,350 L148,350 L148,335']),
      L(7, 'l', ['M266,238 Q256,212 272,196 Q290,184 308,196 Q324,212 314,238', 'M272,198 Q268,172 278,160 Q290,174 292,188', 'M308,198 Q312,172 302,160 Q290,174 288,188']),
      L(8, 'l', ['M262,240 Q248,264 252,300 L252,340 Q252,350 262,350 L274,350 L276,314 Q290,306 304,314 L306,350 L318,350 Q328,350 328,340 L328,300 Q332,264 318,240']),
      [[9, 'l', 'M284,268 Q264,244 282,222 Q302,210 312,230 Q314,246 298,248 Q300,238 292,238 Q286,248 296,268']],
      [[10, 'l', 'M170,234 Q212,268 264,236']],
      L(12, 'h', ['M104,82 q5,12 2,26', 'M120,74 q4,16 0,34', 'M136,82 q-2,12 -2,26', 'M282,278 l8,8 l8,-8', 'M282,296 l8,8 l8,-8', 'M280,212 l3,7', 'M300,212 l-3,7',
        'M10,130 L84,130', 'M158,130 L250,130', 'M330,130 L392,130', 'M24,130 l12,-34 l12,34', 'M52,130 l9,-26 l9,26', 'M352,130 l11,-30 l11,30', 'M196,130 l8,-22 l8,22',
        'M10,350 L90,350', 'M152,350 L250,350', 'M330,350 L392,350', circ(210, 56, 22), 'M210,24 l0,-10', 'M178,56 l-10,0', 'M242,56 l10,0', 'M188,34 l-7,-7', 'M232,34 l7,-7']),
      [U('M262,240 Q248,264 252,300 L252,340 Q252,350 262,350 L274,350 L276,314 Q290,306 304,314 L306,350 L318,350 Q328,350 328,340 L328,300 Q332,264 318,240 L314,238 Q324,212 308,196 Q312,172 302,160 Q290,174 290,186 Q290,174 278,160 Q268,172 272,198 Q256,212 266,238 Z'),
        U(circ(120, 95, 30), SKIN), U('M111,124 L110,136 L130,136 L129,124 Z', SKIN), U('M90,95 a30,30 0 0,1 60,0 Q150,104 146,110 Q120,128 94,110 Q90,104 90,95 Z', HAIR),
        U('M92,142 Q76,190 82,234 L95,234 L92,200 Z', '#d95a4e'), U('M148,142 Q168,180 172,222 Q176,234 166,236 L158,232 Q156,200 148,172 Z', '#d95a4e'),
        U('M92,140 Q84,200 90,262 L150,262 Q156,200 148,140 Q120,128 92,140 Z', '#d95a4e'),
        U('M98,262 L96,335 L117,335 L119,262 Z', '#5b7bb5'), U('M123,262 L125,335 L146,335 L144,262 Z', '#5b7bb5'),
        U('M94,335 L94,350 L119,350 L119,335 Z', WOOD), U('M123,335 L123,350 L148,350 L148,335 Z', WOOD), U(circ(210, 56, 22), '#fbe08a')]),
    x: ['À gauche, l’enfant, vu de dos : un cercle léger pour la tête et un grand rectangle pour le corps et les jambes.',
      'À droite, le husky, vu de dos lui aussi : un cercle pour la tête, un ovale pour le corps. Sa tête arrive à la taille de l’enfant.',
      'Maintenant, appuie. La tête de l’enfant : le rond, les oreilles, la ligne des cheveux sur la nuque.',
      'Son cou et son manteau, qui descend jusqu’aux cuisses.',
      'Ses deux bras. Celui de droite s’écarte un peu : il tient la laisse.',
      'Ses jambes et ses bottes.',
      'L’arrière de la tête du husky et ses deux oreilles dressées.',
      'Son dos et ses deux pattes arrière, vues de derrière : un grand U à l’envers avec un creux entre les pattes.',
      'Sa queue en crosse, enroulée au milieu du dos.',
      'La laisse, un peu détendue, de la main de l’enfant au cou du husky.',
      tGomme,
      'Des mèches de cheveux, des V de poils. Au loin : la ligne d’horizon, quatre sapins et le soleil. Puis le sol.',
      'Grise le husky, colorie le manteau, le pantalon, les bottes et le soleil. Ils partent en balade : c’est le meilleur moment de la journée d’un husky.'] });
})();
