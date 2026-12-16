/* 1ère secondaire — Sciences de la vie et de la Terre */
(function () {
var tb = TR.tb, svg = TR.svg;
var INK = '#1d2433', BL = '#2450b8', OR = '#ea580c', GR = '#0f8f6f', RD = '#dc2626';
function L(o) { o.subj = 'svt'; o.lang = 'fr'; return o; }
TR.add('1', [
L({
  id: 's101', fr: 'Diversité du monde microbien', ar: 'تنوّع عالم الميكروبات',
  goals: ['Classer les micro-organismes : bactéries, virus, champignons microscopiques, protozoaires.', 'Comparer leurs tailles et leurs structures.', 'Citer des micro-organismes utiles et pathogènes.'],
  intro: 'Une seule cuillère de terre contient des milliards de micro-organismes. La plupart sont inoffensifs ou utiles ; certains provoquent des maladies.',
  concepts: [
    { h: 'Les grands groupes', fr: 'المجموعات الكبرى',
      body: tb(['Groupe', 'Taille', 'Structure', 'Exemples'], [['Bactéries', '≈ 1 à 10 µm', 'cellule sans noyau (procaryote)', 'bacille de Koch, lactobacilles du yaourt'], ['Virus', '≈ 20 à 300 nm', 'non cellulaire : matériel génétique + capside ; se multiplie seulement dans une cellule', 'grippe, VIH, rougeole'], ['Champignons microscopiques', '≈ 5 à 10 µm (levure)', 'cellule à noyau (eucaryote)', 'levure de boulanger, moisissures (Penicillium)'], ['Protozoaires', '≈ 10 à 300 µm', 'cellule à noyau, mobile', 'paramécie, amibe, plasmodium (paludisme)']]) +
        '<p>1 µm = 10⁻³ mm ; 1 nm = 10⁻³ µm. Les virus ne sont visibles qu’au microscope électronique.</p>',
      simple: 'الفيروس أصغر برشا من البكتيريا، وما يعيشش وحدو: يلزمو خليّة.',
      ex: { q: 'Pourquoi dit-on que le virus est un parasite obligatoire ?', steps: ['Il n’a pas de structure cellulaire ni de métabolisme propre.', 'Il ne peut se multiplier qu’à l’intérieur d’une cellule hôte.'] } },
    { h: 'Utiles ou pathogènes', fr: 'مفيدة أو ممرضة',
      body: tb(['Rôle', 'Exemples'], [['Alimentation', 'levure (pain), bactéries lactiques (yaourt, lben, fromage)'], ['Médecine', 'Penicillium produit la pénicilline (antibiotique)'], ['Environnement', 'décomposeurs du sol, épuration des eaux'], ['Pathogènes', 'tuberculose (bactérie), grippe (virus), mycoses (champignon), paludisme (protozoaire)']]),
      simple: 'برشا ميكروبات تعاونّا (الخبز، الياغورت، الدواء)، وشويّة منهم يمرّضو.',
      ex: { q: 'Quel micro-organisme fait lever la pâte à pain, et comment ?', steps: ['La levure (champignon microscopique).', 'Elle fermente les sucres et dégage du CO₂.', 'Le gaz fait gonfler la pâte.'] },
      memo: 'Virus ≪ bactérie ≪ protozoaire.',
      err: ['Croire que tous les microbes sont dangereux.'] }
  ],
  rules: ['Quatre groupes : bactéries, virus, champignons microscopiques, protozoaires.', 'Le virus n’est pas une cellule.', 'Beaucoup de micro-organismes sont utiles.'],
  summary: ['Classification.', 'Tailles et structures.', 'Rôles utiles.', 'Micro-organismes pathogènes.'],
  glossary: [['Micro-organisme', 'كائن مجهري', 'Être vivant invisible à l’œil nu.'], ['Pathogène', 'ممرض', 'Qui provoque une maladie.'], ['Procaryote', 'بدائي النواة', 'Cellule sans noyau.'], ['Antibiotique', 'مضاد حيوي', 'Substance qui détruit les bactéries.']]
}),
L({
  id: 's102', fr: 'Défense de l’organisme', ar: 'دفاع العضوية',
  goals: ['Décrire les barrières naturelles.', 'Expliquer la réaction inflammatoire et la phagocytose.', 'Distinguer réponse non spécifique et spécifique (anticorps, lymphocytes).', 'Comprendre le principe de la vaccination.'],
  intro: 'Une petite coupure rougit, gonfle, chauffe puis guérit. Notre organisme a réagi seul pour éliminer les microbes entrés par la plaie.',
  concepts: [
    { h: 'Barrières et réponse non spécifique', fr: 'الحواجز والاستجابة غير النوعية',
      body: '<p><b>Barrières naturelles :</b> peau, muqueuses, mucus, larmes et salive (lysozyme), acidité de l’estomac.</p><p>Si les microbes franchissent ces barrières, la <b>réaction inflammatoire</b> apparaît : rougeur, chaleur, gonflement, douleur. Les <b>phagocytes</b> (globules blancs) quittent les vaisseaux et réalisent la <b>phagocytose</b> : adhésion, ingestion, digestion du microbe.</p>',
      simple: 'الجلد هو الحيط الأوّل، والكريات البيضاء «تاكل» الميكروب اللي يدخل.',
      ex: { q: 'Énumérer les étapes de la phagocytose.', steps: ['Adhésion du phagocyte au microbe.', 'Ingestion (englobement).', 'Digestion du microbe.'] } },
    { h: 'Réponse spécifique et vaccination', fr: 'الاستجابة النوعية والتلقيح',
      body: '<p>La réponse <b>spécifique</b> est assurée par les <b>lymphocytes</b> : les lymphocytes B produisent des <b>anticorps</b> qui neutralisent un <b>antigène</b> précis ; les lymphocytes T détruisent les cellules infectées. Elle laisse une <b>mémoire immunitaire</b>.</p>' +
        tb(['', 'Vaccination', 'Sérothérapie'], [['Contenu', 'antigène atténué ou inactivé', 'anticorps déjà fabriqués'], ['Action', 'préventive, durable (mémoire)', 'curative, immédiate mais brève']]),
      simple: 'اللقاح يعلّم الجسم يعرف الميكروب قبل ما يجي.',
      ex: { q: 'Pourquoi une deuxième rencontre avec le même microbe provoque-t-elle une réponse plus rapide ?', steps: ['Lors du premier contact, des lymphocytes mémoire sont formés.', 'Ils reconnaissent rapidement l’antigène.', 'Les anticorps sont produits plus vite et en plus grande quantité.'] },
      memo: 'Vaccin : préventif. Sérum : curatif.',
      err: ['Croire que les antibiotiques agissent sur les virus.'] }
  ],
  rules: ['Barrières naturelles : peau et muqueuses.', 'Réaction inflammatoire et phagocytose : non spécifiques.', 'Anticorps et lymphocytes : spécifiques avec mémoire.', 'Vaccination préventive, sérothérapie curative.'],
  summary: ['Barrières naturelles.', 'Inflammation et phagocytose.', 'Anticorps et lymphocytes.', 'Vaccination et sérothérapie.'],
  glossary: [['Phagocytose', 'البلعمة', 'Ingestion d’un microbe par un globule blanc.'], ['Anticorps', 'جسم مضادّ', 'Protéine qui neutralise un antigène.'], ['Antigène', 'مستضدّ', 'Substance reconnue comme étrangère.'], ['Vaccin', 'لقاح', 'Antigène rendu inoffensif.']]
}),
L({
  id: 's103', fr: 'Nutrition minérale', ar: 'التغذية المعدنية',
  goals: ['Montrer les besoins de la plante en eau et en sels minéraux.', 'Décrire l’absorption racinaire.', 'Décrire le trajet de la sève brute et la transpiration.'],
  intro: 'Une plante cultivée sur du coton imbibé d’une solution nutritive pousse normalement : elle n’a pas besoin de « manger » le sol, seulement d’y puiser de l’eau et des sels minéraux.',
  concepts: [
    { h: 'Besoins et absorption', fr: 'الحاجيات والامتصاص',
      body: '<p>Les cultures hydroponiques montrent que la plante a besoin d’<b>eau</b> et d’<b>ions minéraux</b> : nitrates (N), phosphates (P), potassium (K), magnésium, etc. Un manque provoque des carences (feuilles jaunes, croissance faible).</p><p>L’absorption se fait au niveau de la <b>zone pilifère</b> de la racine : les <b>poils absorbants</b> augmentent considérablement la surface d’échange.</p>',
      simple: 'الجذر يشرب الماء والأملاح بالشعيرات الصغار متاعو.',
      ex: { q: 'Pourquoi arrache-t-on une plante avec une motte de terre pour la replanter ?', steps: ['Les poils absorbants sont très fragiles.', 'La motte les protège.', 'La plante continue d’absorber l’eau après la transplantation.'] } },
    { h: 'Sève brute et transpiration', fr: 'النسغ الخام والنتح',
      body: '<p>L’eau et les ions forment la <b>sève brute</b>, qui monte des racines vers les feuilles dans les <b>vaisseaux du bois (xylème)</b>. Les feuilles rejettent de la vapeur d’eau par les <b>stomates</b> : c’est la <b>transpiration</b>, moteur principal de la montée de la sève brute.</p>',
      simple: 'الورقة «تعرق» من الثغور، وهذا اللي يجبد الماء للفوق.',
      ex: { q: 'Une plante dont on enduit les feuilles de vaseline absorbe moins d’eau. Expliquer.', steps: ['La vaseline bouche les stomates.', 'La transpiration diminue.', 'La sève brute monte moins : l’absorption ralentit.'] },
      memo: 'Absorption (poils) → sève brute (xylème) → transpiration (stomates).' }
  ],
  rules: ['La plante absorbe eau et ions minéraux.', 'Absorption par les poils absorbants.', 'Sève brute dans le xylème.', 'Transpiration par les stomates.'],
  summary: ['Besoins minéraux.', 'Absorption racinaire.', 'Circulation de la sève brute.', 'Transpiration.'],
  glossary: [['Poil absorbant', 'وبرة ماصّة', 'Cellule de la racine qui absorbe.'], ['Sève brute', 'نسغ خام', 'Eau et ions minéraux.'], ['Stomate', 'ثغر', 'Pore de la feuille.'], ['Xylème', 'الخشب', 'Vaisseaux de la sève brute.']]
}),
L({
  id: 's104', fr: 'La nutrition carbonée', ar: 'التغذية الكربونية',
  goals: ['Mettre en évidence la photosynthèse.', 'Écrire le bilan de la photosynthèse.', 'Décrire la sève élaborée et le stockage.'],
  intro: 'Un arbre de plusieurs tonnes a fabriqué sa matière à partir du CO₂ de l’air et de l’eau, grâce à la lumière.',
  concepts: [
    { h: 'La photosynthèse', fr: 'التركيب الضوئي',
      body: '<p>À la lumière, les cellules chlorophylliennes (chloroplastes) absorbent le <b>CO₂</b>, rejettent de l’<b>O₂</b> et produisent de la matière organique (glucose puis <b>amidon</b>, révélé par l’<b>eau iodée</b> qui devient bleu-noir).</p><p style="text-align:center"><b>6CO₂ + 6H₂O → (lumière, chlorophylle) → C₆H₁₂O₆ + 6O₂</b></p>',
      simple: 'الورقة الخضراء تصنع السكّر من CO₂ والماء بالضوء، وتطلّع O₂.',
      ex: { q: 'Une feuille partiellement couverte de papier aluminium est testée à l’eau iodée. Résultat ?', steps: ['La partie éclairée devient bleu-noir : amidon présent.', 'La partie couverte reste jaune-orangé.', 'La lumière est nécessaire à la photosynthèse.'] },
      err: ['Croire que la plante prend sa matière organique dans le sol.'] },
    { h: 'Sève élaborée et respiration', fr: 'النسغ الكامل والتنفّس',
      body: '<p>Les sucres produits circulent dans la <b>sève élaborée</b> par les vaisseaux du <b>liber (phloème)</b> vers les organes en croissance et de réserve (tubercule de pomme de terre, graines, fruits).</p><p>Les plantes <b>respirent</b> aussi, jour et nuit (absorption d’O₂, rejet de CO₂). Le jour, la photosynthèse l’emporte.</p>',
      simple: 'النسغ الكامل يوزّع السكّر على النبتة الكل. والنبتة تتنفّس هي زادا.',
      ex: { q: 'Pourquoi le tubercule de pomme de terre contient-il de l’amidon alors qu’il est dans le sol ?', steps: ['L’amidon a été fabriqué dans les feuilles.', 'Les sucres ont été transportés par la sève élaborée.', 'Ils ont été mis en réserve sous forme d’amidon.'] },
      memo: 'Eau iodée + amidon = bleu-noir.' }
  ],
  rules: ['Photosynthèse : CO₂ + H₂O + lumière → matière organique + O₂.', 'Elle a lieu dans les chloroplastes.', 'La sève élaborée circule dans le phloème.', 'La plante respire en permanence.'],
  summary: ['Mise en évidence de la photosynthèse.', 'Bilan.', 'Sève élaborée.', 'Respiration végétale.'],
  glossary: [['Photosynthèse', 'تركيب ضوئي', 'Production de matière organique à la lumière.'], ['Chlorophylle', 'يخضور', 'Pigment vert.'], ['Sève élaborée', 'نسغ كامل', 'Eau + sucres.'], ['Phloème', 'اللحاء', 'Vaisseaux de la sève élaborée.']]
}),
L({
  id: 's105', fr: 'La multiplication végétative', ar: 'التكاثر الخضري',
  goals: ['Décrire les modes de multiplication végétative naturelle.', 'Décrire les techniques artificielles : bouturage, marcottage, greffage.', 'Citer les avantages et les limites.'],
  intro: 'Tous les oliviers d’une même variété (Chemlali, Chétoui) se ressemblent parce qu’on les multiplie par bouturage ou greffage, sans graines.',
  concepts: [
    { h: 'Multiplication naturelle', fr: 'التكاثر الطبيعي',
      body: '<p>La <b>multiplication végétative</b> produit de nouveaux individus à partir d’un organe végétatif (tige, racine, feuille), <b>sans fécondation</b>. Les descendants sont <b>identiques</b> à la plante mère (clone).</p>' + tb(['Organe', 'Exemple'], [['Stolon', 'fraisier'], ['Tubercule', 'pomme de terre'], ['Bulbe', 'oignon, ail'], ['Rejet', 'palmier dattier'], ['Rhizome', 'roseau, iris']]),
      simple: 'نبتة جديدة من بعض النبتة القديمة، من غير زهرة ولا بذرة، وتطلع نسخة منها.',
      ex: { q: 'Pourquoi les rejets d’un palmier Deglet Nour donnent-ils des dattes Deglet Nour ?', steps: ['Le rejet provient de la plante mère sans fécondation.', 'Il possède le même patrimoine génétique.', 'Il donne les mêmes fruits.'] } },
    { h: 'Techniques artificielles', fr: 'التقنيات الاصطناعية',
      body: tb(['Technique', 'Principe', 'Exemple'], [['Bouturage', 'planter un fragment de tige qui forme des racines', 'olivier, figuier, rosier'], ['Marcottage', 'enterrer une tige encore reliée à la plante mère jusqu’à l’enracinement', 'vigne'], ['Greffage', 'fixer un greffon (variété voulue) sur un porte-greffe (racines)', 'agrumes, amandier'], ['Culture in vitro', 'cultiver de petits fragments en milieu stérile', 'palmier, pomme de terre']]) +
        '<p><b>Avantages :</b> rapide, conserve les qualités de la variété. <b>Limite :</b> pas de diversité génétique, donc tous les plants sont sensibles aux mêmes maladies.</p>',
      simple: 'العقلة، الترقيد والتطعيم: طرق باش نحافظو على نفس النوع.',
      ex: { q: 'Quel est l’intérêt du greffage d’un oranger sur un porte-greffe de bigaradier ?', steps: ['Le greffon donne les fruits de la variété voulue.', 'Le porte-greffe apporte des racines résistantes.', 'On combine les qualités des deux.'] },
      memo: 'Multiplication végétative = clone de la plante mère.',
      err: ['Confondre multiplication végétative et reproduction sexuée.'] }
  ],
  rules: ['Multiplication végétative : sans fécondation.', 'Descendants identiques à la plante mère.', 'Techniques : bouturage, marcottage, greffage, culture in vitro.'],
  summary: ['Modes naturels.', 'Techniques artificielles.', 'Avantages et limites.'],
  glossary: [['Bouture', 'عقلة', 'Fragment planté.'], ['Greffon', 'الطعم', 'Partie greffée.'], ['Porte-greffe', 'حامل الطعم', 'Plante qui reçoit le greffon.'], ['Clone', 'نسيلة', 'Individus génétiquement identiques.']]
}),
L({
  id: 's106', fr: 'Étude d’un paysage local', ar: 'دراسة منظر محلّي',
  goals: ['Décrire les éléments d’un paysage.', 'Relier le relief aux roches et à l’érosion.', 'Utiliser une carte topographique et une coupe.'],
  intro: 'Un paysage n’est pas figé : les reliefs, les vallées et les plaines résultent de l’action de l’eau, du vent et de l’homme pendant des milliers d’années.',
  concepts: [
    { h: 'Éléments et relief', fr: 'العناصر والتضاريس',
      body: '<p>Un paysage comprend un <b>relief</b> (montagne, colline, plaine, vallée), des <b>roches</b>, une <b>végétation</b>, des cours d’eau et des aménagements humains. Les roches <b>dures</b> (calcaire, grès) forment souvent les reliefs ; les roches <b>tendres</b> (argile, marne) sont plus facilement érodées et forment les dépressions.</p><p>La <b>carte topographique</b> représente le relief par des <b>courbes de niveau</b> (points de même altitude). Des courbes rapprochées indiquent une pente forte. On en déduit une <b>coupe topographique</b>.</p>',
      simple: 'الصخور الصلبة تعمل الجبال، والرطبة تتآكل وتعمل الوديان.',
      ex: { q: 'Sur une carte, les courbes de niveau sont très serrées sur un versant. Qu’en déduire ?', steps: ['Les altitudes changent vite sur une petite distance.', 'La pente est forte.'] } },
    { h: 'L’érosion', fr: 'الانجراف',
      body: '<p>L’<b>érosion</b> comprend l’altération des roches, le <b>transport</b> des débris (eau, vent) et leur <b>dépôt</b> (sédimentation) dans les zones basses. En Tunisie, l’érosion hydrique menace les sols agricoles ; on la limite par les <b>banquettes</b>, le reboisement et les lacs collinaires.</p>',
      simple: 'الماء والريح يقصّو الصخر ويهزّوه ويحطّوه في بلاصة أخرى.',
      ex: { q: 'Pourquoi le reboisement protège-t-il les sols en pente ?', steps: ['Les racines retiennent le sol.', 'La végétation freine le ruissellement.', 'L’érosion diminue.'] },
      memo: 'Érosion = altération + transport + dépôt.' }
  ],
  rules: ['Relief lié à la dureté des roches.', 'Courbes de niveau : points de même altitude.', 'Courbes serrées : pente forte.', 'Érosion : altération, transport, dépôt.'],
  summary: ['Éléments d’un paysage.', 'Roches et relief.', 'Carte et coupe topographiques.', 'Érosion et protection des sols.'],
  glossary: [['Courbe de niveau', 'منحنى التسوية', 'Ligne de même altitude.'], ['Érosion', 'انجراف', 'Usure et transport des roches.'], ['Sédimentation', 'ترسّب', 'Dépôt des débris.']]
}),
L({
  id: 's107', fr: 'Exploitation d’une roche locale', ar: 'استغلال صخرة محلّية',
  goals: ['Identifier une roche locale par ses propriétés (calcaire, argile, gypse, phosphate).', 'Relier les propriétés aux utilisations.', 'Évaluer l’impact environnemental de l’exploitation.'],
  intro: 'La Tunisie exploite de nombreuses roches : phosphates de Gafsa, calcaire pour le ciment et la chaux, argile pour les briques et la poterie de Nabeul.',
  concepts: [
    { h: 'Identification et propriétés', fr: 'التعرّف والخاصّيات',
      body: tb(['Roche', 'Test / propriété', 'Utilisations'], [['Calcaire', 'fait effervescence avec l’acide chlorhydrique dilué (dégagement de CO₂)', 'ciment, chaux, pierre de construction'], ['Argile', 'plastique quand elle est humide, imperméable, durcit à la cuisson', 'poterie, briques, tuiles'], ['Gypse', 'tendre, rayé par l’ongle', 'plâtre'], ['Phosphate', 'roche sédimentaire riche en phosphore', 'engrais, acide phosphorique']]),
      simple: 'الكلس يفوّر مع الحمض، والطين يتشكّل كي يكون مبلول.',
      ex: { q: 'Comment distinguer un calcaire d’un grès ?', steps: ['On dépose une goutte d’acide chlorhydrique dilué.', 'Le calcaire fait effervescence.', 'Le grès (silice) ne réagit pas.'] } },
    { h: 'Exploitation et environnement', fr: 'الاستغلال والبيئة',
      body: '<p>L’exploitation (carrières, mines) fournit des emplois et des matières premières, mais elle peut causer : poussières, bruit, destruction du paysage, consommation d’eau et rejets (boues de lavage des phosphates). Il faut réhabiliter les carrières et traiter les rejets.</p>',
      simple: 'المقاطع تعطي خدمة وموادّ، أما يلزم نحمو البيئة.',
      ex: { q: 'Citer deux mesures pour réduire l’impact d’une carrière.', steps: ['Arroser les pistes pour limiter la poussière.', 'Réaménager le site (reboisement) après l’exploitation.'] },
      memo: 'Calcaire + acide → effervescence (CO₂).' }
  ],
  rules: ['Le calcaire fait effervescence à l’acide.', 'L’argile est plastique et imperméable.', 'Chaque roche est exploitée selon ses propriétés.', 'L’exploitation doit respecter l’environnement.'],
  summary: ['Roches locales.', 'Tests d’identification.', 'Utilisations.', 'Impact environnemental.'],
  glossary: [['Effervescence', 'فوران', 'Dégagement de bulles de gaz.'], ['Carrière', 'مقطع حجارة', 'Lieu d’extraction.'], ['Roche sédimentaire', 'صخرة رسوبية', 'Formée par dépôt.']]
})
]);
TR.addEx('1', {
  s101: [
    { t: 'mcq', d: 1, q: 'Le plus petit micro-organisme :', o: ['bactérie', 'virus', 'levure', 'paramécie'], a: 1, e: 'Quelques dizaines de nm.' },
    { t: 'match', d: 2, q: 'Associer :', pairs: [['Levure', 'pain'], ['Penicillium', 'antibiotique'], ['Plasmodium', 'paludisme']], e: 'Rôles des micro-organismes.' },
    { t: 'tf', d: 2, q: 'Le virus est une cellule sans noyau.', a: false, e: 'Il n’est pas cellulaire.' }
  ],
  s102: [
    { t: 'order', d: 2, q: 'Ordonner les étapes de la phagocytose :', items: ['Adhésion', 'Ingestion', 'Digestion'], e: 'Phagocytose.' },
    { t: 'mcq', d: 2, q: 'La vaccination est :', o: ['curative et immédiate', 'préventive et durable', 'un antibiotique', 'inutile'], a: 1, e: 'Mémoire immunitaire.' },
    { t: 'tf', d: 1, q: 'Les antibiotiques sont efficaces contre les virus.', a: false, e: 'Seulement contre les bactéries.' }
  ],
  s103: [
    { t: 'mcq', d: 1, q: 'L’absorption de l’eau se fait par :', o: ['les stomates', 'les poils absorbants', 'les fleurs', 'le phloème'], a: 1, e: 'Zone pilifère.' },
    { t: 'mcq', d: 2, q: 'La sève brute circule dans :', o: ['le xylème', 'le phloème', 'les stomates', 'les vaisseaux sanguins'], a: 0, e: 'Vaisseaux du bois.' }
  ],
  s104: [
    { t: 'mcq', d: 1, q: 'L’eau iodée devient bleu-noir en présence :', o: ['de glucose', 'd’amidon', 'de chlorophylle', 'd’eau'], a: 1, e: 'Test de l’amidon.' },
    { t: 'mcq', d: 2, q: 'Pendant la photosynthèse, la plante rejette :', o: ['CO₂', 'O₂', 'N₂', 'amidon'], a: 1, e: 'Bilan.' },
    { t: 'tf', d: 2, q: 'Les plantes respirent seulement la nuit.', a: false, e: 'Jour et nuit.' }
  ],
  s105: [
    { t: 'match', d: 1, q: 'Associer la plante à son organe de multiplication :', pairs: [['Fraisier', 'stolon'], ['Pomme de terre', 'tubercule'], ['Palmier dattier', 'rejet']], e: 'Multiplication naturelle.' },
    { t: 'mcq', d: 2, q: 'Les plants obtenus par bouturage sont :', o: ['tous différents', 'identiques à la plante mère', 'issus de graines', 'stériles'], a: 1, e: 'Clones.' }
  ],
  s106: [
    { t: 'mcq', d: 1, q: 'Des courbes de niveau serrées indiquent :', o: ['une plaine', 'une pente forte', 'une rivière', 'une forêt'], a: 1, e: 'Variation rapide d’altitude.' },
    { t: 'order', d: 2, q: 'Ordonner les étapes de l’érosion :', items: ['Altération', 'Transport', 'Dépôt'], e: 'Érosion.' }
  ],
  s107: [
    { t: 'mcq', d: 1, q: 'Roche qui fait effervescence à l’acide :', o: ['argile', 'calcaire', 'grès', 'granite'], a: 1, e: 'Dégagement de CO₂.' },
    { t: 'match', d: 2, q: 'Associer la roche à son utilisation :', pairs: [['Argile', 'poterie'], ['Gypse', 'plâtre'], ['Phosphate', 'engrais']], e: 'Utilisations.' }
  ]
});
})();
