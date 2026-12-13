/* 1ère secondaire — exercices des trimestres 2 et 3, devoirs */
TR.addEx('1', {
  lia1: [
    { t: 'num', d: 1, q: 'Combien de degrés de liberté possède un solide libre dans l’espace ?', a: 6, e: { fr: '3 translations + 3 rotations.', ar: '3 انسحابات و3 دورانات.' } },
    { t: 'match', d: 1, q: 'Associer chaque liaison à son mouvement :', pairs: [['Pivot', 'Rx seule'], ['Glissière', 'Tx seule'], ['Hélicoïdale', 'Rx et Tx liés'], ['Pivot glissant', 'Rx et Tx indépendants']], e: { fr: 'Pivot = rotation, glissière = translation, hélicoïdale = les deux liés.', ar: 'محورية دوران، انزلاقية انسحاب، حلزونية الاثنان مرتبطان.' } },
    { t: 'mcq', d: 1, q: 'La liaison entre un tiroir et le meuble est :', o: ['un pivot', 'une glissière', 'une rotule', 'un encastrement'], a: 1, e: { fr: 'Le tiroir ne fait qu’une translation.', ar: 'الدرج ينسحب فقط.' } },
    { t: 'mcq', d: 2, q: 'Combien de degrés de liberté a une rotule ?', o: ['1', '2', '3', '6'], a: 2, e: { fr: 'Trois rotations Rx, Ry, Rz.', ar: 'ثلاثة دورانات.' } },
    { t: 'tf', d: 2, q: 'Une liaison réalisée par soudure est démontable.', a: false, e: { fr: 'Il faut détruire la soudure pour séparer les pièces.', ar: 'اللحام غير قابل للتفكيك.' } },
    { t: 'fill', d: 2, q: 'Un groupe de pièces sans mouvement entre elles s’appelle une classe d’___ .', a: [['équivalence', 'equivalence']], e: { fr: 'Chaque classe d’équivalence est un cercle dans le graphe des liaisons.', ar: 'المجموعة المتكافئة.' } },
    { t: 'mcq', d: 2, q: 'Une liaison avec une rondelle Grower ou un ressort est :', o: ['rigide', 'élastique', 'directe', 'totale'], a: 1, e: { fr: 'L’élément déformable rend la liaison élastique.', ar: 'وجود نابض يجعل الرابطة مرنة.' } },
    { t: 'short', d: 3, q: 'Quelle différence entre liaison hélicoïdale et pivot glissant ?', kw: [['lies', 'liés', 'lie'], ['independ']], need: 2, model: 'Dans l’hélicoïdale, rotation et translation sont liées (on ne peut pas avancer sans tourner) ; dans le pivot glissant, elles sont indépendantes.', e: { fr: 'Les deux ont Rx et Tx, mais liés ou non.', ar: 'الحلزونية: الحركتان مرتبطتان. المحورية الانزلاقية: مستقلّتان.' } }
  ],
  comb1: [
    { t: 'num', d: 1, q: 'Combien de lignes a la table de vérité d’un système à 3 entrées ?', a: 8, e: { fr: '2³ = 8.', ar: '2³ = 8 أسطر.' } },
    { t: 'match', d: 1, q: 'Associer chaque fonction à son équation :', pairs: [['ET', 'S = a · b'], ['OU', 'S = a + b'], ['NON', 'S = a̅']], e: { fr: 'Équations de base.', ar: 'المعادلات الأساسية.' } },
    { t: 'table', d: 2, q: 'Compléter la table de la fonction ET :', head: ['a', 'b', 'S = a·b'], rows: [['0', '0', { a: ['0'] }], ['0', '1', { a: ['0'] }], ['1', '0', { a: ['0'] }], ['1', '1', { a: ['1'] }]], e: { fr: 'S = 1 seulement si a et b valent 1.', ar: 'المخرج 1 فقط إذا كان a وb يساويان 1.' } },
    { t: 'table', d: 2, q: 'Compléter la table de la fonction NOR :', head: ['a', 'b', 'S'], rows: [['0', '0', { a: ['1'] }], ['0', '1', { a: ['0'] }], ['1', '0', { a: ['0'] }], ['1', '1', { a: ['0'] }]], e: { fr: 'NOR = NON(OU) : S = 1 seulement si toutes les entrées valent 0.', ar: 'NOR عكس OU.' } },
    { t: 'mcq', d: 2, q: 'La fonction OU se réalise avec des contacts NO montés :', o: ['en série', 'en parallèle', 'en étoile', 'sans contact'], a: 1, e: { fr: 'Un seul contact fermé suffit : parallèle.', ar: 'OU بالتفرّع.' } },
    { t: 'mcq', d: 2, q: 'Une alarme sonne si la porte p OU la fenêtre f est ouverte, ET si l’alarme est activée m. Équation ?', o: ['A = p · f · m', 'A = (p + f) · m', 'A = p + f + m', 'A = p · f + m'], a: 1, e: { fr: '(p OU f) ET m.', ar: '(p أو f) و m.' } },
    { t: 'tf', d: 1, q: 'En logique, 1 + 1 = 1.', a: true, e: { fr: 'OU : au moins une entrée à 1 donne 1.', ar: 'في المنطق 1 + 1 = 1.' } },
    { t: 'tf', d: 2, q: 'Un système combinatoire garde en mémoire ses états précédents.', a: false, e: { fr: 'Ses sorties dépendent uniquement des entrées actuelles.', ar: 'لا ذاكرة له.' } }
  ],
  trans1: [
    { t: 'num', d: 1, q: 'Poulie motrice d₁ = 50 mm, poulie réceptrice d₂ = 200 mm. Rapport k ?', a: 0.25, e: { fr: 'k = d₁/d₂ = 50/200 = 0,25.', ar: 'k = 50/200 = 0,25' } },
    { t: 'num', d: 2, q: 'N₁ = 1200 tr/min, k = 0,25. Calculer N₂ (tr/min).', a: 300, unit: 'tr/min', e: { fr: 'N₂ = k × N₁ = 0,25 × 1200 = 300 tr/min.', ar: 'N₂ = 300' } },
    { t: 'num', d: 2, q: 'Vélo : plateau Z₁ = 48 dents, pignon Z₂ = 16 dents. Rapport k ?', a: 3, e: { fr: 'k = Z₁/Z₂ = 48/16 = 3 : multiplication de vitesse.', ar: 'k = 3: مضاعفة السرعة.' } },
    { t: 'match', d: 1, q: 'Associer chaque système à un exemple :', pairs: [['Poulies-courroie', 'machine à laver'], ['Pignons-chaîne', 'bicyclette'], ['Roues de friction', 'dynamo de vélo']], e: { fr: 'Exemples du cours.', ar: 'أمثلة الدرس.' } },
    { t: 'mcq', d: 1, q: 'Quel système inverse le sens de rotation ?', o: ['poulies-courroie droite', 'pignons-chaîne', 'roues de friction', 'aucun'], a: 2, e: { fr: 'Contact extérieur direct : sens inverse.', ar: 'عجلات الاحتكاك تعكس الاتجاه.' } },
    { t: 'mcq', d: 2, q: 'Pour un rapport exact sans glissement et une grande puissance, on choisit :', o: ['poulies-courroie', 'pignons-chaîne', 'roues de friction', 'courroie lisse'], a: 1, e: { fr: 'La chaîne ne glisse pas.', ar: 'السلسلة لا تنزلق.' } },
    { t: 'tf', d: 2, q: 'Si k < 1, la sortie tourne plus vite que l’entrée.', a: false, e: { fr: 'k < 1 : réduction de vitesse.', ar: 'k أصغر من 1 = تخفيض.' } },
    { t: 'fill', d: 2, q: 'La distance entre les axes des deux arbres s’appelle l’___ .', a: [['entraxe']], e: { fr: 'L’entraxe est grand pour une courroie, très petit pour les roues de friction.', ar: 'المسافة بين المحورين.' } }
  ],
  mat1: [
    { t: 'match', d: 1, q: 'Associer chaque matériau à sa famille :', pairs: [['Fonte', 'métaux ferreux'], ['Laiton', 'métaux non ferreux'], ['PVC', 'matières plastiques'], ['Fibre de carbone + résine', 'composites']], e: { fr: 'Familles du cours.', ar: 'عائلات المواد.' } },
    { t: 'mcq', d: 1, q: 'La propriété « reprendre sa forme après déformation » est :', o: ['la dureté', 'l’élasticité', 'la ductilité', 'la corrosion'], a: 1, e: { fr: 'Élasticité.', ar: 'المرونة.' } },
    { t: 'num', d: 2, q: 'Dans la désignation C45, quel est le pourcentage de carbone ?', a: 0.45, unit: '%', e: { fr: '45 = 0,45 % de carbone.', ar: 'C45 = 0,45% كربون.' } },
    { t: 'fill', d: 2, q: 'X5CrNi18-10 : acier inoxydable avec ___ % de chrome et ___ % de nickel.', a: [['18'], ['10']], e: { fr: '18 % Cr, 10 % Ni.', ar: '18% كروم و10% نيكل.' } },
    { t: 'tf', d: 1, q: 'L’acier inoxydable rouille facilement.', a: false, e: { fr: 'Il résiste à la corrosion.', ar: 'الفولاذ المقاوم لا يصدأ.' } },
    { t: 'mcq', d: 2, q: 'Pourquoi les casseroles sont-elles souvent en aluminium ?', o: ['isolant thermique', 'léger et bon conducteur thermique', 'fragile', 'magnétique'], a: 1, e: { fr: 'Léger, conduit la chaleur, ne rouille pas.', ar: 'خفيف وناقل للحرارة.' } },
    { t: 'short', d: 3, q: 'Citer les critères de choix d’un matériau.', kw: [['fonction', 'propriete'], ['procede', 'fabrication'], ['cout', 'prix'], ['environnement', 'recycl']], need: 3, model: 'La fonction (propriété utile), le procédé de fabrication, le coût et l’impact sur l’environnement.', e: { fr: 'Choix = fonction + procédé + coût + environnement.', ar: 'معايير الاختيار.' } }
  ],
  ener1: [
    { t: 'order', d: 1, q: 'Remettre dans l’ordre la chaîne d’énergie :', items: ['Alimenter', 'Distribuer', 'Convertir', 'Transmettre', 'Agir'], e: { fr: 'Ordre de la chaîne d’énergie.', ar: 'تغذية ← توزيع ← تحويل ← نقل ← فعل.' } },
    { t: 'match', d: 2, q: 'Associer chaque convertisseur à sa conversion :', pairs: [['Moteur électrique', 'électrique → mécanique'], ['Génératrice', 'mécanique → électrique'], ['Cellule photovoltaïque', 'lumineuse → électrique'], ['Résistance chauffante', 'électrique → thermique']], e: { fr: 'Convertisseurs du cours.', ar: 'المحوّلات.' } },
    { t: 'num', d: 2, q: 'Un moteur absorbe 400 W et fournit 300 W. Rendement (en %) ?', a: 75, unit: '%', e: { fr: 'η = 300/400 = 0,75 = 75 %.', ar: 'المردود 75%.' } },
    { t: 'num', d: 2, q: 'Même moteur : pertes en watts ?', a: 100, unit: 'W', e: { fr: 'Pertes = 400 − 300 = 100 W.', ar: 'الضياع 100 W.' } },
    { t: 'mcq', d: 1, q: 'Un panneau photovoltaïque produit un courant :', o: ['alternatif', 'continu', 'thermique', 'mécanique'], a: 1, e: { fr: 'Continu, transformé en alternatif par l’onduleur.', ar: 'تيار مستمرّ.' } },
    { t: 'mcq', d: 2, q: 'Dans une installation PV autonome, l’onduleur sert à :', o: ['stocker l’énergie', 'transformer le continu en alternatif', 'réguler la charge', 'capter la lumière'], a: 1, e: { fr: 'Onduleur : continu → alternatif 230 V.', ar: 'المموّج.' } },
    { t: 'tf', d: 1, q: 'Un rendement peut dépasser 100 %.', a: false, e: { fr: 'Toujours < 1 à cause des pertes.', ar: 'دائمًا أقلّ من 1.' } }
  ],
  real1: [
    { t: 'order', d: 2, q: 'Remettre dans l’ordre la réalisation d’une carte :', items: ['Schéma structurel', 'Typon (routage)', 'Fabrication du circuit imprimé', 'Perçage', 'Implantation et soudure', 'Contrôle et essais'], e: { fr: 'Schéma → typon → circuit → perçage → soudure → contrôle.', ar: 'مراحل البطاقة.' } },
    { t: 'match', d: 1, q: 'Associer chaque procédé à son principe :', pairs: [['Enlèvement de matière', 'on retire des copeaux'], ['Déformation', 'on change la forme sans enlever de matière'], ['Moulage', 'matière liquide dans un moule'], ['Fabrication additive', 'dépôt couche par couche']], e: { fr: 'Procédés de mise en forme.', ar: 'طرق التشكيل.' } },
    { t: 'mcq', d: 2, q: 'Pour produire 100 000 boîtiers plastiques identiques :', o: ['impression 3D', 'injection plastique', 'limage', 'découpe laser'], a: 1, e: { fr: 'Moule cher mais pièce très bon marché en grande série.', ar: 'الحقن للإنتاج الكبير.' } },
    { t: 'table', d: 2, q: 'Démontable ou non ?', head: ['Assemblage', 'Démontable (oui/non)'], rows: [['Boulonnage', { a: ['oui'] }], ['Rivetage', { a: ['non'] }], ['Collage', { a: ['non'] }], ['Clipsage', { a: ['oui'] }]], e: { fr: 'Vis et clips se démontent ; rivets, soudure, colle non.', ar: 'القابل وغير القابل للتفكيك.' } },
    { t: 'tf', d: 1, q: 'On soude les composants du plus haut au plus bas.', a: false, e: { fr: 'Du plus bas au plus haut.', ar: 'من الأقصر إلى الأطول.' } },
    { t: 'mcq', d: 2, q: 'La patte la plus longue d’une LED est :', o: ['la cathode', 'l’anode', 'la masse', 'indifférente'], a: 1, e: { fr: 'Patte longue = anode (+).', ar: 'الساق الطويلة = المصعد.' } },
    { t: 'short', d: 2, q: 'Citer deux règles de sécurité en atelier.', kw: [['lunettes'], ['etau', 'cheveux', 'support', 'ventil', 'gants']], need: 2, model: 'Porter des lunettes, serrer la pièce dans l’étau (cheveux attachés, fer à souder sur son support).', e: { fr: 'La sécurité d’abord.', ar: 'قواعد السلامة.' } }
  ]
});
TR.addExam('1', [
  {
    id: 's6', kind: 'c', tri: 2, dur: 50, title: 'Étau de serrage & portail automatique', lessons: ['lia1', 'comb1'],
    parts: [
      { h: 'Exercice 1 : liaisons de l’étau (10 points)', ctx: { fr: '<p>L’étau comprend un corps fixe, un mors mobile qui coulisse sur le corps, et une vis de manœuvre qui tourne dans le corps et fait avancer le mors.</p>', ar: 'الملزمة: جسم ثابت، فكّ متحرّك ينزلق على الجسم، وبرغي حركة.' },
        qs: [
          { t: 'mcq', pts: 2, q: 'Liaison corps / mors mobile :', o: ['pivot', 'glissière', 'rotule', 'encastrement'], a: 1, e: { fr: 'Le mors coulisse : glissière.', ar: 'انزلاقية.' } },
          { t: 'mcq', pts: 2, q: 'Liaison vis / mors mobile (filetage) :', o: ['hélicoïdale', 'pivot', 'appui plan', 'glissière'], a: 0, e: { fr: 'Rotation et translation liées.', ar: 'حلزونية.' } },
          { t: 'num', pts: 2, q: 'Nombre de degrés de liberté d’une liaison glissière :', a: 1, e: { fr: 'Une translation.', ar: 'درجة واحدة.' } },
          { t: 'fill', pts: 2, q: 'Dans le graphe des liaisons, chaque classe d’équivalence est représentée par un ___ .', a: [['cercle']], e: { fr: 'Cercles reliés par les liaisons.', ar: 'دائرة.' } },
          { t: 'tf', pts: 2, q: 'Un encastrement a 0 degré de liberté.', a: true, e: { fr: 'Aucun mouvement possible.', ar: 'لا حركة.' } }
        ] },
      { h: 'Exercice 2 : commande du portail (10 points)', ctx: { fr: '<p>Le moteur M du portail s’ouvre si on appuie sur la télécommande t OU sur le bouton b, ET si le capteur d’obstacle o n’est pas actionné (o = 0).</p>', ar: 'المحرّك يشتغل إذا ضغطنا على t أو b، وبشرط ألّا يكون اللاقط o مفعّلًا.' },
        qs: [
          { t: 'mcq', pts: 3, q: 'Équation du moteur :', o: ['M = (t + b) · o̅', 'M = t · b · o', 'M = t + b + o', 'M = (t · b) + o'], a: 0, e: { fr: '(t OU b) ET NON o.', ar: '(t أو b) و لا o.' } },
          { t: 'num', pts: 2, q: 'Nombre de lignes de la table de vérité :', a: 8, e: { fr: '3 entrées → 2³ = 8.', ar: '8 أسطر.' } },
          { t: 'table', pts: 3, q: 'Compléter (M) :', head: ['t', 'b', 'o', 'M'], rows: [['1', '0', '0', { a: ['1'] }], ['0', '1', '1', { a: ['0'] }], ['0', '0', '0', { a: ['0'] }]], e: { fr: 'M = 1 si (t ou b) et o = 0.', ar: 'حسب المعادلة.' } },
          { t: 'mcq', pts: 2, q: 'Le capteur o est réalisé par un contact :', o: ['NO', 'NF', 'en parallèle avec t', 'aucun'], a: 1, e: { fr: 'NON o → contact NF.', ar: 'NON ← قاطع NF.' } }
        ] }
    ]
  },
  {
    id: 's7', kind: 's', tri: 2, dur: 60, title: 'Perceuse à colonne : liaisons, logique et transmission', lessons: ['lia1', 'comb1', 'trans1'],
    parts: [
      { h: 'Exercice 1 : transmission par poulies-courroie (8 points)', ctx: { fr: '<p>Le moteur de la perceuse tourne à N₁ = 1400 tr/min avec une poulie d₁ = 70 mm. La broche porte une poulie d₂ = 140 mm.</p>', ar: 'محرّك 1400 دورة/دقيقة، بكرة 70 مم، بكرة المغزل 140 مم.' },
        qs: [
          { t: 'num', pts: 2, q: 'Rapport de transmission k :', a: 0.5, e: { fr: 'k = 70/140 = 0,5.', ar: 'k = 0,5' } },
          { t: 'num', pts: 2, q: 'Vitesse de la broche N₂ (tr/min) :', a: 700, unit: 'tr/min', e: { fr: 'N₂ = 0,5 × 1400 = 700 tr/min.', ar: 'N₂ = 700' } },
          { t: 'mcq', pts: 2, q: 'Avantage de la courroie en cas de blocage du foret :', o: ['elle glisse (sécurité)', 'elle casse le moteur', 'elle accélère', 'aucun'], a: 0, e: { fr: 'Le glissement protège.', ar: 'الانزلاق يحمي.' } },
          { t: 'tf', pts: 2, q: 'La broche tourne dans le même sens que le moteur.', a: true, e: { fr: 'Courroie droite : même sens.', ar: 'نفس الاتجاه.' } }
        ] },
      { h: 'Exercice 2 : liaisons et commande (12 points)', ctx: { fr: '<p>La broche tourne dans le bâti et descend pour percer. Le moteur ne démarre que si le carter est fermé (c = 1) ET si l’on appuie sur marche (m = 1).</p>', ar: 'المغزل يدور وينزل. المحرّك يشتغل إذا كان الغطاء مغلقًا وضُغط زرّ التشغيل.' },
        qs: [
          { t: 'mcq', pts: 3, q: 'Liaison broche / fourreau (tourne et coulisse, mouvements indépendants) :', o: ['pivot', 'pivot glissant', 'hélicoïdale', 'glissière'], a: 1, e: { fr: 'Rx et Tx indépendants.', ar: 'محورية انزلاقية.' } },
          { t: 'mcq', pts: 3, q: 'Équation du moteur :', o: ['M = c + m', 'M = c · m', 'M = c̅ · m', 'M = (c · m)̅'], a: 1, e: { fr: 'Deux conditions simultanées : ET.', ar: 'ET.' } },
          { t: 'mcq', pts: 3, q: 'Réalisation par contacts :', o: ['deux contacts NO en série', 'deux contacts NO en parallèle', 'deux contacts NF en parallèle', 'un seul contact'], a: 0, e: { fr: 'ET → série.', ar: 'ET على التوالي.' } },
          { t: 'tf', pts: 3, q: 'Ce système est combinatoire.', a: true, e: { fr: 'La sortie dépend seulement de l’état actuel de c et m.', ar: 'نعم، دون ذاكرة.' } }
        ] }
    ]
  },
  {
    id: 's8', kind: 'c', tri: 3, dur: 50, title: 'Lampe solaire de jardin', lessons: ['mat1', 'ener1'],
    parts: [
      { h: 'Exercice 1 : énergie (10 points)', ctx: { fr: '<p>Une lampe de jardin contient un petit panneau photovoltaïque, une batterie, et une LED qui s’allume la nuit.</p>', ar: 'مصباح حديقة: لوحة شمسية، بطارية، وLED.' },
        qs: [
          { t: 'match', pts: 4, q: 'Associer chaque élément à sa fonction dans la chaîne d’énergie :', pairs: [['Panneau PV', 'Convertir (lumière → électricité)'], ['Batterie', 'Alimenter (stocker)'], ['Capteur crépusculaire + interrupteur', 'Distribuer'], ['LED', 'Convertir (électricité → lumière)']], e: { fr: 'Chaque élément a sa fonction.', ar: 'وظيفة كل عنصر.' } },
          { t: 'num', pts: 3, q: 'Le panneau reçoit 2 W de lumière et fournit 0,4 W électrique. Rendement (%) :', a: 20, unit: '%', e: { fr: 'η = 0,4/2 = 0,2 = 20 %.', ar: '20%.' } },
          { t: 'mcq', pts: 3, q: 'Pourquoi une batterie est-elle nécessaire ?', o: ['pour stocker l’énergie du jour et l’utiliser la nuit', 'pour augmenter le rendement', 'pour transformer en alternatif', 'elle est inutile'], a: 0, e: { fr: 'Le soleil est absent la nuit.', ar: 'نخزّن النهار لليل.' } }
        ] },
      { h: 'Exercice 2 : matériaux (10 points)',
        qs: [
          { t: 'table', pts: 4, q: 'Choisir un matériau :', head: ['Pièce', 'Matériau'], rows: [['Boîtier extérieur', { a: ['plastique', 'abs', 'polypropylene', 'pp', 'pvc'] }], ['Fils', { a: ['cuivre'] }]], e: { fr: 'Boîtier isolant et résistant aux intempéries ; fils conducteurs.', ar: 'العلبة بلاستيك والأسلاك نحاس.' } },
          { t: 'mcq', pts: 3, q: 'Le piquet planté dans le sol est en acier inoxydable car :', o: ['il résiste à la corrosion', 'il est isolant', 'il est fragile', 'il est transparent'], a: 0, e: { fr: 'Exposé à l’humidité : inox.', ar: 'مقاوم للتآكل.' } },
          { t: 'tf', pts: 3, q: 'Les céramiques sont de bons conducteurs électriques.', a: false, e: { fr: 'Ce sont des isolants.', ar: 'الخزف عازل.' } }
        ] }
    ]
  },
  {
    id: 's9', kind: 's', tri: 3, dur: 60, title: 'Mini-éolienne pédagogique : énergie, matériaux et réalisation', lessons: ['mat1', 'ener1', 'real1'],
    parts: [
      { h: 'Exercice 1 : conversion d’énergie (8 points)', ctx: { fr: '<p>Une mini-éolienne : le vent fait tourner les pales, une génératrice produit de l’électricité qui charge une batterie 12 V.</p>', ar: 'مروحة هوائية صغيرة: الريح تدير الشفرات، والمولّد يشحن بطارية 12 V.' },
        qs: [
          { t: 'mcq', pts: 2, q: 'La génératrice convertit l’énergie :', o: ['électrique en mécanique', 'mécanique en électrique', 'lumineuse en électrique', 'thermique en électrique'], a: 1, e: { fr: 'Génératrice : mécanique → électrique.', ar: 'ميكانيكية ← كهربائية.' } },
          { t: 'num', pts: 3, q: 'Puissance mécanique reçue 50 W, électrique fournie 35 W. Rendement (%) :', a: 70, unit: '%', e: { fr: '35/50 = 0,7.', ar: '70%.' } },
          { t: 'num', pts: 3, q: 'Pertes (W) :', a: 15, unit: 'W', e: { fr: '50 − 35 = 15 W.', ar: '15 W.' } }
        ] },
      { h: 'Exercice 2 : réalisation (12 points)',
        qs: [
          { t: 'mcq', pts: 3, q: 'Pour fabriquer un seul prototype des pales en plastique :', o: ['impression 3D', 'injection plastique', 'forgeage', 'emboutissage'], a: 0, e: { fr: 'Une pièce unique : pas de moule coûteux.', ar: 'قطعة واحدة: طباعة 3D.' } },
          { t: 'order', pts: 3, q: 'Ordre de réalisation de la carte de charge :', items: ['Schéma', 'Typon', 'Circuit imprimé', 'Perçage', 'Soudure', 'Essais'], e: { fr: 'Démarche de réalisation.', ar: 'مراحل البطاقة.' } },
          { t: 'mcq', pts: 3, q: 'Le mât doit être démontable pour la maintenance. Assemblage :', o: ['soudage', 'boulonnage', 'collage', 'rivetage'], a: 1, e: { fr: 'Le boulonnage se démonte.', ar: 'البراغي قابلة للتفكيك.' } },
          { t: 'mcq', pts: 3, q: 'Matériau léger et résistant pour les pales :', o: ['fonte', 'composite fibre de verre', 'verre', 'plomb'], a: 1, e: { fr: 'Les composites sont légers et très résistants.', ar: 'المواد المركّبة.' } }
        ] }
    ]
  }
]);
