/* Husky — les dessins faciles (grille de 200). Tête de face, toujours souriante. */
'use strict';
(function () {
  var circ = HK.circ, el = HK.el, T = HK.T, at = HK.at, mir = HK.mir;
  var G = '#93a4c4', G2 = '#dde5f2', W = '#ffffff', PK = '#f7bcc6', TG = '#f38ba3', BL = '#7cc8f2', OR = '#f5a742', SKIN = '#f6d2b8', SHADOW = '#d5ddeb';
  var HEAD = 'M0,-50 C30,-50 50,-32 50,0 L58,10 L49,14 L54,24 L44,26 C36,40 20,46 0,46 C-20,46 -36,40 -44,26 L-54,24 L-49,14 L-58,10 L-50,0 C-50,-32 -30,-50 0,-50 Z';
  var MASK = 'M0,-20 C-8,-36 -34,-34 -37,-8 C-39,14 -24,38 0,40 C24,38 39,14 37,-8 C34,-34 8,-36 0,-20 Z';

  /* La tête : a = étape du rond. Puis oreilles (a+1), masque (a+2), yeux (a+3), truffe et sourire (a+4).
     v.eyes : 'open', 'happy' ou 'sleep' ; v.tongue : la langue dépasse. */
  function head(a, v) {
    v = v || {};
    var E = mir(at(a + 1, [['l', 'M-46,-18 Q-54,-58 -40,-72 Q-20,-62 -10,-42 Z', { f: G }], ['h', 'M-41,-34 Q-44,-54 -38,-60 Q-27,-53 -21,-43 Z', { f: PK }]]));
    E = E.concat(at(a, [['l', HEAD, { f: G }]]));
    E = E.concat(at(a + 2, [['h', MASK, { f: W }]]));
    if (v.eyes === 'happy') E = E.concat(mir(at(a + 3, [['l', 'M-25,-4 Q-18,-13 -11,-4']])));
    else if (v.eyes === 'wink') E = E.concat(at(a + 3, [['l', circ(-18, -6, 7), { f: BL }], ['f', circ(-18, -6, 3.8)], ['w', circ(-20, -8.5, 1.7)], ['l', 'M11,-4 Q18,-13 25,-4']]));
    else if (v.eyes === 'sleep') E = E.concat(mir(at(a + 3, [['l', 'M-25,-8 Q-18,-1 -11,-8']])));
    else E = E.concat(mir(at(a + 3, [['l', circ(-18, -6, 7), { f: BL }], ['f', circ(-18, -6, 3.8)]]))).concat(at(a + 3, [['w', circ(-20, -8.5, 1.7)], ['w', circ(16, -8.5, 1.7)]]));
    if (v.tongue) E = E.concat(at(a + 4, [['h', 'M-5,26 Q-6,39 0,39 Q6,39 5,26 Z', { f: TG }]]));
    E = E.concat(at(a + 4, [['f', 'M-6,9 Q0,5 6,9 Q5,16 0,18 Q-5,16 -6,9 Z'], ['l', 'M0,18 L0,22'], ['l', 'M0,22 Q-6,30 -13,24'], ['l', 'M0,22 Q6,30 13,24']]));
    E = E.concat(mir([[99, 'x', el(-30, 14, 6, 4), { f: PK, o: 0.75 }]]));
    return E;
  }
  function H(x, y, k, rot, a, v) { return T('translate(' + x + ',' + y + ')' + (rot ? ' rotate(' + rot + ')' : '') + ' scale(' + k + ')', head(a, v), k); }

  /* Le corps assis, vu de face. */
  function sit(sBody, sBelly, sPaws, sTail) {
    return [].concat(
      at(sTail, [['l', 'M140,160 C168,160 176,136 162,124 C156,132 156,144 142,146 Z', { f: G }]]),
      at(sBody, [['l', 'M70,105 C52,130 50,170 62,184 L138,184 C150,170 148,130 130,105 Z', { f: G }]]),
      at(sBelly, [['h', 'M82,112 C74,140 78,176 100,180 C122,176 126,140 118,112 Z', { f: W }]]),
      at(sPaws, [['l', el(64, 183, 12, 7), { f: W }], ['l', el(136, 183, 12, 7), { f: W }], ['l', el(88, 184, 11, 7), { f: W }], ['l', el(112, 184, 11, 7), { f: W }],
        ['h', 'M85,188 l0,-5'], ['h', 'M91,188 l0,-5'], ['h', 'M109,188 l0,-5'], ['h', 'M115,188 l0,-5']])
    );
  }
  /* Le corps debout, vu de côté (la tête vient à gauche). */
  function side(sBody, sNear, sFar, sTail, sBelly) {
    return [].concat(
      at(sFar, [['l', 'M88,134 L89,162 Q86,165 86,169 Q86,174 92,174 L102,174 Q105,174 104,168 L104,134', { f: G2 }], ['l', 'M120,134 L122,162 Q118,165 118,169 Q118,174 124,174 L134,174 Q137,174 136,168 L136,134', { f: G2 }]]),
      at(sTail, [['l', 'M152,100 C172,96 180,76 166,62 C158,58 150,64 154,72 C162,76 160,88 148,92 Z', { f: G }]]),
      at(sBody, [['l', 'M62,100 C62,88 76,84 92,86 L140,88 C156,90 162,104 158,120 C156,134 144,138 130,138 L80,138 C66,138 60,124 62,100 Z', { f: G }]]),
      at(sBelly, [['h', 'M70,124 C90,134 130,134 152,122 C150,134 140,138 130,138 L80,138 C74,138 70,132 70,124 Z', { f: W }]]),
      at(sNear, [['l', 'M74,136 L75,164 Q70,167 70,171 Q70,176 76,176 L90,176 Q94,176 93,170 L92,137', { f: W }], ['l', 'M134,137 L136,152 L133,164 Q128,167 128,171 Q128,176 134,176 L148,176 Q152,176 151,170 L152,150 L153,130', { f: W }],
        ['h', 'M76,176 l0,-4'], ['h', 'M82,176 l0,-4'], ['h', 'M134,176 l0,-4'], ['h', 'M140,176 l0,-4']])
    );
  }
  var h1 = 'Commence par la tête : un gros rond, avec deux petites pointes de poils sur chaque joue.';
  var h2 = 'Deux oreilles en triangle, aux bouts arrondis, et un petit triangle à l’intérieur de chacune.';
  var h3 = 'Le masque blanc : une forme de cœur à l’intérieur de la tête.';
  var h4 = 'Deux yeux bien ronds, avec un point noir et un petit reflet blanc. C’est le reflet qui donne l’air vivant.';
  var h4h = 'Deux petits ponts pour les yeux : il les ferme de bonheur.';
  var h5 = 'La truffe noire, un petit trait dessous, et le sourire en deux vagues.';
  var h5t = 'La truffe noire, le sourire en deux vagues, et la langue qui dépasse.';

  HK.add({ id: 'f-portrait', sty: 'f', fam: 'portrait', t: 'La bouille', vb: 200,
    e: [].concat(
      at(6, [['l', 'M62,150 Q40,170 34,200 L166,200 Q160,170 138,150 Z', { f: G }], ['h', 'M76,156 Q78,190 100,200 Q122,190 124,156 Z', { f: W }], ['h', 'M92,180 l8,8 l8,-8']]),
      H(100, 106, 1.25, 0, 1, { tongue: true })),
    x: [h1, h2, h3, h4, h5t, 'Sous la tête, les épaules et le plastron blanc, avec un petit V de poils.', 'Colorie : gris-bleu pour le pelage, blanc pour le masque, bleu pour les yeux, rose pour les oreilles, la langue et les joues.'] });

  HK.add({ id: 'f-assis', sty: 'f', fam: 'calme', t: 'Assis bien sage', vb: 200,
    e: [].concat(sit(6, 7, 8, 9), H(100, 70, 0.9, 0, 1)),
    x: [h1, h2, h3, h4, h5, 'Le corps : une grosse poire sous la tête.', 'Le ventre blanc, une forme de goutte au milieu.', 'Quatre pattes : quatre ovales posés par terre, avec deux petits traits pour les doigts.', 'La queue touffue, qui remonte sur le côté.', 'Colorie : gris-bleu pour le dos et la queue, blanc pour le ventre et les pattes.'] });

  HK.add({ id: 'f-chiot', sty: 'f', fam: 'portrait', t: 'Le chiot', vb: 200,
    e: [].concat(
      at(9, [['l', 'M128,160 C146,158 154,146 148,136 C143,145 138,149 128,150 Z', { f: G }], ['h', 'M156,132 l6,-4'], ['h', 'M159,143 l7,0'], ['h', 'M156,153 l6,4']]),
      at(6, [['l', 'M76,124 C64,140 64,172 74,182 L126,182 C136,172 136,140 124,124 Z', { f: G }]]),
      at(7, [['h', 'M86,130 C80,150 84,176 100,178 C116,176 120,150 114,130 Z', { f: W }]]),
      at(8, [['l', el(88, 182, 10, 6), { f: W }], ['l', el(112, 182, 10, 6), { f: W }]]),
      H(100, 84, 1.05, -8, 1, { tongue: true })),
    x: ['Un chiot a une très grosse tête. Dessine-la grande, un peu penchée.', h2, h3, h4, h5t, 'Un tout petit corps sous la tête : c’est ce qui fait « bébé ».', 'Le ventre blanc.', 'Deux petites pattes rondes devant.', 'Une petite queue, et trois traits à côté : elle remue !', 'Colorie ton chiot. N’oublie pas le rose des joues.'] });

  HK.add({ id: 'f-dodo', sty: 'f', fam: 'calme', t: 'Dodo en boule', vb: 200,
    e: [].concat(
      at(8, [['l', el(100, 158, 86, 22), { f: '#f6cf8f' }]]),
      at(1, [['l', el(104, 122, 62, 42), { f: G }]]),
      at(7, [['l', 'M162,122 C162,168 74,178 50,150 C78,160 136,156 162,122 Z', { f: W }]]),
      at(9, [['h', 'M112,90 l4,7'], ['h', 'M128,94 l4,7'], ['h', 'M144,102 l4,7'],
        ['t', 'z', { x: 126, y: 64, z: 14, f: '#7a8bb0' }], ['t', 'z', { x: 140, y: 50, z: 19, f: '#7a8bb0' }], ['t', 'Z', { x: 158, y: 34, z: 24, f: '#7a8bb0' }]]),
      H(70, 112, 0.62, -14, 2, { eyes: 'sleep' })),
    x: ['Un gros ovale couché : le husky est roulé en boule.', 'La tête, posée à gauche sur le corps, un peu penchée.', h2, h3, 'Deux petites cuvettes pour les yeux fermés : il dort tranquille.', 'La truffe et un petit sourire : il fait un beau rêve.', 'La queue fait le tour et vient lui couvrir les pattes, comme une écharpe.', 'Un coussin bien moelleux en dessous.', 'Quelques poils sur le dos, et trois « z » qui grandissent.', 'Colorie : pelage gris-bleu, queue blanche, coussin jaune doré.'] });

  HK.add({ id: 'f-debout', sty: 'f', fam: 'calme', t: 'Debout', vb: 200,
    e: [].concat(side(6, 7, 8, 9, 10), at(10, [['h', 'M30,177 L182,177']]), H(62, 78, 0.72, 0, 1)),
    x: [h1, h2, h3, h4, h5, 'Le corps : un gros haricot couché, qui part de derrière la tête.', 'Deux pattes devant toi : deux rectangles aux coins ronds.', 'Les deux autres pattes, entre les premières, un peu plus courtes.', 'La queue en crosse, enroulée au-dessus du dos.', 'Le ventre blanc sous le corps, et un trait pour le sol.', 'Colorie : dos et queue gris-bleu, ventre et pattes blancs. Les pattes du fond en gris très clair.'] });

  HK.add({ id: 'f-court', sty: 'f', fam: 'bouge', t: 'Il court !', vb: 200,
    e: [].concat(
      [[99, 'x', el(105, 178, 58, 5), { f: SHADOW }]],
      at(8, [['l', 'M86,130 L72,156 Q70,162 76,164 L82,164 Q86,162 88,158 L102,134', { f: G2 }], ['l', 'M124,132 L138,158 Q140,164 134,166 L128,166 Q124,164 122,160 L110,134', { f: G2 }]]),
      at(9, [['l', 'M154,98 C172,88 186,90 194,100 C182,104 172,112 156,114 Z', { f: G }]]),
      at(6, [['l', 'M62,100 C62,88 76,84 92,86 L140,88 C156,90 162,104 158,120 C156,134 144,138 130,138 L80,138 C66,138 60,124 62,100 Z', { f: G }]]),
      at(7, [['l', 'M74,128 L52,150 Q48,156 54,160 L60,162 Q66,162 70,156 L92,132', { f: W }], ['l', 'M134,128 L156,152 Q160,158 154,162 L148,164 Q142,164 138,158 L120,134', { f: W }]]),
      at(10, [['h', 'M168,70 L194,70'], ['h', 'M174,124 L198,124'], ['h', 'M166,140 L188,140']]),
      H(60, 80, 0.72, -6, 1, { tongue: true })),
    x: [h1, h2, h3, h4, h5t, 'Le corps en haricot, derrière la tête.', 'Deux pattes lancées : une vers l’avant, une vers l’arrière.', 'Les deux autres pattes, croisées au milieu.', 'La queue qui file derrière lui.', 'Trois traits de vitesse.', 'Colorie, et ajoute l’ombre au sol : comme les pattes ne la touchent pas, on voit qu’il bondit.'] });

  HK.add({ id: 'f-jeu', sty: 'f', fam: 'jeu', t: 'Tu joues ?', vb: 200,
    e: [].concat(
      at(10, [['h', 'M10,173 L190,173'], ['l', circ(14, 140, 9), { f: OR }], ['h', 'M7,136 Q14,142 21,136']]),
      at(8, [['l', 'M122,122 L122,164 Q122,170 128,170 L132,170 Q136,170 136,164 L136,120', { f: G2 }]]),
      at(9, [['l', 'M154,92 C158,72 170,56 186,56 C186,70 178,86 164,100 Z', { f: G }], ['h', 'M190,48 l6,-5'], ['h', 'M194,60 l7,-1'], ['h', 'M178,44 l2,-7']]),
      at(7, [['l', 'M70,146 L30,148 Q22,149 22,156 Q23,162 30,162 L60,160 Z', { f: G2 }]]),
      at(6, [['l', 'M58,128 C56,116 68,112 80,114 L138,84 C152,78 164,90 160,106 C158,120 148,126 138,128 L84,150 C70,154 60,146 58,128 Z', { f: G }]]),
      at(8, [['l', 'M136,120 L137,160 Q132,163 132,167 Q132,172 138,172 L150,172 Q154,172 153,166 L154,112', { f: W }]]),
      at(7, [['l', 'M82,150 L36,156 Q28,158 28,165 Q29,172 37,171 L86,164 Z', { f: W }]]),
      H(64, 110, 0.68, 8, 1, { tongue: true })),
    x: [h1, h2, h3, h4, h5t, 'Le corps en pente : la poitrine tout en bas, le derrière tout en haut. C’est sa façon de dire « on joue ? ».', 'Les deux pattes avant, allongées par terre devant lui.', 'Les pattes arrière, bien droites.', 'La queue dressée, avec trois petits traits : elle remue fort.', 'Une balle devant lui, et le sol.', 'Colorie : n’oublie pas la balle en orange.'] });

  HK.add({ id: 'f-balle', sty: 'f', fam: 'jeu', t: 'Sa balle préférée', vb: 200,
    e: [].concat(
      at(9, [['l', 'M150,132 C174,130 184,112 172,100 C166,112 162,120 148,120 Z', { f: G }]]),
      at(6, [['l', el(100, 140, 62, 34), { f: G }]]),
      at(7, [['l', el(72, 168, 15, 9), { f: W }], ['l', el(128, 168, 15, 9), { f: W }], ['h', 'M68,173 l0,-6'], ['h', 'M76,173 l0,-6'], ['h', 'M124,173 l0,-6'], ['h', 'M132,173 l0,-6']]),
      at(8, [['l', circ(100, 164, 13), { f: OR }], ['h', 'M89,158 Q100,166 111,158'], ['h', 'M89,170 Q100,162 111,170']]),
      H(100, 84, 0.95, 5, 1, { eyes: 'happy' })),
    x: [h1, h2, h3, h4h, h5, 'Il est couché : le corps est un grand ovale derrière la tête.', 'Deux pattes avant allongées vers toi.', 'Entre ses pattes, sa balle : un rond et deux lignes courbes.', 'Le bout de la queue qui dépasse.', 'Colorie. La balle en orange vif, pour qu’on la voie bien.'] });

  HK.add({ id: 'f-gamelle', sty: 'f', fam: 'vie', t: 'Miam, la gamelle', vb: 200,
    e: [].concat(
      T('translate(22,0)', side(6, 7, 8, 9, 99)),
      at(10, [['l', 'M12,152 Q24,138 36,148 Q46,136 58,146 Q70,140 78,152 Z', { f: '#b07a45' }], ['l', 'M8,152 L15,172 Q17,176 23,176 L67,176 Q73,176 75,172 L82,152 Z', { f: '#ef6a5b' }], ['h', 'M4,177 L196,177']]),
      H(72, 104, 0.68, -10, 1, { eyes: 'happy', tongue: true })),
    x: [h1, h2, h3, h4h, h5t, 'Le corps en haricot derrière la tête.', 'Deux pattes devant toi.', 'Les deux autres pattes, entre les premières.', 'La queue en crosse : elle est haute, il est content.', 'La gamelle devant lui : un bol plus large en haut qu’en bas, avec une montagne de croquettes. Puis le sol.', 'Colorie : gamelle rouge, croquettes marron. Un husky mange deux fois par jour, toujours à la même heure.'] });

  HK.add({ id: 'f-calin', sty: 'f', fam: 'enfant', t: 'Le câlin', vb: 200,
    e: [].concat(
      at(4, [['l', el(52, 186, 13, 6), { f: '#3d4b6e' }], ['l', el(80, 186, 13, 6), { f: '#3d4b6e' }], ['l', 'M44,100 C36,120 36,160 40,184 L90,184 C94,160 94,120 86,100 C72,92 56,92 44,100 Z', { f: OR }], ['h', 'M50,112 C46,128 46,146 50,156']]),
      T('translate(50,36) scale(0.8)', sit(10, 10, 10, 11), 0.8),
      at(12, [['l', 'M84,133 C104,131 126,138 146,142 C154,141 156,129 148,125 C128,115 104,102 82,105', { f: OR }], ['l', circ(150, 134, 6.5), { f: SKIN }]]),
      H(130, 92, 0.78, -8, 5, { eyes: 'happy' }),
      at(1, [['l', circ(64, 70, 25), { f: SKIN }]]),
      at(2, [['l', 'M39,70 C36,44 50,36 64,36 C80,36 92,46 89,70 C82,58 72,54 60,56 C50,57 43,62 39,70 Z', { f: '#6b4a3a' }]]),
      at(3, [['l', 'M50,74 Q55,68 60,74'], ['l', 'M68,74 Q73,68 78,74'], ['l', 'M56,82 Q64,90 72,82']]),
      [[99, 'x', el(48, 82, 5, 3.5), { f: PK, o: 0.8 }], [99, 'x', el(80, 82, 5, 3.5), { f: PK, o: 0.8 }]],
      at(13, [['l', 'M98,40 C88,30 84,22 90,18 C94,16 98,19 98,23 C98,19 102,16 106,18 C112,22 108,30 98,40 Z', { f: '#ef5b6b' }]])),
    x: ['Commence par l’enfant : un rond pour sa tête.', 'Ses cheveux : une casquette qui suit le haut du rond, avec une frange.', 'Deux yeux qui sourient, et une grande bouche heureuse.', 'Son corps en forme de cloche, et ses deux chaussures.', 'À côté, la tête du husky, penchée vers l’enfant.', h2, h3, h4h, h5, 'Le corps du husky, assis : la poire, le ventre blanc, les pattes.', 'Sa queue touffue sur le côté.', 'Le bras de l’enfant passe autour du cou du husky, avec la main au bout.', 'Un cœur entre les deux têtes.', 'Colorie. Choisis la couleur du pull et des cheveux : c’est peut-être toi !'] });
  /* ---------- Série 2 ---------- */
  var BR = '#b07a45';
  function bust(s) { return at(s, [['l', 'M62,150 Q40,170 34,200 L166,200 Q160,170 138,150 Z', { f: G }], ['h', 'M76,156 Q78,190 100,200 Q122,190 124,156 Z', { f: W }], ['h', 'M92,180 l8,8 l8,-8']]); }
  /* L'enfant : a = tête, a+1 = cheveux, a+2 = visage, a+3 = corps et chaussures. */
  function kid(a) {
    return {
      body: at(a + 3, [['l', el(52, 186, 13, 6), { f: '#3d4b6e' }], ['l', el(80, 186, 13, 6), { f: '#3d4b6e' }], ['l', 'M44,100 C36,120 36,160 40,184 L90,184 C94,160 94,120 86,100 C72,92 56,92 44,100 Z', { f: OR }], ['h', 'M50,112 C46,128 46,146 50,156']]),
      head: [].concat(at(a, [['l', circ(64, 70, 25), { f: SKIN }]]),
        at(a + 1, [['l', 'M39,70 C36,44 50,36 64,36 C80,36 92,46 89,70 C82,58 72,54 60,56 C50,57 43,62 39,70 Z', { f: '#6b4a3a' }]]),
        at(a + 2, [['l', 'M50,74 Q55,68 60,74'], ['l', 'M68,74 Q73,68 78,74'], ['l', 'M56,82 Q64,90 72,82']]),
        [[99, 'x', el(48, 82, 5, 3.5), { f: PK, o: 0.8 }], [99, 'x', el(80, 82, 5, 3.5), { f: PK, o: 0.8 }]])
    };
  }
  var k1 = 'Commence par l’enfant : un rond pour sa tête.', k2 = 'Ses cheveux : une casquette qui suit le haut du rond, avec une frange.', k3 = 'Deux yeux qui sourient, et une grande bouche heureuse.', k4 = 'Son corps en forme de cloche, et ses deux chaussures.';
  var RUN = [].concat(
    at(8, [['l', 'M86,130 L72,156 Q70,162 76,164 L82,164 Q86,162 88,158 L102,134', { f: G2 }], ['l', 'M124,132 L138,158 Q140,164 134,166 L128,166 Q124,164 122,160 L110,134', { f: G2 }]]),
    at(9, [['l', 'M154,98 C172,88 186,90 194,100 C182,104 172,112 156,114 Z', { f: G }]]),
    at(6, [['l', 'M62,100 C62,88 76,84 92,86 L140,88 C156,90 162,104 158,120 C156,134 144,138 130,138 L80,138 C66,138 60,124 62,100 Z', { f: G }]]),
    at(7, [['l', 'M74,128 L52,150 Q48,156 54,160 L60,162 Q66,162 70,156 L92,132', { f: W }], ['l', 'M134,128 L156,152 Q160,158 154,162 L148,164 Q142,164 138,158 L120,134', { f: W }]]));

  HK.add({ id: 'f-penche', sty: 'f', fam: 'portrait', t: 'Hein ?', vb: 200,
    e: [].concat(bust(6), H(100, 104, 1.2, 14, 1), at(7, [['t', '?', { x: 14, y: 56, z: 44, f: OR }]])),
    x: ['La tête, mais penchée sur le côté : tourne un peu ta feuille pour la dessiner, c’est plus facile.', h2, h3, h4, h5, 'Les épaules et le plastron, bien droits, eux.', 'Un gros point d’interrogation : il a entendu un bruit bizarre.', 'Colorie. Les huskys penchent la tête pour mieux écouter.'] });

  HK.add({ id: 'f-coucou', sty: 'f', fam: 'portrait', t: 'Coucou !', vb: 200,
    e: [].concat(bust(6), H(94, 104, 1.2, -6, 1, { eyes: 'wink', tongue: true }),
      at(7, [['l', 'M142,200 L146,160 Q148,143 160,144 Q172,146 171,162 L167,200 Z', { f: W }], ['h', 'M154,151 l-1,8'], ['h', 'M163,152 l-1,8'], ['h', 'M172,138 l6,-6'], ['h', 'M177,150 l8,-2']])),
    x: [h1, h2, h3, 'Un œil bien rond avec son reflet, et l’autre fermé en petit pont : il te fait un clin d’œil.', h5t, 'Les épaules et le plastron blanc.', 'Une patte levée devant lui, avec deux traits pour les doigts et deux traits qui bougent : coucou !', 'Colorie ton husky farceur.'] });

  HK.add({ id: 'f-dos', sty: 'f', fam: 'calme', t: 'Gratouilles sur le ventre', vb: 200,
    e: [].concat(
      at(9, [['l', 'M158,136 C178,138 190,150 184,162 C174,156 164,152 154,150 Z', { f: G }], ['h', 'M8,166 L192,166'], ['h', 'M18,166 l3,-8 l3,8'], ['h', 'M178,160 l3,-8 l3,8']]),
      at(1, [['l', el(112, 130, 56, 34), { f: G }]]),
      at(7, [['h', el(114, 122, 42, 21), { f: W }]]),
      at(8, [['l', el(86, 101, 9, 14), { f: W }], ['l', el(106, 96, 9, 14), { f: W }], ['l', el(136, 96, 10, 15), { f: W }], ['l', el(156, 103, 10, 15), { f: W }]]),
      [[99, 'x', circ(86, 96, 4), { f: PK }], [99, 'x', circ(106, 91, 4), { f: PK }], [99, 'x', circ(136, 91, 4.5), { f: PK }], [99, 'x', circ(156, 98, 4.5), { f: PK }]],
      H(54, 118, 0.64, -35, 2, { eyes: 'happy', tongue: true })),
    x: ['Un gros ovale couché : il est allongé sur le dos.', 'La tête à gauche, bien penchée en arrière. Tourne un peu ta feuille pour la dessiner.', h2, h3, h4h, h5t, 'Le ventre blanc, un ovale au milieu du corps.', 'Quatre pattes en l’air, toutes molles.', 'La queue par terre, le sol et deux touffes d’herbe.', 'Colorie, avec un petit rond rose sous chaque patte : ce sont les coussinets. Il attend ses gratouilles.'] });

  HK.add({ id: 'f-saute', sty: 'f', fam: 'bouge', t: 'Le grand saut', vb: 200,
    e: [].concat(
      [[99, 'x', el(104, 184, 60, 5), { f: SHADOW }]],
      at(10, [['l', 'M72,162 L140,162 Q148,162 148,170 Q148,178 140,178 L72,178 Q64,178 64,170 Q64,162 72,162 Z', { f: BR }], ['h', 'M72,164 Q67,170 72,176'], ['h', 'M90,168 l14,0'], ['h', 'M112,172 l16,0'], ['h', 'M8,179 L192,179']]),
      T('translate(4,-30) rotate(-20,105,115)', RUN),
      at(11, [['h', 'M150,150 Q170,120 176,96'], ['h', 'M166,156 Q184,130 190,108']]),
      H(55, 68, 0.72, -14, 1, { tongue: true })),
    x: [h1, h2, h3, h4, h5t, 'Le corps en haricot, qui monte vers la tête : il est en plein saut.', 'Deux pattes tendues, une devant, une derrière.', 'Les deux autres pattes, croisées au milieu.', 'La queue qui file derrière.', 'En dessous, un tronc d’arbre couché, et le sol.', 'Deux grandes courbes derrière lui : c’est le chemin de son saut.', 'Colorie. L’ombre est loin sous lui : on voit qu’il saute haut.'] });

  HK.add({ id: 'f-neige', sty: 'f', fam: 'jeu', t: 'Dans la neige', vb: 200,
    e: [].concat(sit(6, 7, 8, 9), H(100, 70, 0.9, 0, 1, { tongue: true }),
      at(10, [['l', 'M82,31 Q84,18 96,23 Q102,14 110,22 Q120,20 120,31 Q100,37 82,31 Z', { f: W }], ['l', 'M14,200 Q16,176 48,180 Q70,168 96,180 Q120,170 144,180 Q178,172 186,200 Z', { f: W }]]),
      at(11, [['h', circ(28, 40, 4.5), { f: W }], ['h', circ(164, 28, 5), { f: W }], ['h', circ(174, 96, 4), { f: W }], ['h', circ(22, 112, 5), { f: W }], ['h', circ(158, 136, 3.5), { f: W }], ['h', circ(40, 152, 3), { f: W }], ['h', circ(184, 150, 3.5), { f: W }]])),
    x: [h1, h2, h3, h4, h5t, 'Le corps : une grosse poire sous la tête.', 'Le ventre blanc.', 'Les quatre pattes posées par terre.', 'La queue touffue sur le côté.', 'Un petit tas de neige sur sa tête, et un gros tas devant lui qui cache ses pattes.', 'Des flocons tout autour : des ronds de tailles différentes.', 'Colorie le husky… mais pas la neige ! Les huskys adorent le froid : leur fourrure a deux couches.'] });

  HK.add({ id: 'f-baton', sty: 'f', fam: 'jeu', t: 'Le bâton', vb: 200,
    e: (function () {
      /* Le bâton se glisse sous la truffe et le sourire : la gueule le tient. */
      var h = H(62, 78, 0.72, 0, 1, { eyes: 'happy' }), i = 0;
      while (i < h.length && h[i][0] !== 5) i++;
      return [].concat(side(7, 8, 9, 10, 11), at(11, [['h', 'M10,177 L182,177']]), h.slice(0, i),
        at(6, [['l', 'M18,96 L106,89 L107,98 L19,105 Z', { f: BR }], ['h', 'M32,99 l-7,-11'], ['h', 'M92,92 l6,-9']]), h.slice(i));
    })(),
    x: [h1, h2, h3, h4h, h5, 'Dans sa gueule, un long bâton : un rectangle tout fin, un peu penché, qui passe juste derrière son sourire. Ajoute deux petites branches.', 'Le corps en haricot derrière la tête.', 'Deux pattes devant toi.', 'Les deux autres pattes, entre les premières.', 'La queue en crosse.', 'Le ventre blanc et le sol.', 'Colorie. Il est très fier de son bâton !'] });

  HK.add({ id: 'f-traineau', sty: 'f', fam: 'vie', t: 'Chien de traîneau', vb: 200,
    e: [].concat(
      at(12, [['h', 'M4,162 L196,162'], ['h', circ(150, 40, 4), { f: W }], ['h', circ(176, 70, 3), { f: W }], ['h', circ(120, 62, 3.5), { f: W }], ['h', circ(96, 30, 3), { f: W }]]),
      at(11, [['l', 'M86,118 L112,140'], ['l', 'M134,140 L134,122 Q134,116 140,116 L164,116 Q170,116 170,122 L170,140 Z', { f: '#ef6a5b' }], ['h', 'M152,116 L152,140']]),
      at(10, [['l', 'M118,140 L186,140 L186,150 L118,150 Z', { f: '#c98b4e' }], ['l', 'M192,160 L114,160 Q102,160 104,146'], ['l', 'M130,150 L130,160'], ['l', 'M176,150 L176,160'], ['l', 'M186,140 L190,108 L178,108']]),
      T('translate(-8,52) scale(0.62)', side(6, 7, 8, 9, 99), 0.62),
      at(11, [['l', 'M40,112 Q46,124 44,138', { f: null }]]),
      H(34, 100, 0.46, 0, 1, { tongue: true })),
    x: [h1, h2, h3, h4, h5t, 'Le corps en haricot derrière la tête.', 'Deux pattes devant toi.', 'Les deux autres pattes.', 'La queue en crosse.', 'Derrière lui, le traîneau : une planche, un patin recourbé devant, deux pieds et une poignée.', 'Un gros sac sur le traîneau, une sangle autour de sa poitrine, et la corde qui les relie.', 'Le sol enneigé et quelques flocons.', 'Colorie. Les huskys ont été élevés pour tirer des traîneaux sur de très longues distances.'] });

  HK.add({ id: 'f-maman', sty: 'f', fam: 'vie', t: 'Maman et son chiot', vb: 200,
    e: [].concat(
      T('translate(-22,33) scale(0.82)', sit(6, 6, 6, 7), 0.82),
      H(60, 90, 0.78, 6, 1, { eyes: 'happy' }),
      T('translate(96,92) scale(0.5)', sit(13, 13, 13, 13), 0.5),
      H(146, 124, 0.56, -8, 8, { tongue: true }),
      at(14, [['l', 'M106,44 C96,34 92,26 98,22 C102,20 106,23 106,27 C106,23 110,20 114,22 C120,26 116,34 106,44 Z', { f: '#ef5b6b' }]])),
    x: ['La tête de la maman : un gros rond avec les pointes de poils, un peu penché vers son petit.', h2, h3, h4h, h5, 'Son corps assis : la poire, le ventre blanc, les quatre pattes.', 'Sa queue sur le côté.', 'À côté, plus bas, la tête du chiot : plus petite, penchée vers sa maman.', 'Ses deux oreilles.', 'Son masque blanc.', 'Ses yeux ronds avec leur reflet.', 'Sa truffe, son sourire et sa petite langue.', 'Son petit corps assis, comme celui de sa maman en tout petit.', 'Un cœur entre les deux.', 'Colorie. Un chiot husky reste avec sa maman au moins deux mois avant de rejoindre sa famille.'] });

  (function () {
    var K = kid(1);
    HK.add({ id: 'f-balade', sty: 'f', fam: 'enfant', t: 'La balade', vb: 200,
      e: [].concat(
        at(14, [['h', 'M4,186 L196,186'], ['l', circ(162, 34, 14), { f: '#ffd76a' }], ['h', 'M162,12 l0,-7'], ['h', 'M184,34 l7,0'], ['h', 'M140,34 l-7,0'], ['h', 'M178,18 l5,-5'], ['h', 'M146,18 l-5,-5']]),
        T('translate(-8,36) scale(0.8)', K.body, 0.8),
        T('translate(52,65) scale(0.68)', side(10, 11, 11, 12, 99), 0.68),
        at(13, [['l', 'M54,136 C62,138 70,143 76,150 L87,141 C80,131 70,123 60,119', { f: OR }], ['l', circ(84, 147, 5.5), { f: SKIN }], ['l', 'M89,149 Q95,157 101,144']]),
        H(95, 118, 0.5, 0, 5),
        T('translate(-8,36) scale(0.8)', K.head, 0.8)),
      x: [k1, k2, k3, k4, 'À droite, plus bas, la tête du husky : le rond avec les pointes de poils.', h2, h3, h4, h5, 'Le corps du husky en haricot.', 'Ses quatre pattes : deux devant toi, deux derrière.', 'Sa queue en crosse.', 'Le bras de l’enfant, sa main, et la laisse qui va jusqu’au cou du husky.', 'Le sol et le soleil.', 'Colorie. Un husky a besoin de marcher ou de courir au moins deux heures par jour.'] });
  })();

  (function () {
    var K = kid(1);
    HK.add({ id: 'f-brosse', sty: 'f', fam: 'enfant', t: 'Le brossage', vb: 200,
      e: [].concat(K.body,
        T('translate(50,36) scale(0.8)', sit(10, 10, 10, 11), 0.8),
        H(130, 92, 0.78, 6, 5, { eyes: 'happy' }),
        at(12, [['l', 'M84,132 C92,130 98,132 104,136 L112,122 C102,112 92,106 82,106', { f: OR }], ['h', 'M98,128 l-3,7'], ['h', 'M105,131 l-3,7'], ['h', 'M112,134 l-3,7'], ['h', 'M119,137 l-3,7'],
          ['l', 'M100,112 L126,124 Q130,127 128,131 L126,135 Q124,139 120,137 L94,125 Q90,123 92,119 L94,115 Q96,111 100,112 Z', { f: BR }], ['l', circ(106, 122, 6), { f: SKIN }]]),
        K.head,
        at(13, [['l', 'M150,34 q7,-9 14,0 q-7,5 -14,0 Z', { f: G }], ['l', 'M172,58 q6,-8 12,0 q-6,4 -12,0 Z', { f: G }], ['l', 'M168,12 q5,-7 10,0 q-5,4 -10,0 Z', { f: G }], ['l', 'M22,30 q6,-8 12,0 q-6,4 -12,0 Z', { f: G }]])),
      x: [k1, k2, k3, k4, 'À côté, la tête du husky, les yeux fermés : il adore ça.', h2, h3, h4h, h5, 'Le corps du husky, assis : la poire, le ventre blanc, les pattes.', 'Sa queue sur le côté.', 'Le bras de l’enfant, et la brosse posée sur le cou du husky, avec ses petits poils.', 'Des touffes de poils qui s’envolent partout.', 'Colorie. Un husky perd énormément de poils : il faut le brosser plusieurs fois par semaine.'] });
  })();
})();
