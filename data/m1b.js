/* 1ère secondaire — Mathématiques (2) */
(function () {
var tb = TR.tb, svg = TR.svg;
var INK = '#1d2433', BL = '#2450b8', OR = '#ea580c', GR = '#0f8f6f';
TR.add('1', [
{
  id: 'm110', subj: 'math', lang: 'fr', fr: 'Équations et inéquations du premier degré à une inconnue', ar: 'المعادلات والمتراجحات من الدرجة الأولى بمجهول واحد',
  goals: ['Résoudre une équation ax + b = 0.', 'Résoudre une inéquation et représenter ses solutions.', 'Mettre un problème en équation.'],
  intro: 'Un taxi facture 0,5 D de prise en charge plus 0,6 D par km. Avec 5,3 D, combien de km peut-on parcourir ? On écrit 0,6x + 0,5 = 5,3.',
  concepts: [
    { h: 'Équations', fr: 'المعادلات',
      body: '<p>On transforme l’équation en équations équivalentes : ajouter ou retrancher un même nombre aux deux membres ; multiplier ou diviser par un même nombre <b>non nul</b>. Pour a ≠ 0, <b>ax + b = 0 ⇔ x = −b/a</b>.</p><p>Cas particuliers : 0x = 0 (tout réel est solution), 0x = c avec c ≠ 0 (aucune solution).</p>',
      simple: 'نعزلو x: اللي يزيد ينقص في الجيهة الأخرى، واللي يضرب يقسم.',
      ex: { q: 'Résoudre 0,6x + 0,5 = 5,3 (problème du taxi).', steps: ['0,6x = 4,8.', 'x = 8.', 'On peut parcourir 8 km.'] } },
    { h: 'Inéquations', fr: 'المتراجحات',
      body: '<p>Même méthode, mais <b>multiplier ou diviser par un nombre négatif change le sens</b> de l’inégalité. L’ensemble des solutions s’écrit sous forme d’intervalle et se représente sur une droite graduée.</p>',
      simple: 'كيف المعادلة، أما كي تقسم على سالب اقلب العلامة.',
      ex: { q: 'Résoudre 3 − 2x ≥ 7.', steps: ['−2x ≥ 4.', 'x ≤ −2 (division par −2 : on change le sens).', 'S = ]−∞ ; −2].'] },
      memo: 'Diviser par un négatif ⇒ changer le sens.',
      err: ['Oublier de changer le sens de l’inégalité.'] }
  ],
  rules: ['ax + b = 0 (a ≠ 0) ⇔ x = −b/a.', 'Multiplier ou diviser par un négatif change le sens de l’inégalité.', 'Solutions d’une inéquation : intervalle.'],
  summary: ['Équations du premier degré.', 'Cas particuliers.', 'Inéquations.', 'Mise en équation.'],
  glossary: [['Équation', 'معادلة', 'Égalité avec une inconnue.'], ['Inéquation', 'متراجحة', 'Inégalité avec une inconnue.'], ['Ensemble des solutions', 'مجموعة الحلول', 'Valeurs vérifiant la relation.']]
},
{
  id: 'm111', subj: 'math', lang: 'fr', fr: 'Somme de deux vecteurs – Vecteurs colinéaires', ar: 'مجموع شعاعين – الأشعة المرتبطة خطّيًا',
  goals: ['Construire la somme de deux vecteurs.', 'Utiliser la relation de Chasles.', 'Reconnaître deux vecteurs colinéaires.'],
  intro: 'Un bateau avance vers le nord et le courant le pousse vers l’est : son déplacement réel est la somme des deux vecteurs.',
  concepts: [
    { h: 'Somme et relation de Chasles', fr: 'المجموع وعلاقة شال',
      body: '<p><b>Relation de Chasles :</b> pour tous points A, B, C : <b>AB→ + BC→ = AC→</b>.</p><p><b>Règle du parallélogramme :</b> AB→ + AD→ = AC→ lorsque ABCD est un parallélogramme. Le vecteur <b>opposé</b> de AB→ est BA→ : AB→ + BA→ = 0→.</p>' +
        svg('0 0 260 160', '<path d="M30 130 L150 130 L230 40" fill="none" stroke="' + BL + '" stroke-width="2.5"/><line x1="30" y1="130" x2="230" y2="40" stroke="' + OR + '" stroke-width="2.5"/><g font-size="13" fill="' + INK + '"><text x="16" y="146">A</text><text x="146" y="148">B</text><text x="234" y="38">C</text></g>', 'AB→ + BC→ = AC→'),
      simple: 'تمشي من A لـ B ومن B لـ C، كأنّك مشيت من A لـ C مباشرة.',
      ex: { q: 'Simplifier AB→ + CA→ + BC→.', steps: ['On réordonne : CA→ + AB→ + BC→.', 'CA→ + AB→ = CB→.', 'CB→ + BC→ = 0→.'] } },
    { h: 'Produit par un réel et colinéarité', fr: 'الضرب في عدد والارتباط الخطّي',
      body: '<p>Le vecteur k·u→ a la même direction que u→, le même sens si k &gt; 0 (sens contraire si k &lt; 0), et une norme |k| fois celle de u→.</p><p>u→ et v→ sont <b>colinéaires</b> s’il existe un réel k tel que v→ = k·u→. <b>Applications :</b> AB→ et AC→ colinéaires ⇔ A, B, C alignés ; AB→ et CD→ colinéaires ⇔ (AB) // (CD).</p>',
      simple: 'زوز أشعّة مرتبطين خطّيًّا كي واحد يساوي الآخر مضروب في عدد: يعني متوازيين.',
      ex: { q: 'AB→ = 3·AC→. Que peut-on dire des points A, B, C ?', steps: ['AB→ et AC→ sont colinéaires.', 'Ils ont le point A en commun.', 'A, B et C sont alignés.'] },
      memo: 'AB→ + BC→ = AC→.',
      err: ['Écrire AB→ + CD→ = AD→ (Chasles exige le même point intermédiaire).'] }
  ],
  rules: ['Chasles : AB→ + BC→ = AC→.', 'Parallélogramme ABCD : AB→ + AD→ = AC→.', 'u→, v→ colinéaires ⇔ v→ = k·u→.', 'AB→, AC→ colinéaires ⇔ A, B, C alignés.'],
  summary: ['Somme de vecteurs.', 'Relation de Chasles.', 'Produit par un réel.', 'Colinéarité, alignement et parallélisme.'],
  glossary: [['Colinéaires', 'مرتبطان خطّيًّا', 'Même direction.'], ['Relation de Chasles', 'علاقة شال', 'AB→ + BC→ = AC→.'], ['Vecteur nul', 'الشعاع المنعدم', '0→.']]
},
{
  id: 'm112', subj: 'math', lang: 'fr', fr: 'Fonctions affines', ar: 'الدوال التآلفية',
  goals: ['Reconnaître une fonction affine f(x) = ax + b.', 'Déterminer a et b à partir de deux images.', 'Étudier le sens de variation et représenter f.'],
  intro: 'Un abonnement téléphonique coûte 10 D par mois plus 0,05 D par minute : f(x) = 0,05x + 10. C’est une fonction affine.',
  concepts: [
    { h: 'Définition et calcul de a et b', fr: 'التعريف وحساب a وb',
      body: '<p>Une fonction <b>affine</b> s’écrit <b>f(x) = ax + b</b>. Si b = 0 elle est linéaire ; si a = 0 elle est constante.</p><p>Si f(x₁) = y₁ et f(x₂) = y₂ (x₁ ≠ x₂) : <b>a = (y₂ − y₁) / (x₂ − x₁)</b>, puis b = y₁ − a·x₁.</p>',
      simple: 'a = الفرق في y ÷ الفرق في x، وb نلقاوه بتعويض نقطة.',
      ex: { q: 'f affine, f(1) = 5 et f(3) = 11. Déterminer f.', steps: ['a = (11 − 5) / (3 − 1) = 3.', 'b = 5 − 3 × 1 = 2.', 'f(x) = 3x + 2.'] } },
    { h: 'Variations et représentation', fr: 'التغيّرات والتمثيل',
      body: '<p>La représentation de f(x) = ax + b est une <b>droite</b> de <b>coefficient directeur a</b> et d’<b>ordonnée à l’origine b</b> (elle coupe l’axe des ordonnées en (0 ; b)).</p>' +
        tb(['Signe de a', 'Variation de f'], [['a &gt; 0', 'croissante'], ['a &lt; 0', 'décroissante'], ['a = 0', 'constante']]),
      simple: 'a موجب ⇐ تطلع، a سالب ⇐ تهبط، وb وين تقصّ محور الترتيبات.',
      ex: { q: 'Étudier le sens de variation de g(x) = −2x + 4 et trouver où elle coupe les axes.', steps: ['a = −2 &lt; 0 : g est décroissante.', 'Axe des ordonnées : (0 ; 4).', 'g(x) = 0 ⇔ x = 2 : axe des abscisses en (2 ; 0).'] },
      memo: 'a = Δy / Δx.',
      err: ['Confondre a (pente) et b (ordonnée à l’origine).'] }
  ],
  rules: ['f(x) = ax + b.', 'a = (y₂ − y₁)/(x₂ − x₁).', 'a &gt; 0 : croissante ; a &lt; 0 : décroissante.', 'La droite coupe l’axe des ordonnées en (0 ; b).'],
  summary: ['Fonctions affines, linéaires, constantes.', 'Calcul de a et b.', 'Sens de variation.', 'Représentation graphique.'],
  glossary: [['Fonction affine', 'دالة تآلفية', 'x ↦ ax + b.'], ['Ordonnée à l’origine', 'الترتيبة عند الأصل', 'Le nombre b.'], ['Croissante', 'تزايدية', 'Augmente avec x.']]
},
{
  id: 'm113', subj: 'math', lang: 'fr', fr: 'Système de deux équations à deux inconnues', ar: 'جملة معادلتين بمجهولين',
  goals: ['Résoudre un système par substitution.', 'Résoudre un système par combinaison.', 'Interpréter graphiquement la solution.'],
  intro: '3 cahiers et 2 stylos coûtent 4,2 D ; 1 cahier et 4 stylos coûtent 3,4 D. Quel est le prix de chaque article ? Deux inconnues, deux équations.',
  concepts: [
    { h: 'Méthodes de résolution', fr: 'طرق الحلّ',
      body: tb(['Méthode', 'Principe'], [['Substitution', 'On exprime une inconnue en fonction de l’autre dans une équation, puis on remplace dans l’autre.'], ['Combinaison', 'On multiplie les équations pour éliminer une inconnue en les additionnant ou soustrayant.']]) +
        '<p>On vérifie toujours la solution dans les deux équations.</p>',
      simple: 'نعوّضو ولا نجمعو المعادلتين باش يطير مجهول واحد.',
      ex: { q: 'Résoudre : 3x + 2y = 4,2 et x + 4y = 3,4.', steps: ['De la 2ᵉ : x = 3,4 − 4y.', '3(3,4 − 4y) + 2y = 4,2 ⇒ 10,2 − 10y = 4,2 ⇒ y = 0,6.', 'x = 3,4 − 2,4 = 1. Cahier : 1 D, stylo : 0,6 D.'] } },
    { h: 'Interprétation graphique', fr: 'التأويل البياني',
      body: '<p>Chaque équation ax + by = c (avec a, b non tous deux nuls) est représentée par une droite. La solution du système correspond au <b>point d’intersection</b> des deux droites : droites sécantes ⇒ une solution ; parallèles distinctes ⇒ aucune ; confondues ⇒ une infinité.</p>',
      simple: 'الحلّ هو نقطة تقاطع الخطّين.',
      ex: { q: 'Le système x + y = 2 et x + y = 5 a-t-il des solutions ?', steps: ['Les deux droites ont la même direction et sont distinctes.', 'Elles sont parallèles : aucune solution.'] },
      memo: 'Solution = point d’intersection.' }
  ],
  rules: ['Substitution ou combinaison.', 'Vérifier la solution dans les deux équations.', 'Droites sécantes : une solution ; parallèles : aucune ; confondues : infinité.'],
  summary: ['Méthode de substitution.', 'Méthode de combinaison.', 'Interprétation graphique.'],
  glossary: [['Système', 'جملة', 'Ensemble d’équations simultanées.'], ['Substitution', 'التعويض', 'Remplacer une inconnue.'], ['Combinaison', 'التأليف الخطّي', 'Additionner des équations multipliées.']]
},
{
  id: 'm114', subj: 'math', lang: 'fr', fr: 'Activités dans un repère', ar: 'أنشطة في معيّن',
  goals: ['Calculer les composantes d’un vecteur.', 'Calculer le milieu et la distance dans un repère orthonormé.', 'Utiliser la condition de colinéarité.'],
  intro: 'Dans un repère, chaque calcul géométrique devient un calcul sur les nombres : on peut démontrer un alignement par une simple soustraction.',
  concepts: [
    { h: 'Composantes, milieu et distance', fr: 'المركّبات والمنتصف والمسافة',
      body: '<p>A(x_A ; y_A), B(x_B ; y_B) :</p>' + tb(['Notion', 'Formule'], [['Composantes de AB→', '(x_B − x_A ; y_B − y_A)'], ['Milieu I de [AB]', '((x_A + x_B)/2 ; (y_A + y_B)/2)'], ['Distance AB (repère orthonormé)', '√((x_B − x_A)² + (y_B − y_A)²)']]),
      simple: 'الشعاع = إحداثيات النهاية ناقص البداية.',
      ex: { q: 'A(−1 ; 2) et B(3 ; 5). Calculer AB→, le milieu I et AB.', steps: ['AB→(4 ; 3).', 'I(1 ; 3,5).', 'AB = √(16 + 9) = 5.'] } },
    { h: 'Colinéarité', fr: 'الارتباط الخطّي',
      body: '<p>u→(x ; y) et v→(x′ ; y′) sont colinéaires <b>⇔ xy′ − x′y = 0</b>. On l’utilise pour démontrer un alignement ou un parallélisme.</p>',
      simple: 'نضربو بالتقاطع وننقصو: كي يعطي صفر، الشعاعين مرتبطين.',
      ex: { q: 'A(0 ; 1), B(2 ; 5), C(3 ; 7). Les points sont-ils alignés ?', steps: ['AB→(2 ; 4), AC→(3 ; 6).', '2 × 6 − 3 × 4 = 12 − 12 = 0.', 'Colinéaires : A, B, C alignés.'] },
      memo: 'xy′ − x′y = 0.',
      err: ['Calculer B − A dans le mauvais ordre (signe faux).'] }
  ],
  rules: ['AB→(x_B − x_A ; y_B − y_A).', 'Milieu : moyenne des coordonnées.', 'AB = √(Δx² + Δy²).', 'u→, v→ colinéaires ⇔ xy′ − x′y = 0.'],
  summary: ['Composantes d’un vecteur.', 'Milieu et distance.', 'Condition de colinéarité.'],
  glossary: [['Composantes', 'مركّبات', 'Coordonnées d’un vecteur.'], ['Repère orthonormé', 'معيّن متعامد ومتجانس', 'Axes perpendiculaires, même unité.'], ['Alignés', 'على استقامة', 'Sur une même droite.']]
},
{
  id: 'm115', subj: 'math', lang: 'fr', fr: 'Quart de tour', ar: 'ربع الدورة',
  goals: ['Construire l’image d’un point par un quart de tour.', 'Connaître les propriétés du quart de tour.', 'Utiliser un quart de tour pour démontrer.'],
  intro: 'Les aiguilles d’une horloge tournent d’un quart de tour en 15 minutes. Cette transformation est une rotation d’angle 90°.',
  concepts: [
    { h: 'Définition', fr: 'التعريف',
      body: '<p>Le <b>quart de tour direct</b> de centre O transforme un point M (≠ O) en M′ tel que <b>OM′ = OM</b> et <b>(OM→ ; OM′→) = 90°</b> dans le sens direct (contraire des aiguilles d’une montre). Le quart de tour <b>indirect</b> tourne dans le sens des aiguilles. Le centre O est sa propre image.</p>' +
        svg('0 0 220 200', '<circle cx="80" cy="130" r="4" fill="' + INK + '"/><line x1="80" y1="130" x2="180" y2="130" stroke="' + BL + '" stroke-width="2"/><line x1="80" y1="130" x2="80" y2="30" stroke="' + OR + '" stroke-width="2"/><path d="M110 130 A30 30 0 0 0 80 100" fill="none" stroke="' + INK + '"/><path d="M95 130 V115 H80" fill="none" stroke="' + INK + '"/><g font-size="13" fill="' + INK + '"><text x="64" y="148">O</text><text x="184" y="134">M</text><text x="86" y="28">M′</text></g>', 'Quart de tour direct de centre O'),
      simple: 'ندوّرو النقطة 90° حول O ونخلّيو نفس البعد.',
      ex: { q: 'Dans un repère orthonormé, image de M(3 ; 0) par le quart de tour direct de centre O ?', steps: ['OM′ = OM = 3.', 'On tourne de 90° dans le sens direct : M′ est sur l’axe des ordonnées positif.', 'M′(0 ; 3).'] } },
    { h: 'Propriétés', fr: 'الخاصّيات',
      body: '<p>Un quart de tour conserve les <b>distances</b>, les <b>angles</b>, l’<b>alignement</b> et le <b>parallélisme</b>. L’image d’une droite (D) est une droite (D′) <b>perpendiculaire</b> à (D). Exemple : le quart de tour de centre O, centre d’un carré ABCD, transforme A en B, B en C, etc.</p>',
      simple: 'الشكل يدور كيف ما هو، والخطّ يولّي عمودي على روحو القديم.',
      ex: { q: 'Pourquoi l’image d’un carré par un quart de tour est-elle un carré ?', steps: ['Les distances sont conservées : mêmes côtés.', 'Les angles sont conservés : angles droits.', 'L’image est donc un carré superposable.'] },
      memo: 'Image d’une droite ⊥ à la droite.',
      err: ['Confondre sens direct et sens indirect.'] }
  ],
  rules: ['Quart de tour de centre O : OM′ = OM et angle de 90°.', 'Conserve distances, angles, alignement, parallélisme.', 'L’image d’une droite lui est perpendiculaire.'],
  summary: ['Quart de tour direct et indirect.', 'Construction.', 'Propriétés.'],
  glossary: [['Quart de tour', 'ربع دورة', 'Rotation de 90°.'], ['Sens direct', 'الاتّجاه المباشر', 'Contraire des aiguilles d’une montre.'], ['Centre', 'مركز', 'Point fixe.']]
},
{
  id: 'm116', subj: 'math', lang: 'fr', fr: 'Exploitation de l’information', ar: 'استغلال المعلومات',
  goals: ['Organiser des données en tableau d’effectifs et de fréquences.', 'Calculer moyenne, médiane, mode et étendue.', 'Lire et construire des diagrammes.'],
  intro: 'Une enquête sur les notes d’une classe fournit une liste de nombres. Pour en tirer des conclusions, on les organise et on calcule des indicateurs.',
  concepts: [
    { h: 'Effectifs et fréquences', fr: 'التكرارات والتواترات',
      body: '<p>L’<b>effectif</b> d’une valeur est le nombre de fois où elle apparaît. La <b>fréquence</b> = effectif ÷ effectif total (souvent en %). Les <b>effectifs cumulés</b> servent à trouver la médiane. Diagrammes : en bâtons, circulaire (angle = fréquence × 360°), histogramme (classes).</p>',
      simple: 'التواتر = التكرار ÷ المجموع.',
      ex: { q: 'Sur 25 élèves, 5 ont la note 12. Fréquence en % et angle du secteur ?', steps: ['f = 5 ÷ 25 = 0,2 = 20 %.', 'Angle = 0,2 × 360° = 72°.'] } },
    { h: 'Indicateurs', fr: 'المؤشّرات',
      body: tb(['Indicateur', 'Définition'], [['Moyenne', 'Σ(valeur × effectif) ÷ effectif total'], ['Médiane', 'Partage la série ordonnée en deux groupes de même effectif'], ['Mode', 'Valeur de plus grand effectif'], ['Étendue', 'Plus grande valeur − plus petite valeur']]),
      simple: 'المعدّل ميزان، الموسّط الوسط، المنوال الأكثر تكرارًا.',
      ex: { q: 'Série : 7, 9, 10, 10, 14. Moyenne, médiane, mode ?', steps: ['Moyenne = 50 ÷ 5 = 10.', 'Médiane : 3ᵉ valeur = 10.', 'Mode = 10.'] },
      memo: 'Ordonner la série avant de chercher la médiane.',
      err: ['Calculer une moyenne simple en oubliant les effectifs.'] }
  ],
  rules: ['Fréquence = effectif ÷ effectif total.', 'Moyenne pondérée par les effectifs.', 'Médiane : série ordonnée.', 'Étendue = max − min.'],
  summary: ['Tableaux d’effectifs et de fréquences.', 'Diagrammes.', 'Moyenne, médiane, mode, étendue.'],
  glossary: [['Effectif', 'تكرار', 'Nombre d’apparitions.'], ['Fréquence', 'تواتر', 'Effectif / total.'], ['Médiane', 'موسّط', 'Valeur du milieu.'], ['Mode', 'منوال', 'Valeur la plus fréquente.']]
},
{
  id: 'm117', subj: 'math', lang: 'fr', fr: 'Sections planes d’un solide', ar: 'المقاطع المستوية لمجسّم',
  goals: ['Identifier la section d’un pavé, d’un cylindre, d’une pyramide, d’un cône et d’une sphère par un plan.', 'Calculer les dimensions d’une section.'],
  intro: 'Quand on coupe un concombre (cylindre) perpendiculairement à son axe, on obtient des disques ; en biais, des ellipses. La forme dépend du plan de coupe.',
  concepts: [
    { h: 'Nature des sections', fr: 'طبيعة المقاطع',
      body: tb(['Solide', 'Plan de coupe', 'Section'], [['Pavé droit', 'parallèle à une face', 'rectangle superposable à la face'], ['Pavé droit', 'parallèle à une arête', 'rectangle'], ['Cylindre', 'parallèle à la base', 'disque de même rayon'], ['Cylindre', 'parallèle à l’axe', 'rectangle'], ['Pyramide / cône', 'parallèle à la base', 'réduction de la base'], ['Sphère', 'quelconque', 'cercle (disque)']]),
      simple: 'كي نقصّو موازي للقاعدة، نلقاو نفس شكل القاعدة.',
      ex: { q: 'Quelle est la section d’un cube par un plan parallèle à une face ?', steps: ['Le plan est parallèle à une face carrée.', 'La section est un carré superposable à la face.'] } },
    { h: 'Calculs', fr: 'الحسابات',
      body: '<p><b>Pyramide ou cône :</b> la section parallèle à la base, à la hauteur h′ depuis le sommet (hauteur totale h), est une réduction de rapport <b>k = h′/h</b> ; son aire est multipliée par <b>k²</b>.</p><p><b>Sphère</b> de centre O et rayon R, plan à la distance d de O (d &lt; R) : la section est un cercle de rayon <b>r = √(R² − d²)</b>.</p>',
      simple: 'في الهرم الطول يتضرب في k والمساحة في k². في الكرة بيتاغور.',
      ex: { q: 'Sphère de rayon 5 cm coupée par un plan à 3 cm du centre. Rayon de la section ?', steps: ['r = √(R² − d²) = √(25 − 9).', 'r = 4 cm.'] },
      memo: 'Réduction k : longueurs × k, aires × k², volumes × k³.',
      err: ['Multiplier l’aire par k au lieu de k².'] }
  ],
  rules: ['Section parallèle à la base d’un cylindre : disque.', 'Section d’une sphère : cercle de rayon √(R² − d²).', 'Section d’une pyramide parallèle à la base : réduction de rapport k.'],
  summary: ['Sections du pavé et du cylindre.', 'Sections de la pyramide et du cône.', 'Sections de la sphère.'],
  glossary: [['Section plane', 'مقطع مستوٍ', 'Intersection d’un solide et d’un plan.'], ['Réduction', 'تصغير', 'Figure de rapport k &lt; 1.'], ['Pavé droit', 'متوازي المستطيلات', 'Solide à 6 faces rectangulaires.']]
}
]);
TR.addEx('1', {
  m110: [
    { t: 'num', d: 1, q: 'Résoudre 4x − 7 = 13.', a: 5, e: '4x = 20.' },
    { t: 'mcq', d: 2, q: 'Solutions de −5x &lt; 10 :', o: ['x &lt; −2', 'x &gt; −2', 'x &lt; 2', 'x &gt; 2'], a: 1, e: 'Division par −5 : changer le sens.' },
    { t: 'mcq', d: 2, q: 'L’équation 0x = 3 :', o: ['a pour solution 3', 'a pour solution 0', 'n’a pas de solution', 'a une infinité de solutions'], a: 2, e: '0 ≠ 3.' }
  ],
  m111: [
    { t: 'mcq', d: 1, q: 'AB→ + BC→ = ', o: ['AC→', 'CA→', 'BA→', '0→'], a: 0, e: 'Chasles.' },
    { t: 'tf', d: 2, q: 'Si AB→ = −2·AC→ alors A, B, C sont alignés.', a: true, e: 'Colinéaires avec un point commun.' },
    { t: 'mcq', d: 2, q: 'MA→ + AM→ = ', o: ['2·MA→', '0→', 'MM→ + AA→ uniquement si M = A', 'AM→'], a: 1, e: 'Vecteurs opposés.' }
  ],
  m112: [
    { t: 'fill', d: 2, q: 'f(0) = 2 et f(2) = 8. f(x) = ___x + ___', a: [['3'], ['2']], e: 'a = 6/2 = 3, b = 2.' },
    { t: 'mcq', d: 1, q: 'f(x) = −x + 5 est :', o: ['croissante', 'décroissante', 'constante', 'linéaire'], a: 1, e: 'a = −1 &lt; 0.' },
    { t: 'num', d: 1, q: 'f(x) = 2x − 6 s’annule pour x = ?', a: 3, e: '2x = 6.' }
  ],
  m113: [
    { t: 'fill', d: 2, q: 'Résoudre x + y = 10 et x − y = 4 : x = ___ ; y = ___', a: [['7'], ['3']], e: 'Addition : 2x = 14.' },
    { t: 'mcq', d: 2, q: 'Deux droites parallèles distinctes : le système a', o: ['une solution', 'aucune solution', 'deux solutions', 'une infinité'], a: 1, e: 'Pas d’intersection.' }
  ],
  m114: [
    { t: 'num', d: 1, q: 'A(1 ; 2), B(4 ; 6). AB = ?', a: 5, e: '√(9 + 16).' },
    { t: 'tf', d: 2, q: 'u→(2 ; 3) et v→(4 ; 6) sont colinéaires.', a: true, e: '2 × 6 − 4 × 3 = 0.' },
    { t: 'fill', d: 1, q: 'A(2 ; −1), B(6 ; 3). Milieu I(___ ; ___)', a: [['4'], ['1']], e: 'Moyennes.' }
  ],
  m115: [
    { t: 'mcq', d: 2, q: 'Image de M(0 ; 2) par le quart de tour direct de centre O :', o: ['(2 ; 0)', '(−2 ; 0)', '(0 ; −2)', '(2 ; 2)'], a: 1, e: 'On tourne de 90° vers la gauche.' },
    { t: 'tf', d: 1, q: 'Un quart de tour conserve les distances.', a: true, e: 'Rotation.' }
  ],
  m116: [
    { t: 'num', d: 1, q: '8 élèves sur 40 : fréquence en % ?', a: 20, e: '8 ÷ 40 = 0,2.' },
    { t: 'num', d: 2, q: 'Médiane de 3, 8, 5, 12, 6, 9, 10 ?', a: 8, e: 'Ordonnée : 3, 5, 6, 8, 9, 10, 12.' },
    { t: 'num', d: 1, q: 'Étendue de 4, 15, 9, 11 ?', a: 11, e: '15 − 4.' }
  ],
  m117: [
    { t: 'mcq', d: 1, q: 'Section d’une sphère par un plan :', o: ['carré', 'cercle', 'triangle', 'rectangle'], a: 1, e: 'Toujours un cercle.' },
    { t: 'num', d: 2, q: 'Sphère R = 10, plan à d = 6 du centre. Rayon de la section ?', a: 8, e: '√(100 − 36).' },
    { t: 'num', d: 2, q: 'Pyramide coupée à mi-hauteur (k = 1/2). L’aire de la section vaut combien de fois l’aire de la base ? (décimal)', a: 0.25, e: 'k² = 1/4.' }
  ]
});
})();
