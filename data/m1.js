/* 1ère secondaire — Mathématiques (1) */
(function () {
var tb = TR.tb, svg = TR.svg;
var INK = '#1d2433', BL = '#2450b8', OR = '#ea580c', GR = '#0f8f6f';
TR.add('1', [
{
  id: 'm101', subj: 'math', lang: 'fr', fr: 'Activités de mise à niveau', ar: 'أنشطة التأهيل',
  goals: ['Calculer avec les fractions en respectant les priorités.', 'Utiliser le théorème de Pythagore et sa réciproque.', 'Résoudre un problème simple de proportionnalité.'],
  intro: 'Avant d’aborder le programme de la 1ère année, on révise les outils de base du collège : calcul fractionnaire, priorités opératoires, Pythagore et proportionnalité.',
  concepts: [
    { h: 'Calcul fractionnaire et priorités', fr: 'الحساب الكسري والأولويات',
      body: '<p><b>Priorités :</b> parenthèses, puis puissances, puis × et ÷, puis + et −.</p>' +
        tb(['Opération', 'Règle'], [['a/b + c/b', '(a + c)/b'], ['a/b + c/d', '(ad + bc)/(bd)'], ['a/b × c/d', '(ac)/(bd)'], ['a/b ÷ c/d', 'a/b × d/c (c ≠ 0)']]),
      simple: 'الجمع يحب نفس المقام، الضرب فوق في فوق ولوطة في لوطة، والقسمة نضربو في المقلوب.',
      ex: { q: 'Calculer A = 2/3 + 1/3 × 3/4.', steps: ['La multiplication est prioritaire : 1/3 × 3/4 = 3/12 = 1/4.', 'A = 2/3 + 1/4 = 8/12 + 3/12.', 'A = 11/12.'] },
      err: ['Additionner les numérateurs et les dénominateurs : 1/2 + 1/3 ≠ 2/5.'] },
    { h: 'Pythagore et proportionnalité', fr: 'بيتاغور والتناسب',
      body: '<p><b>Pythagore :</b> si ABC est rectangle en A, alors BC² = AB² + AC². <b>Réciproque :</b> si BC² = AB² + AC², alors ABC est rectangle en A.</p><p><b>Proportionnalité :</b> deux grandeurs sont proportionnelles si l’on passe de l’une à l’autre en multipliant par un même nombre (le coefficient). On utilise le produit en croix.</p>',
      simple: 'بيتاغور للمثلث القائم، والتناسب بالضرب في التقاطع.',
      ex: { q: 'Un triangle a pour côtés 5 cm, 12 cm et 13 cm. Est-il rectangle ?', steps: ['Le plus grand côté est 13 : 13² = 169.', '5² + 12² = 25 + 144 = 169.', 'D’après la réciproque de Pythagore, le triangle est rectangle.'] },
      memo: 'L’hypoténuse est toujours le plus grand côté.' }
  ],
  rules: ['Priorités : parenthèses, puissances, × ÷, + −.', 'a/b + c/d = (ad + bc)/(bd).', 'ABC rectangle en A ⇔ BC² = AB² + AC².', 'Produit en croix : a/b = c/d ⇔ ad = bc.'],
  summary: ['Calcul fractionnaire.', 'Priorités opératoires.', 'Pythagore et réciproque.', 'Proportionnalité.'],
  glossary: [['Hypoténuse', 'الوتر', 'Côté opposé à l’angle droit.'], ['Priorité', 'أولوية', 'Ordre des opérations.'], ['Produit en croix', 'الضرب التقاطعي', 'ad = bc.']]
},
{
  id: 'm102', subj: 'math', lang: 'fr', fr: 'Activités numériques I', ar: 'أنشطة عددية 1',
  goals: ['Reconnaître les ensembles ℕ, ℤ, 𝔻, ℚ et ℝ.', 'Décomposer un entier en produit de facteurs premiers.', 'Calculer le PGCD et le PPCM de deux entiers.'],
  intro: 'Comment rendre irréductible la fraction 84/126 ? Il suffit de connaître le plus grand diviseur commun de 84 et 126.',
  concepts: [
    { h: 'Les ensembles de nombres', fr: 'مجموعات الأعداد',
      body: '<p>ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ.</p>' + tb(['Ensemble', 'Exemples'], [['ℕ (entiers naturels)', '0 ; 7 ; 150'], ['ℤ (entiers relatifs)', '−4 ; 0 ; 9'], ['𝔻 (décimaux)', '−2,35 ; 0,5'], ['ℚ (rationnels)', '1/3 ; −5/7'], ['ℝ (réels)', '√2 ; π ; −1/3']]) +
        '<p>Un nombre comme √2 ou π est <b>irrationnel</b> : il n’est pas le quotient de deux entiers.</p>',
      simple: 'كل مجموعة داخلة في اللي بعدها، وℝ فيها الأعداد الكل.',
      ex: { q: 'Donner le plus petit ensemble contenant −12/4, 0,07 et 2/9.', steps: ['−12/4 = −3 ∈ ℤ.', '0,07 ∈ 𝔻.', '2/9 = 0,222… ∈ ℚ (non décimal).'] } },
    { h: 'Nombres premiers, PGCD et PPCM', fr: 'الأعداد الأوّلية و ق.م.أ و م.م.أ',
      body: '<p>Un entier <b>premier</b> a exactement deux diviseurs : 1 et lui-même (2, 3, 5, 7, 11, 13…). Tout entier ≥ 2 se décompose de façon unique en produit de facteurs premiers.</p><ul><li><b>PGCD</b> : produit des facteurs premiers <b>communs</b>, chacun avec le <b>plus petit</b> exposant.</li><li><b>PPCM</b> : produit de <b>tous</b> les facteurs premiers, chacun avec le <b>plus grand</b> exposant.</li></ul><p>PGCD(a ; b) × PPCM(a ; b) = a × b.</p>',
      simple: 'نفكّكو العددين لعوامل أوّلية: ق.م.أ ناخذو المشتركين بأصغر أسّ، م.م.أ ناخذو الكل بأكبر أسّ.',
      ex: { q: 'Calculer PGCD(84 ; 126) et simplifier 84/126.', steps: ['84 = 2² × 3 × 7 et 126 = 2 × 3² × 7.', 'PGCD = 2 × 3 × 7 = 42.', '84/126 = 2/3.'] },
      memo: 'PGCD × PPCM = a × b.',
      err: ['Croire que 1 est un nombre premier.'] }
  ],
  rules: ['ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ.', 'Un nombre premier a exactement deux diviseurs.', 'PGCD : facteurs communs, plus petits exposants.', 'PPCM : tous les facteurs, plus grands exposants.'],
  summary: ['Ensembles de nombres.', 'Décomposition en facteurs premiers.', 'PGCD, PPCM et fractions irréductibles.'],
  glossary: [['Nombre premier', 'عدد أوّلي', 'Deux diviseurs exactement.'], ['PGCD', 'القاسم المشترك الأكبر', 'Plus grand diviseur commun.'], ['PPCM', 'المضاعف المشترك الأصغر', 'Plus petit multiple commun non nul.'], ['Irrationnel', 'غير كسري', 'Non quotient de deux entiers.']]
},
{
  id: 'm103', subj: 'math', lang: 'fr', fr: 'Angles', ar: 'الزوايا',
  goals: ['Reconnaître un angle inscrit et un angle au centre.', 'Utiliser la relation entre angle inscrit et angle au centre.', 'Calculer les angles d’un polygone régulier.'],
  intro: 'Tous les spectateurs assis sur un même arc de cercle voient la scène sous le même angle : c’est une propriété des angles inscrits.',
  concepts: [
    { h: 'Angle inscrit et angle au centre', fr: 'الزاوية المحيطية والزاوية المركزية',
      body: '<p>Soit 𝒞 un cercle de centre O. Un <b>angle au centre</b> a pour sommet O. Un <b>angle inscrit</b> a son sommet sur le cercle et ses côtés coupent le cercle.</p><p><b>Propriété :</b> un angle inscrit mesure la <b>moitié</b> de l’angle au centre qui intercepte le même arc. Deux angles inscrits interceptant le même arc sont <b>égaux</b>.</p>' +
        svg('0 0 240 220', '<circle cx="120" cy="110" r="90" fill="none" stroke="' + INK + '" stroke-width="2"/><circle cx="120" cy="110" r="3" fill="' + INK + '"/><line x1="120" y1="110" x2="48" y2="164" stroke="' + BL + '" stroke-width="2"/><line x1="120" y1="110" x2="192" y2="164" stroke="' + BL + '" stroke-width="2"/><line x1="120" y1="20" x2="48" y2="164" stroke="' + OR + '" stroke-width="2"/><line x1="120" y1="20" x2="192" y2="164" stroke="' + OR + '" stroke-width="2"/><g font-size="13" fill="' + INK + '"><text x="126" y="106">O</text><text x="116" y="14">M</text><text x="32" y="176">A</text><text x="198" y="176">B</text></g>', 'AMB inscrit, AOB au centre : AMB = AOB ÷ 2'),
      simple: 'الزاوية اللي راسها على الدائرة نصّ الزاوية اللي راسها في المركز (على نفس القوس).',
      ex: { q: 'L’angle au centre AOB mesure 110°. Combien mesure l’angle inscrit AMB qui intercepte le même arc ?', steps: ['AMB = AOB ÷ 2.', 'AMB = 55°.'] },
      err: ['Doubler au lieu de diviser par 2.'] },
    { h: 'Polygones réguliers', fr: 'المضلّعات المنتظمة',
      body: '<p>Un polygone régulier à n côtés est inscrit dans un cercle ; chaque <b>angle au centre</b> mesure <b>360° ÷ n</b>. La somme des angles d’un polygone convexe à n côtés vaut <b>(n − 2) × 180°</b>.</p>',
      simple: 'المضلّع المنتظم: نقسمو 360 على عدد الأضلاع.',
      ex: { q: 'Calculer l’angle au centre et l’angle intérieur d’un hexagone régulier.', steps: ['Angle au centre : 360° ÷ 6 = 60°.', 'Somme des angles : (6 − 2) × 180° = 720°.', 'Angle intérieur : 720° ÷ 6 = 120°.'] },
      memo: 'Inscrit = centre ÷ 2.' }
  ],
  rules: ['Angle inscrit = moitié de l’angle au centre interceptant le même arc.', 'Deux angles inscrits interceptant le même arc sont égaux.', 'Angle au centre d’un polygone régulier = 360° ÷ n.', 'Somme des angles d’un polygone = (n − 2) × 180°.'],
  summary: ['Angle inscrit et angle au centre.', 'Angles interceptant le même arc.', 'Polygones réguliers.'],
  glossary: [['Angle inscrit', 'زاوية محيطية', 'Sommet sur le cercle.'], ['Angle au centre', 'زاوية مركزية', 'Sommet au centre.'], ['Arc intercepté', 'القوس المحصور', 'Arc entre les côtés de l’angle.']]
},
{
  id: 'm104', subj: 'math', lang: 'fr', fr: 'Activités numériques II', ar: 'أنشطة عددية 2',
  goals: ['Calculer avec les puissances et les racines carrées.', 'Comparer des réels et utiliser les intervalles.', 'Calculer une valeur absolue.'],
  intro: 'La masse d’un atome d’hydrogène est environ 1,67 × 10⁻²⁷ kg. Les puissances de 10 permettent d’écrire facilement des nombres très petits ou très grands.',
  concepts: [
    { h: 'Puissances et racines carrées', fr: 'القوى والجذور التربيعية',
      body: tb(['Règle', 'Exemple'], [['aⁿ × aᵖ = aⁿ⁺ᵖ', '10³ × 10⁻⁵ = 10⁻²'], ['(aⁿ)ᵖ = aⁿᵖ', '(2³)² = 2⁶'], ['a⁻ⁿ = 1/aⁿ', '5⁻² = 1/25'], ['√(ab) = √a × √b', '√72 = 6√2'], ['√(a/b) = √a / √b', '√(16/9) = 4/3']]) +
        '<p><b>Écriture scientifique :</b> a × 10ⁿ avec 1 ≤ a &lt; 10.</p>',
      simple: 'ضرب قوى نفس العدد ⇐ نجمعو الأسس. الجذر يتقسم على الضرب أما موش على الجمع.',
      ex: { q: 'Simplifier B = √50 − 2√8 + √18.', steps: ['√50 = 5√2 ; √8 = 2√2 ; √18 = 3√2.', 'B = 5√2 − 4√2 + 3√2.', 'B = 4√2.'] },
      err: ['Écrire √(a + b) = √a + √b.'] },
    { h: 'Ordre, intervalles et valeur absolue', fr: 'الترتيب والمجالات والقيمة المطلقة',
      body: '<p>Si a &lt; b : a + c &lt; b + c ; si c &gt; 0, ac &lt; bc ; si c &lt; 0, ac &gt; bc.</p><p><b>|x|</b> est la distance de x à 0 ; |a − b| est la distance entre a et b. <b>|x| ≤ r ⇔ −r ≤ x ≤ r</b>, c’est-à-dire x ∈ [−r ; r].</p>',
      simple: 'القيمة المطلقة = المسافة. وكي تضرب في سالب اقلب العلامة.',
      ex: { q: 'Résoudre |x − 2| ≤ 3.', steps: ['−3 ≤ x − 2 ≤ 3.', '−1 ≤ x ≤ 5.', 'S = [−1 ; 5].'] },
      memo: '|x| ≤ r ⇔ x ∈ [−r ; r].' }
  ],
  rules: ['aⁿ × aᵖ = aⁿ⁺ᵖ ; a⁻ⁿ = 1/aⁿ.', '√(ab) = √a √b.', 'Multiplier par un négatif change le sens d’une inégalité.', '|x| ≤ r ⇔ −r ≤ x ≤ r.'],
  summary: ['Puissances et écriture scientifique.', 'Racines carrées.', 'Ordre et intervalles.', 'Valeur absolue.'],
  glossary: [['Puissance', 'قوّة', 'Produit de facteurs égaux.'], ['Valeur absolue', 'قيمة مطلقة', 'Distance à zéro.'], ['Intervalle', 'مجال', 'Ensemble de réels entre deux bornes.']]
},
{
  id: 'm105', subj: 'math', lang: 'fr', fr: 'Théorème de Thalès et sa réciproque', ar: 'مبرهنة طالس وعكسها',
  goals: ['Calculer des longueurs avec le théorème de Thalès.', 'Démontrer un parallélisme avec la réciproque.', 'Partager un segment en parties égales.'],
  intro: 'Comment partager un segment en 3 parties égales avec une règle non graduée et un compas ? Le théorème de Thalès fournit la méthode.',
  concepts: [
    { h: 'Le théorème', fr: 'المبرهنة',
      body: '<p>Soient deux droites (d) et (d′) sécantes en A. B, M ∈ (d) et C, N ∈ (d′). Si <b>(MN) // (BC)</b> alors <b>AM/AB = AN/AC = MN/BC</b>.</p>' +
        svg('0 0 300 190', '<path d="M150 15 L30 175 L270 175 Z" fill="none" stroke="' + INK + '" stroke-width="2"/><line x1="90" y1="95" x2="210" y2="95" stroke="' + OR + '" stroke-width="2"/><g font-size="14" fill="' + INK + '"><text x="145" y="12">A</text><text x="16" y="185">B</text><text x="274" y="185">C</text><text x="72" y="96">M</text><text x="216" y="96">N</text></g>', '(MN) // (BC)'),
      simple: 'كي (MN) توازي (BC)، النسب الثلاثة متساوية.',
      ex: { q: 'AM = 2,4 ; AB = 6 ; AC = 7,5 et (MN) // (BC). Calculer AN.', steps: ['AM/AB = AN/AC.', 'AN = AC × AM ÷ AB = 7,5 × 2,4 ÷ 6.', 'AN = 3.'] } },
    { h: 'Réciproque et partage', fr: 'العكس وتقسيم قطعة',
      body: '<p><b>Réciproque :</b> si A, M, B et A, N, C sont alignés dans le même ordre et si AM/AB = AN/AC, alors (MN) // (BC).</p><p><b>Partage d’un segment [AB] en n parties égales :</b> on trace une demi-droite d’origine A, on y reporte n longueurs égales, puis on trace des parallèles à la droite joignant le dernier point à B.</p>',
      simple: 'النسب متساوية ونفس الترتيب ⇐ توازي.',
      ex: { q: 'AM = 3, AB = 4,5, AN = 4, AC = 6 (même ordre). (MN) et (BC) sont-elles parallèles ?', steps: ['AM/AB = 3/4,5 = 2/3.', 'AN/AC = 4/6 = 2/3.', 'Les rapports sont égaux : (MN) // (BC).'] },
      memo: 'Thalès : parallèles ⇒ rapports égaux. Réciproque : rapports égaux (même ordre) ⇒ parallèles.',
      err: ['Oublier de vérifier l’ordre des points dans la réciproque.'] }
  ],
  rules: ['(MN) // (BC) ⇒ AM/AB = AN/AC = MN/BC.', 'AM/AB = AN/AC et même ordre ⇒ (MN) // (BC).'],
  summary: ['Théorème de Thalès.', 'Calcul de longueurs.', 'Réciproque.', 'Partage d’un segment.'],
  glossary: [['Rapport', 'نسبة', 'Quotient de deux longueurs.'], ['Réciproque', 'العكس', 'Énoncé inverse.'], ['Alignés', 'على استقامة واحدة', 'Sur une même droite.']]
},
{
  id: 'm106', subj: 'math', lang: 'fr', fr: 'Activités algébriques', ar: 'أنشطة جبرية',
  goals: ['Développer avec les identités remarquables.', 'Factoriser une expression.', 'Résoudre une équation produit.'],
  intro: 'Factoriser x² − 9 en (x − 3)(x + 3) permet de résoudre x² − 9 = 0 en une ligne. Le calcul algébrique simplifie les problèmes.',
  concepts: [
    { h: 'Identités remarquables', fr: 'المتطابقات الشهيرة',
      body: tb(['Identité', 'Développement'], [['(a + b)²', 'a² + 2ab + b²'], ['(a − b)²', 'a² − 2ab + b²'], ['(a + b)(a − b)', 'a² − b²'], ['(a + b)³', 'a³ + 3a²b + 3ab² + b³']]),
      simple: 'نحفظو المتطابقات ونستعملوها في الزوز اتّجاهات: نشر وتفكيك.',
      ex: { q: 'Développer (3x − 2)².', steps: ['(3x)² − 2 × 3x × 2 + 2².', '= 9x² − 12x + 4.'] },
      err: ['(a + b)² = a² + b² (oubli du double produit).'] },
    { h: 'Factorisation et équation produit', fr: 'التفكيك ومعادلة الجداء',
      body: '<p>On factorise par un <b>facteur commun</b> ou avec une <b>identité remarquable</b>. Puis : <b>A × B = 0 ⇔ A = 0 ou B = 0</b>.</p>',
      simple: 'نحوّلو لجداء، ثمّ كل عامل نساويه بصفر.',
      ex: { q: 'Résoudre (x + 1)² − 16 = 0.', steps: ['a² − b² avec a = x + 1, b = 4 : (x + 1 − 4)(x + 1 + 4) = 0.', '(x − 3)(x + 5) = 0.', 'x = 3 ou x = −5.'] },
      memo: 'a² − b² = (a − b)(a + b).' }
  ],
  rules: ['(a ± b)² = a² ± 2ab + b².', '(a + b)(a − b) = a² − b².', 'A × B = 0 ⇔ A = 0 ou B = 0.'],
  summary: ['Identités remarquables.', 'Développement et factorisation.', 'Équation produit nul.'],
  glossary: [['Développer', 'نشر', 'Transformer un produit en somme.'], ['Factoriser', 'تفكيك', 'Transformer une somme en produit.'], ['Facteur commun', 'عامل مشترك', 'Facteur présent dans chaque terme.']]
},
{
  id: 'm107', subj: 'math', lang: 'fr', fr: 'Rapports trigonométriques d’un angle aigu – Relations métriques', ar: 'النسب المثلثية لزاوية حادّة – العلاقات القياسية',
  goals: ['Calculer cos, sin et tan d’un angle aigu.', 'Utiliser cos²x + sin²x = 1 et tan x = sin x / cos x.', 'Utiliser les relations métriques dans un triangle rectangle.'],
  intro: 'Un géomètre mesure un angle de 35° vers le sommet d’une tour située à 40 m. La trigonométrie lui donne la hauteur sans monter.',
  concepts: [
    { h: 'Rapports trigonométriques', fr: 'النسب المثلثية',
      body: '<p>Dans un triangle ABC rectangle en A, pour l’angle aigu B̂ :</p>' + tb(['Rapport', 'Définition'], [['cos B̂', 'côté adjacent / hypoténuse = AB/BC'], ['sin B̂', 'côté opposé / hypoténuse = AC/BC'], ['tan B̂', 'côté opposé / côté adjacent = AC/AB']]) +
        '<p>Pour tout angle aigu x : <b>cos² x + sin² x = 1</b> et <b>tan x = sin x / cos x</b>. Valeurs à retenir : cos 60° = sin 30° = 1/2 ; cos 30° = sin 60° = √3/2 ; cos 45° = sin 45° = √2/2.</p>',
      simple: 'CAH-SOH-TOA: cos = جنب/وتر، sin = مقابل/وتر، tan = مقابل/جنب.',
      ex: { q: 'Une tour est à 40 m ; on voit son sommet sous un angle de 35°. Hauteur ? (tan 35° ≈ 0,70)', steps: ['tan 35° = h / 40.', 'h = 40 × tan 35° ≈ 40 × 0,70.', 'h ≈ 28 m.'] },
      err: ['Confondre côté adjacent et côté opposé.'] },
    { h: 'Relations métriques', fr: 'العلاقات القياسية',
      body: '<p>ABC rectangle en A, H pied de la hauteur issue de A :</p><ul><li>AB × AC = BC × AH</li><li>AH² = HB × HC</li><li>AB² = BH × BC ; AC² = CH × CB</li></ul>',
      simple: 'العلاقات هاذي جاية من تشابه المثلثات.',
      ex: { q: 'HB = 4 et HC = 9. Calculer AH.', steps: ['AH² = HB × HC = 36.', 'AH = 6.'] },
      memo: 'cos² x + sin² x = 1.' }
  ],
  rules: ['cos = adj/hyp ; sin = opp/hyp ; tan = opp/adj.', 'cos² x + sin² x = 1.', 'tan x = sin x / cos x.', 'AH² = HB × HC ; AB × AC = BC × AH.'],
  summary: ['Rapports trigonométriques.', 'Relations fondamentales.', 'Valeurs remarquables.', 'Relations métriques.'],
  glossary: [['Cosinus', 'جيب التمام', 'Adjacent / hypoténuse.'], ['Sinus', 'جيب', 'Opposé / hypoténuse.'], ['Tangente', 'ظلّ', 'Opposé / adjacent.']]
},
{
  id: 'm108', subj: 'math', lang: 'fr', fr: 'Fonctions linéaires', ar: 'الدوال الخطّية',
  goals: ['Reconnaître une fonction linéaire f(x) = ax.', 'Déterminer le coefficient à partir d’une image.', 'Représenter graphiquement une fonction linéaire.'],
  intro: 'Le prix payé est proportionnel à la quantité achetée : 1 kg de tomates à 1,2 D donne f(x) = 1,2x. C’est une fonction linéaire.',
  concepts: [
    { h: 'Définition et coefficient', fr: 'التعريف والمعامل',
      body: '<p>Une <b>fonction linéaire</b> de coefficient a associe à tout réel x le réel <b>f(x) = ax</b>. Elle traduit une situation de proportionnalité. Si f(x₀) = y₀ avec x₀ ≠ 0, alors <b>a = y₀ / x₀</b>.</p><p>Propriétés : f(x + x′) = f(x) + f(x′) et f(kx) = k f(x).</p>',
      simple: 'الدالة الخطّية = تناسب: نضربو x في نفس العدد a ديما.',
      ex: { q: 'f est linéaire et f(4) = −6. Déterminer f puis f(10).', steps: ['a = −6 / 4 = −1,5.', 'f(x) = −1,5x.', 'f(10) = −15.'] } },
    { h: 'Représentation graphique', fr: 'التمثيل البياني',
      body: '<p>La représentation graphique de f(x) = ax est une <b>droite passant par l’origine</b> O. a est le <b>coefficient directeur</b> : si a &gt; 0 la droite « monte », si a &lt; 0 elle « descend ».</p>' +
        svg('0 0 240 200', '<line x1="10" y1="100" x2="230" y2="100" stroke="' + INK + '"/><line x1="120" y1="10" x2="120" y2="190" stroke="' + INK + '"/><line x1="40" y1="180" x2="200" y2="20" stroke="' + BL + '" stroke-width="2.5"/><line x1="30" y1="55" x2="210" y2="145" stroke="' + OR + '" stroke-width="2.5"/><text x="190" y="40" font-size="13" fill="' + BL + '">a &gt; 0</text><text x="180" y="160" font-size="13" fill="' + OR + '">a &lt; 0</text><text x="106" y="114" font-size="12" fill="' + INK + '">O</text>', 'Droites passant par l’origine'),
      simple: 'الرسم ديما خطّ يتعدّى من O.',
      ex: { q: 'Tracer f(x) = 2x.', steps: ['La droite passe par O(0 ; 0).', 'f(1) = 2 : elle passe par A(1 ; 2).', 'On trace la droite (OA).'] },
      memo: 'f(x) = ax ⇒ droite passant par O.',
      err: ['Croire qu’une droite ne passant pas par O représente une fonction linéaire.'] }
  ],
  rules: ['f linéaire : f(x) = ax.', 'a = f(x₀)/x₀ (x₀ ≠ 0).', 'Représentation : droite passant par l’origine.'],
  summary: ['Définition.', 'Calcul du coefficient.', 'Propriétés de linéarité.', 'Représentation graphique.'],
  glossary: [['Fonction linéaire', 'دالة خطّية', 'x ↦ ax.'], ['Image', 'صورة', 'Valeur f(x).'], ['Antécédent', 'سابقة', 'x tel que f(x) = y.'], ['Coefficient directeur', 'المعامل التوجيهي', 'Le nombre a.']]
},
{
  id: 'm109', subj: 'math', lang: 'fr', fr: 'Vecteurs et translations', ar: 'الأشعة والانسحابات',
  goals: ['Caractériser un vecteur : direction, sens, norme.', 'Reconnaître deux vecteurs égaux.', 'Construire l’image d’une figure par une translation.'],
  intro: 'Sur un escalator, chaque marche se déplace de la même façon : même direction, même sens, même longueur. C’est une translation, décrite par un vecteur.',
  concepts: [
    { h: 'Vecteurs et égalité', fr: 'الأشعّة والتساوي',
      body: '<p>Le vecteur <b>AB→</b> est défini par : sa <b>direction</b> (celle de la droite (AB)), son <b>sens</b> (de A vers B) et sa <b>norme</b> (la longueur AB).</p><p><b>AB→ = DC→ ⇔ ABCD est un parallélogramme</b> (éventuellement aplati). AB→ = AC→ ⇔ B = C. Le vecteur AA→ est le vecteur nul.</p>',
      simple: 'الشعاع = اتّجاه + منحى + طول. زوز أشعّة متساوين كي يكوّنو متوازي أضلاع.',
      ex: { q: 'ABCD est un parallélogramme. Citer deux égalités de vecteurs.', steps: ['AB→ = DC→.', 'AD→ = BC→.'] } },
    { h: 'Translation', fr: 'الانسحاب',
      body: '<p>La <b>translation de vecteur u→</b> transforme un point M en M′ tel que <b>MM′→ = u→</b>. Une translation conserve les longueurs, les angles, le parallélisme et l’alignement : l’image d’une figure est une figure superposable.</p>',
      simple: 'الانسحاب «يزلّق» الشكل الكل بنفس الشعاع من غير ما يبدّلو.',
      ex: { q: 'M′ est l’image de M par la translation de vecteur AB→. Quelle est la nature de ABM′M ?', steps: ['MM′→ = AB→.', 'Donc ABM′M est un parallélogramme.'] },
      memo: 'AB→ = DC→ ⇔ ABCD parallélogramme.',
      err: ['Écrire AB→ = CD→ pour le parallélogramme ABCD (sens inversé).'] }
  ],
  rules: ['Un vecteur : direction, sens, norme.', 'AB→ = DC→ ⇔ ABCD parallélogramme.', 'Translation de vecteur u→ : MM′→ = u→.', 'Une translation conserve distances, angles, parallélisme.'],
  summary: ['Vecteurs.', 'Égalité de vecteurs.', 'Translations et propriétés.'],
  glossary: [['Vecteur', 'شعاع', 'Direction, sens et norme.'], ['Norme', 'منظم', 'Longueur du vecteur.'], ['Translation', 'انسحاب', 'Glissement selon un vecteur.']]
}
]);
TR.addEx('1', {
  m101: [
    { t: 'mcq', d: 1, q: '1/2 + 1/3 = ', o: ['2/5', '5/6', '1/6', '2/6'], a: 1, e: '3/6 + 2/6.' },
    { t: 'tf', d: 2, q: 'Un triangle de côtés 6, 8 et 10 est rectangle.', a: true, e: '36 + 64 = 100.' },
    { t: 'num', d: 1, q: 'Calculer 2 + 3 × 4.', a: 14, e: 'La multiplication d’abord.' }
  ],
  m102: [
    { t: 'num', d: 2, q: 'PGCD(84 ; 126) = ?', a: 42, e: '2 × 3 × 7.' },
    { t: 'num', d: 2, q: 'PPCM(12 ; 18) = ?', a: 36, e: '2² × 3².' },
    { t: 'mcq', d: 1, q: 'Lequel est premier ?', o: ['1', '21', '29', '51'], a: 2, e: '29 n’a que deux diviseurs.' }
  ],
  m103: [
    { t: 'num', d: 1, q: 'Angle au centre 140°. Angle inscrit interceptant le même arc (°) ?', a: 70, e: 'Moitié.' },
    { t: 'num', d: 2, q: 'Angle intérieur d’un pentagone régulier (°) ?', a: 108, e: '(5 − 2) × 180 ÷ 5.' },
    { t: 'tf', d: 2, q: 'Deux angles inscrits interceptant le même arc sont égaux.', a: true, e: 'Propriété.' }
  ],
  m104: [
    { t: 'mcq', d: 1, q: '√72 = ', o: ['36√2', '6√2', '8√3', '2√6'], a: 1, e: '√(36 × 2).' },
    { t: 'mcq', d: 2, q: '|x| ≤ 4 ⇔ x ∈ ', o: [']−∞ ; 4]', '[−4 ; 4]', '[0 ; 4]', '[4 ; +∞['], a: 1, e: 'Distance à 0.' },
    { t: 'mcq', d: 1, q: '10⁵ × 10⁻⁸ = ', o: ['10⁻³', '10¹³', '10⁻⁴⁰', '10³'], a: 0, e: 'On additionne les exposants.' }
  ],
  m105: [
    { t: 'num', d: 2, q: '(MN) // (BC), AM = 3, AB = 5, BC = 10. MN = ?', a: 6, e: '10 × 3 ÷ 5.' },
    { t: 'mcq', d: 2, q: 'Pour démontrer un parallélisme, on utilise :', o: ['le théorème de Thalès', 'sa réciproque', 'Pythagore', 'la trigonométrie'], a: 1, e: 'Rapports ⇒ parallélisme.' }
  ],
  m106: [
    { t: 'mcq', d: 1, q: '(x − 4)² = ', o: ['x² − 16', 'x² − 8x + 16', 'x² + 16', 'x² − 4x + 16'], a: 1, e: 'a² − 2ab + b².' },
    { t: 'mcq', d: 2, q: 'Solutions de (x − 1)(2x + 6) = 0 :', o: ['1 et 3', '1 et −3', '−1 et 3', '−1 et −3'], a: 1, e: '2x + 6 = 0 ⇒ x = −3.' },
    { t: 'mcq', d: 2, q: 'Factoriser 4x² − 25 :', o: ['(4x − 5)(4x + 5)', '(2x − 5)(2x + 5)', '(2x − 5)²', '4(x² − 25)'], a: 1, e: 'a² − b².' }
  ],
  m107: [
    { t: 'mcq', d: 1, q: 'sin B̂ = ', o: ['adjacent / hypoténuse', 'opposé / hypoténuse', 'opposé / adjacent', 'hypoténuse / opposé'], a: 1, e: 'SOH.' },
    { t: 'num', d: 2, q: 'sin x = 0,6 (x aigu). cos x = ?', a: 0.8, e: 'cos² x = 1 − 0,36.' },
    { t: 'num', d: 2, q: 'HB = 2 et HC = 8. AH = ?', a: 4, e: 'AH² = 16.' }
  ],
  m108: [
    { t: 'num', d: 1, q: 'f linéaire, f(5) = 15. Coefficient a ?', a: 3, e: '15 ÷ 5.' },
    { t: 'tf', d: 1, q: 'La représentation d’une fonction linéaire passe par l’origine.', a: true, e: 'f(0) = 0.' },
    { t: 'num', d: 2, q: 'f(x) = −2x. Antécédent de 8 ?', a: -4, e: '−2x = 8.' }
  ],
  m109: [
    { t: 'mcq', d: 1, q: 'AB→ = DC→ signifie que ABCD est :', o: ['un trapèze', 'un parallélogramme', 'un losange obligatoirement', 'un triangle'], a: 1, e: 'Caractérisation.' },
    { t: 'tf', d: 2, q: 'Une translation conserve les longueurs.', a: true, e: 'Isométrie.' }
  ]
});
})();
