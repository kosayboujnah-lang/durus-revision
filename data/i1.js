/* 1ère secondaire — Informatique */
(function () {
var tb = TR.tb, svg = TR.svg;
function I(o) { o.subj = 'info'; o.lang = 'fr'; return o; }
TR.add('1', [
I({
  id: 'i101', fr: 'Objets 3D', ar: 'الأجسام ثلاثية الأبعاد',
  goals: ['Repérer un point dans l’espace (x, y, z).', 'Modéliser un objet par assemblage de formes simples.', 'Connaître la chaîne de l’impression 3D.'],
  intro: 'Un objet 3D se construit à partir de formes de base (cube, cylindre, sphère) qu’on déplace, redimensionne, combine ou soustrait.',
  concepts: [
    { h: 'Repère et formes de base', fr: 'المعلم والأشكال الأساسية',
      body: '<p>Dans un logiciel de modélisation, chaque point a trois coordonnées <b>(x ; y ; z)</b> : largeur, profondeur, hauteur. On manipule des <b>solides</b> par trois transformations : <b>translation</b> (déplacer), <b>rotation</b>, <b>mise à l’échelle</b>.</p>' +
        svg('0 0 220 170', '<g stroke-width="2.5" fill="none"><line x1="60" y1="130" x2="200" y2="130" stroke="#ea580c"/><line x1="60" y1="130" x2="60" y2="15" stroke="#0f8f6f"/><line x1="60" y1="130" x2="15" y2="165" stroke="#2450b8"/></g><g font-size="14" font-weight="700"><text x="204" y="134" fill="#ea580c">x</text><text x="56" y="12" fill="#0f8f6f">z</text><text x="6" y="164" fill="#2450b8">y</text></g><rect x="95" y="70" width="50" height="50" fill="#2450b8" fill-opacity=".15" stroke="#1d2433"/><path d="M95 70 L115 55 L165 55 L145 70 M165 55 L165 105 L145 120" fill="#2450b8" fill-opacity=".08" stroke="#1d2433"/>', 'Repère 3D (x, y, z)'),
      simple: 'كل نقطة عندها 3 إحداثيات: x، y، و z للعلوّ.',
      ex: { q: 'Comment obtenir un cube percé d’un trou cylindrique ?', steps: ['Placer un cube.', 'Placer un cylindre qui le traverse et le définir comme « trou » (perçage).', 'Grouper les deux : le cylindre est soustrait du cube.'] } },
    { h: 'De l’écran à l’objet', fr: 'من الشاشة إلى الجسم',
      body: '<ol><li><b>Modéliser</b> l’objet (logiciel de CAO / modélisation 3D).</li><li><b>Exporter</b> en fichier <b>STL</b> (maillage de triangles).</li><li><b>Trancher</b> avec un logiciel « slicer » qui découpe l’objet en couches et produit le G-code.</li><li><b>Imprimer</b> : l’imprimante dépose le plastique fondu (PLA) couche par couche.</li></ol>',
      simple: 'تصمّم، تصدّر STL، تقصّ لطبقات، والطابعة تبني طبقة على طبقة.',
      ex: { q: 'Un objet de 30 mm de haut imprimé en couches de 0,2 mm : combien de couches ?', steps: ['30 ÷ 0,2 = 150 couches.'] },
      memo: 'Modéliser → STL → trancher → imprimer.' }
  ],
  rules: ['Repère 3D : x, y, z.', 'Transformations : translation, rotation, échelle.', 'Combiner et soustraire des solides.', 'Format d’échange : STL.'],
  summary: ['Repère 3D.', 'Formes de base et opérations.', 'Export STL.', 'Impression 3D.'],
  glossary: [['Modélisation', 'نمذجة', 'Création d’un objet virtuel.'], ['STL', 'ملف STL', 'Format de maillage 3D.'], ['Trancheur', 'برنامج التقطيع', 'Découpe en couches.']]
}),
I({
  id: 'i102', fr: 'Communautés de partage et usage avisé d’Internet', ar: 'مجتمعات المشاركة والاستعمال الواعي للإنترنت',
  goals: ['Comprendre le fonctionnement des communautés de partage (forums, wikis, dépôts).', 'Connaître les licences libres (Creative Commons).', 'Vérifier une information et repérer une fausse nouvelle.'],
  intro: 'Wikipédia, les forums d’entraide ou les bibliothèques de modèles 3D reposent sur des milliers de contributeurs. Y participer exige de connaître les règles.',
  concepts: [
    { h: 'Partager et licences', fr: 'المشاركة والتراخيص',
      body: '<p>Une <b>communauté de partage</b> met en commun des connaissances ou des créations : wiki, forum, dépôt de code ou de modèles. Le <b>droit d’auteur</b> protège toute œuvre ; les licences <b>Creative Commons</b> précisent ce qui est permis :</p>' +
        tb(['Sigle', 'Signification'], [['BY', 'citer l’auteur'], ['NC', 'pas d’usage commercial'], ['ND', 'pas de modification'], ['SA', 'partager dans les mêmes conditions']]),
      simple: 'تنجم تستعمل خدمة غيرك حسب الترخيص، وديما اذكر صاحبها.',
      ex: { q: 'Une image est sous licence CC BY-NC. Peut-on l’utiliser dans un exposé scolaire ?', steps: ['Oui : usage non commercial.', 'À condition de citer l’auteur (BY).'] } },
    { h: 'Vérifier l’information', fr: 'التثبّت من المعلومة',
      body: '<ul><li>Identifier la <b>source</b> et l’auteur ; vérifier la <b>date</b>.</li><li><b>Croiser</b> avec des sources fiables.</li><li>Faire une <b>recherche d’image inversée</b> pour une photo suspecte.</li><li>Se méfier des titres alarmistes et des messages « à partager d’urgence ».</li></ul><p>Une <b>infox</b> (fausse nouvelle) se propage vite car elle provoque des émotions.</p>',
      simple: 'قبل ما تشارك، شكون كتبها؟ وقتاش؟ ومصادر أخرى تقول نفس الشي؟',
      ex: { q: 'Une photo spectaculaire circule avec une légende choquante. Comment vérifier ?', steps: ['Recherche d’image inversée pour trouver son origine et sa date.', 'Comparer avec des médias fiables.'] },
      memo: 'Source, date, croisement.' }
  ],
  rules: ['Respecter la licence d’une œuvre.', 'BY = citer l’auteur.', 'Croiser les sources.', 'Ne pas partager une information non vérifiée.'],
  summary: ['Communautés de partage.', 'Droit d’auteur et Creative Commons.', 'Vérification de l’information.', 'Infox.'],
  glossary: [['Licence', 'ترخيص', 'Conditions d’utilisation.'], ['Infox', 'خبر زائف', 'Fausse nouvelle.'], ['Wiki', 'ويكي', 'Site rédigé collectivement.']]
}),
I({
  id: 'i103', fr: 'Programmation en Python : variables, conditions, boucles', ar: 'البرمجة بـ Python: المتغيّرات والشروط والحلقات',
  goals: ['Utiliser variables, types et entrées/sorties (input, print).', 'Écrire des conditions if / elif / else.', 'Écrire des boucles for et while.'],
  intro: 'Python est un langage textuel simple et très utilisé. Les idées de Scratch s’y retrouvent : variables, conditions, boucles — mais écrites en texte, avec une indentation obligatoire.',
  concepts: [
    { h: 'Variables et conditions', fr: 'المتغيّرات والشروط',
      body: '<p>Types usuels : <code>int</code> (entier), <code>float</code> (décimal), <code>str</code> (texte), <code>bool</code> (True / False). <code>input()</code> renvoie toujours un texte : on le convertit avec <code>int()</code> ou <code>float()</code>.</p><pre><code>note = float(input("Ta note : "))\nif note &gt;= 10:\n    print("Admis")\nelif note &gt;= 8:\n    print("Rattrapage")\nelse:\n    print("Refusé")</code></pre><p>Le bloc d’un <code>if</code> est défini par l’<b>indentation</b> (4 espaces) après les deux-points.</p>',
      simple: 'Python يفهم الكتل بالمسافات (indentation)، وما تنساش «:».',
      ex: { q: 'Que fait <code>x = input()</code> puis <code>print(x + 1)</code> ?', steps: ['input() renvoie un texte (str).', 'Texte + nombre → erreur TypeError.', 'Il faut écrire x = int(input()).'] } },
    { h: 'Boucles', fr: 'الحلقات',
      body: '<p><code>for</code> répète un nombre connu de fois ; <code>range(n)</code> donne 0, 1, …, n−1. <code>while</code> répète tant qu’une condition est vraie.</p><pre><code>s = 0\nfor i in range(1, 6):\n    s = s + i\nprint(s)        # 15\n\nn = 1\nwhile n &lt; 100:\n    n = n * 2\nprint(n)        # 128</code></pre>',
      simple: 'for كي تعرف قدّاش من مرّة، while كي تستنّى شرط.',
      ex: { q: 'Combien de fois s’exécute le corps de <code>for i in range(3, 8)</code> ?', steps: ['i prend 3, 4, 5, 6, 7.', '5 fois.'] },
      memo: 'range(a, b) : de a à b − 1.',
      err: ['Oublier l’indentation ou les deux-points.', 'Une boucle while dont la condition ne devient jamais fausse (boucle infinie).'] }
  ],
  rules: ['input() renvoie un str.', 'if / elif / else avec « : » et indentation.', 'range(a, b) s’arrête à b − 1.', 'while : attention aux boucles infinies.'],
  summary: ['Types et variables.', 'Entrées / sorties.', 'Conditions.', 'Boucles for et while.'],
  glossary: [['Indentation', 'إزاحة', 'Décalage qui délimite un bloc.'], ['Type', 'نوع', 'Nature d’une valeur.'], ['Boucle infinie', 'حلقة لا نهائية', 'Boucle qui ne s’arrête pas.']]
}),
I({
  id: 'i104', fr: 'Python : dessiner avec Turtle', ar: 'Python: الرسم بـ Turtle',
  goals: ['Utiliser le module turtle : avancer, tourner, lever le stylo.', 'Dessiner des polygones avec une boucle.', 'Définir une fonction avec paramètres.'],
  intro: 'Le module turtle fait avancer une « tortue » qui trace son chemin : c’est l’équivalent en Python du stylo de Scratch.',
  concepts: [
    { h: 'Instructions de base', fr: 'التعليمات الأساسية',
      body: tb(['Instruction', 'Effet'], [['forward(d)', 'avance de d pixels'], ['left(a) / right(a)', 'tourne de a degrés'], ['penup() / pendown()', 'lève / baisse le stylo'], ['goto(x, y)', 'va au point (x ; y)'], ['color("red")', 'change la couleur'], ['circle(r)', 'trace un cercle de rayon r']]) +
        '<pre><code>from turtle import *\nfor i in range(5):\n    forward(100)\n    left(72)\ndone()</code></pre><p>Ce programme trace un <b>pentagone régulier</b> (360 ÷ 5 = 72°).</p>',
      simple: 'نفس فكرة القلم في Scratch: forward و left.',
      ex: { q: 'Quel angle pour un octogone régulier ?', steps: ['360 ÷ 8 = 45°.'] } },
    { h: 'Fonctions', fr: 'الدوال',
      body: '<p>Une <b>fonction</b> regroupe des instructions sous un nom et peut recevoir des <b>paramètres</b> :</p><pre><code>def polygone(n, cote):\n    for i in range(n):\n        forward(cote)\n        left(360 / n)\n\npolygone(3, 120)   # triangle\npolygone(6, 60)    # hexagone</code></pre>',
      simple: 'الدالة تكتبها مرّة وتستعملها برشا مرّات بقيم مختلفة.',
      ex: { q: 'Que dessine polygone(4, 50) ?', steps: ['n = 4 côtés de 50 px, rotation 90°.', 'Un carré de côté 50.'] },
      memo: 'Angle extérieur = 360 ÷ n.' }
  ],
  rules: ['from turtle import *.', 'forward / left / right.', 'Polygone régulier : n fois, tourner de 360 ÷ n.', 'def nom(paramètres): …'],
  summary: ['Module turtle.', 'Polygones.', 'Fonctions.', 'Paramètres.'],
  glossary: [['Module', 'وحدة', 'Bibliothèque de fonctions.'], ['Fonction', 'دالّة', 'Bloc d’instructions nommé.'], ['Paramètre', 'وسيط', 'Valeur transmise à une fonction.']]
}),
I({
  id: 'i105', fr: 'Robotique : la carte ESP32', ar: 'الروبوتيك: بطاقة ESP32',
  goals: ['Décrire la carte ESP32 et ses broches.', 'Distinguer entrées et sorties, numériques et analogiques.', 'Écrire un programme de commande (MicroPython).'],
  intro: 'L’ESP32 est un microcontrôleur bon marché doté du Wi-Fi et du Bluetooth. Il sert de « cerveau » à de nombreux robots et objets connectés.',
  concepts: [
    { h: 'La carte et ses broches', fr: 'البطاقة ومنافذها',
      body: tb(['Élément', 'Rôle'], [['Microcontrôleur', 'exécute le programme'], ['Broches GPIO', 'entrées / sorties numériques (0 ou 1)'], ['Entrées analogiques (ADC)', 'lire une tension variable (potentiomètre, capteur de lumière)'], ['Sorties PWM', 'faire varier la luminosité d’une LED ou la vitesse d’un moteur'], ['Wi-Fi / Bluetooth', 'communication'], ['Port USB', 'alimentation et téléversement du programme']]) +
        '<p>Une sortie fournit environ <b>3,3 V</b> : on protège une LED par une <b>résistance</b>.</p>',
      simple: 'ESP32 عقل الروبو: يقرا الحسّاسات من الـ pins ويشعل ولا يحرّك.',
      ex: { q: 'Un bouton-poussoir est-il une entrée ou une sortie ? Numérique ou analogique ?', steps: ['C’est une entrée.', 'Numérique : appuyé (1) ou relâché (0).'] } },
    { h: 'Programmer (MicroPython)', fr: 'البرمجة',
      body: '<pre><code>from machine import Pin\nfrom time import sleep\n\nled = Pin(2, Pin.OUT)\nbouton = Pin(4, Pin.IN, Pin.PULL_UP)\n\nwhile True:\n    if bouton.value() == 0:   # bouton appuyé\n        led.value(1)\n    else:\n        led.value(0)\n    sleep(0.05)</code></pre><p>Pour un robot : un capteur (ultrason, infrarouge) donne une mesure ; le programme décide (si obstacle à moins de 20 cm, tourner) ; les moteurs agissent via un module de puissance.</p>',
      simple: 'Pin.OUT للخروج (LED)، Pin.IN للدخول (بوتون)، وحلقة while True تخدم ديما.',
      ex: { q: 'Écrire la logique d’un robot qui évite les obstacles.', steps: ['Lire la distance avec le capteur à ultrasons.', 'Si distance < 20 cm : reculer puis tourner.', 'Sinon : avancer. Répéter sans fin.'] },
      memo: 'Capteur → ESP32 → moteur.',
      err: ['Brancher une LED sans résistance.', 'Brancher un moteur directement sur une broche (courant insuffisant).'] }
  ],
  rules: ['GPIO : entrées / sorties numériques.', 'ADC : lecture analogique.', 'PWM : variation de puissance.', 'Toujours une résistance avec une LED.'],
  summary: ['Carte ESP32.', 'Entrées et sorties.', 'MicroPython.', 'Robot éviteur d’obstacles.'],
  glossary: [['GPIO', 'منفذ دخل/خرج', 'Broche programmable.'], ['PWM', 'تعديل عرض النبضة', 'Signal qui règle une puissance moyenne.'], ['Téléverser', 'رفع البرنامج', 'Envoyer le programme sur la carte.']]
})
]);
TR.addEx('1', {
  i101: [
    { t: 'num', d: 2, q: 'Objet de 24 mm imprimé en couches de 0,2 mm : nombre de couches ?', a: 120, e: '24 ÷ 0,2.' },
    { t: 'mcq', d: 1, q: 'Format de fichier utilisé pour l’impression 3D :', o: ['MP3', 'STL', 'JPG', 'DOCX'], a: 1, e: 'Maillage de triangles.' },
    { t: 'order', d: 2, q: 'Ordre de fabrication :', items: ['Modéliser', 'Exporter en STL', 'Trancher', 'Imprimer'], e: 'Chaîne de l’impression 3D.' }
  ],
  i102: [
    { t: 'mcq', d: 1, q: 'Dans une licence Creative Commons, « BY » signifie :', o: ['pas de modification', 'citer l’auteur', 'pas d’usage commercial', 'domaine privé'], a: 1, e: 'Attribution.' },
    { t: 'tf', d: 2, q: 'Une information partagée par beaucoup de personnes est forcément vraie.', a: false, e: 'Il faut vérifier la source.' }
  ],
  i103: [
    { t: 'num', d: 2, q: 'Valeur affichée : s = 0, puis for i in range(4): s = s + i, puis print(s) ?', a: 6, e: '0 + 1 + 2 + 3.' },
    { t: 'mcq', d: 1, q: 'input() renvoie une valeur de type :', o: ['int', 'float', 'str', 'bool'], a: 2, e: 'Toujours un texte.' },
    { t: 'fill', d: 2, q: 'Compléter pour afficher Admis si note ≥ 10 : if note ___ 10:', a: [['>=']], e: 'Opérateur >=.' }
  ],
  i104: [
    { t: 'num', d: 1, q: 'Angle (°) pour tracer un décagone régulier avec turtle ?', a: 36, e: '360 ÷ 10.' },
    { t: 'mcq', d: 2, q: 'Pour se déplacer sans tracer, on utilise :', o: ['pendown()', 'penup()', 'circle()', 'done()'], a: 1, e: 'Lever le stylo.' }
  ],
  i105: [
    { t: 'mcq', d: 1, q: 'Pour lire un potentiomètre sur l’ESP32, on utilise une entrée :', o: ['numérique', 'analogique (ADC)', 'PWM', 'USB'], a: 1, e: 'Tension variable.' },
    { t: 'mcq', d: 2, q: 'Pin(2, Pin.OUT) déclare la broche 2 comme :', o: ['entrée', 'sortie', 'Wi-Fi', 'masse'], a: 1, e: 'Sortie (ex. LED).' },
    { t: 'tf', d: 1, q: 'On branche une LED avec une résistance de protection.', a: true, e: 'Limite le courant.' }
  ]
});
})();
