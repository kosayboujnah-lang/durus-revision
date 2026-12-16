/* 1ère secondaire — Sciences physiques (1) : électricité, matière, solutions */
(function () {
var tb = TR.tb, svg = TR.svg;
var INK = '#1d2433', BL = '#2450b8', OR = '#ea580c', GR = '#0f8f6f';
function L(o) { o.subj = 'phys'; o.lang = 'fr'; return o; }
TR.add('1', [
L({
  id: 'p101', fr: 'Électrisation', ar: 'التكهرب',
  goals: ['Électriser un corps par frottement, contact ou influence.', 'Interpréter l’électrisation par le transfert d’électrons.', 'Distinguer conducteurs et isolants.'],
  intro: 'Une règle en plastique frottée attire des petits morceaux de papier : elle a été électrisée.',
  concepts: [
    { h: 'Deux types de charges', fr: 'نوعا الشحنات',
      body: '<p>Il existe deux types de charges électriques : <b>positive</b> et <b>négative</b>. Deux corps portant des charges de même signe se <b>repoussent</b> ; de signes contraires, ils s’<b>attirent</b>. La charge s’exprime en <b>coulomb (C)</b> ; la charge élémentaire vaut <b>e = 1,6 × 10⁻¹⁹ C</b>.</p>' +
        tb(['Mode', 'Description'], [['Frottement', 'des électrons passent d’un corps à l’autre'], ['Contact', 'un corps chargé partage sa charge avec un conducteur'], ['Influence', 'un corps chargé approché provoque une séparation des charges sans contact']]),
      simple: 'كي تدلك، إلكترونات تنتقل: اللي ربحهم سالب، اللي خسرهم موجب.',
      ex: { q: 'Un corps a gagné 5 × 10¹⁰ électrons. Quelle est sa charge ?', steps: ['q = −n × e.', 'q = −5 × 10¹⁰ × 1,6 × 10⁻¹⁹.', 'q = −8 × 10⁻⁹ C.'] },
      err: ['Croire que ce sont les charges positives qui se déplacent lors du frottement.'] },
    { h: 'Conducteurs et isolants', fr: 'النواقل والعوازل',
      body: '<p>Dans un <b>conducteur</b> (métaux), les charges se déplacent librement et se répartissent. Dans un <b>isolant</b> (plastique, verre, laine), elles restent localisées là où elles ont été créées. L’<b>électroscope</b> permet de détecter si un corps est chargé.</p>',
      simple: 'في المعدن الشحنات تجري، في البلاستيك تقعد في بلاصتها.',
      ex: { q: 'Pourquoi tient-on une tige métallique par un manche isolant pour l’électriser par frottement ?', steps: ['Le métal et le corps humain sont conducteurs.', 'Sans manche isolant, les charges s’écouleraient vers la Terre.', 'La tige ne resterait pas chargée.'] },
      memo: 'Même signe : répulsion ; signes contraires : attraction.' }
  ],
  rules: ['Deux types de charges : + et −.', 'q = ± n × e avec e = 1,6 × 10⁻¹⁹ C.', 'L’électrisation est un transfert d’électrons.'],
  summary: ['Charges et interactions.', 'Modes d’électrisation.', 'Conducteurs et isolants.'],
  glossary: [['Électron', 'إلكترون', 'Particule de charge −e.'], ['Coulomb', 'كولون', 'Unité de charge.'], ['Électroscope', 'كاشف كهربائي', 'Détecte les charges.']]
}),
L({
  id: 'p102', fr: 'Le circuit électrique', ar: 'الدارة الكهربائية',
  goals: ['Schématiser un circuit avec les symboles normalisés.', 'Distinguer circuit série et circuit en dérivation.', 'Repérer un court-circuit.'],
  intro: 'Une lampe ne brille que si elle fait partie d’une boucle fermée contenant un générateur.',
  concepts: [
    { h: 'Circuit et symboles', fr: 'الدارة والرموز',
      body: '<p>Un circuit électrique comporte au moins un <b>générateur</b> (pile, batterie) et des <b>récepteurs</b> (lampe, moteur, résistor) reliés par des fils de connexion. Le courant circule à l’extérieur du générateur de la <b>borne +</b> vers la <b>borne −</b> (sens conventionnel).</p>' +
        tb(['Montage', 'Caractéristique'], [['Série', 'une seule boucle ; si un dipôle est coupé, tout s’arrête'], ['Dérivation', 'plusieurs branches ; chaque branche fonctionne indépendamment']]),
      simple: 'تسلسل: ثنية وحدة. تفرّع: برشا ثنايا.',
      ex: { q: 'Dans une maison, pourquoi les lampes sont-elles en dérivation ?', steps: ['Chaque lampe doit pouvoir être allumée seule.', 'Une lampe grillée ne doit pas éteindre les autres.', 'Le montage en dérivation le permet.'] } },
    { h: 'Court-circuit', fr: 'الدارة القصيرة',
      body: '<p>Un <b>court-circuit</b> apparaît quand deux bornes d’un dipôle sont reliées par un fil sans résistance : le courant passe par le fil. Court-circuiter le <b>générateur</b> est dangereux (échauffement, incendie) ; on se protège avec un <b>fusible</b>.</p>',
      simple: 'سلك بين قطبي العمود ⇐ تيّار كبير وسخانة وخطر.',
      ex: { q: 'Un fil relie les bornes d’une lampe dans un circuit série avec une autre lampe. Que se passe-t-il ?', steps: ['La lampe court-circuitée s’éteint.', 'L’autre lampe brille davantage.'] },
      memo: 'Sens conventionnel : de + vers − à l’extérieur du générateur.' }
  ],
  rules: ['Un circuit fermé est nécessaire.', 'Série : une boucle ; dérivation : plusieurs.', 'Ne jamais court-circuiter un générateur.'],
  summary: ['Éléments et symboles.', 'Série et dérivation.', 'Sens du courant.', 'Court-circuit.'],
  glossary: [['Dipôle', 'ثنائي قطب', 'Composant à deux bornes.'], ['Court-circuit', 'دارة قصيرة', 'Liaison sans résistance.'], ['Fusible', 'منصهرة', 'Protection contre les surintensités.']]
}),
L({
  id: 'p103', fr: 'L’intensité du courant électrique', ar: 'شدّة التيّار الكهربائي',
  goals: ['Mesurer une intensité avec un ampèremètre.', 'Appliquer la loi d’unicité en série et la loi des nœuds.', 'Relier intensité et quantité d’électricité.'],
  intro: 'Le courant électrique est un déplacement de charges. L’intensité mesure le débit de ces charges.',
  concepts: [
    { h: 'Définition et mesure', fr: 'التعريف والقيس',
      body: '<p>L’intensité <b>I = Q / Δt</b> (Q en coulombs, Δt en secondes) s’exprime en <b>ampère (A)</b>. Elle se mesure avec un <b>ampèremètre branché en série</b> (entrée par la borne A ou mA, sortie par COM).</p>',
      simple: 'الشدّة = قدّاش من شحنة تتعدّى في الثانية.',
      ex: { q: 'Une charge de 36 C traverse un fil en 1 min. Calculer I.', steps: ['Δt = 60 s.', 'I = 36 ÷ 60.', 'I = 0,6 A.'] } },
    { h: 'Lois des intensités', fr: 'قوانين الشدّة',
      body: tb(['Montage', 'Loi'], [['Série', 'L’intensité est la même en tout point'], ['Dérivation', 'Loi des nœuds : Σ intensités entrantes = Σ intensités sortantes']]),
      simple: 'اللي يدخل للعقدة يساوي اللي يخرج.',
      ex: { q: 'I = 1,2 A arrive à un nœud ; une branche reçoit 0,7 A. L’autre ?', steps: ['I = I₁ + I₂.', 'I₂ = 1,2 − 0,7 = 0,5 A.'] },
      memo: 'Ampèremètre en série.',
      err: ['Brancher l’ampèremètre en dérivation (court-circuit).'] }
  ],
  rules: ['I = Q / Δt.', 'Ampèremètre en série.', 'Série : I identique partout.', 'Loi des nœuds.'],
  summary: ['Définition de l’intensité.', 'Mesure.', 'Loi d’unicité.', 'Loi des nœuds.'],
  glossary: [['Intensité', 'شدّة', 'Débit de charges.'], ['Ampèremètre', 'أمبيرمتر', 'Mesure l’intensité.'], ['Nœud', 'عقدة', 'Point de jonction de 3 fils ou plus.']]
}),
L({
  id: 'p104', fr: 'La tension électrique', ar: 'التوتّر الكهربائي',
  goals: ['Mesurer une tension avec un voltmètre.', 'Appliquer la loi d’additivité des tensions et la loi des mailles.', 'Utiliser l’oscilloscope pour une tension continue.'],
  intro: 'Une pile de 4,5 V ou la prise de 230 V : la tension électrique caractérise la « différence d’état électrique » entre deux points.',
  concepts: [
    { h: 'Mesure de la tension', fr: 'قيس التوتّر',
      body: '<p>La tension <b>U_AB = V_A − V_B</b> se mesure avec un <b>voltmètre branché en dérivation</b> entre A et B (borne V en A, COM en B). Unité : le <b>volt (V)</b>. U_BA = −U_AB. La tension aux bornes d’un fil est nulle.</p>',
      simple: 'الفولطمتر على التفرّع، بين طرفي العنصر.',
      ex: { q: 'Le voltmètre indique −3 V entre A et B. Que vaut U_BA ?', steps: ['U_BA = −U_AB.', 'U_BA = 3 V.'] } },
    { h: 'Lois des tensions', fr: 'قوانين التوتّر',
      body: tb(['Montage', 'Loi'], [['Série', 'Additivité : U = U₁ + U₂'], ['Dérivation', 'Même tension aux bornes de chaque branche'], ['Maille', 'La somme algébrique des tensions le long d’une maille fermée est nulle']]) +
        '<p>À l’oscilloscope, une tension continue donne une ligne horizontale ; U = (nombre de divisions) × (sensibilité verticale).</p>',
      simple: 'تسلسل: التوتّرات تتجمّع. تفرّع: نفس التوتّر.',
      ex: { q: 'Trace décalée de 2,5 divisions, sensibilité 2 V/div. U = ?', steps: ['U = 2,5 × 2.', 'U = 5 V.'] },
      memo: 'Voltmètre en dérivation.' }
  ],
  rules: ['U_AB = V_A − V_B.', 'Voltmètre en dérivation.', 'Série : additivité.', 'Dérivation : égalité des tensions.', 'Loi des mailles.'],
  summary: ['Définition et mesure.', 'Additivité.', 'Loi des mailles.', 'Oscilloscope.'],
  glossary: [['Tension', 'توتّر', 'Différence de potentiel.'], ['Voltmètre', 'فولطمتر', 'Mesure la tension.'], ['Maille', 'حلقة', 'Boucle fermée.']]
}),
L({
  id: 'p105', fr: 'Constitution de la matière', ar: 'تكوين المادّة',
  goals: ['Distinguer corps pur et mélange.', 'Distinguer mélange homogène et hétérogène.', 'Connaître des techniques de séparation.'],
  intro: 'L’eau de mer, l’air, le lait : ce sont des mélanges. L’eau distillée et le fer sont des corps purs.',
  concepts: [
    { h: 'Corps purs et mélanges', fr: 'الأجسام النقيّة والخلائط',
      body: '<p>Un <b>corps pur</b> est constitué d’une seule espèce chimique ; il a des constantes physiques fixes (température de fusion, d’ébullition, masse volumique). Un <b>mélange</b> contient plusieurs espèces.</p>' +
        tb(['Mélange', 'Aspect', 'Exemple'], [['Homogène', 'on ne distingue qu’une phase', 'eau salée, air'], ['Hétérogène', 'on distingue plusieurs phases', 'eau + huile, eau boueuse']]),
      simple: 'النقي فيه مادّة وحدة، الخليط فيه برشا.',
      ex: { q: 'Comment savoir si un liquide est de l’eau pure ?', steps: ['On mesure sa température d’ébullition sous pression normale.', 'L’eau pure bout à 100 °C (et se solidifie à 0 °C).', 'Une valeur différente indique un mélange.'] } },
    { h: 'Techniques de séparation', fr: 'تقنيات الفصل',
      body: tb(['Technique', 'Utilisation'], [['Décantation', 'séparer un solide ou un liquide non miscible plus dense'], ['Filtration', 'retenir les particules solides'], ['Distillation', 'séparer les constituants d’un mélange homogène liquide'], ['Évaporation', 'récupérer un solide dissous'], ['Chromatographie', 'séparer et identifier des colorants']]),
      simple: 'كل خليط عندو طريقة باش نفرّقوه.',
      ex: { q: 'Comment récupérer le sel de l’eau de mer ?', steps: ['On évapore l’eau (marais salants).', 'Le sel reste.'] },
      memo: 'Corps pur : constantes physiques fixes.' }
  ],
  rules: ['Corps pur : une seule espèce chimique.', 'Mélange homogène : une seule phase visible.', 'Distillation : séparation d’un mélange homogène.'],
  summary: ['Corps purs et mélanges.', 'Homogène et hétérogène.', 'Techniques de séparation.'],
  glossary: [['Corps pur', 'جسم نقيّ', 'Une seule espèce chimique.'], ['Phase', 'طور', 'Partie homogène d’un mélange.'], ['Distillation', 'تقطير', 'Séparation par ébullition.']]
}),
L({
  id: 'p106', fr: 'Structure de la matière (à l’échelle microscopique)', ar: 'بنية المادّة (على المستوى المجهري)',
  goals: ['Décrire l’atome : noyau (protons, neutrons) et électrons.', 'Utiliser la notation <sup>A</sup><sub>Z</sub>X.', 'Distinguer atome, molécule et ion.'],
  intro: 'Tout ce qui nous entoure est formé d’atomes : environ 10²² atomes dans un seul gramme de fer !',
  concepts: [
    { h: 'L’atome', fr: 'الذرّة',
      body: '<p>L’atome comporte un <b>noyau</b> formé de <b>Z protons</b> (charge +e) et de <b>N neutrons</b> (neutres), entouré de <b>Z électrons</b> (charge −e) : il est électriquement <b>neutre</b>. On note <b><sup>A</sup><sub>Z</sub>X</b> avec A = Z + N (nombre de nucléons). Presque toute la masse est dans le noyau ; le rayon de l’atome est environ 100 000 fois celui du noyau.</p>' +
        tb(['Atome', 'Z', 'A', 'N'], [['¹²₆C', '6', '12', '6'], ['¹⁶₈O', '8', '16', '8'], ['²³₁₁Na', '11', '23', '12']]),
      simple: 'Z = عدد البروتونات = عدد الإلكترونات. A = البروتونات + النوترونات.',
      ex: { q: 'L’atome ²⁷₁₃Al : nombre de protons, neutrons, électrons ?', steps: ['Z = 13 protons et 13 électrons.', 'N = A − Z = 27 − 13 = 14 neutrons.'] },
      err: ['Confondre A (nucléons) et Z (protons).'] },
    { h: 'Molécules et ions', fr: 'الجزيئات والشوارد',
      body: '<p>Une <b>molécule</b> est un assemblage d’atomes liés (H₂O, CO₂, O₂). Un <b>ion</b> est un atome ou groupe d’atomes ayant perdu (cation, ex. Na⁺) ou gagné (anion, ex. Cl⁻) un ou plusieurs électrons.</p>',
      simple: 'الشاردة = ذرّة ربحت ولا خسرت إلكترونات.',
      ex: { q: 'Combien d’électrons possède l’ion Mg²⁺ (Z = 12) ?', steps: ['L’atome a 12 électrons.', 'Mg²⁺ a perdu 2 électrons.', '10 électrons.'] },
      memo: 'A = Z + N.' }
  ],
  rules: ['Atome : Z protons, N neutrons, Z électrons.', 'A = Z + N.', 'Cation : électrons perdus ; anion : électrons gagnés.'],
  summary: ['Constitution de l’atome.', 'Notation symbolique.', 'Molécules et ions.'],
  glossary: [['Nucléon', 'نوية', 'Proton ou neutron.'], ['Numéro atomique Z', 'العدد الذرّي', 'Nombre de protons.'], ['Cation', 'شاردة موجبة', 'Ion positif.'], ['Anion', 'شاردة سالبة', 'Ion négatif.']]
}),
L({
  id: 'p107', fr: 'Structure de la matière (à l’échelle macroscopique)', ar: 'بنية المادّة (على المستوى العياني)',
  goals: ['Distinguer corps simple et corps composé.', 'Interpréter une décomposition (électrolyse de l’eau).', 'Connaître la notion d’élément chimique.'],
  intro: 'L’électrolyse de l’eau donne deux gaz : du dihydrogène et du dioxygène. L’eau n’est donc pas un corps simple.',
  concepts: [
    { h: 'Corps simples et composés', fr: 'الأجسام البسيطة والمركّبة',
      body: '<p>Un <b>corps simple</b> est formé d’un seul élément chimique (Fe, O₂, H₂, Cu). Un <b>corps composé</b> contient plusieurs éléments (H₂O, NaCl, CO₂) et peut être décomposé en corps simples.</p><p>L’<b>électrolyse de l’eau</b> : 2H₂O → 2H₂ + O₂ ; on recueille un volume de dihydrogène <b>double</b> de celui de dioxygène.</p>',
      simple: 'البسيط فيه عنصر واحد، المركّب فيه برشا عناصر وينجم يتفكّك.',
      ex: { q: 'Électrolyse : on recueille 30 mL de dihydrogène. Volume de dioxygène ?', steps: ['V(H₂) = 2 × V(O₂).', 'V(O₂) = 15 mL.'] } },
    { h: 'Élément chimique et tests', fr: 'العنصر الكيميائي والكشف',
      body: '<p>Un <b>élément chimique</b> est caractérisé par son numéro atomique Z ; il se conserve au cours des transformations. Tests : le dihydrogène produit une légère <b>détonation</b> à l’approche d’une flamme ; le dioxygène <b>ravive</b> une bûchette incandescente.</p>',
      simple: 'H₂ يعمل «بوم» صغير، O₂ يشعّل العود.',
      ex: { q: 'Comment identifier le gaz qui ravive une bûchette incandescente ?', steps: ['C’est la propriété caractéristique du dioxygène.', 'Le gaz est O₂.'] },
      memo: 'Électrolyse de l’eau : V(H₂) = 2 V(O₂).' }
  ],
  rules: ['Corps simple : un seul élément.', 'Corps composé : plusieurs éléments.', 'Les éléments se conservent.'],
  summary: ['Corps simples et composés.', 'Électrolyse de l’eau.', 'Élément chimique.', 'Tests de H₂ et O₂.'],
  glossary: [['Corps simple', 'جسم بسيط', 'Un seul élément.'], ['Corps composé', 'جسم مركّب', 'Plusieurs éléments.'], ['Électrolyse', 'تحليل كهربائي', 'Décomposition par le courant.']]
}),
L({
  id: 'p108', fr: 'États physiques de la matière', ar: 'الحالات الفيزيائية للمادّة',
  goals: ['Décrire les trois états à l’échelle macroscopique et microscopique.', 'Interpréter compressibilité et forme propre.'],
  intro: 'Glaçon, eau liquide, vapeur d’eau : la même substance peut exister sous trois états.',
  concepts: [
    { h: 'Modèle particulaire', fr: 'النموذج الدقائقي',
      body: tb(['État', 'Forme / volume', 'Particules'], [['Solide', 'forme propre, volume propre', 'ordonnées (ou non), très proches, vibrent sur place'], ['Liquide', 'pas de forme propre, volume propre', 'proches, désordonnées, glissent les unes sur les autres'], ['Gaz', 'ni forme ni volume propres', 'éloignées, désordonnées, très agitées']]) +
        '<p>Un gaz est <b>compressible</b> et <b>expansible</b> car il y a beaucoup d’espace entre les particules.</p>',
      simple: 'الصلب مرتّب وملصوق، السائل ملصوق ومخلّط، الغاز متفرّق ويجري.',
      ex: { q: 'Pourquoi peut-on comprimer l’air d’une seringue mais pas l’eau ?', steps: ['Dans un gaz, les particules sont éloignées.', 'La compression les rapproche.', 'Dans un liquide, elles sont déjà au contact.'] },
      memo: 'Agitation thermique : augmente avec la température.' }
  ],
  rules: ['Solide : forme et volume propres.', 'Liquide : volume propre seulement.', 'Gaz : compressible et expansible.'],
  summary: ['Trois états.', 'Modèle particulaire.', 'Compressibilité.'],
  glossary: [['Compressible', 'قابل للانضغاط', 'Volume réductible.'], ['Agitation thermique', 'التحرّك الحراري', 'Mouvement des particules.'], ['Particule', 'دقيقة', 'Constituant microscopique.']]
}),
L({
  id: 'p109', fr: 'Dilatation', ar: 'التمدّد',
  goals: ['Mettre en évidence la dilatation des solides, liquides et gaz.', 'Interpréter la dilatation à l’échelle microscopique.', 'Citer des applications et des précautions.'],
  intro: 'Les rails de chemin de fer sont posés avec de petits espaces entre eux. Pourquoi ? À cause de la dilatation en été.',
  concepts: [
    { h: 'Dilatation et contraction', fr: 'التمدّد والتقلّص',
      body: '<p>Quand on chauffe un corps, son <b>volume augmente</b> (dilatation) ; refroidi, il diminue (contraction). La <b>masse ne change pas</b>, donc la masse volumique diminue quand on chauffe. Les gaz se dilatent plus que les liquides, qui se dilatent plus que les solides.</p><p><b>Interprétation :</b> l’agitation des particules augmente, elles s’écartent davantage.</p>',
      simple: 'نسخّنو ⇐ يكبر الحجم، والكتلة ما تتبدّلش.',
      ex: { q: 'Pourquoi le liquide monte-t-il dans un thermomètre quand la température augmente ?', steps: ['Le liquide se dilate.', 'Il ne peut monter que dans le tube fin.', 'La graduation donne la température.'] } },
    { h: 'Applications', fr: 'تطبيقات',
      body: '<ul><li>Joints de dilatation des ponts et rails.</li><li>Thermomètres à liquide.</li><li>Bilame des thermostats (deux métaux qui se dilatent différemment).</li><li>Ne pas remplir complètement une bouteille fermée exposée au soleil.</li></ul><p>Cas particulier : l’eau se dilate en gelant (la glace flotte, les bouteilles au congélateur éclatent).</p>',
      simple: 'المهندسين يخلّيو فراغات صغار باش الحديد يتمدّد من غير ما يتكسّر.',
      ex: { q: 'Comment fonctionne un bilame ?', steps: ['Deux métaux soudés se dilatent différemment.', 'Le bilame se courbe en chauffant.', 'Il ouvre ou ferme un contact électrique.'] },
      memo: 'Chauffer : volume ↑, masse =, masse volumique ↓.' }
  ],
  rules: ['La dilatation augmente le volume sans changer la masse.', 'Gaz &gt; liquides &gt; solides.', 'L’eau se dilate en se solidifiant.'],
  summary: ['Dilatation et contraction.', 'Interprétation microscopique.', 'Applications et précautions.'],
  glossary: [['Dilatation', 'تمدّد', 'Augmentation de volume par chauffage.'], ['Contraction', 'تقلّص', 'Diminution de volume.'], ['Bilame', 'مزدوجة معدنية', 'Deux métaux soudés.']]
}),
L({
  id: 'p110', fr: 'Conductibilité thermique', ar: 'الناقلية الحرارية',
  goals: ['Distinguer bons et mauvais conducteurs thermiques.', 'Connaître les modes de transfert de chaleur.', 'Expliquer le rôle des isolants thermiques.'],
  intro: 'Une cuillère métallique dans un thé chaud devient vite brûlante ; une cuillère en bois, non.',
  concepts: [
    { h: 'Conducteurs et isolants thermiques', fr: 'النواقل والعوازل الحرارية',
      body: '<p>La chaleur passe spontanément du corps <b>chaud</b> vers le corps <b>froid</b>. Les <b>métaux</b> (cuivre, aluminium) sont de bons conducteurs thermiques ; le <b>bois</b>, le plastique, l’<b>air</b>, la laine, le polystyrène sont des isolants.</p>' +
        tb(['Mode de transfert', 'Exemple'], [['Conduction', 'à travers un solide (casserole)'], ['Convection', 'mouvement d’un fluide (eau qui chauffe, air chaud qui monte)'], ['Rayonnement', 'sans support matériel (soleil, radiateur)']]),
      simple: 'المعدن ينقل السخانة بالزربة، الخشب والهواء لا.',
      ex: { q: 'Pourquoi les doubles vitrages isolent-ils bien ?', steps: ['Une lame d’air est emprisonnée entre deux vitres.', 'L’air immobile est un mauvais conducteur.', 'Les pertes de chaleur diminuent.'] },
      memo: 'Chaleur : du chaud vers le froid.',
      err: ['Dire que le froid « passe » dans un corps.'] }
  ],
  rules: ['La chaleur va du chaud vers le froid.', 'Métaux : bons conducteurs.', 'Air, bois, laine : isolants.', 'Trois modes : conduction, convection, rayonnement.'],
  summary: ['Conductibilité thermique.', 'Modes de transfert.', 'Isolation.'],
  glossary: [['Conduction', 'توصيل', 'Transfert dans la matière.'], ['Convection', 'حمل', 'Transfert par mouvement d’un fluide.'], ['Rayonnement', 'إشعاع', 'Transfert sans matière.']]
}),
L({
  id: 'p111', fr: 'Masse, masse volumique, densité', ar: 'الكتلة والكتلة الحجمية والكثافة',
  goals: ['Mesurer une masse et un volume.', 'Calculer une masse volumique et une densité.', 'Prévoir la flottaison.'],
  intro: 'Un litre d’huile pèse moins qu’un litre d’eau : leurs masses volumiques sont différentes.',
  concepts: [
    { h: 'Masse volumique et densité', fr: 'الكتلة الحجمية والكثافة',
      body: '<p><b>ρ = m / V</b> (kg/m³, g/cm³ ou g/L). 1 g/cm³ = 1000 kg/m³ = 1 kg/L. La <b>densité</b> d’un solide ou liquide par rapport à l’eau : <b>d = ρ / ρ_eau</b> (sans unité). Pour un gaz : d = ρ_gaz / ρ_air.</p>' +
        tb(['Corps', 'ρ (g/cm³)', 'd'], [['Eau', '1', '1'], ['Huile', '0,92', '0,92'], ['Aluminium', '2,7', '2,7'], ['Fer', '7,8', '7,8']]),
      simple: 'الكثافة = قدّاش المادّة أثقل من الماء.',
      ex: { q: 'Un objet de 156 g a un volume de 20 cm³. ρ et d ?', steps: ['ρ = 156 ÷ 20 = 7,8 g/cm³.', 'd = 7,8.', 'C’est probablement du fer.'] } },
    { h: 'Flottaison', fr: 'الطفو',
      body: '<p>Un solide plein <b>flotte</b> dans un liquide si sa densité est inférieure à celle du liquide ; il <b>coule</b> sinon. Un gaz de densité &lt; 1 monte dans l’air (hélium), un gaz de densité &gt; 1 s’accumule près du sol (butane, CO₂).</p>',
      simple: 'كثافة أقلّ ⇐ يعوم.',
      ex: { q: 'Le butane a une densité 2 par rapport à l’air. Où s’accumule-t-il en cas de fuite ?', steps: ['d &gt; 1 : plus dense que l’air.', 'Il s’accumule près du sol.', 'D’où le danger dans les endroits bas et mal aérés.'] },
      memo: 'ρ = m/V ; d = ρ/ρ_eau.',
      err: ['Donner une unité à la densité.'] }
  ],
  rules: ['ρ = m / V.', 'd = ρ / ρ_eau (solides, liquides).', 'd = ρ / ρ_air (gaz).', 'Flottaison si d_objet &lt; d_liquide.'],
  summary: ['Masse et volume.', 'Masse volumique.', 'Densité.', 'Flottaison.'],
  glossary: [['Masse volumique', 'كتلة حجمية', 'Masse par unité de volume.'], ['Densité', 'كثافة', 'Rapport sans unité.'], ['Éprouvette graduée', 'مخبار مدرّج', 'Mesure de volumes.']]
}),
L({
  id: 'p112', fr: 'Changements d’états des corps purs', ar: 'تغيّرات حالة الأجسام النقيّة',
  goals: ['Nommer les changements d’état.', 'Interpréter le palier de température d’un corps pur.', 'Savoir que la masse se conserve.'],
  intro: 'Pendant que la glace fond, la température du mélange eau-glace reste à 0 °C. C’est la signature d’un corps pur.',
  concepts: [
    { h: 'Les changements d’état', fr: 'تغيّرات الحالة',
      body: tb(['Passage', 'Nom'], [['Solide → liquide', 'fusion'], ['Liquide → solide', 'solidification'], ['Liquide → gaz', 'vaporisation (ébullition ou évaporation)'], ['Gaz → liquide', 'liquéfaction (condensation)'], ['Solide → gaz', 'sublimation'], ['Gaz → solide', 'condensation solide']]) +
        '<p>Pour un <b>corps pur</b>, la température reste <b>constante</b> pendant le changement d’état (palier). Pour un mélange, elle varie. La <b>masse se conserve</b>, le volume change.</p>',
      simple: 'الجسم النقي يقعد على نفس الحرارة وقت ما يذوب ولا يغلي.',
      ex: { q: 'Une courbe de chauffage présente un palier à 80 °C. Que peut-on conclure ?', steps: ['Un palier indique un changement d’état d’un corps pur.', 'Sa température de changement d’état est 80 °C.'] },
      memo: 'Palier ⇒ corps pur.',
      err: ['Croire que la masse diminue quand la glace fond.'] }
  ],
  rules: ['Fusion, solidification, vaporisation, liquéfaction, sublimation.', 'Corps pur : palier de température.', 'La masse se conserve.'],
  summary: ['Noms des changements d’état.', 'Courbes et paliers.', 'Conservation de la masse.'],
  glossary: [['Fusion', 'انصهار', 'Solide → liquide.'], ['Vaporisation', 'تبخّر', 'Liquide → gaz.'], ['Liquéfaction', 'إسالة', 'Gaz → liquide.'], ['Palier', 'مرحلة ثبات', 'Température constante.']]
}),
L({
  id: 'p113', fr: 'Dissolution et concentrations', ar: 'الذوبان والتراكيز',
  goals: ['Définir soluté, solvant et solution.', 'Calculer une concentration massique.', 'Connaître la concentration molaire.'],
  intro: 'Le sérum physiologique contient 9 g de sel par litre. Cette information est une concentration massique.',
  concepts: [
    { h: 'Solution et concentration massique', fr: 'المحلول والتركيز الكتلي',
      body: '<p>Une <b>solution</b> = un <b>soluté</b> dissous dans un <b>solvant</b> (aqueuse si le solvant est l’eau). <b>Concentration massique : C_m = m / V</b> (g/L), V étant le volume de la <b>solution</b>.</p><p>La masse se conserve : m(solution) = m(solvant) + m(soluté).</p>',
      simple: 'التركيز = غرامات المذاب في كل لتر من المحلول.',
      ex: { q: 'On dissout 4,5 g de sel pour obtenir 500 mL de solution. C_m ?', steps: ['V = 0,5 L.', 'C_m = 4,5 ÷ 0,5.', 'C_m = 9 g/L.'] } },
    { h: 'Concentration molaire', fr: 'التركيز المولي',
      body: '<p>La quantité de matière n (mol) = m / M (M masse molaire en g/mol). <b>Concentration molaire : C = n / V</b> (mol/L). Relation : <b>C_m = C × M</b>.</p>',
      simple: 'المول «باكو» فيه عدد كبير برشا من الجزيئات.',
      ex: { q: 'Solution de glucose à C_m = 18 g/L ; M = 180 g/mol. C ?', steps: ['C = C_m / M.', 'C = 18 ÷ 180.', 'C = 0,1 mol/L.'] },
      memo: 'C_m = m/V ; C = n/V ; C_m = C × M.',
      err: ['Diviser par le volume de solvant au lieu du volume de solution.'] }
  ],
  rules: ['Solution = soluté + solvant.', 'C_m = m / V.', 'n = m / M.', 'C = n / V et C_m = C × M.'],
  summary: ['Dissolution.', 'Concentration massique.', 'Quantité de matière.', 'Concentration molaire.'],
  glossary: [['Soluté', 'مذاب', 'Espèce dissoute.'], ['Solvant', 'مذيب', 'Liquide qui dissout.'], ['Mole', 'مول', 'Unité de quantité de matière.']]
}),
L({
  id: 'p114', fr: 'Préparation d’une solution', ar: 'تحضير محلول',
  goals: ['Préparer une solution par dissolution.', 'Préparer une solution par dilution.', 'Utiliser la conservation de la quantité de soluté.'],
  intro: 'Au laboratoire comme à la pharmacie, on doit préparer des solutions de concentration précise avec une verrerie adaptée.',
  concepts: [
    { h: 'Par dissolution', fr: 'بالإذابة',
      body: '<ol><li>Calculer la masse : m = C_m × V.</li><li>Peser le soluté (balance, coupelle).</li><li>L’introduire dans une <b>fiole jaugée</b> avec un entonnoir, rincer.</li><li>Remplir à moitié d’eau, agiter pour dissoudre.</li><li>Compléter jusqu’au <b>trait de jauge</b>, boucher et homogénéiser.</li></ol>',
      simple: 'نحسبو الكتلة، نوزنو، نحطّو في الحوجلة ونكمّلو بالماء حتى الخطّ.',
      ex: { q: 'Quelle masse de sulfate de cuivre pour 250 mL à 20 g/L ?', steps: ['m = C_m × V = 20 × 0,25.', 'm = 5 g.'] } },
    { h: 'Par dilution', fr: 'بالتخفيف',
      body: '<p>On prélève un volume V₀ de solution mère (C₀) à la <b>pipette jaugée</b>, on le verse dans une fiole jaugée de volume V₁ et on complète avec de l’eau. La quantité de soluté se conserve : <b>C₀ × V₀ = C₁ × V₁</b>. Le facteur de dilution est F = C₀ / C₁ = V₁ / V₀.</p>',
      simple: 'في التخفيف كمّية المذاب تقعد كيف ما هي: C₀V₀ = C₁V₁.',
      ex: { q: 'Préparer 100 mL à 0,02 mol/L à partir d’une solution à 0,1 mol/L. V₀ ?', steps: ['V₀ = C₁V₁ / C₀ = 0,02 × 100 ÷ 0,1.', 'V₀ = 20 mL.', 'Pipette jaugée de 20 mL, fiole de 100 mL.'] },
      memo: 'C₀V₀ = C₁V₁.' }
  ],
  rules: ['Dissolution : m = C_m × V.', 'Dilution : C₀V₀ = C₁V₁.', 'Fiole jaugée pour le volume final, pipette jaugée pour le prélèvement.'],
  summary: ['Protocole de dissolution.', 'Protocole de dilution.', 'Verrerie de précision.'],
  glossary: [['Fiole jaugée', 'حوجلة معيارية', 'Volume précis.'], ['Pipette jaugée', 'ماصّة معيارية', 'Prélèvement précis.'], ['Solution mère', 'المحلول الأم', 'Solution de départ.']]
})
]);
TR.addEx('1', {
  p101: [
    { t: 'mcq', d: 1, q: 'Deux corps chargés négativement :', o: ['s’attirent', 'se repoussent', 'n’interagissent pas', 'se neutralisent'], a: 1, e: 'Même signe.' },
    { t: 'mcq', d: 2, q: 'Un corps qui perd des électrons devient :', o: ['négatif', 'positif', 'neutre', 'isolant'], a: 1, e: 'Défaut d’électrons.' }
  ],
  p102: [
    { t: 'tf', d: 1, q: 'Dans un montage en dérivation, une lampe grillée éteint toutes les autres.', a: false, e: 'Les branches sont indépendantes.' },
    { t: 'mcq', d: 2, q: 'Relier les bornes d’un générateur par un fil :', o: ['est sans danger', 'est un court-circuit dangereux', 'augmente la tension', 'allume les lampes'], a: 1, e: 'Échauffement.' }
  ],
  p103: [
    { t: 'num', d: 2, q: 'Q = 120 C en 2 min. I (A) ?', a: 1, e: '120 ÷ 120 s.' },
    { t: 'num', d: 1, q: 'Nœud : 2 A entrent, une branche reçoit 0,8 A. L’autre (A) ?', a: 1.2, e: 'Loi des nœuds.' }
  ],
  p104: [
    { t: 'num', d: 2, q: 'Série : U générateur = 12 V, U₁ = 7,5 V. U₂ (V) ?', a: 4.5, e: 'Additivité.' },
    { t: 'mcq', d: 1, q: 'Le voltmètre se branche :', o: ['en série', 'en dérivation', 'à la place du générateur', 'au milieu d’un fil'], a: 1, e: 'Entre les bornes.' }
  ],
  p105: [
    { t: 'mcq', d: 1, q: 'L’eau salée est :', o: ['un corps pur', 'un mélange homogène', 'un mélange hétérogène', 'un corps simple'], a: 1, e: 'Une seule phase.' },
    { t: 'mcq', d: 2, q: 'Pour séparer l’eau et l’alcool d’un mélange :', o: ['filtration', 'décantation', 'distillation', 'aimantation'], a: 2, e: 'Températures d’ébullition différentes.' }
  ],
  p106: [
    { t: 'fill', d: 2, q: '⁵⁶₂₆Fe : ___ protons et ___ neutrons.', a: [['26'], ['30']], e: 'N = 56 − 26.' },
    { t: 'num', d: 2, q: 'Nombre d’électrons de Cl⁻ (Z = 17) ?', a: 18, e: 'Un électron gagné.' }
  ],
  p107: [
    { t: 'mcq', d: 1, q: 'H₂O est :', o: ['un corps simple', 'un corps composé', 'un élément', 'un mélange'], a: 1, e: 'Deux éléments.' },
    { t: 'num', d: 2, q: 'Électrolyse : 12 mL de O₂. Volume de H₂ (mL) ?', a: 24, e: 'Double.' }
  ],
  p108: [
    { t: 'mcq', d: 1, q: 'L’état qui n’a ni forme ni volume propres :', o: ['solide', 'liquide', 'gaz', 'aucun'], a: 2, e: 'Le gaz occupe tout le volume.' },
    { t: 'tf', d: 2, q: 'Un liquide est facilement compressible.', a: false, e: 'Particules au contact.' }
  ],
  p109: [
    { t: 'mcq', d: 1, q: 'En chauffant un corps, sa masse :', o: ['augmente', 'diminue', 'ne change pas', 'devient nulle'], a: 2, e: 'Seul le volume change.' },
    { t: 'mcq', d: 2, q: 'Quand on chauffe un liquide, sa masse volumique :', o: ['augmente', 'diminue', 'reste constante', 'double'], a: 1, e: 'Volume ↑, masse =.' }
  ],
  p110: [
    { t: 'mcq', d: 1, q: 'Meilleur conducteur thermique :', o: ['bois', 'cuivre', 'laine', 'air'], a: 1, e: 'Métal.' },
    { t: 'match', d: 2, q: 'Associer :', pairs: [['Soleil qui chauffe la Terre', 'Rayonnement'], ['Air chaud qui monte', 'Convection'], ['Manche de casserole qui chauffe', 'Conduction']], e: 'Modes de transfert.' }
  ],
  p111: [
    { t: 'num', d: 1, q: 'm = 54 g, V = 20 cm³. ρ (g/cm³) ?', a: 2.7, e: '54 ÷ 20.' },
    { t: 'tf', d: 1, q: 'La densité s’exprime en g/cm³.', a: false, e: 'Sans unité.' },
    { t: 'mcq', d: 2, q: 'Un objet de densité 0,6 dans l’eau :', o: ['coule', 'flotte', 'se dissout', 's’évapore'], a: 1, e: '0,6 &lt; 1.' }
  ],
  p112: [
    { t: 'match', d: 1, q: 'Associer :', pairs: [['Solide → liquide', 'Fusion'], ['Liquide → gaz', 'Vaporisation'], ['Gaz → liquide', 'Liquéfaction']], e: 'Noms.' },
    { t: 'tf', d: 2, q: 'Pendant la fusion d’un corps pur, la température reste constante.', a: true, e: 'Palier.' }
  ],
  p113: [
    { t: 'num', d: 1, q: '10 g de sucre dans 250 mL de solution. C_m (g/L) ?', a: 40, e: '10 ÷ 0,25.' },
    { t: 'num', d: 2, q: 'C_m = 5,85 g/L, M = 58,5 g/mol. C (mol/L) ?', a: 0.1, e: '5,85 ÷ 58,5.' }
  ],
  p114: [
    { t: 'num', d: 2, q: 'Diluer 10 fois : V₁ = 100 mL. V₀ (mL) ?', a: 10, e: 'V₀ = V₁ / F.' },
    { t: 'mcq', d: 1, q: 'Pour obtenir un volume final précis on utilise :', o: ['un bécher', 'une fiole jaugée', 'un verre à pied', 'un erlenmeyer'], a: 1, e: 'Verrerie jaugée.' }
  ]
});
})();
