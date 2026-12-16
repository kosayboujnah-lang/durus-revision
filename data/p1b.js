/* 1ère secondaire — Sciences physiques (2) : solubilité, mécanique, réactions chimiques */
(function () {
var tb = TR.tb, svg = TR.svg;
var INK = '#1d2433', BL = '#2450b8', OR = '#ea580c', GR = '#0f8f6f';
function L(o) { o.subj = 'phys'; o.lang = 'fr'; return o; }
TR.add('1', [
L({
  id: 'p115', fr: 'Solution saturée, solubilité', ar: 'المحلول المشبع والذوبانية',
  goals: ['Définir une solution saturée.', 'Définir la solubilité d’un soluté.', 'Prévoir si un dépôt apparaît.'],
  intro: 'Si l’on ajoute du sucre dans un verre d’eau sans arrêt, à un moment il ne se dissout plus et se dépose au fond : la solution est saturée.',
  concepts: [
    { h: 'Saturation et solubilité', fr: 'الإشباع والذوبانية',
      body: '<p>Une solution est <b>saturée</b> lorsqu’elle ne peut plus dissoudre de soluté supplémentaire : un dépôt solide apparaît. La <b>solubilité s</b> d’un soluté est la masse maximale (ou la quantité maximale) que l’on peut dissoudre dans un litre de solvant à une température donnée (g/L ou mol/L).</p>' +
        tb(['Soluté (dans l’eau, 20 °C)', 'Solubilité approximative'], [['Chlorure de sodium', '≈ 360 g/L'], ['Saccharose (sucre)', '≈ 2 000 g/L'], ['Sulfate de cuivre', '≈ 200 g/L']]),
      simple: 'المحلول المشبع ما عادش ينجم يذوّب حتى شي، والزايد يقعد في القاع.',
      ex: { q: 'On met 50 g de NaCl dans 100 mL d’eau à 20 °C (s ≈ 360 g/L). Tout se dissout-il ?', steps: ['Dans 0,1 L, on peut dissoudre au maximum 360 × 0,1 = 36 g.', '50 g &gt; 36 g.', 'Non : 14 g restent au fond, la solution est saturée.'] },
      memo: 'm_max = s × V.',
      err: ['Croire que l’on peut dissoudre une quantité illimitée de soluté.'] }
  ],
  rules: ['Solution saturée : présence d’un dépôt de soluté non dissous.', 'La solubilité est la concentration maximale à une température donnée.', 'm_max = s × V.'],
  summary: ['Solution saturée.', 'Solubilité.', 'Calcul de la masse maximale dissoute.'],
  glossary: [['Saturée', 'مشبع', 'Ne dissout plus.'], ['Solubilité', 'ذوبانية', 'Concentration maximale.'], ['Dépôt', 'راسب', 'Solide non dissous.']]
}),
L({
  id: 'p116', fr: 'Facteurs dont dépend la solubilité', ar: 'العوامل المؤثّرة في الذوبانية',
  goals: ['Montrer l’influence de la température sur la solubilité.', 'Montrer l’influence de la nature du solvant et du soluté.'],
  intro: 'Le sucre se dissout mieux dans le thé chaud que dans l’eau froide. La solubilité dépend de plusieurs facteurs.',
  concepts: [
    { h: 'Influence de la température et du solvant', fr: 'تأثير الحرارة والمذيب',
      body: '<ul><li><b>Température :</b> la solubilité de la plupart des solides augmente avec la température ; celle des <b>gaz</b> diminue (une boisson gazeuse chaude perd son gaz).</li><li><b>Nature du solvant :</b> le diiode est peu soluble dans l’eau mais très soluble dans le cyclohexane ou l’alcool.</li><li><b>Nature du soluté :</b> dans l’eau, le sucre est très soluble, le sable est insoluble.</li></ul>',
      simple: 'السخانة تعاون الصلب يذوب، أما الغاز تهرّبو.',
      ex: { q: 'Pourquoi une bouteille de boisson gazeuse ouverte au soleil perd-elle rapidement ses bulles ?', steps: ['La solubilité d’un gaz diminue quand la température augmente.', 'Le CO₂ dissous s’échappe.'] },
      memo: 'Solides : s ↑ avec T. Gaz : s ↓ avec T.' }
  ],
  rules: ['La solubilité d’un solide augmente généralement avec la température.', 'La solubilité d’un gaz diminue avec la température.', 'La solubilité dépend du couple soluté–solvant.'],
  summary: ['Influence de la température.', 'Influence du solvant.', 'Influence du soluté.'],
  glossary: [['Insoluble', 'غير قابل للذوبان', 'Ne se dissout pas.'], ['Solvant organique', 'مذيب عضوي', 'Alcool, cyclohexane…']]
}),
L({
  id: 'p117', fr: 'Le mouvement', ar: 'الحركة',
  goals: ['Montrer que le mouvement est relatif au référentiel.', 'Décrire une trajectoire.', 'Calculer une vitesse moyenne et distinguer mouvement uniforme, accéléré, ralenti.'],
  intro: 'Un passager assis dans un train est immobile par rapport au train mais en mouvement par rapport au quai : le mouvement est relatif.',
  concepts: [
    { h: 'Référentiel et trajectoire', fr: 'المرجع والمسار',
      body: '<p>Pour décrire un mouvement, on choisit un <b>référentiel</b> (objet de référence + horloge). La <b>trajectoire</b> est l’ensemble des positions successives : rectiligne, circulaire ou curviligne.</p>',
      simple: 'تتحرّك ولا لا؟ يلزم تقول «بالنسبة لشكون».',
      ex: { q: 'Le conducteur d’une voiture est-il en mouvement ?', steps: ['Par rapport à la voiture : immobile.', 'Par rapport à la route : en mouvement.', 'Le mouvement dépend du référentiel.'] } },
    { h: 'Vitesse', fr: 'السرعة',
      body: '<p><b>Vitesse moyenne : v = d / Δt</b> (m/s ; 1 m/s = 3,6 km/h).</p>' + tb(['Mouvement', 'Vitesse'], [['uniforme', 'constante'], ['accéléré', 'augmente'], ['ralenti (décéléré)', 'diminue']]) +
        '<p>Sur une <b>chronophotographie</b> (positions prises à intervalles de temps égaux), des points également espacés indiquent un mouvement uniforme.</p>',
      simple: 'v = المسافة ÷ الوقت. نقاط بنفس البعد ⇐ سرعة ثابتة.',
      ex: { q: 'Un cycliste parcourt 9 km en 30 min. Vitesse moyenne en km/h et en m/s ?', steps: ['v = 9 ÷ 0,5 = 18 km/h.', '18 ÷ 3,6 = 5 m/s.'] },
      memo: '1 m/s = 3,6 km/h.',
      err: ['Oublier de convertir les minutes en heures.'] }
  ],
  rules: ['Le mouvement est relatif au référentiel.', 'v = d / Δt.', '1 m/s = 3,6 km/h.', 'Uniforme : v constante.'],
  summary: ['Référentiel.', 'Trajectoire.', 'Vitesse moyenne.', 'Nature du mouvement.'],
  glossary: [['Référentiel', 'مرجع', 'Objet de référence.'], ['Trajectoire', 'مسار', 'Ensemble des positions.'], ['Uniforme', 'منتظم', 'Vitesse constante.']]
}),
L({
  id: 'p118', fr: 'Les actions mécaniques', ar: 'الأفعال الميكانيكية',
  goals: ['Reconnaître les effets d’une action mécanique.', 'Distinguer action de contact et action à distance.', 'Modéliser une action par une force.'],
  intro: 'Un footballeur frappe le ballon : il le met en mouvement et le déforme un instant. C’est une action mécanique.',
  concepts: [
    { h: 'Effets et types', fr: 'الآثار والأنواع',
      body: '<p>Une action mécanique peut : <b>mettre en mouvement</b>, <b>modifier le mouvement</b> (vitesse ou direction) ou <b>déformer</b> un corps.</p>' +
        tb(['Type', 'Exemples'], [['De contact (localisée ou répartie)', 'main qui pousse, fil qui tire, action d’un support'], ['À distance (répartie)', 'poids (attraction terrestre), action d’un aimant, action électrique']]),
      simple: 'الفعل الميكانيكي يحرّك ولا يبدّل الحركة ولا يبدّل الشكل.',
      ex: { q: 'Classer : l’attraction d’un aimant sur un clou ; la poussée d’une main.', steps: ['Aimant : action à distance.', 'Main : action de contact.'] } },
    { h: 'La force', fr: 'القوّة',
      body: '<p>Une action mécanique est modélisée par une <b>force</b>, représentée par un vecteur caractérisé par : <b>point d’application</b>, <b>direction</b>, <b>sens</b> et <b>valeur</b> (intensité) en <b>newton (N)</b>, mesurée au dynamomètre. Le <b>poids</b> : P = m × g, avec g ≈ 10 N/kg (9,8 N/kg).</p>',
      simple: 'القوّة = سهم: وين تتطبّق، اتّجاه، منحى، وقدّاش (بالنيوتن).',
      ex: { q: 'Poids d’un cartable de 4 kg (g = 10 N/kg) ?', steps: ['P = m × g.', 'P = 4 × 10 = 40 N.', 'Direction verticale, sens vers le bas.'] },
      memo: 'P = m × g.',
      err: ['Confondre masse (kg) et poids (N).'] }
  ],
  rules: ['Effets : mouvement, modification du mouvement, déformation.', 'Contact ou à distance.', 'Force : point d’application, direction, sens, valeur (N).', 'P = m g.'],
  summary: ['Effets d’une action.', 'Types d’actions.', 'Modélisation par une force.', 'Poids.'],
  glossary: [['Force', 'قوّة', 'Modèle d’une action mécanique.'], ['Newton', 'نيوتن', 'Unité de force.'], ['Dynamomètre', 'مقياس القوّة', 'Mesure une force.'], ['Poids', 'ثقل', 'Action de la Terre.']]
}),
L({
  id: 'p119', fr: 'Forces et équilibres', ar: 'القوى والتوازن',
  goals: ['Énoncer la condition d’équilibre d’un solide soumis à deux forces.', 'Faire le bilan des forces.', 'Déterminer une force inconnue.'],
  intro: 'Une lampe suspendue à un fil reste immobile : les actions qui s’exercent sur elle se compensent.',
  concepts: [
    { h: 'Équilibre sous deux forces', fr: 'التوازن تحت تأثير قوّتين',
      body: '<p>Un solide soumis à deux forces F₁→ et F₂→ est en <b>équilibre</b> si ces forces ont <b>même droite d’action</b>, <b>même valeur</b> et des <b>sens opposés</b> : <b>F₁→ + F₂→ = 0→</b>.</p>' +
        svg('0 0 200 200', '<line x1="100" y1="10" x2="100" y2="70" stroke="' + INK + '" stroke-width="2"/><rect x="80" y="70" width="40" height="40" fill="' + BL + '" fill-opacity=".25" stroke="' + INK + '"/><line x1="100" y1="90" x2="100" y2="40" stroke="' + OR + '" stroke-width="3"/><path d="M94 48 L100 36 L106 48 Z" fill="' + OR + '"/><line x1="100" y1="90" x2="100" y2="160" stroke="' + GR + '" stroke-width="3"/><path d="M94 152 L100 164 L106 152 Z" fill="' + GR + '"/><text x="108" y="50" font-size="13" fill="' + OR + '">T→</text><text x="108" y="160" font-size="13" fill="' + GR + '">P→</text>', 'Corps suspendu : T→ + P→ = 0→'),
      simple: 'زوز قوى متساويين ومتعاكسين على نفس الخطّ ⇐ الجسم يقعد ساكن.',
      ex: { q: 'Une lampe de 0,5 kg est suspendue à un fil. Tension du fil (g = 10 N/kg) ?', steps: ['Bilan : poids P→ et tension T→.', 'Équilibre : T = P = m g.', 'T = 0,5 × 10 = 5 N, verticale, vers le haut.'] },
      memo: 'Équilibre : F₁→ + F₂→ = 0→.',
      err: ['Oublier une force dans le bilan (souvent la réaction du support).'] }
  ],
  rules: ['Faire d’abord le bilan des forces.', 'Équilibre sous deux forces : même droite d’action, même valeur, sens opposés.'],
  summary: ['Bilan des forces.', 'Condition d’équilibre.', 'Applications.'],
  glossary: [['Équilibre', 'توازن', 'Immobilité dans un référentiel.'], ['Tension', 'توتّر الخيط', 'Force exercée par un fil.'], ['Réaction', 'ردّ الفعل', 'Force exercée par un support.']]
}),
L({
  id: 'p120', fr: 'Forces et pression', ar: 'القوى والضغط',
  goals: ['Définir la pression p = F / S.', 'Convertir les unités de pression.', 'Expliquer des situations de la vie courante.'],
  intro: 'On s’enfonce dans la neige avec des chaussures, pas avec des raquettes : la même force répartie sur une plus grande surface produit une pression plus faible.',
  concepts: [
    { h: 'Pression', fr: 'الضغط',
      body: '<p>Une force pressante F répartie perpendiculairement sur une surface S exerce une pression <b>p = F / S</b>. Unité : le <b>pascal (Pa)</b> = 1 N/m². Autres unités : 1 bar = 10⁵ Pa ; 1 hPa = 100 Pa. La pression atmosphérique normale ≈ 1013 hPa.</p>',
      simple: 'نفس القوّة على سطح أكبر ⇐ ضغط أصغر.',
      ex: { q: 'Une brique de 20 N repose sur une face de 0,02 m². Pression ?', steps: ['p = F / S = 20 ÷ 0,02.', 'p = 1000 Pa.'] } },
    { h: 'Applications', fr: 'تطبيقات',
      body: '<ul><li>Lame de couteau fine : petite surface, grande pression, elle coupe.</li><li>Chenilles et raquettes : grande surface, faible pression.</li><li>La pression d’un liquide augmente avec la profondeur (≈ 1 bar tous les 10 m dans l’eau).</li></ul>',
      simple: 'السكّين الحادّ يقصّ خاطر سطحو صغير.',
      ex: { q: 'Pourquoi un clou pointu s’enfonce-t-il plus facilement qu’un clou à bout plat ?', steps: ['Même force du marteau.', 'Surface de contact plus petite.', 'Pression plus grande.'] },
      memo: 'p = F / S ; 1 Pa = 1 N/m².',
      err: ['Utiliser S en cm² sans convertir en m².'] }
  ],
  rules: ['p = F / S.', '1 Pa = 1 N/m² ; 1 bar = 10⁵ Pa.', 'À force égale, la pression est inversement proportionnelle à la surface.'],
  summary: ['Force pressante.', 'Pression et unités.', 'Applications.'],
  glossary: [['Pression', 'ضغط', 'Force par unité de surface.'], ['Pascal', 'باسكال', 'Unité de pression.'], ['Force pressante', 'قوّة ضاغطة', 'Force perpendiculaire à une surface.']]
}),
L({
  id: 'p121', fr: 'Notion de réaction chimique', ar: 'مفهوم التفاعل الكيميائي',
  goals: ['Distinguer transformation physique et transformation chimique.', 'Identifier réactifs et produits.', 'Connaître la conservation de la masse.'],
  intro: 'Quand le fer rouille, une nouvelle substance apparaît : c’est une réaction chimique. Quand la glace fond, ce n’est qu’un changement d’état.',
  concepts: [
    { h: 'Réaction chimique', fr: 'التفاعل الكيميائي',
      body: '<p>Une <b>réaction chimique</b> transforme des <b>réactifs</b> (qui disparaissent) en <b>produits</b> (qui apparaissent), nouvelles espèces chimiques. Dans une transformation <b>physique</b> (fusion, dissolution), les espèces ne changent pas.</p><p>Au cours d’une réaction, les <b>atomes se conservent</b>, donc la <b>masse totale se conserve</b> (loi de Lavoisier).</p>',
      simple: 'في التفاعل الكيميائي تظهر مواد جديدة، والكتلة الجملية تقعد كيف ما هي.',
      ex: { q: '5,6 g de fer réagissent avec 3,2 g de soufre ; tout disparaît. Masse de sulfure de fer obtenue ?', steps: ['Conservation de la masse.', 'm = 5,6 + 3,2.', 'm = 8,8 g.'] },
      memo: 'Rien ne se perd, rien ne se crée, tout se transforme.',
      err: ['Classer la dissolution du sucre parmi les réactions chimiques.'] }
  ],
  rules: ['Réactifs → produits.', 'Les atomes se conservent.', 'Conservation de la masse.'],
  summary: ['Transformation physique / chimique.', 'Réactifs et produits.', 'Loi de Lavoisier.'],
  glossary: [['Réactif', 'متفاعل', 'Espèce consommée.'], ['Produit', 'ناتج', 'Espèce formée.'], ['Transformation chimique', 'تحوّل كيميائي', 'Apparition de nouvelles espèces.']]
}),
L({
  id: 'p122', fr: 'Caractères qualitatifs d’une réaction chimique', ar: 'الخاصّيات النوعية للتفاعل الكيميائي',
  goals: ['Reconnaître les indices d’une réaction chimique.', 'Distinguer réaction exothermique et endothermique.', 'Distinguer réaction lente, rapide, spontanée, amorcée.'],
  intro: 'Effervescence, changement de couleur, chaleur dégagée : autant d’indices qui révèlent qu’une réaction chimique a lieu.',
  concepts: [
    { h: 'Indices et caractères', fr: 'المؤشّرات والخاصّيات',
      body: tb(['Caractère', 'Signification', 'Exemple'], [['Exothermique', 'dégage de la chaleur', 'combustion, fer + soufre'], ['Endothermique', 'absorbe de la chaleur', 'décomposition du calcaire'], ['Rapide / lente', 'durée de la transformation', 'explosion / formation de la rouille'], ['Spontanée / amorcée', 'démarre seule / nécessite un apport d’énergie au départ', 'rouille / combustion (allumette)']]) +
        '<p>Indices : dégagement gazeux, formation d’un précipité, changement de couleur, variation de température.</p>',
      simple: 'تفاعل يسخّن = ناشر للحرارة. تفاعل يبرّد = ماصّ للحرارة.',
      ex: { q: 'La réaction fer + soufre continue seule après avoir été lancée par chauffage et l’incandescence se propage. Caractères ?', steps: ['Il faut chauffer au départ : réaction amorcée.', 'Elle se poursuit seule en dégageant de la chaleur : exothermique.'] },
      memo: 'Exo = dégage ; endo = absorbe.' }
  ],
  rules: ['Exothermique : dégage de la chaleur.', 'Endothermique : absorbe de la chaleur.', 'Amorcée : a besoin d’énergie pour démarrer.'],
  summary: ['Indices d’une réaction.', 'Exo / endothermique.', 'Rapide / lente.', 'Spontanée / amorcée.'],
  glossary: [['Exothermique', 'ناشر للحرارة', 'Dégage de la chaleur.'], ['Endothermique', 'ماصّ للحرارة', 'Absorbe de la chaleur.'], ['Précipité', 'راسب', 'Solide formé dans une solution.']]
}),
L({
  id: 'p123', fr: 'Rôle d’un catalyseur', ar: 'دور الوسيط',
  goals: ['Définir un catalyseur.', 'Montrer qu’il accélère une réaction sans être consommé.'],
  intro: 'L’eau oxygénée se décompose très lentement. Ajoutons un peu de dioxyde de manganèse : un dégagement gazeux abondant apparaît aussitôt.',
  concepts: [
    { h: 'Catalyseur', fr: 'الوسيط',
      body: '<p>Un <b>catalyseur</b> est une substance qui <b>accélère</b> une réaction chimique <b>sans être consommée</b> : on le retrouve intact à la fin. Il n’apparaît pas dans le bilan de la réaction.</p><p>Exemple : décomposition de l’eau oxygénée 2H₂O₂ → 2H₂O + O₂, catalysée par MnO₂, le platine ou une enzyme (catalase du sang ou de la pomme de terre). Les <b>enzymes</b> sont des catalyseurs biologiques ; les pots catalytiques des voitures utilisent des métaux précieux.</p>',
      simple: 'الوسيط يزرّب التفاعل وما يتصرفش.',
      ex: { q: 'Comment prouver que MnO₂ n’est pas consommé ?', steps: ['On pèse MnO₂ avant la réaction.', 'On le récupère par filtration et séchage à la fin.', 'On retrouve la même masse.'] },
      memo: 'Catalyseur : accélère, non consommé.',
      err: ['Écrire le catalyseur parmi les réactifs.'] }
  ],
  rules: ['Un catalyseur accélère une réaction.', 'Il n’est pas consommé.', 'Il n’apparaît pas dans l’équation bilan.'],
  summary: ['Définition.', 'Décomposition de l’eau oxygénée.', 'Enzymes et catalyse industrielle.'],
  glossary: [['Catalyseur', 'وسيط', 'Accélère sans être consommé.'], ['Enzyme', 'إنزيم', 'Catalyseur biologique.'], ['Eau oxygénée', 'الماء الأكسيجيني', 'H₂O₂.']]
}),
L({
  id: 'p124', fr: 'Équation d’une réaction chimique', ar: 'معادلة التفاعل الكيميائي',
  goals: ['Écrire l’équation d’une réaction avec les formules.', 'Ajuster les coefficients stœchiométriques.'],
  intro: 'L’équation chimique est la « phrase » qui résume une réaction : qui réagit, qui se forme, et dans quelles proportions.',
  concepts: [
    { h: 'Écrire et équilibrer', fr: 'الكتابة والموازنة',
      body: '<p>On écrit : <b>réactifs → produits</b> avec leurs formules. On ajuste les <b>coefficients stœchiométriques</b> pour que chaque élément ait le même nombre d’atomes de part et d’autre, et que les charges soient conservées. On ne modifie jamais les formules.</p><ul><li>2H₂ + O₂ → 2H₂O</li><li>Fe + S → FeS</li><li>CH₄ + 2O₂ → CO₂ + 2H₂O</li><li>2Al + 3S → Al₂S₃</li></ul>',
      simple: 'نعدّو الذرّات من الزوز جيهات ونبدّلو كان الأرقام اللي قدّام.',
      ex: { q: 'Équilibrer : Al + O₂ → Al₂O₃.', steps: ['Oxygène : 2 et 3 ⇒ PPCM 6 : 3O₂ et 2Al₂O₃.', 'Aluminium : 4 à droite ⇒ 4Al.', '4Al + 3O₂ → 2Al₂O₃.'] },
      memo: 'On ajuste les coefficients, jamais les indices.',
      err: ['Modifier un indice (écrire H₂O₂ au lieu de 2H₂O).'] }
  ],
  rules: ['Réactifs à gauche, produits à droite.', 'Conservation des éléments et des charges.', 'Seuls les coefficients sont ajustés.'],
  summary: ['Écriture de l’équation.', 'Coefficients stœchiométriques.', 'Méthode d’ajustement.'],
  glossary: [['Coefficient stœchiométrique', 'المعامل التناسبي', 'Nombre devant une formule.'], ['Équation bilan', 'معادلة التفاعل', 'Résumé symbolique.'], ['Indice', 'دليل', 'Petit chiffre dans une formule.']]
}),
L({
  id: 'p125', fr: 'Stœchiométrie et réactif limitant', ar: 'التناسبية والمتفاعل المحدّ',
  goals: ['Interpréter les coefficients en quantités de matière.', 'Déterminer le réactif limitant.', 'Calculer les quantités de produits.'],
  intro: 'Avec 10 pains et 3 tranches de fromage, on ne fait que 3 sandwichs : le fromage est « limitant ». En chimie, c’est pareil.',
  concepts: [
    { h: 'Proportions stœchiométriques', fr: 'النسب التناسبية',
      body: '<p>Dans aA + bB → cC, les quantités consommées et formées sont proportionnelles aux coefficients : <b>n(A)/a = n(B)/b = n(C)/c</b>. Si les réactifs sont introduits dans ces proportions, le mélange est <b>stœchiométrique</b> : tout est consommé.</p>',
      simple: 'المعاملات تقولّك النسب: قدّاش من مول من كل وحد.',
      ex: { q: '2H₂ + O₂ → 2H₂O. Combien de mol de O₂ pour 4 mol de H₂ ?', steps: ['n(H₂)/2 = n(O₂)/1.', 'n(O₂) = 4 ÷ 2 = 2 mol.'] } },
    { h: 'Réactif limitant', fr: 'المتفاعل المحدّ',
      body: '<p>Le <b>réactif limitant</b> est celui qui est entièrement consommé en premier ; il fixe la quantité de produit. On compare <b>n(A)/a</b> et <b>n(B)/b</b> : le plus petit rapport désigne le réactif limitant ; l’autre est <b>en excès</b>.</p>',
      simple: 'اللي يكمّل الأوّل هو اللي يحدّد قدّاش نصنعو.',
      ex: { q: 'Fe + S → FeS avec 0,3 mol de Fe et 0,2 mol de S. Réactif limitant et n(FeS) ?', steps: ['n(Fe)/1 = 0,3 ; n(S)/1 = 0,2.', 'Le soufre est limitant.', 'n(FeS) = 0,2 mol ; il reste 0,1 mol de fer.'] },
      memo: 'Plus petit n/coef ⇒ limitant.',
      err: ['Comparer les masses au lieu des quantités de matière.'] }
  ],
  rules: ['n(A)/a = n(B)/b = n(C)/c.', 'Réactif limitant : plus petit rapport n/coef.', 'La quantité de produit dépend du réactif limitant.'],
  summary: ['Interprétation des coefficients.', 'Mélange stœchiométrique.', 'Réactif limitant et en excès.'],
  glossary: [['Stœchiométrie', 'التناسبية', 'Proportions de la réaction.'], ['Réactif limitant', 'متفاعل محدّ', 'Consommé entièrement.'], ['En excès', 'زائد', 'Reste en fin de réaction.']]
}),
L({
  id: 'p126', fr: 'Hydrocarbures : définition, exemples, formules', ar: 'الفحوم الهيدروجينية: تعريف، أمثلة، صيغ',
  goals: ['Définir un hydrocarbure.', 'Connaître la famille des alcanes CₙH₂ₙ₊₂.', 'Écrire des formules brutes et développées simples.'],
  intro: 'Le gaz naturel, le butane de la bouteille de gaz, l’essence : ce sont des hydrocarbures, composés uniquement de carbone et d’hydrogène.',
  concepts: [
    { h: 'Hydrocarbures et alcanes', fr: 'الفحوم الهيدروجينية والألكانات',
      body: '<p>Un <b>hydrocarbure</b> est un composé formé uniquement d’atomes de <b>carbone</b> et d’<b>hydrogène</b>. Le carbone forme <b>4 liaisons</b>, l’hydrogène <b>1</b>. Les <b>alcanes</b> ont pour formule générale <b>CₙH₂ₙ₊₂</b>.</p>' +
        tb(['Nom', 'Formule brute', 'Usage'], [['Méthane', 'CH₄', 'gaz naturel'], ['Éthane', 'C₂H₆', 'gaz naturel'], ['Propane', 'C₃H₈', 'gaz en bouteille'], ['Butane', 'C₄H₁₀', 'gaz en bouteille, briquet']]),
      simple: 'الفحوم الهيدروجينية فيها كان كربون وهيدروجين. الكربون يعمل 4 روابط.',
      ex: { q: 'Formule brute de l’alcane à 6 atomes de carbone ?', steps: ['n = 6 : H = 2 × 6 + 2 = 14.', 'C₆H₁₄ (hexane).'] },
      memo: 'Alcanes : CₙH₂ₙ₊₂.',
      err: ['Classer l’éthanol C₂H₆O parmi les hydrocarbures (il contient de l’oxygène).'] }
  ],
  rules: ['Hydrocarbure : uniquement C et H.', 'C : 4 liaisons ; H : 1 liaison.', 'Alcanes : CₙH₂ₙ₊₂.'],
  summary: ['Définition.', 'Alcanes et exemples.', 'Formules brutes.'],
  glossary: [['Hydrocarbure', 'فحم هيدروجيني', 'Composé de C et H.'], ['Alcane', 'ألكان', 'CₙH₂ₙ₊₂.'], ['Formule brute', 'صيغة إجمالية', 'Nombre de chaque atome.']]
}),
L({
  id: 'p127', fr: 'Combustion d’un hydrocarbure', ar: 'احتراق فحم هيدروجيني',
  goals: ['Identifier les produits de la combustion complète.', 'Écrire et équilibrer l’équation de combustion.', 'Connaître les dangers de la combustion incomplète.'],
  intro: 'La flamme bleue de la cuisinière est une combustion complète du butane ; une flamme jaune qui noircit les casseroles signale une combustion incomplète.',
  concepts: [
    { h: 'Combustion complète', fr: 'الاحتراق التامّ',
      body: '<p>En présence de suffisamment de dioxygène, un hydrocarbure brûle en donnant du <b>dioxyde de carbone</b> (trouble l’eau de chaux) et de l’<b>eau</b> (buée, sulfate de cuivre anhydre qui bleuit). La réaction est exothermique.</p><ul><li>CH₄ + 2O₂ → CO₂ + 2H₂O</li><li>2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O</li></ul>',
      simple: 'احتراق تامّ ⇐ CO₂ وماء وشعلة زرقاء.',
      ex: { q: 'Équilibrer la combustion du propane C₃H₈.', steps: ['C : 3CO₂ ; H : 4H₂O.', 'O à droite : 6 + 4 = 10 ⇒ 5O₂.', 'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.'] } },
    { h: 'Combustion incomplète', fr: 'الاحتراق غير التامّ',
      body: '<p>Avec un manque de dioxygène : flamme jaune, dépôt de <b>carbone</b> (suie) et formation de <b>monoxyde de carbone CO</b>, gaz incolore, inodore et très <b>toxique</b>. Prévention : aérer, entretenir les chauffe-eau et réchauds, ne jamais utiliser un brasero dans une pièce fermée.</p>',
      simple: 'كي ينقص الهواء ⇐ CO سام وما يتشمّش. هوّي الدار.',
      ex: { q: 'Pourquoi le CO est-il particulièrement dangereux ?', steps: ['Il est incolore et inodore : on ne le détecte pas.', 'Il se fixe sur l’hémoglobine à la place du dioxygène.', 'Il provoque l’asphyxie.'] },
      memo: 'Complète : CO₂ + H₂O. Incomplète : C + CO (toxique).',
      err: ['Confondre CO₂ et CO.'] }
  ],
  rules: ['Combustion complète : CO₂ + H₂O.', 'Eau de chaux troublée : CO₂.', 'Combustion incomplète : carbone + CO toxique.', 'Aérer les locaux.'],
  summary: ['Produits de la combustion complète.', 'Équations.', 'Combustion incomplète et sécurité.'],
  glossary: [['Combustion', 'احتراق', 'Réaction avec le dioxygène.'], ['Comburant', 'مؤكسد', 'Le dioxygène.'], ['Monoxyde de carbone', 'أحادي أكسيد الكربون', 'CO, gaz toxique.']]
})
]);
TR.addEx('1', {
  p115: [
    { t: 'num', d: 2, q: 's = 200 g/L. Masse maximale dissoute dans 250 mL (g) ?', a: 50, e: '200 × 0,25.' },
    { t: 'tf', d: 1, q: 'Une solution saturée peut encore dissoudre du soluté.', a: false, e: 'Elle est au maximum.' }
  ],
  p116: [
    { t: 'mcq', d: 1, q: 'Quand la température augmente, la solubilité d’un gaz dans l’eau :', o: ['augmente', 'diminue', 'ne change pas', 'devient infinie'], a: 1, e: 'Le gaz s’échappe.' },
    { t: 'tf', d: 2, q: 'La solubilité ne dépend que du soluté.', a: false, e: 'Elle dépend aussi du solvant et de la température.' }
  ],
  p117: [
    { t: 'num', d: 1, q: 'Convertir 72 km/h en m/s.', a: 20, e: '÷ 3,6.' },
    { t: 'num', d: 2, q: '150 km en 2 h 30 min. Vitesse moyenne (km/h) ?', a: 60, e: '150 ÷ 2,5.' },
    { t: 'mcq', d: 2, q: 'Points équidistants sur une chronophotographie :', o: ['mouvement accéléré', 'mouvement uniforme', 'mouvement ralenti', 'immobilité'], a: 1, e: 'Même distance par intervalle.' }
  ],
  p118: [
    { t: 'num', d: 1, q: 'Poids d’une masse de 2,5 kg (g = 10 N/kg), en N ?', a: 25, e: 'P = m g.' },
    { t: 'mcq', d: 1, q: 'L’action d’un aimant sur un clou est :', o: ['de contact', 'à distance', 'nulle', 'thermique'], a: 1, e: 'Sans contact.' }
  ],
  p119: [
    { t: 'num', d: 2, q: 'Masse de 1,2 kg suspendue (g = 10 N/kg). Tension du fil (N) ?', a: 12, e: 'T = P.' },
    { t: 'tf', d: 2, q: 'Deux forces de même valeur et de même sens maintiennent un solide en équilibre.', a: false, e: 'Sens opposés.' }
  ],
  p120: [
    { t: 'num', d: 2, q: 'F = 600 N sur S = 0,3 m². p (Pa) ?', a: 2000, e: '600 ÷ 0,3.' },
    { t: 'num', d: 1, q: 'Convertir 2 bar en Pa.', a: 200000, e: '× 10⁵.' }
  ],
  p121: [
    { t: 'mcq', d: 1, q: 'Est une transformation chimique :', o: ['la fusion de la glace', 'la dissolution du sel', 'la combustion du bois', 'l’évaporation de l’eau'], a: 2, e: 'Nouvelles espèces.' },
    { t: 'num', d: 2, q: '12 g de carbone + 32 g de dioxygène → CO₂ seul. Masse de CO₂ (g) ?', a: 44, e: 'Conservation de la masse.' }
  ],
  p122: [
    { t: 'mcq', d: 1, q: 'Une réaction qui dégage de la chaleur est :', o: ['endothermique', 'exothermique', 'catalysée', 'lente'], a: 1, e: 'Exo.' },
    { t: 'mcq', d: 2, q: 'La formation de la rouille est une réaction :', o: ['rapide', 'lente', 'explosive', 'endothermique uniquement'], a: 1, e: 'Elle dure des jours.' }
  ],
  p123: [
    { t: 'tf', d: 1, q: 'Un catalyseur est consommé au cours de la réaction.', a: false, e: 'On le retrouve intact.' },
    { t: 'mcq', d: 2, q: 'Une enzyme est :', o: ['un réactif', 'un catalyseur biologique', 'un produit', 'un solvant'], a: 1, e: 'Définition.' }
  ],
  p124: [
    { t: 'fill', d: 2, q: 'Équilibrer : ___Na + Cl₂ → ___NaCl', a: [['2'], ['2']], e: '2Na + Cl₂ → 2NaCl.' },
    { t: 'fill', d: 2, q: 'Équilibrer : ___Fe + 3O₂ → 2Fe₂O₃', a: [['4']], e: '4 Fe à droite.' }
  ],
  p125: [
    { t: 'num', d: 2, q: '2H₂ + O₂ → 2H₂O : 3 mol de O₂ nécessitent combien de mol de H₂ ?', a: 6, e: 'n(H₂) = 2 n(O₂).' },
    { t: 'mcq', d: 2, q: 'Fe + S → FeS avec 0,5 mol de Fe et 0,8 mol de S. Réactif limitant :', o: ['Fe', 'S', 'aucun', 'les deux'], a: 0, e: '0,5 &lt; 0,8.' }
  ],
  p126: [
    { t: 'num', d: 1, q: 'Nombre d’atomes d’hydrogène dans l’alcane à 5 carbones ?', a: 12, e: '2 × 5 + 2.' },
    { t: 'mcq', d: 1, q: 'Est un hydrocarbure :', o: ['C₂H₆O', 'CO₂', 'C₃H₈', 'H₂O'], a: 2, e: 'Seulement C et H.' }
  ],
  p127: [
    { t: 'fill', d: 2, q: 'CH₄ + ___O₂ → CO₂ + ___H₂O', a: [['2'], ['2']], e: 'Combustion complète du méthane.' },
    { t: 'mcq', d: 1, q: 'Gaz toxique produit par une combustion incomplète :', o: ['CO₂', 'CO', 'O₂', 'H₂'], a: 1, e: 'Monoxyde de carbone.' }
  ]
});
})();
