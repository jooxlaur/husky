/* Husky — les dessins réalistes (grille de 400).
   Méthode : construction légère, contour, gomme, pelage. */
'use strict';
(function () {
  var circ = HK.circ, el = HK.el, T = HK.T, mirX = HK.mirX;
  var GR = '#aab2c3', SH = '#e3e6ee', FARC = '#e2e5ee', BLU = '#6fb7e6', PNK = '#ead9d3';
  function L(s, k, arr) { return arr.map(function (d) { return [s, k, d]; }); }
  function U(d, f) { return [99, 'u', d, { f: f || GR }]; }

  /* La tête de profil (crâne autour de 95,115, museau vers la gauche).
     Proportions : museau à peu près aussi long que la moitié du crâne, presque aussi épais au bout qu'au départ,
     un creux net devant l'œil, oreille aussi large que haute. */
  var HC = [circ(95, 115, 32), 'M70,103 L34,113 L36,139 L76,142'];
  var FRONT = 'M98,84 Q83,84 76,96 Q74,103 68,105 L42,113 Q33,115 32,124 Q32,134 39,137';
  var NOSE = 'M33,117 Q39,112 45,117 Q45,126 37,127 Q32,124 33,117 Z';
  var LIP = 'M39,137 Q56,142 76,136', JAW = 'M44,139 Q58,150 80,147', JAW_OPEN = 'M42,140 Q52,160 82,151';
  var EAR = 'M98,84 Q99,66 110,54 Q114,50 118,55 Q126,72 128,92', EAR_FAR = 'M91,86 Q91,70 97,60 L101.5,68';
  var EYE = 'M78,106 Q86,98 94,104 Q86,110 78,106 Z';
  var CHK = 'M112,118 L104,128 L114,128 L108,138 L118,136 L114,146';
  var THROAT = 'M80,147 Q87,160 96,172';
  var MASKL = 'M94,104 Q103,108 112,118';
  var H_TOP = 'M68,105 Q74,103 76,96 Q83,84 98,84', H_LOW = ' L135,120 L114,146 L118,136 L108,138 L114,128 L104,128 L112,118 Q103,108 94,104 Q86,98 78,106 Z';
  var HFILL = H_TOP + ' Q99,66 110,54 Q114,50 118,55 Q126,72 128,92' + H_LOW;
  /* o : c = étape de construction, a = front et museau, b = oreilles et œil, m = limite du masque,
         howl = gueule ouverte et œil fermé. */
  function headR(o) {
    var E = L(o.c, 'c', HC);
    E.push([o.a, 'l', FRONT], [o.a, 'f', NOSE], [o.a, 'l', LIP], [o.a, 'l', o.howl ? JAW_OPEN : JAW]);
    /* back : oreilles couchées vers l'arrière (chien détendu ou en plein effort). */
    var earF = o.back ? 'M99,88 Q109,77 121,74 L117,83' : EAR_FAR;
    if (o.back) E.push([o.b, 'l', 'M103,87 Q121,77 137,79 Q131,91 121,99'], [o.b, 'l', earF]);
    else E.push([o.b, 'l', EAR], [o.b, 'h', 'M104,84 Q105,70 112,61'], [o.b, 'l', earF]);
    if (o.howl) E.push([o.b, 'l', 'M78,105 Q86,110 94,104']);
    else E.push([o.b, 'l', EYE], [o.b, 'f', circ(86, 104, 2.6)], U(circ(86, 104, 3.6), BLU));
    E.push([o.m, 'l', MASKL], U(o.back ? H_TOP + ' L103,87 Q121,77 137,79 Q131,91 121,99' + H_LOW : HFILL), U(earF + ' Z'));
    return E;
  }
  var tHead = 'Maintenant, appuie. Le front, le creux devant l’œil, le dessus du museau, la truffe noire, la bouche et la mâchoire.';
  var tGomme = 'Gomme doucement les traits de construction.';

  /* 1. Portrait de face */
  HK.add({ id: 'r-face', sty: 'r', fam: 'portrait', t: 'Portrait de face', vb: 400, g: 11,
    e: [].concat(
      [[1, 'c', circ(200, 190, 95)], [2, 'c', 'M200,80 L200,300'], [2, 'c', 'M105,182 Q200,196 295,182'], [3, 'c', el(200, 238, 50, 44)]],
      mirX(L(4, 'c', ['M124,132 L118,50 L178,100'])),
      mirX(L(5, 'l', ['M122,140 Q106,90 116,56 Q120,47 128,53 Q156,72 180,102', 'M134,122 Q125,94 128,74 Q146,88 162,106'])), [[5, 'l', 'M180,102 Q200,95 220,102']],
      mirX(L(6, 'l', ['M142,183 Q158,166 178,181 Q162,193 142,183 Z', circ(161, 180, 7.5), 'M178,181 L184,187'])), mirX(L(6, 'f', [circ(161, 180, 3.4)])),
      [[7, 'f', 'M183,217 Q200,208 217,217 Q215,233 200,239 Q185,233 183,217 Z'], [7, 'l', 'M200,239 L200,252'], [7, 'l', 'M183,266 Q200,282 217,266']],
      mirX(L(7, 'l', ['M200,252 Q187,266 170,256'])),
      mirX(L(8, 'l', ['M185,190 Q187,205 184,216', 'M170,256 Q157,246 160,228'])), mirX(L(8, 'f', [circ(172, 240, 1.6), circ(178, 247, 1.6), circ(166, 248, 1.6)])),
      mirX(L(9, 'l', ['M122,140 Q102,168 104,200 L92,210 L108,214 L100,228 L118,230 L114,244 L132,244 Q150,266 183,266'])),
      mirX(L(10, 'l', ['M124,246 L110,270 L122,272 L104,298 L118,300 L96,330 L110,333 L98,362'])), L(10, 'h', ['M190,300 L200,312 L210,300', 'M186,330 L200,344 L214,330']),
      mirX(L(12, 'l', ['M105,201 Q128,196 140,172 Q146,150 170,146 Q190,146 200,170'])),
      mirX(L(13, 'h', ['M170,120 l-3,-12', 'M185,116 l-2,-12', 'M158,130 l-5,-10', 'M192,135 l-1,-11', 'M128,160 l-6,-9', 'M122,180 l-7,-7', 'M120,215 l-8,3', 'M130,230 l-7,5', 'M146,246 l-5,7', 'M136,112 l6,-14', 'M144,106 l5,-12', 'M152,104 l3,-9', 'M140,280 l-4,12', 'M160,295 l-2,12', 'M180,285 l0,12', 'M150,320 l-3,12', 'M175,325 l-1,12', 'M176,238 l-6,2'])),
      [U('M105,201 Q128,196 140,172 Q146,150 170,146 Q190,146 200,170 Q210,146 230,146 Q254,150 260,172 Q272,196 295,201 Q298,168 278,140 Q294,90 284,56 Q280,47 272,53 Q244,72 220,102 Q200,95 180,102 Q156,72 128,53 Q120,47 116,56 Q106,90 122,140 Q102,168 105,201 Z')],
      mirX([U('M134,122 Q125,94 128,74 Q146,88 162,106 Z', PNK), U(circ(161, 180, 7.5), BLU)]),
      [U('M150,268 Q200,300 250,268 Q200,286 150,268 Z', SH)]),
    x: ['Trace un grand cercle, très léger : c’est le crâne. Appuie à peine, tous les traits gris seront gommés plus tard.',
      'Un trait droit au milieu, puis une ligne courbe un peu sous le milieu du cercle : c’est là que seront les yeux.',
      'Un ovale en bas du cercle, qui dépasse un peu : le museau.',
      'Deux triangles pour les oreilles, à peu près aussi larges que hauts. Chez le husky, elles sont dressées et assez proches l’une de l’autre.',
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
    e: T('translate(-22,-95) scale(2.6)', [].concat(
      [[1, 'c', HC[0]], [2, 'c', HC[1]], [3, 'l', FRONT],
        [4, 'f', NOSE], [4, 'l', LIP], [4, 'l', JAW],
        [5, 'l', EAR], [5, 'h', 'M103,86 Q104,69 111,60 Q118,71 122,90'], [5, 'l', EAR_FAR],
        [6, 'l', EYE], [6, 'f', circ(86, 104, 2.4)], [6, 'w', circ(85.2, 103.2, 0.8)], [6, 'h', 'M76,102 Q86,94 97,101'],
        [7, 'l', CHK], [7, 'l', THROAT], [7, 'l', 'M128,92 Q146,128 158,172'], [7, 'l', 'M96,172 L91,182'],
        [9, 'l', MASKL], [9, 'f', circ(54, 130, 0.8)], [9, 'f', circ(60, 133, 0.8)], [9, 'f', circ(66, 129, 0.8)], [9, 'h', 'M90,96 l5,-3']],
      L(10, 'h', ['M108,96 l4,6', 'M116,104 l4,6', 'M122,116 l4,7', 'M100,92 l3,5', 'M110,74 l1,-6', 'M115,78 l1,-6', 'M122,140 l5,6', 'M130,150 l5,6', 'M138,162 l4,6', 'M104,150 l-2,7', 'M100,160 l-2,7', 'M110,158 l-1,7', 'M58,113 l5,-1.5', 'M48,116 l5,-1.5']),
      [U(H_TOP + ' Q99,66 110,54 Q114,50 118,55 Q126,72 128,92 Q146,128 158,172 L132,172 L114,146 L118,136 L108,138 L114,128 L104,128 L112,118 Q103,108 94,104 Q86,98 78,106 Z'),
        U(EAR_FAR + ' Z'), U('M103,86 Q104,69 111,60 Q118,71 122,90 Z', PNK), U(circ(86, 104, 3.6), BLU)]), 2.6),
    x: ['Un grand cercle léger pour le crâne.',
      'Devant, une forme en coin pour le museau : à peu près aussi longue que la moitié du cercle, et épaisse, à peine plus fine au bout.',
      'Maintenant, appuie. Le front descend, fait un petit creux devant l’œil (on l’appelle le stop), puis file jusqu’au bout du museau.',
      'La truffe noire au bout, la bouche, et la mâchoire en dessous.',
      'L’oreille dressée, aussi large que haute, arrondie au bout, avec son creux. Devant, le bout de l’autre oreille.',
      'L’œil en amande, la pupille avec un tout petit reflet, et un trait fin au-dessus pour la paupière.',
      'Les poils de la joue en zigzag, la gorge, et la nuque qui descend.',
      tGomme,
      'La limite du masque, de l’œil à la joue. Trois points de moustache, et un petit sourcil.',
      'Les poils : courts sur le museau, plus longs sur le cou. Suis toujours le sens du poil.',
      'Grise le dessus de la tête et la nuque. Le museau, la joue et la gorge restent blancs. L’œil en bleu clair.'] });

  /* 3. Debout, de profil */
  /* Le sol est à y = 350 : les pattes sont un peu plus longues que la poitrine n'est haute, et assez épaisses. */
  /* patte avant : droite jusqu'au poignet (petite bosse devant, coussinet derrière), puis le pied ; le coude est en haut, derrière */
  var S_LEG_F = 'M128,246 L131,318 L129,337 Q118,339 115,350 L151,350 Q157,344 153,336 L155,318 Q158,312 155,304 Q157,280 160,258 Q161,247 176,246';
  /* pattes du fond : on ne voit que leur bord avant, qui dépasse devant la patte proche ; elles sont grisées à la fin (FARC) */
  var S_FAR_F = 'M118,226 Q115,280 116,318 L113,337 Q103,340 100,350 L115,350';
  var S_FAR_F_FILL = S_FAR_F + ' Q118,339 129,337 L131,318 L128,246 Q120,238 118,226 Z';
  var S_BELLY = 'M176,246 Q212,242 248,228';
  /* patte arrière : cuisse large, genou vers l'avant, jarret qui pointe vers l'arrière, bas de la patte droit */
  var S_LEG_R = 'M304,170 Q318,205 310,238 Q304,258 300,274 Q311,282 309,294 L301,336 Q302,350 289,350 L262,350 Q256,340 272,337 L283,298 Q266,278 252,252 Q244,238 248,228';
  var S_FAR_R = 'M232,233 Q224,244 231,258 Q244,282 261,302 L250,337 Q238,340 236,350 L262,350';
  var S_FAR_R_FILL = S_FAR_R + ' Q256,340 272,337 L283,298 Q266,278 252,252 Q244,238 248,228 Z';
  var S_TAIL = 'M300,166 Q358,152 354,98 Q346,56 298,64 Q276,70 280,92 Q304,84 314,108 Q320,134 292,152';
  var S_BACK = 'M176,152 Q225,160 272,152 Q292,153 304,170';
  var S_SKEL = ['M150,215 L156,252 L144,308 L136,348', 'M275,205 L256,254 L298,290 L286,348', 'M302,172 Q352,150 344,100 Q334,70 292,80', circ(150, 215, 4), circ(156, 252, 4), circ(144, 308, 4), circ(275, 205, 4), circ(256, 254, 4), circ(298, 290, 4)];
  var S_HAIR = ['M190,244 l-3,7', 'M210,243 l-3,7', 'M230,238 l-3,7', 'M310,215 l7,5', 'M308,234 l7,5', 'M358,118 l8,-2', 'M350,76 l7,-6', 'M320,60 l3,-8', 'M358,140 l7,3', 'M200,170 l8,3', 'M230,172 l8,2'];
  var S_TOES_F = ['M125,350 l1,-6', 'M135,350 l1,-6'], S_TOES_R = ['M268,350 l1,-6', 'M277,350 l1,-6'];
  HK.add({ id: 'r-debout', sty: 'r', fam: 'calme', t: 'Debout, de profil', vb: 400, g: 12, tf: 'translate(20,6)',
    e: [].concat(
      [[1, 'c', circ(150, 200, 48)], [1, 'c', circ(270, 195, 40)]],
      /* la tête est rapprochée du corps : le cou d'un husky est court et épais */
      T('translate(10,6)', headR({ c: 2, a: 5, b: 6, m: 13 }).concat(L(7, 'l', [CHK, THROAT]))),
      L(3, 'c', ['M134,102 Q156,126 172,156', 'M96,154 Q106,182 112,212', 'M172,156 Q220,162 270,156', 'M165,246 Q215,240 250,230']),
      L(4, 'c', S_SKEL),
      L(7, 'l', ['M106,178 L98,190 L110,192 L104,206 L116,208 Q116,232 128,246', 'M138,98 Q162,118 176,152', S_BACK]),
      L(8, 'l', [S_LEG_F, S_BELLY]), L(8, 'h', S_TOES_F),
      [[9, 'l', S_LEG_R]], L(9, 'h', S_TOES_R),
      L(10, 'l', [S_FAR_F, S_FAR_R]),
      [[11, 'l', S_TAIL]],
      [[13, 'l', 'M124,152 Q144,178 154,202 Q200,216 250,206 Q288,200 309,238']],
      L(13, 'h', S_HAIR.concat(['M112,218 l-5,8', 'M120,230 l-4,9', 'M146,130 l6,10', 'M154,150 l6,9', 'M60,352 L340,352'])),
      [U('M138,98 Q162,118 176,152 Q225,160 272,152 Q292,153 304,170 Q318,205 310,238 L309,238 Q288,200 250,206 Q200,216 154,202 Q144,178 124,152 L145,126 Z'), U(S_TAIL + ' Z'), U(S_FAR_F_FILL, FARC), U(S_FAR_R_FILL, FARC), U(el(205, 355, 115, 5), SH)]),
    x: ['Deux cercles légers : un gros pour la poitrine, un plus petit pour l’arrière-train. Laisse entre eux la largeur d’un cercle.',
      'Un cercle plus petit pour la tête, en haut à gauche, tout près du gros cercle : le cou du husky est court. Puis une forme en coin pour le museau.',
      'Relie tout : deux traits pour le cou, bien écartés car il est épais, un pour le dos, un pour le ventre qui remonte vers l’arrière.',
      'Le squelette des pattes : des traits, avec un petit rond à chaque articulation. La patte arrière fait un zigzag. Ajoute la queue en crosse.',
      tHead, 'Les deux oreilles dressées et l’œil en amande.',
      'Les poils de la joue, la gorge, le poitrail en zigzag, puis la nuque et le dos jusqu’à la croupe.',
      'La patte avant la plus proche : bien droite et solide jusqu’au poignet, où elle fait une petite bosse, puis le pied arrondi. Ensuite le ventre.',
      'La patte arrière n’est pas droite : une cuisse large, le genou qui avance sous le ventre, puis le jarret (son coude pointu) vers l’arrière, et le bas de la patte tout droit jusqu’au pied.',
      'Les deux pattes de l’autre côté. Elles sont presque cachées : on ne voit que leur bord avant, qui dépasse un peu devant chaque patte, et le bout du pied.',
      'La queue touffue, épaisse comme un gros pinceau, enroulée au-dessus du dos.', 'Gomme les cercles et le squelette.',
      'La limite du pelage : une ligne de l’œil à la joue, puis de la joue jusqu’à la cuisse. Ajoute des petits poils et le sol.',
      'Grise le dessus : tête, dos, queue. Le ventre, le poitrail et les pattes restent blancs. Un gris très léger sur les deux pattes du fond : on comprend qu’elles sont derrière. Une ombre fine sous les pattes.'] });

  /* 4. Assis */
  var A_LEGS = ['M97,260 L99,318 L97,337 Q86,340 82,351 L122,351 Q127,344 123,336 L125,318 Q128,312 125,305 Q125,292 128,280 Q129,274 131,272', 'M95,238 Q87,256 87,290 L86,320 L83,336 Q73,341 71,351 L82,351'];
  var A_FAR_FILL = A_LEGS[1] + ' Q86,340 97,337 L99,318 L97,260 Q95,250 95,238 Z';
  var A_THIGH = ['M131,272 Q140,282 146,288', 'M173,247 Q141,271 145,311 Q147,329 159,337 L141,339 Q129,343 129,351 L207,351 Q222,351 227,340'];
  var A_TAIL = 'M233,308 Q280,298 296,328 Q300,351 272,351 L207,351';
  var A_RUFF = 'M96,172 L88,186 L100,188 L92,204 L104,206 Q90,232 97,260';
  var A_HAIR = ['M104,225 l-4,9', 'M108,245 l-3,9', 'M175,215 l6,9', 'M200,265 l5,9', 'M268,314 l8,-3', 'M282,332 l8,0', 'M40,351 L330,351', 'M90,351 l1,-6', 'M98,351 l1,-6', 'M140,351 l1,-6', 'M150,351 l1,-6'];
  HK.add({ id: 'r-assis', sty: 'r', fam: 'calme', t: 'Assis', vb: 400, g: 10, tf: 'translate(40,10)',
    e: [].concat(
      headR({ c: 1, a: 4, b: 5, m: 11 }),
      [[2, 'c', el(120, 215, 42, 55)], [2, 'c', circ(180, 285, 50)]],
      L(3, 'c', ['M125,98 Q194,196 230,330', 'M105,250 L100,345']),
      L(6, 'l', [CHK, THROAT, A_RUFF, 'M128,92 Q166,130 184,185 Q210,230 229,285 Q239,315 227,340']),
      L(7, 'l', A_LEGS), L(8, 'l', A_THIGH), [[9, 'l', A_TAIL]],
      L(11, 'l', ['M114,146 Q135,185 150,215 Q160,238 173,247', 'M159,337 Q175,340 185,351']),
      L(11, 'h', A_HAIR.concat(['M150,170 l7,9'])),
      [U('M128,92 Q166,130 184,185 Q210,230 229,285 Q239,315 227,340 Q222,351 207,351 L185,351 Q175,340 159,337 Q147,329 145,311 Q141,271 173,247 Q160,238 150,215 Q135,185 114,146 L135,120 Z'),
        U('M233,308 Q280,298 296,328 Q300,351 272,351 L217,351 Q229,340 233,308 Z'), U(A_FAR_FILL, FARC), U(el(180, 355, 130, 5), SH)]),
    x: ['Un cercle léger pour la tête, et le coin du museau.',
      'Un ovale debout pour la poitrine, et un gros cercle plus bas pour l’arrière-train.',
      'Une grande ligne en pente pour le dos, et un trait droit pour la patte avant.',
      tHead, 'Les oreilles et l’œil.',
      'Les poils de la joue, la gorge, le poitrail, puis le dos qui descend jusqu’au sol.',
      'Les pattes avant, bien droites, avec le pied arrondi. L’autre patte est derrière : un seul trait, qui part du poitrail et descend juste devant la première.',
      'Le ventre, puis la cuisse repliée : une grande courbe, et le pied posé à plat.',
      'La queue posée au sol, derrière lui.', tGomme,
      'La limite du pelage, de l’œil à la cuisse, le talon, des petits poils et le sol.',
      'Grise le dos, la cuisse et la queue. Le poitrail et les pattes restent blancs.'] });

  /* 5. Couché */
  HK.add({ id: 'r-couche', sty: 'r', fam: 'calme', t: 'Couché, aux aguets', vb: 400, g: 9, tf: 'translate(0,-20)',
    e: [].concat(
      T('translate(0,90)', headR({ c: 1, a: 3, b: 4, m: 10 }).concat(L(5, 'l', [CHK, THROAT]))),
      [[2, 'c', el(140, 245, 55, 45)], [2, 'c', circ(270, 255, 45)], [2, 'c', 'M30,300 L380,300']],
      L(5, 'l', ['M96,262 L90,272 L101,273 L97,279 L104,278', 'M128,182 Q170,200 230,205 Q290,208 320,250 Q330,275 318,300']),
      L(6, 'l', ['M104,278 L64,279 Q46,279 42,288 Q40,298 52,300 L196,300', 'M90,272 L60,269 Q44,268 36,272 Q28,277 29,283 Q31,289 42,288']),
      L(6, 'h', ['M51,300 l1,-6', 'M60,300 l1,-6', 'M37,288 l1,-6', 'M150,300 Q162,284 150,268']),
      L(7, 'l', ['M262,232 Q232,246 236,276 Q238,294 256,300', 'M240,282 L214,283 Q200,284 199,292 Q199,300 210,300 L318,300']),
      [[8, 'l', 'M318,272 Q356,266 372,284 Q378,300 356,300 L318,300']],
      [[10, 'l', 'M114,236 Q160,250 200,246 Q240,240 262,232']],
      L(10, 'h', ['M150,215 l8,3', 'M190,218 l8,2', 'M240,222 l8,3', 'M290,236 l6,6', 'M340,278 l8,0', 'M352,290 l8,1', 'M112,288 l-3,6', 'M208,300 l1,-6', 'M217,300 l1,-6', 'M6,300 L28,300', 'M376,300 L396,300']),
      [U('M128,182 Q170,200 230,205 Q290,208 320,250 Q330,275 318,300 L256,300 Q238,294 236,276 Q232,246 262,232 Q240,240 200,246 Q160,250 114,236 L135,210 Z'),
        U('M318,272 Q356,266 372,284 Q378,300 356,300 L318,300 Z'), U('M90,272 L60,269 Q44,268 36,272 Q28,277 29,283 Q31,289 42,288 Q46,279 64,279 L104,278 L97,279 L101,273 Z', FARC), U(el(200, 304, 172, 5), SH)]),
    x: ['Un cercle léger pour la tête et le coin du museau. La tête reste haute : il surveille.',
      'Un ovale pour la poitrine, un cercle pour l’arrière-train, et la ligne du sol : le ventre est posé dessus.',
      tHead, 'Les oreilles bien droites et l’œil.',
      'Les poils de la joue, la gorge, le poitrail, puis le dos, presque plat, qui redescend jusqu’au sol.',
      'Les pattes avant allongées devant lui, posées par terre. Juste au-dessus, un deuxième trait : c’est l’autre patte, derrière, dont on voit le dessus et le bout du pied. Puis le coude.',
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
      L(3, 'c', ['M150,116 Q194,198 230,330', 'M105,250 L100,345']),
      L(6, 'l', ['M76,110 Q84,142 96,172', A_RUFF, 'M151,114 Q172,148 184,185 Q210,230 229,285 Q239,315 227,340']),
      L(7, 'l', A_LEGS), L(8, 'l', A_THIGH), [[9, 'l', A_TAIL]],
      L(11, 'l', ['M104,138 Q130,180 150,215 Q160,238 173,247', 'M159,337 Q175,340 185,351']),
      L(11, 'h', A_HAIR.concat(['M46,40 q-8,-6 -8,-16', 'M34,48 q-12,-6 -14,-20', 'M22,58 q-14,-8 -18,-26', circ(300, 60, 30)])),
      [U('M151,114 Q172,148 184,185 Q210,230 229,285 Q239,315 227,340 Q222,351 207,351 L185,351 Q175,340 159,337 Q147,329 145,311 Q141,271 173,247 Q160,238 150,215 Q130,180 104,138 Z'),
        U('M233,308 Q280,298 296,328 Q300,351 272,351 L217,351 Q229,340 233,308 Z'), U(circ(300, 60, 30), '#fbe9a6'), U(A_FAR_FILL, FARC), U(el(180, 355, 130, 5), SH)]),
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
      L(2, 'c', [circ(88, 140, 28), 'M66,128 L30,139 L32,158 L72,162', 'M112,124 Q140,134 165,142', 'M76,164 Q92,180 112,198']),
      L(3, 'c', ['M165,142 Q215,150 265,144', 'M170,225 Q220,223 262,206']),
      L(4, 'c', ['M140,196 L122,232 L66,243 L40,249', 'M150,206 L134,240 L86,267 L64,279', 'M275,188 L304,214 L348,228 L382,255', 'M268,198 L296,236 L334,261 L362,283', 'M298,162 Q340,146 380,160', circ(122, 232, 4), circ(66, 243, 4), circ(304, 214, 4), circ(348, 228, 4)]),
      L(5, 'l', ['M96,112 Q80,112 72,122 Q70,128 64,130 L38,138 Q29,140 28,148 Q28,155 34,157', 'M34,157 Q50,160 70,155', 'M46,160 Q57,173 78,167', 'M53,162 Q50,178 60,180 Q68,177 66,167', 'M72,136 Q80,129 88,135 Q80,140 72,136 Z']),
      [[5, 'f', 'M29,142 Q35,137 41,142 Q41,150 33,151 Q28,148 29,142 Z'], [5, 'f', circ(80, 135, 2.4)]],
      L(6, 'l', ['M96,112 Q114,102 130,104 Q124,116 114,124', 'M92,113 Q102,102 114,99 L110,108', 'M108,146 L102,156 L112,155 L108,166', 'M78,167 Q93,181 110,196']),
      [[7, 'l', 'M114,124 Q140,136 165,142 Q215,150 265,144 Q285,144 298,160']],
      L(8, 'l', ['M110,196 Q102,206 107,215', 'M126,203 Q116,210 104,216 L66,236 Q56,236 46,239 Q33,243 35,250 Q37,257 48,256 L60,254 Q63,250 68,250 L112,240 Q124,240 130,230 Q150,226 170,225', 'M170,225 Q220,223 262,206']),
      [[9, 'l', 'M302,182 Q316,192 321,203 L344,219 Q351,218 354,225 L374,242 Q386,245 389,253 Q390,262 379,262 L369,257 Q366,251 361,248 L346,236 L328,230 Q309,232 297,225 Q280,216 262,206']],
      L(10, 'l', ['M114,240 L82,261 Q72,262 64,268 Q56,275 61,281 Q66,286 75,282 L83,278 Q85,274 90,272 L122,256 Q140,246 148,226', 'M311,230 L330,250 Q337,250 340,256 L356,270 Q367,273 369,281 Q368,289 358,288 L350,285 Q348,280 344,277 L330,265 L314,255 Q298,246 290,234 Q283,224 279,215']),
      [[11, 'l', 'M298,160 Q340,140 382,158 L366,167 L371,172 L350,174 L353,180 L330,178 L331,185 L302,182']],
      L(13, 'l', ['M88,135 Q99,138 108,146', 'M108,166 Q130,178 150,186 Q205,200 255,192 Q285,188 319,200']),
      L(13, 'h', ['M330,120 L385,120', 'M352,200 L396,200', 'M300,100 L350,100', 'M32,266 q6,-8 12,0', 'M58,296 q6,-8 12,0', 'M354,297 q6,-8 12,0', 'M378,273 q6,-8 12,0', 'M190,224 l-3,7', 'M215,222 l-3,7', 'M240,216 l-3,7', 'M130,150 l8,4', 'M200,160 l9,2', 'M41,254 l1,-6', 'M47,256 l1,-6', 'M381,261 l-1,-6', 'M375,259 l-1,-6']),
      [U('M64,130 Q70,128 72,122 Q80,112 96,112 Q114,102 130,104 Q124,116 114,124 Q140,136 165,142 Q215,150 265,144 Q285,144 298,160 Q340,140 382,158 L366,167 L371,172 L350,174 L353,180 L330,178 L331,185 L302,182 Q316,192 319,200 Q285,188 255,192 Q205,200 150,186 Q130,178 108,166 L112,155 L102,156 L108,146 Q99,138 88,135 Q80,129 72,136 Z'),
        U('M114,240 L82,261 Q72,262 64,268 Q56,275 61,281 Q66,286 75,282 L83,278 Q85,274 90,272 L122,256 Q140,246 148,226 L130,230 Q124,240 114,240 Z', FARC),
        U('M311,230 L330,250 Q337,250 340,256 L356,270 Q367,273 369,281 Q368,289 358,288 L350,285 Q348,280 344,277 L330,265 L314,255 Q298,246 290,234 Q283,224 279,215 Q288,221 297,225 Q304,229 311,230 Z', FARC),
        U(circ(80, 135, 3.3), BLU), U('M53,162 Q50,178 60,180 Q68,177 66,167 Z', '#f2a3b3'), U(el(210, 300, 150, 6), SH)]),
    x: ['Deux cercles légers, plus écartés que pour le husky debout : en course, le corps s’allonge.',
      'La tête, plus basse et tendue vers l’avant, le coin du museau et les deux traits du cou.',
      'Le dos, presque droit, et le ventre : la poitrine est profonde, puis le ventre remonte vers l’arrière.',
      'Le squelette des pattes : deux lancées vers l’avant, deux vers l’arrière. La queue file derrière.',
      'Maintenant, appuie. Le front, le museau, la truffe, la gueule ouverte, la langue et l’œil.',
      'Les oreilles couchées vers l’arrière par la vitesse, les poils de la joue et la gorge.',
      'La nuque et le dos, d’un seul grand trait.',
      'Le poitrail : une petite bosse sous la gorge. Puis la patte avant la plus proche, tendue loin devant : deux bords droits qui se rapprochent jusqu’au poignet, et le pied. Dessous, le coude, puis le ventre.',
      'La patte arrière la plus proche, tendue loin derrière. La fesse arrondie sous la queue, la cuisse large, puis la patte s’affine. Le petit angle, c’est le jarret (son talon). Dessous, le genou fait une bosse près du ventre.',
      'Les deux autres pattes, celles de l’autre côté. Elles partent du ventre, juste derrière les premières, et descendent un peu plus bas. Tu les griseras à la fin.',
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
      L(7, 'l', ['M98,306 L72,310 Q56,312 54,321 Q54,330 66,330 L200,330 Q208,310 190,290', 'M89,302 L66,301 Q50,300 41,304 Q34,309 35,315 Q37,321 48,320 L54,320']),
      L(7, 'h', ['M63,330 l1,-6', 'M72,330 l1,-6', 'M42,320 l1,-6']), L(8, 'h', ['M284,330 l1,-6', 'M293,330 l1,-6']),
      L(8, 'l', ['M252,212 Q215,250 190,290', 'M314,172 Q324,208 316,236 Q311,254 308,266 Q319,273 317,285 L310,318 Q311,330 298,330 L272,330 Q267,321 280,317 L291,286 Q273,268 261,244 Q255,228 252,212']),
      L(9, 'l', ['M241,223 Q236,236 243,246 Q255,270 273,288 L262,318 Q251,321 249,330 L272,330', 'M298,142 Q318,96 360,80 Q374,80 370,96 Q350,134 314,172']),
      [[11, 'l', 'M109,271 Q150,262 190,240 Q235,205 262,190 Q292,180 312,240'], [11, 'l', circ(18, 319, 10), { f: '#f5a742' }]],
      L(11, 'h', ['M378,70 l8,-6', 'M384,90 l10,-2', 'M366,62 l3,-9', 'M160,222 l8,-2', 'M210,196 l7,-5', 'M250,160 l6,-6', 'M335,120 l8,-2', 'M345,104 l8,-4', 'M204,330 L242,330', 'M312,330 L392,330', 'M11,315 Q18,322 25,315']),
      [U('M123,217 Q150,222 185,205 Q235,170 262,135 Q285,125 305,150 L314,172 Q322,210 312,240 Q292,180 262,190 Q235,205 190,240 Q150,262 109,271 L130,245 Z'),
        U('M298,142 Q318,96 360,80 Q374,80 370,96 Q350,134 314,172 Z'),
        U('M241,223 Q236,236 243,246 Q255,270 273,288 L262,318 Q251,321 249,330 L272,330 Q267,321 280,317 L291,286 Q273,268 261,244 Q255,228 252,212 Z', FARC),
        U('M89,302 L66,301 Q50,300 41,304 Q34,309 35,315 Q37,321 48,320 L54,321 Q56,312 72,310 L98,306 L88,306 Z', FARC), U(el(200, 334, 180, 5), SH)]),
    x: ['Deux cercles légers : la poitrine tout en bas, l’arrière-train tout en haut. C’est la position qui veut dire « on joue ? ».',
      'La tête, près du sol, et le coin du museau.',
      'La ligne du dos qui monte, les pattes avant couchées, la patte arrière en zigzag, et la queue levée.',
      tHead, 'Les oreilles dressées et l’œil : il te regarde.',
      'Les poils de la joue, la gorge, puis le dos qui grimpe jusqu’à la croupe.',
      'Les pattes avant, posées à plat par terre jusqu’au coude. Juste au-dessus, un deuxième trait pour l’autre patte, derrière, avec le bout de son pied.',
      'Le ventre qui remonte, puis la patte arrière : la cuisse large, le genou devant, le jarret qui pointe derrière, et le bas de la patte tout droit.',
      'L’autre patte arrière : on ne voit que son bord avant, qui dépasse devant la première. Puis la queue dressée.', tGomme,
      'La limite du pelage, les poils, le sol, des petits traits près de la queue qui remue… et une balle.',
      'Grise le dos et la queue, colorie la balle. Quand un chien fait cette révérence, il t’invite toujours à jouer.'] });

  /* 9. Qui boit — la tête de profil habituelle, tournée de 38 degrés vers le sol (BP donne où tombe un point de la tête). Queue au repos. */
  var B_TAIL = 'M304,170 Q336,178 344,224 Q346,264 322,292 Q316,264 320,238 Q322,214 311,194';
  var BX = 82, BY = 252, BA = -38, B_TF = 'rotate(' + BA + ',' + BX + ',' + BY + ') translate(' + (BX - 95) + ',' + (BY - 115) + ')';
  function BP(x, y) {
    var a = BA * Math.PI / 180, dx = x - 95, dy = y - 115;
    return (Math.round((BX + dx * Math.cos(a) - dy * Math.sin(a)) * 10) / 10) + ',' + (Math.round((BY + dx * Math.sin(a) + dy * Math.cos(a)) * 10) / 10);
  }
  var B_TONGUE = 'M' + BP(40, 138) + ' Q48,318 55,322 Q63,319 ' + BP(47, 141);
  HK.add({ id: 'r-boit', sty: 'r', fam: 'vie', t: 'Il boit dans sa gamelle', vb: 400, g: 12, tf: 'translate(20,6)',
    e: [].concat(
      [[1, 'c', circ(150, 200, 48)], [1, 'c', circ(270, 195, 40)]],
      T(B_TF, headR({ c: 2, a: 4, b: 5, m: 13 }).concat([[6, 'l', CHK]])),
      L(2, 'c', ['M' + BP(128, 92) + ' Q138,190 172,156', 'M' + BP(80, 147) + ' Q114,282 130,248']),
      L(3, 'c', ['M172,156 Q220,162 270,156', 'M165,246 Q215,240 250,230', 'M302,170 Q340,186 332,286'].concat(S_SKEL.filter(function (d) { return d.indexOf('M302,172') !== 0; }))),
      [[4, 'l', B_TONGUE]],
      L(6, 'l', ['M' + BP(128, 92) + ' Q130,178 176,152', S_BACK, 'M' + BP(80, 147) + ' Q112,288 128,246']),
      L(7, 'l', [S_LEG_F, S_BELLY]), L(7, 'h', S_TOES_F),
      [[8, 'l', S_LEG_R]], L(8, 'h', S_TOES_R),
      L(9, 'l', ['M176,246 Q178,282 175,306 Q178,312 175,318 L173,337 Q177,344 174,350 L151,350', S_FAR_R]),
      [[10, 'l', B_TAIL]],
      [[11, 'l', 'M14,316 L22,352 L78,352 L86,316 Z'], [11, 'h', 'M16,323 L84,323'], [11, 'h', 'M20,306 l-4,-7'], [11, 'h', 'M12,312 l-7,-3']],
      L(13, 'l', ['M' + BP(114, 146) + ' Q136,232 152,202 Q200,216 250,206 Q288,200 309,238']),
      L(13, 'h', ['M190,244 l-3,7', 'M210,243 l-3,7', 'M230,238 l-3,7', 'M310,215 l7,5', 'M200,170 l8,3', 'M230,172 l8,2', 'M124,200 l8,-7', 'M146,180 l8,-6', 'M336,226 l6,2', 'M336,258 l6,3', 'M92,352 L360,352']),
      [U('M' + BP(128, 92) + ' Q130,178 176,152 Q225,160 272,152 Q292,153 304,170 Q318,205 310,238 L309,238 Q288,200 250,206 Q200,216 152,202 Q136,232 ' + BP(114, 146) + ' L' + BP(135, 120) + ' Z'), U(B_TAIL + ' Z'), U('M176,246 Q178,282 175,306 Q178,312 175,318 L173,337 Q177,344 174,350 L151,350 Q157,344 153,336 L155,318 Q158,312 155,304 Q157,280 160,258 Q161,247 176,246 Z', FARC), U(S_FAR_R_FILL, FARC),
        U(B_TONGUE + ' Z', '#f2a3b3'),
        U('M14,316 L22,352 L78,352 L86,316 Z', '#ef6a5b'), U('M14,316 L15.6,323 L84.4,323 L86,316 Z', '#bfe3f7'), U(el(215, 355, 125, 5), SH)]),
    x: ['Deux cercles légers : la poitrine et l’arrière-train, comme pour le husky debout.',
      'La tête : un cercle plus bas que la poitrine, à gauche. Le museau est un coin qui pointe vers le sol. Deux traits pour le cou, épais, qui descend.',
      'Le dos, le ventre, le squelette des pattes. Cette fois la queue pend : un chien qui boit est tranquille.',
      'Maintenant, appuie. Le front bombé, un petit creux, puis le dessus du museau tout droit jusqu’à la truffe. En dessous : la bouche, la mâchoire et la langue qui lape.',
      'Les oreilles restent dressées, un peu penchées vers l’avant, comme la tête. Puis l’œil en amande, penché lui aussi.',
      'La nuque remonte jusqu’aux épaules, puis le dos. Sous l’oreille, les poils de la joue en zigzag, et le dessous du cou jusqu’à la patte.',
      'La patte avant et le ventre.', 'La patte arrière.',
      'Les deux pattes de l’autre côté, presque cachées : celle de devant dépasse juste derrière la patte proche, celle de derrière juste devant.',
      'La queue au repos : elle tombe derrière la cuisse, touffue, un peu courbée.',
      'La gamelle sous son museau : plus large en haut, avec le niveau de l’eau et deux gouttes qui sautent.',
      tGomme, 'La limite du masque, de l’œil à la joue, puis la limite du pelage, de la joue à la cuisse, des petits poils et le sol.',
      'Grise le dessus de la tête, les oreilles, le dessus du cou, le dos et la queue. Colorie la gamelle, l’eau et la langue. Un husky doit toujours avoir de l’eau fraîche.'] });

  /* 10. De dos, avec un enfant */
  HK.add({ id: 'r-dos', sty: 'r', fam: 'enfant', t: 'Côte à côte', vb: 400, g: 10,
    e: [].concat(
      [[1, 'c', circ(280, 165, 46)], [1, 'c', el(280, 275, 68, 68)], [2, 'c', circ(130, 150, 34)], [2, 'c', el(130, 270, 48, 70)]],
      L(3, 'l', ['M236,200 Q222,160 245,135 Q280,112 315,135 Q338,160 324,200', 'M236,200 l-10,2 l8,6', 'M324,200 l10,2 l-8,6']),
      L(4, 'l', ['M245,137 Q240,100 252,82 Q270,100 276,122', 'M315,137 Q320,100 308,82 Q290,100 284,122']),
      L(5, 'l', [circ(130, 150, 34), 'M96,148 q-7,5 0,13', 'M164,148 q7,5 0,13', 'M100,166 Q130,186 160,166']),
      L(6, 'l', ['M119,182 L117,193', 'M141,182 L143,193', 'M92,202 Q80,260 86,340 L176,340 Q180,290 170,240', 'M92,202 Q130,186 164,208']),
      L(7, 'l', ['M164,208 Q210,196 262,214 Q300,224 318,232 Q328,240 318,250 Q290,246 250,238 Q205,230 170,240']), L(7, 'h', ['M319,237 l-8,0', 'M319,244 l-8,0']),
      /* de dos : le cou, l'épaule ronde, la taille plus fine, la cuisse large (une poire) */
      L(8, 'l', ['M224,235 Q212,248 216,266 Q220,280 214,294 Q200,316 208,332 Q213,340 230,340 L330,340', 'M326,208 Q332,222 334,236 Q348,248 344,266 Q340,280 346,294 Q360,316 352,332 Q347,340 330,340', 'M214,300 Q234,296 242,320', 'M346,300 Q326,296 318,320']),
      [[9, 'l', 'M352,322 Q384,308 391,330 Q390,342 364,340 L346,340']],
      L(11, 'h', ['M272,262 l8,8 l8,-8', 'M272,284 l8,8 l8,-8', 'M272,306 l8,8 l8,-8', 'M244,262 q12,-8 22,2', 'M316,262 q-12,-8 -22,2', 'M270,150 l4,8', 'M290,150 l-4,8', 'M112,130 q6,14 2,30', 'M130,122 q4,18 0,40', 'M148,130 q-2,14 -2,30',
        'M8,292 L48,236 L82,286', 'M356,288 L384,250 L396,268', circ(196, 66, 24), 'M196,30 l0,-12', 'M160,66 l-12,0', 'M232,66 l12,0', 'M170,40 l-8,-8', 'M222,40 l8,-8', 'M10,340 L84,340', 'M178,340 L210,340', 'M392,340 L397,340']),
      [U('M224,235 Q212,248 216,266 Q220,280 214,294 Q200,316 208,332 Q213,340 230,340 L330,340 Q347,340 352,332 Q360,316 346,294 Q340,280 344,266 Q348,248 334,236 Q332,222 326,208 L334,202 L324,200 Q338,160 315,135 Q320,100 308,82 Q290,100 284,122 L276,122 Q270,100 252,82 Q240,100 245,137 Q222,160 236,200 L226,202 L234,208 Z'),
        U('M352,322 Q384,308 391,330 Q390,342 364,340 L346,340 Z'), U(circ(130, 150, 34), '#f6d2b8'), U('M119,182 L117,196 L143,196 L141,182 Z', '#f6d2b8'),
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
      'Le dos du husky, en forme de poire. À droite, pars de la joue : le cou, l’épaule ronde, la taille un peu plus fine, puis la cuisse large jusqu’au sol. À gauche, fais pareil en partant de sous le bras. En bas, deux courbes : ses cuisses repliées.',
      'La queue posée au sol.', tGomme,
      'Trois V de poils le long de son dos, deux petites courbes pour ses épaules, quelques mèches de cheveux. Au loin : deux montagnes et le soleil.',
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
    e: keep(PROF.e, function (e) { return e[2] !== JAW; }).concat(T('translate(-22,-95) scale(2.6)', [
      [4, 'l', JAW_OPEN], [4, 'l', 'M48,143 Q49,161 59,162 Q68,160 66,146'], [4, 'h', 'M57,148 L58,157'], U('M48,143 Q49,161 59,162 Q68,160 66,146 Z', '#f2a3b3')], 2.6)),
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
    e: T('translate(-10,70) scale(0.68)', keep(RUNBASE, function (e) { return ['M330,120 L385,120', 'M352,200 L396,200', 'M300,100 L350,100'].indexOf(e[2]) < 0; }).concat(
      L(14, 'l', ['M128,128 Q120,170 131,229', 'M165,143 Q158,182 170,225']), L(14, 'h', ['M165,150 Q215,158 292,166'])), 0.68).concat(
      [[14, 'l', 'M190,183 Q240,206 284,254']],
      L(15, 'l', ['M392,276 L300,276 Q282,276 284,254', 'M300,262 L388,262', 'M312,262 L312,276', 'M378,262 L378,276', 'M388,262 L394,206 L374,206']),
      [[15, 'l', 'M316,262 L316,236 Q316,228 324,228 L362,228 Q370,228 370,236 L370,262 Z', { f: '#ef6a5b' }], [15, 'h', 'M343,228 L343,262']],
      L(15, 'h', ['M10,279 L392,279', circ(60, 60, 5), circ(140, 40, 4), circ(250, 70, 5), circ(330, 110, 4), circ(200, 120, 3.5), circ(30, 112, 4)]),
      [U(el(130, 282, 105, 4), SH)]),
    x: ['Dessine le husky en course, mais plus petit et à gauche de ta feuille : il faut de la place pour le traîneau. Deux cercles légers.'].concat(RUNR.x.slice(1, 12),
      ['La limite du pelage et quelques poils.',
        'Le harnais : deux sangles autour de la poitrine, une le long du dos. Puis le trait, la corde qui part de la croupe vers l’arrière.',
        'Le traîneau au bout de la corde : un patin recourbé, une planche, deux pieds, une poignée et un gros sac. Le sol et des flocons.',
        'Grise le husky, colorie le sac. Un husky de traîneau peut courir des dizaines de kilomètres par jour… et il adore ça.']) });

  HK.add({ id: 'r-balle', sty: 'r', fam: 'jeu', t: 'Il rapporte la balle', vb: 400, g: 13, tf: 'translate(20,6)',
    e: remap(DEB.e, same(13, 7, 1)).concat([[7, 'l', circ(52, 150, 11), { f: BALL }], [7, 'h', 'M44,146 Q52,154 60,146']]),
    x: DEB.x.slice(0, 6).concat(['La balle dans sa gueule : un rond qui cache le bout de la mâchoire, avec une petite ligne courbe.'], DEB.x.slice(6, 13),
      ['Grise le dessus : tête, dos, queue. Colorie la balle. Quand il la rapporte, félicite-le toujours : c’est comme ça qu’il apprend.']) });

  HK.add({ id: 'r-brosse', sty: 'r', fam: 'enfant', t: 'Le brossage', vb: 400, g: 13, tf: 'translate(20,6)',
    e: remap(DEB.e, same(13, 12, 1)).concat(
      L(12, 'l', ['M212,-6 L206,112', 'M246,-6 L238,116', 'M204,100 L240,104', 'M206,112 Q200,130 212,138 L238,140 Q246,128 238,116']),
      [[12, 'l', 'M188,136 L256,142 L255,153 L187,147 Z', { f: WOOD }]],
      L(12, 'h', ['M196,149 l-1,6', 'M206,150 l-1,6', 'M216,151 l-1,6', 'M226,152 l-1,6', 'M236,153 l-1,5', 'M246,154 l-1,5']),
      [[14, 'l', 'M150,84 q8,-9 16,0 q-8,5 -16,0 Z', { f: GR }], [14, 'l', 'M118,50 q7,-8 14,0 q-7,5 -14,0 Z', { f: GR }], [14, 'l', 'M170,40 q6,-7 12,0 q-6,4 -12,0 Z', { f: GR }], [14, 'l', 'M276,30 q7,-8 14,0 q-7,5 -14,0 Z', { f: GR }]],
      [U('M212,-6 L206,112 L238,116 L246,-6 Z', PULL), U('M206,112 Q200,130 212,138 L238,140 Q246,128 238,116 Z', SKIN)]),
    x: DEB.x.slice(0, 11).concat(['Au-dessus du dos, un bras qui descend : la manche, le poignet, la main. Dans la main, la brosse posée sur le dos, avec ses poils.'], [DEB.x[11]],
      ['La limite du pelage, des petits poils, le sol… et des touffes de poils qui s’envolent.',
        'Grise le husky, colorie la manche et la brosse. Deux fois par an, le husky change de fourrure : il faut alors le brosser tous les jours.']) });

  HK.add({ id: 'r-assisface', sty: 'r', fam: 'calme', t: 'Assis, de face', vb: 400, g: 10,
    e: T('translate(100,10) scale(0.5)', remap(FACE.e, { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 4, 7: 5, 8: 5, 9: 6, 12: 11 }), 0.5).concat(
      [[2, 'c', el(200, 250, 68, 92)]],
      mirX(L(7, 'l', ['M166,138 Q138,180 140,236 Q118,262 122,312 Q124,338 146,340 L158,340', 'M178,152 L172,174 L184,174 L178,198 L192,196 L190,216 L200,212'])),
      mirX(L(8, 'l', ['M168,236 L166,320 Q156,328 156,340 L196,340 Q198,330 194,322 L194,250'])), [[8, 'l', 'M194,250 Q200,258 206,250']], mirX(L(8, 'h', ['M170,340 l0,-6', 'M182,340 l0,-6'])),
      [[9, 'l', 'M275,320 Q318,298 332,324 Q336,342 306,340 L254,340']],
      mirX(L(11, 'l', ['M158,172 Q166,220 160,300'])),
      L(11, 'h', ['M196,270 l4,8 l4,-8', 'M196,295 l4,8 l4,-8', 'M146,200 l-5,8', 'M254,200 l5,8', 'M132,290 l-3,9', 'M268,290 l3,9', 'M304,316 l8,-3', 'M54,340 L144,340', 'M336,340 L356,340']),
      mirX([U('M166,138 Q138,180 140,236 Q118,262 122,312 Q124,338 146,340 L158,340 L160,300 Q166,220 158,172 Z')]),
      [U('M275,320 Q318,298 332,324 Q336,342 306,340 L254,340 Z'), U(el(200, 344, 130, 5), SH)]),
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
  var KID_BACK = ['M119,182 L117,193', 'M141,182 L143,193', 'M92,202 Q80,262 86,354 L176,354 Q180,296 170,240', 'M92,202 Q130,186 164,208'];
  var KID_HEAD = [circ(130, 150, 34), 'M96,148 q-7,5 0,13', 'M164,148 q7,5 0,13', 'M100,166 Q130,186 160,166'];
  var KID_ARM = 'M164,208 Q210,196 262,214 Q300,224 318,232 Q328,240 318,250 Q290,246 250,238 Q205,230 170,240';
  var KID_FILL = [U(circ(130, 150, 34), SKIN), U('M119,182 L117,196 L143,196 L141,182 Z', SKIN), U('M96,150 a34,34 0 0,1 68,0 Q164,160 160,166 Q130,186 100,166 Q96,160 96,150 Z', HAIR),
    U('M92,202 Q80,262 86,354 L176,354 Q180,296 170,240 L164,208 Q130,186 92,202 Z', PULL), U(KID_ARM + ' Z', PULL), U(el(320, 241, 7, 9), SKIN)];
  HK.add({ id: 'r-calin', sty: 'r', fam: 'enfant', t: 'Le câlin', vb: 400, g: 12,
    e: [].concat(
      [[1, 'c', circ(130, 150, 34)], [1, 'c', el(130, 280, 48, 76)], [2, 'c', el(270, 272, 64, 82)]],
      T('translate(170,50) scale(0.5)', remap(FACE.e, { 1: 2, 2: 2, 3: 3, 4: 3, 5: 6, 6: 7, 7: 8, 8: 8, 9: 9, 12: 13 }), 0.5),
      L(4, 'l', KID_HEAD), L(5, 'l', KID_BACK), [[10, 'l', KID_ARM]], L(10, 'h', ['M319,237 l-8,0', 'M319,244 l-8,0']),
      /* le cou part de sous la joue, passe derrière le bras, puis l'épaule et la cuisse (mêmes formes que « Assis, de face ») */
      L(11, 'l', ['M236,178 Q226.4,190.5 220.3,204.5', 'M211.5,235 Q209.4,248.5 210,263 Q188,286 192,329 Q194,352 216,354 L228,354',
        'M304,178 Q332,214.5 330,263 Q352,286 348,329 Q346,352 324,354 L312,354',
        'M238,263 L236,336 Q226,343 226,354 L266,354 Q268,345 264,338 L264,276', 'M302,263 L304,336 Q314,343 314,354 L274,354 Q272,345 276,338 L276,276', 'M264,276 Q270,284 276,276',
        'M348,332 Q372,318 386,338 Q390,354 370,354 L346,354']),
      L(11, 'h', ['M240,354 l0,-6', 'M252,354 l0,-6', 'M288,354 l0,-6', 'M300,354 l0,-6']),
      L(13, 'l', ['M221,237 Q227,278 221,326', 'M319,251 Q313,284 319,326']),
      L(13, 'h', ['M262,246 l8,9 l8,-9', 'M248,192 l-3,10', 'M292,192 l3,10', 'M262,197 l-1,9', 'M278,197 l1,9', 'M208,296 l-3,9', 'M332,296 l3,9', 'M368,332 l8,-2', 'M112,130 q6,14 2,30', 'M130,122 q4,18 0,40', 'M148,130 q-2,14 -2,30', 'M10,354 L84,354', 'M178,354 L212,354', 'M390,354 L396,354',
        'M196,60 C186,50 182,42 188,38 C192,36 196,39 196,43 C196,39 200,36 204,38 C210,42 206,50 196,60 Z']),
      [U('M236,178 Q208,214.5 210,263 Q188,286 192,329 Q194,352 216,354 L228,354 L221,326 Q228,262 224,206 Z'), U('M304,178 Q332,214.5 330,263 Q352,286 348,329 Q346,352 324,354 L312,354 L319,326 Q312,262 316,206 Z'),
        U('M348,332 Q372,318 386,338 Q390,354 370,354 L346,354 Z')],
      KID_FILL, [U('M196,60 C186,50 182,42 188,38 C192,36 196,39 196,43 C196,39 200,36 204,38 C210,42 206,50 196,60 Z', '#ef5b6b')]),
    x: ['À gauche, un cercle léger pour la tête de l’enfant et un ovale pour son corps. On le voit de dos.',
      'À droite, un cercle pour la tête du husky, qui nous regarde, avec son axe et la ligne des yeux. Dessous, un grand ovale debout pour son corps.',
      'L’ovale du museau et les deux triangles des oreilles.',
      'Maintenant, appuie. La tête de l’enfant : le rond, les deux oreilles, la ligne des cheveux sur la nuque.',
      'Son cou, ses épaules et son dos jusqu’au sol.',
      'Les oreilles du husky, arrondies, avec leur creux.',
      'Ses yeux en amande, l’iris et la pupille.',
      'Sa truffe, sa bouche, son menton, les traits du museau et les points de moustache.',
      'Le contour de ses joues, en pointes de poils.',
      'Le bras de l’enfant passe devant le cou du husky, un peu sous son menton, et le serre contre lui.',
      'Le cou et le corps du husky. De chaque côté, une ligne part de sous la joue, disparaît derrière le bras et ressort en dessous : l’épaule, puis la cuisse arrondie. Au milieu, ses deux pattes avant, et sa queue qui dépasse.',
      tGomme,
      'Le masque du husky, la limite de son pelage de chaque côté, des petits poils sur son cou, des mèches de cheveux, le sol… et un cœur.',
      'Grise le haut de la tête du husky, les côtés de son corps et sa queue. Colorie les cheveux, le pull et le cœur. Un husky est très câlin : il déteste rester seul.'] });

  HK.add({ id: 'r-balade', sty: 'r', fam: 'enfant', t: 'La balade', vb: 400, g: 11,
    e: [].concat(
      [[1, 'c', circ(120, 95, 30)], [1, 'c', 'M92,135 L148,135 L150,350 L90,350 Z'], [2, 'c', circ(290, 215, 26)], [2, 'c', el(290, 292, 42, 58)]],
      L(3, 'l', [circ(120, 95, 30), 'M90,93 q-6,5 0,12', 'M150,93 q6,5 0,12', 'M94,110 Q120,128 146,110']),
      L(4, 'l', ['M111,124 L110,133', 'M129,124 L130,133', 'M92,140 Q84,200 90,262 L150,262 Q156,200 148,140 Q120,128 92,140 Z']),
      L(5, 'l', ['M92,142 Q76,190 82,234 L95,234', 'M148,142 Q168,180 172,222 Q176,234 166,236 L158,232 Q156,200 148,172']),
      L(6, 'l', ['M98,262 L96,335 L117,335 L119,262', 'M123,262 L125,335 L146,335 L144,262', 'M94,335 L94,350 L119,350 L119,335', 'M123,335 L123,350 L148,350 L148,335']),
      L(7, 'l', ['M266,238 Q256,212 272,196 Q290,184 308,196 Q324,212 314,238', 'M272,198 Q268,172 278,160 Q290,174 292,188', 'M308,198 Q312,172 302,160 Q290,174 288,188']),
      L(8, 'l', ['M264,240 Q246,258 247,286 Q248,304 256,318 L255,340 Q254,350 264,350 L276,350 Q279,344 277,338 L278,320 Q280,304 290,298 Q300,304 302,320 L303,338 Q301,344 304,350 L316,350 Q326,350 325,340 L324,318 Q332,304 333,286 Q334,258 316,240']),
      [[9, 'l', 'M284,268 Q264,244 282,222 Q302,210 312,230 Q314,246 298,248 Q300,238 292,238 Q286,248 296,268']],
      [[10, 'l', 'M170,234 Q212,268 264,236']],
      L(12, 'h', ['M104,82 q5,12 2,26', 'M120,74 q4,16 0,34', 'M136,82 q-2,12 -2,26', 'M256,318 l8,3', 'M324,318 l-8,3', 'M262,350 l1,-6', 'M270,350 l1,-6', 'M310,350 l1,-6', 'M318,350 l1,-6', 'M280,212 l3,7', 'M300,212 l-3,7',
        'M10,130 L84,130', 'M158,130 L250,130', 'M330,130 L392,130', 'M24,130 l12,-34 l12,34', 'M52,130 l9,-26 l9,26', 'M352,130 l11,-30 l11,30', 'M196,130 l8,-22 l8,22',
        'M10,350 L90,350', 'M152,350 L250,350', 'M330,350 L392,350', circ(210, 56, 22), 'M210,24 l0,-10', 'M178,56 l-10,0', 'M242,56 l10,0', 'M188,34 l-7,-7', 'M232,34 l7,-7']),
      [U('M264,240 Q246,258 247,286 Q248,304 256,318 L255,340 Q254,350 264,350 L276,350 Q279,344 277,338 L278,320 Q280,304 290,298 Q300,304 302,320 L303,338 Q301,344 304,350 L316,350 Q326,350 325,340 L324,318 Q332,304 333,286 Q334,258 316,240 L314,238 Q324,212 308,196 Q312,172 302,160 Q290,174 290,186 Q290,174 278,160 Q268,172 272,198 Q256,212 266,238 Z'),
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
      'Son arrière-train, vu de derrière : les hanches larges et rondes, puis les deux pattes qui se resserrent jusqu’aux jarrets et descendent tout droit. Entre elles, un creux en pointe.',
      'Sa queue en crosse, enroulée au milieu du dos.',
      'La laisse, un peu détendue, de la main de l’enfant au cou du husky.',
      tGomme,
      'Des mèches de cheveux, quelques poils sur la tête du husky, un petit trait à chaque jarret, ses doigts. Au loin : la ligne d’horizon, quatre sapins et le soleil. Puis le sol.',
      'Grise le husky, colorie le manteau, le pantalon, les bottes et le soleil. Ils partent en balade : c’est le meilleur moment de la journée d’un husky.'] });
})();
