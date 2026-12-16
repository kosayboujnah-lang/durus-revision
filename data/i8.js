/* 8ème — Informatique */
(function () {
var tb = TR.tb;
function I(o) { o.subj = 'info'; o.lang = 'fr'; return o; }
TR.add('8', [
I({
  id: 'i8a', fr: 'Sécurité de l’environnement de travail', ar: 'أمن بيئة العمل',
  goals: ['Reconnaître les principales menaces : virus, hameçonnage, vol de mot de passe.', 'Créer un mot de passe robuste.', 'Appliquer les bons réflexes : mises à jour, antivirus, sauvegarde.'],
  intro: 'Un ordinateur connecté peut être attaqué. La plupart des attaques réussissent à cause d’une imprudence : un lien cliqué trop vite, un mot de passe trop simple.',
  concepts: [
    { h: 'Les menaces', fr: 'التهديدات',
      body: tb(['Menace', 'Description'], [['Logiciel malveillant (virus, ver, cheval de Troie)', 'programme qui endommage, espionne ou bloque l’ordinateur'], ['Rançongiciel', 'chiffre les fichiers et réclame une rançon'], ['Hameçonnage (phishing)', 'faux message imitant un service connu pour voler des identifiants'], ['Pourriel (spam)', 'messages publicitaires non sollicités, parfois piégés']]),
      simple: 'ما تحلّش رابط ولا ملف جاك من عند واحد ما تعرفوش.',
      ex: { q: 'Un message dit : « Votre compte sera fermé, cliquez ici et entrez votre mot de passe ». Que faire ?', steps: ['C’est probablement de l’hameçonnage (urgence + demande de mot de passe).', 'Ne pas cliquer ; vérifier directement sur le site officiel ; prévenir un adulte.'] } },
    { h: 'Les bons réflexes', fr: 'العادات الصحيحة',
      body: '<ul><li><b>Mot de passe robuste</b> : au moins 12 caractères, mélange de majuscules, minuscules, chiffres et symboles ; différent pour chaque compte ; jamais partagé.</li><li><b>Mises à jour</b> du système et des logiciels (elles corrigent des failles).</li><li><b>Antivirus</b> actif.</li><li><b>Sauvegardes</b> régulières sur un autre support.</li><li>Verrouiller sa session quand on quitte le poste.</li></ul>',
      simple: 'كلمة سرّ طويلة ومختلفة لكل حساب، وعمل الميزات وخبّي نسخة من ملفّاتك.',
      ex: { q: 'Lequel est le plus robuste : « ahmed2010 » ou « Lune!Vert7#Sable » ?', steps: ['« ahmed2010 » : court, prénom + date, facile à deviner.', '« Lune!Vert7#Sable » : long et varié → plus robuste.'] },
      memo: 'Long + varié + unique + secret.',
      err: ['Utiliser le même mot de passe partout.'] }
  ],
  rules: ['Ne pas ouvrir de pièce jointe suspecte.', 'Mot de passe long, varié, unique.', 'Mettre à jour et sauvegarder.', 'Ne jamais communiquer son mot de passe.'],
  summary: ['Logiciels malveillants.', 'Hameçonnage.', 'Mots de passe.', 'Mises à jour, antivirus, sauvegardes.'],
  glossary: [['Hameçonnage', 'تصيّد احتيالي', 'Vol d’identifiants par un faux message.'], ['Antivirus', 'مضادّ الفيروسات', 'Logiciel de protection.'], ['Sauvegarde', 'نسخة احتياطية', 'Copie de sécurité.']]
}),
I({
  id: 'i8b', fr: 'Écriture collaborative, publication et nétiquette', ar: 'الكتابة التشاركية والنشر وآداب الإنترنت',
  goals: ['Travailler à plusieurs sur un même document en ligne.', 'Utiliser commentaires, suggestions et historique des versions.', 'Appliquer les règles de la nétiquette.'],
  intro: 'Avec un document partagé en ligne, toute la classe peut écrire en même temps un exposé, sans s’envoyer des dizaines de fichiers.',
  concepts: [
    { h: 'Document partagé', fr: 'وثيقة مشتركة',
      body: tb(['Fonction', 'Utilité'], [['Partage (lecture / commentaire / modification)', 'choisir ce que chacun peut faire'], ['Commentaires', 'discuter d’un passage sans le modifier'], ['Mode suggestion', 'proposer une modification que l’auteur accepte ou refuse'], ['Historique des versions', 'voir qui a modifié quoi et restaurer une ancienne version']]),
      simple: 'الكل يكتب في نفس الوثيقة، وتنجم ترجع لنسخة قديمة كان صار غلط.',
      ex: { q: 'Un camarade a effacé par erreur une partie de l’exposé. Comment la récupérer ?', steps: ['Ouvrir l’historique des versions.', 'Restaurer la version précédant la suppression.'] } },
    { h: 'Nétiquette', fr: 'آداب الإنترنت',
      body: '<p>La <b>nétiquette</b> regroupe les règles de politesse sur Internet : saluer et signer ses messages, écrire un objet clair, éviter les MAJUSCULES (perçues comme des cris), relire avant d’envoyer, respecter les avis des autres, ne pas transférer de rumeurs, citer ses sources.</p>',
      simple: 'كيف ما تحكي مع الناس بالأدب في الواقع، احكي معاهم هكّا على الإنترنت.',
      ex: { q: 'Corriger ce message : « ENVOIE-MOI LE TRAVAIL VITE ».', steps: ['Ajouter une salutation et une formule de politesse.', 'Écrire en minuscules : « Bonjour, peux-tu m’envoyer ta partie avant ce soir ? Merci. »'] },
      memo: 'Commenter, suggérer, versionner — et rester poli.' }
  ],
  rules: ['Régler les droits de partage.', 'Commenter plutôt qu’effacer.', 'L’historique permet de restaurer.', 'Majuscules = cris.'],
  summary: ['Documents partagés.', 'Commentaires et suggestions.', 'Historique.', 'Nétiquette.'],
  glossary: [['Nétiquette', 'آداب الإنترنت', 'Politesse en ligne.'], ['Historique des versions', 'سجلّ النسخ', 'Liste des états successifs.'], ['Collaboratif', 'تشاركي', 'Fait à plusieurs.']]
}),
I({
  id: 'i8c', fr: 'Création multimédia : son et vidéo', ar: 'الإنتاج متعدّد الوسائط: الصوت والفيديو',
  goals: ['Enregistrer et couper un son.', 'Monter une courte vidéo (découpage, transitions, titres).', 'Choisir le format d’export.'],
  intro: 'Réaliser un podcast ou une petite vidéo pour la classe demande quelques étapes : capter, monter, exporter.',
  concepts: [
    { h: 'Le son numérique', fr: 'الصوت الرقمي',
      body: '<p>Le son est <b>échantillonné</b> : on mesure l’onde des milliers de fois par seconde (ex. 44 100 Hz pour la qualité CD). Formats : <b>WAV</b> (non compressé, lourd), <b>MP3</b> (compressé, léger). Un logiciel audio permet de couper, ajuster le volume, réduire le bruit et mixer plusieurs pistes.</p>',
      simple: 'MP3 خفيف، WAV ثقيل أما بلا ضياع.',
      ex: { q: 'Pourquoi préfère-t-on le MP3 pour partager un podcast ?', steps: ['Le fichier est beaucoup plus léger.', 'Il se télécharge et s’écoute plus vite, avec une qualité suffisante.'] } },
    { h: 'Montage vidéo', fr: 'تركيب الفيديو',
      body: '<p>Une vidéo est une suite d’<b>images</b> (ex. 25 ou 30 images par seconde). Étapes du montage :</p><ol><li>Importer les clips, sons et images.</li><li>Les placer sur la <b>ligne de temps</b> (timeline).</li><li>Couper, ajouter <b>transitions</b>, <b>titres</b> et musique libre de droits.</li><li><b>Exporter</b> (souvent en MP4).</li></ol>',
      simple: 'ترتّب الكليبات على الـ timeline، تقصّ، تزيد عناوين، وتصدّر MP4.',
      ex: { q: 'Combien d’images contient une vidéo de 10 s à 30 images/s ?', steps: ['10 × 30 = 300 images.'] },
      memo: 'Importer → monter → exporter.',
      err: ['Utiliser une musique protégée sans autorisation.'] }
  ],
  rules: ['Son échantillonné ; MP3 compressé.', 'Vidéo = images par seconde.', 'Montage sur une timeline.', 'Export en MP4.'],
  summary: ['Son numérique.', 'Formats audio.', 'Montage vidéo.', 'Export.'],
  glossary: [['Échantillonnage', 'أخذ العيّنات', 'Mesure régulière du signal.'], ['Ligne de temps', 'الخطّ الزمني', 'Zone de montage.'], ['Transition', 'انتقال', 'Effet entre deux plans.']]
}),
I({
  id: 'i8d', fr: 'Scratch : variables et événements', ar: 'Scratch: المتغيّرات والأحداث',
  goals: ['Créer et modifier une variable (score, vies, temps).', 'Utiliser des opérateurs.', 'Faire communiquer des lutins par messages.'],
  intro: 'Pour compter des points ou un temps, un programme a besoin de mémoire : ce sont les variables.',
  concepts: [
    { h: 'Variables et opérateurs', fr: 'المتغيّرات والعمليات',
      body: '<p>Une <b>variable</b> est une case mémoire qui porte un nom et contient une valeur modifiable. Blocs : <b>mettre score à 0</b> (initialiser), <b>ajouter 1 à score</b>. Opérateurs : + − × /, comparaisons (&lt;, =, &gt;), « et », « ou », « non », nombre aléatoire.</p><pre><code>quand drapeau vert cliqué\nmettre score à 0\nrépéter jusqu’à ce que score = 10\n    si touche le lutin Pomme alors\n        ajouter 1 à score</code></pre>',
      simple: 'المتغيّر صندوق فيه قيمة تتبدّل، كيما السكور.',
      ex: { q: 'score vaut 0. On exécute 3 fois « ajouter 2 à score » puis « mettre score à score × 2 ». Valeur finale ?', steps: ['Après 3 ajouts : 6.', 'Puis × 2 : 12.'] } },
    { h: 'Événements et messages', fr: 'الأحداث والرسائل',
      body: '<p>Les lutins communiquent avec <b>« envoyer à tous [message] »</b> et <b>« quand je reçois [message] »</b>. Exemple : quand vies = 0, le joueur envoie « fin » ; l’arrière-plan reçoit « fin » et affiche « Game Over ».</p>',
      simple: 'الكائن يبعث رسالة، والآخر يسمعها ويتصرّف.',
      ex: { q: 'Comment démarrer un niveau 2 quand le score atteint 10 ?', steps: ['Si score = 10 alors envoyer à tous « niveau2 ».', 'Les lutins concernés : quand je reçois « niveau2 », changer d’arrière-plan et de position.'] },
      memo: 'Toujours initialiser une variable au départ.',
      err: ['Oublier « mettre score à 0 » : le score garde la valeur de la partie précédente.'] }
  ],
  rules: ['Variable = nom + valeur.', 'Initialiser au début.', 'Messages pour synchroniser les lutins.'],
  summary: ['Variables.', 'Opérateurs.', 'Boucle jusqu’à.', 'Messages.'],
  glossary: [['Variable', 'متغيّر', 'Case mémoire nommée.'], ['Initialiser', 'تهيئة', 'Donner une valeur de départ.'], ['Message', 'رسالة', 'Signal entre lutins.']]
}),
I({
  id: 'i8e', fr: 'Scratch : programmer un jeu', ar: 'Scratch: برمجة لعبة',
  goals: ['Concevoir un jeu : but, règles, personnages.', 'Écrire l’algorithme avant de programmer.', 'Tester et corriger (déboguer).'],
  intro: 'Un jeu réussi se prépare : on définit d’abord le but et les règles, puis on programme petit à petit en testant chaque étape.',
  concepts: [
    { h: 'Concevoir', fr: 'التصميم',
      body: tb(['Élément', 'Exemple (attrape-fruits)'], [['But', 'attraper 20 fruits'], ['Joueur', 'un panier déplacé avec les flèches'], ['Objets', 'fruits qui tombent depuis une position x aléatoire'], ['Règles', '+1 par fruit attrapé ; −1 vie si un fruit touche le sol ; 3 vies'], ['Fin', 'victoire à 20 points, défaite à 0 vie']]),
      simple: 'قبل ما تبرمج، اكتب الهدف والقواعد.',
      ex: { q: 'Comment faire tomber un fruit depuis un endroit au hasard ?', steps: ['aller à x : nombre aléatoire entre −220 et 220, y : 170.', 'répéter : ajouter −5 à y jusqu’à toucher le panier ou le bord.'] } },
    { h: 'Tester et déboguer', fr: 'الاختبار وتصحيح الأخطاء',
      body: '<p>Un <b>bogue</b> est une erreur dans un programme. Méthode : tester après chaque ajout, observer ce qui se passe, afficher les variables, isoler le script fautif, corriger, re-tester. Demander à un camarade de jouer aide à trouver des problèmes.</p>',
      simple: 'جرّب بعد كل زيادة صغيرة، تلقى الغلطة بالساهل.',
      ex: { q: 'Le score augmente de 10 au lieu de 1 à chaque fruit. Cause probable ?', steps: ['Le test « touche le panier » reste vrai plusieurs fois pendant le contact.', 'Correction : après ajout du point, renvoyer le fruit en haut immédiatement.'] },
      memo: 'Concevoir → programmer par étapes → tester → corriger.' }
  ],
  rules: ['Définir but, règles et fin.', 'Écrire l’algorithme avant.', 'Tester à chaque étape.', 'Un bogue se corrige en isolant sa cause.'],
  summary: ['Conception.', 'Algorithme.', 'Programmation.', 'Débogage.'],
  glossary: [['Bogue', 'خلل برمجي (bug)', 'Erreur dans un programme.'], ['Déboguer', 'تصحيح', 'Trouver et corriger les erreurs.'], ['Aléatoire', 'عشوائي', 'Au hasard.']]
})
]);
TR.addEx('8', {
  i8a: [
    { t: 'mcq', d: 1, q: 'Le mot de passe le plus robuste :', o: ['123456', 'motdepasse', 'Tunis2012', 'k7#Rives!Olive9'], a: 3, e: 'Long et varié.' },
    { t: 'mcq', d: 2, q: 'Un faux message qui demande vos identifiants est :', o: ['un pourriel publicitaire', 'de l’hameçonnage', 'une mise à jour', 'une sauvegarde'], a: 1, e: 'Phishing.' },
    { t: 'tf', d: 1, q: 'Les mises à jour corrigent des failles de sécurité.', a: true, e: 'D’où leur importance.' }
  ],
  i8b: [
    { t: 'mcq', d: 1, q: 'Pour récupérer un passage effacé dans un document partagé :', o: ['le mode plein écran', 'l’historique des versions', 'le correcteur', 'l’impression'], a: 1, e: 'Restaurer une version.' },
    { t: 'tf', d: 1, q: 'Écrire tout en majuscules est perçu comme crier.', a: true, e: 'Nétiquette.' }
  ],
  i8c: [
    { t: 'num', d: 2, q: 'Nombre d’images d’une vidéo de 4 s à 25 images/s ?', a: 100, e: '4 × 25.' },
    { t: 'mcq', d: 1, q: 'Format audio compressé et léger :', o: ['WAV', 'MP3', 'PNG', 'DOCX'], a: 1, e: 'MP3.' }
  ],
  i8d: [
    { t: 'num', d: 2, q: 'score = 5 ; « ajouter 3 à score » puis « mettre score à score − 1 ». Valeur ?', a: 7, e: '5 + 3 − 1.' },
    { t: 'mcq', d: 2, q: 'Pour qu’un lutin réagisse au message « fin », on utilise :', o: ['quand drapeau vert cliqué', 'quand je reçois fin', 'envoyer à tous fin', 'attendre 1 seconde'], a: 1, e: 'Réception d’un message.' }
  ],
  i8e: [
    { t: 'order', d: 2, q: 'Remettre dans l’ordre la démarche :', items: ['Définir le but et les règles', 'Écrire l’algorithme', 'Programmer par étapes', 'Tester et corriger'], e: 'Démarche de projet.' },
    { t: 'mcq', d: 1, q: 'Une erreur dans un programme s’appelle :', o: ['un lutin', 'un bogue', 'une variable', 'un costume'], a: 1, e: 'Bug.' }
  ]
});
})();
