/* 7ème — Informatique */
(function () {
var tb = TR.tb;
function I(o) { o.subj = 'info'; o.lang = 'fr'; return o; }
TR.add('7', [
I({
  id: 'i7a', fr: 'Environnement informatique de travail', ar: 'بيئة العمل الإعلامية',
  goals: ['Distinguer matériel et logiciel.', 'Identifier les périphériques d’entrée, de sortie et de stockage.', 'Organiser ses fichiers dans des dossiers et reconnaître les extensions.'],
  intro: 'Un ordinateur est formé de composants physiques (le matériel) et de programmes (les logiciels). Savoir s’y retrouver est la première compétence numérique.',
  concepts: [
    { h: 'Matériel et logiciel', fr: 'العتاد والبرمجيات',
      body: tb(['Catégorie', 'Exemples'], [['Unité centrale', 'processeur (CPU), mémoire vive (RAM), carte mère'], ['Périphériques d’entrée', 'clavier, souris, micro, scanner, webcam'], ['Périphériques de sortie', 'écran, imprimante, haut-parleurs'], ['Stockage', 'disque dur, SSD, clé USB, carte mémoire'], ['Logiciels', 'système d’exploitation (Windows, Linux, Android), traitement de texte, navigateur']]) +
        '<p>La <b>RAM</b> est une mémoire temporaire (elle s’efface à l’extinction) ; le disque conserve les fichiers.</p>',
      simple: 'العتاد هو اللي تلمسو، والبرمجيات هي البرامج اللي تخدم فيه.',
      ex: { q: 'Classer : clavier, imprimante, clé USB, navigateur web.', steps: ['Clavier : périphérique d’entrée.', 'Imprimante : périphérique de sortie.', 'Clé USB : stockage.', 'Navigateur : logiciel.'] } },
    { h: 'Fichiers et dossiers', fr: 'الملفات والمجلّدات',
      body: '<p>Un <b>fichier</b> contient des données ; son <b>extension</b> indique son type : .docx (texte), .png / .jpg (image), .mp3 (son), .mp4 (vidéo), .sb3 (projet Scratch). Les <b>dossiers</b> organisent les fichiers en arborescence. Le <b>chemin</b> indique l’emplacement : <code>D:\\Cours\\Info\\tp1.docx</code>.</p><p>Bonnes pratiques : noms clairs, un dossier par matière, sauvegardes régulières.</p>',
      simple: 'رتّب ملفّاتك في مجلّدات بأسامي واضحة، والامتداد يقولّك نوع الملف.',
      ex: { q: 'Quel est le type du fichier « vacances.jpg » ?', steps: ['L’extension est .jpg.', 'C’est une image.'] },
      memo: 'Entrée → traitement → sortie, et stockage.',
      err: ['Croire que la RAM conserve les données après l’extinction.'] }
  ],
  rules: ['Matériel = physique ; logiciel = programmes.', 'Le système d’exploitation gère l’ordinateur.', 'L’extension indique le type de fichier.'],
  summary: ['Matériel et logiciels.', 'Périphériques.', 'Mémoires.', 'Fichiers, dossiers et extensions.'],
  glossary: [['Matériel', 'عتاد', 'Partie physique.'], ['Logiciel', 'برمجية', 'Programme.'], ['Système d’exploitation', 'نظام التشغيل', 'Logiciel de base.'], ['Extension', 'امتداد', 'Suffixe du nom de fichier.']]
}),
I({
  id: 'i7b', fr: 'Création de contenus numériques (texte et image)', ar: 'إنشاء محتويات رقمية (نصّ وصورة)',
  goals: ['Mettre en forme un texte (police, paragraphe, titre).', 'Insérer et retoucher une image.', 'Choisir un format d’image adapté.'],
  intro: 'Un exposé réussi combine un texte bien structuré et des images de qualité, sans erreur de mise en forme.',
  concepts: [
    { h: 'Mise en forme d’un texte', fr: 'تنسيق النصّ',
      body: tb(['Niveau', 'Exemples'], [['Caractère', 'police, taille, gras, italique, couleur'], ['Paragraphe', 'alignement, interligne, retrait, puces'], ['Document', 'styles de titres, marges, numéros de page']]) +
        '<p>Utiliser les <b>styles de titre</b> permet de créer automatiquement une table des matières.</p>',
      simple: 'نسّق الحروف، الفقرات، والعناوين بالأنماط باش يجي الدوكيمون منظّم.',
      ex: { q: 'Comment mettre tous les titres d’un exposé dans la même forme rapidement ?', steps: ['Appliquer le style « Titre 1 » à chaque titre.', 'Modifier le style une seule fois : tous les titres changent.'] } },
    { h: 'Images numériques', fr: 'الصور الرقمية',
      body: '<p>Une image <b>matricielle</b> est formée de <b>pixels</b> ; sa <b>définition</b> est le nombre de pixels (ex. 1920 × 1080). Formats : <b>JPG</b> (photos, compressé), <b>PNG</b> (transparence, sans perte), <b>GIF</b> (animations simples). Retouches : recadrer, redimensionner, luminosité, contraste.</p><p>Respecter les <b>droits d’auteur</b> : utiliser des images libres ou citer la source.</p>',
      simple: 'الصورة مصنوعة من بيكسلات. JPG للتصاور، PNG للشفافية.',
      ex: { q: 'Combien de pixels dans une image 800 × 600 ?', steps: ['800 × 600 = 480 000 pixels.'] },
      memo: 'JPG : photo ; PNG : transparence.',
      err: ['Agrandir fortement une petite image (elle devient floue, pixelisée).'] }
  ],
  rules: ['Mise en forme : caractère, paragraphe, document.', 'Styles de titre pour la table des matières.', 'Image = pixels ; définition = largeur × hauteur.', 'Respecter les droits d’auteur.'],
  summary: ['Traitement de texte.', 'Images matricielles.', 'Formats.', 'Droits d’auteur.'],
  glossary: [['Pixel', 'بيكسل', 'Plus petit point d’une image.'], ['Police', 'خطّ', 'Forme des caractères.'], ['Recadrer', 'اقتصاص', 'Couper les bords d’une image.']]
}),
I({
  id: 'i7c', fr: 'Internet : rechercher, publier, e-réputation', ar: 'الإنترنت: البحث، النشر، السمعة الرقمية',
  goals: ['Formuler une recherche efficace.', 'Évaluer la fiabilité d’une source.', 'Publier de façon responsable et protéger son e-réputation.'],
  intro: 'Internet contient des milliards de pages, des plus fiables aux plus fausses. Il faut savoir chercher, trier et publier avec prudence.',
  concepts: [
    { h: 'Rechercher et évaluer', fr: 'البحث والتقييم',
      body: '<ul><li>Choisir des <b>mots-clés</b> précis ; utiliser les <b>guillemets</b> pour une expression exacte ("cycle de l’eau") ; le signe <b>-</b> pour exclure un mot.</li><li>Évaluer une source : <b>qui</b> est l’auteur ? <b>quand</b> a-t-elle été publiée ? le site est-il reconnu ? l’information est-elle confirmée par d’autres sources ?</li></ul>',
      simple: 'اختار كلمات مفاتيح مليحة، وتثبّت في المصدر قبل ما تصدّق.',
      ex: { q: 'Comment chercher uniquement les pages contenant l’expression exacte « Carthage punique » ?', steps: ['Mettre l’expression entre guillemets.', 'Taper : "Carthage punique".'] } },
    { h: 'Publier et e-réputation', fr: 'النشر والسمعة الرقمية',
      body: '<p>L’<b>e-réputation</b> est l’image qu’on donne de soi sur Internet. Ce qui est publié peut rester <b>visible longtemps</b> et être copié. Règles : ne pas publier d’informations personnelles (adresse, téléphone), demander l’autorisation avant de publier la photo d’une autre personne, rester poli, signaler le harcèlement à un adulte.</p>',
      simple: 'اللي تنشرو يقعد، فكّر قبل ما تنشر.',
      ex: { q: 'Un camarade veut publier une photo de groupe. Que doit-il faire d’abord ?', steps: ['Demander l’accord de chaque personne présente.', 'Vérifier qu’aucune information personnelle n’apparaît.'] },
      memo: 'Qui ? Quand ? Confirmé ? — avant de croire.',
      err: ['Considérer le premier résultat comme forcément fiable.'] }
  ],
  rules: ['Mots-clés précis et guillemets.', 'Croiser les sources.', 'Protéger ses données personnelles.', 'Respecter le droit à l’image.'],
  summary: ['Recherche efficace.', 'Évaluation des sources.', 'Publication responsable.', 'E-réputation.'],
  glossary: [['Mot-clé', 'كلمة مفتاح', 'Terme de recherche.'], ['Source', 'مصدر', 'Origine d’une information.'], ['E-réputation', 'سمعة رقمية', 'Image en ligne.'], ['Harcèlement', 'تنمّر', 'Agressions répétées.']]
}),
I({
  id: 'i7d', fr: 'Premiers programmes Scratch', ar: 'أولى البرامج بـ Scratch',
  goals: ['Identifier l’interface de Scratch : scène, lutins, blocs.', 'Créer un script déclenché par un événement.', 'Utiliser des blocs de mouvement et une boucle « répéter ».'],
  intro: 'Scratch permet de programmer en assemblant des blocs comme des pièces de puzzle. Un programme est une suite d’instructions exécutées dans l’ordre.',
  concepts: [
    { h: 'Interface et événements', fr: 'الواجهة والأحداث',
      body: '<p>La <b>scène</b> affiche le résultat ; les <b>lutins</b> (sprites) sont les personnages ; chaque lutin a ses <b>scripts</b>. Un script commence par un bloc <b>événement</b>, par exemple « quand le drapeau vert est cliqué ». La scène est un repère : x de −240 à 240, y de −180 à 180.</p>',
      simple: 'كل سكريبت يبدا بحدث: كي تنزل على العلم الأخضر.',
      ex: { q: 'Où se trouve le lutin après « aller à x: 0 y: 0 » puis « avancer de 100 » (orienté à droite) ?', steps: ['Il part du centre (0 ; 0).', 'Il avance de 100 vers la droite.', 'Il arrive en (100 ; 0).'] } },
    { h: 'Séquence et boucle', fr: 'التتابع والحلقة',
      body: '<p>Les blocs s’exécutent <b>de haut en bas</b>. La boucle <b>« répéter n fois »</b> évite de recopier les mêmes blocs ; <b>« répéter indéfiniment »</b> tourne sans fin.</p><pre><code>quand drapeau vert cliqué\nstylo en position d’écriture\nrépéter 4 fois\n    avancer de 100\n    tourner de 90 degrés</code></pre><p>Ce script dessine un <b>carré</b> (4 × 90° = 360°).</p>',
      simple: 'عوض ما تعاود نفس البلوكات، استعمل «كرّر».',
      ex: { q: 'Comment dessiner un triangle équilatéral ?', steps: ['Répéter 3 fois.', 'Avancer de 100 puis tourner de 120° (360 ÷ 3).'] },
      memo: 'Polygone régulier : répéter n fois, tourner de 360 ÷ n.',
      err: ['Tourner de 60° pour un triangle (il faut l’angle extérieur 120°).'] }
  ],
  rules: ['Un script commence par un événement.', 'Exécution de haut en bas.', 'Répéter n fois pour éviter les répétitions.', 'Angle de rotation d’un polygone régulier : 360° ÷ n.'],
  summary: ['Interface de Scratch.', 'Événements.', 'Mouvements et coordonnées.', 'Boucles.'],
  glossary: [['Lutin', 'كائن (Sprite)', 'Personnage programmable.'], ['Script', 'نصّ برمجي', 'Suite de blocs.'], ['Boucle', 'حلقة', 'Répétition d’instructions.'], ['Algorithme', 'خوارزمية', 'Suite d’étapes pour résoudre un problème.']]
}),
I({
  id: 'i7e', fr: 'Scratch : conditions, capteurs et interactions', ar: 'Scratch: الشروط والمستشعرات والتفاعل',
  goals: ['Utiliser « si … alors » et « si … alors … sinon ».', 'Utiliser les capteurs : touche pressée, touche un lutin, demander/réponse.', 'Créer une interaction avec l’utilisateur.'],
  intro: 'Un jeu réagit au joueur : si la flèche est pressée, le personnage bouge ; s’il touche un obstacle, il perd. C’est le rôle des conditions et des capteurs.',
  concepts: [
    { h: 'Conditions', fr: 'الشروط',
      body: '<p>Le bloc <b>« si &lt;condition&gt; alors »</b> n’exécute ses blocs que si la condition est vraie. <b>« si … alors … sinon »</b> choisit entre deux actions. On le place souvent dans une boucle « répéter indéfiniment » pour tester en permanence.</p><pre><code>répéter indéfiniment\n    si touche flèche droite pressée alors\n        ajouter 10 à x\n    si touche le lutin Obstacle alors\n        dire Perdu ! pendant 2 secondes</code></pre>',
      simple: 'إذا الشرط صحيح ⇐ يعمل، وإلّا ⇐ يعدّي.',
      ex: { q: 'Pourquoi met-on le test « touche flèche pressée » dans « répéter indéfiniment » ?', steps: ['Sinon le test n’est fait qu’une seule fois au démarrage.', 'Dans la boucle, il est vérifié en continu pendant le jeu.'] } },
    { h: 'Capteurs et dialogue', fr: 'المستشعرات والحوار',
      body: tb(['Capteur', 'Rôle'], [['touche … pressée ?', 'détecte le clavier'], ['touche le lutin / la couleur ?', 'détecte une collision'], ['demander … et attendre', 'pose une question ; la saisie est dans « réponse »'], ['distance de …, souris x / y', 'position']]),
      simple: 'المستشعر يخلّي البرنامج «يحسّ» بلاعب: كلافيي، اصطدام، جواب.',
      ex: { q: 'Écrire l’algorithme d’un quiz : demander « 7 × 8 ? » et répondre « Bravo » ou « Faux ».', steps: ['demander 7 × 8 ? et attendre.', 'si réponse = 56 alors dire Bravo.', 'sinon dire Faux.'] },
      memo: 'Condition dans une boucle = test permanent.',
      err: ['Placer un test de touche en dehors de toute boucle.'] }
  ],
  rules: ['si … alors : action conditionnelle.', 'si … alors … sinon : deux branches.', 'Les capteurs renvoient vrai ou faux (ou une valeur).', 'demander → réponse.'],
  summary: ['Instructions conditionnelles.', 'Capteurs.', 'Interaction avec l’utilisateur.'],
  glossary: [['Condition', 'شرط', 'Expression vraie ou fausse.'], ['Capteur', 'مستشعر', 'Bloc qui détecte un état.'], ['Collision', 'اصطدام', 'Contact entre deux lutins.']]
})
]);
TR.addEx('7', {
  i7a: [
    { t: 'match', d: 1, q: 'Associer :', pairs: [['Clavier', 'entrée'], ['Écran', 'sortie'], ['Clé USB', 'stockage']], e: 'Périphériques.' },
    { t: 'mcq', d: 1, q: 'Windows et Android sont :', o: ['des navigateurs', 'des systèmes d’exploitation', 'des antivirus', 'des processeurs'], a: 1, e: 'Logiciels de base.' },
    { t: 'tf', d: 2, q: 'La mémoire vive (RAM) garde les fichiers après l’extinction.', a: false, e: 'Elle est temporaire.' }
  ],
  i7b: [
    { t: 'num', d: 1, q: 'Nombre de pixels d’une image 100 × 50 ?', a: 5000, e: '100 × 50.' },
    { t: 'mcq', d: 2, q: 'Format adapté à une image avec fond transparent :', o: ['JPG', 'PNG', 'MP3', 'DOCX'], a: 1, e: 'PNG gère la transparence.' }
  ],
  i7c: [
    { t: 'mcq', d: 1, q: 'Pour chercher une expression exacte, on utilise :', o: ['les parenthèses', 'les guillemets', 'le signe +', 'les majuscules'], a: 1, e: '"expression".' },
    { t: 'tf', d: 2, q: 'On peut publier la photo d’un camarade sans son accord.', a: false, e: 'Droit à l’image.' }
  ],
  i7d: [
    { t: 'num', d: 2, q: 'Angle de rotation pour dessiner un hexagone régulier (°) ?', a: 60, e: '360 ÷ 6.' },
    { t: 'mcq', d: 1, q: 'Un script Scratch commence en général par un bloc :', o: ['mouvement', 'événement', 'son', 'stylo'], a: 1, e: 'Ex. drapeau vert.' }
  ],
  i7e: [
    { t: 'mcq', d: 1, q: 'Pour choisir entre deux actions, on utilise :', o: ['répéter', 'si … alors … sinon', 'attendre', 'aller à'], a: 1, e: 'Deux branches.' },
    { t: 'mcq', d: 2, q: 'Après « demander … et attendre », la saisie est stockée dans :', o: ['x', 'réponse', 'direction', 'costume'], a: 1, e: 'Bloc « réponse ».' }
  ]
});
})();
