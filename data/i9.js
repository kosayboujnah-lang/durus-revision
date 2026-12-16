/* 9ème — Informatique */
(function () {
var tb = TR.tb;
function I(o) { o.subj = 'info'; o.lang = 'fr'; return o; }
TR.add('9', [
I({
  id: 'i9a', fr: 'Traces et identité numériques', ar: 'الآثار والهويّة الرقمية',
  goals: ['Définir identité numérique et traces numériques.', 'Distinguer traces volontaires et involontaires.', 'Paramétrer la confidentialité de ses comptes.'],
  intro: 'Chaque recherche, chaque « j’aime », chaque photo publiée laisse une trace. L’ensemble de ces traces forme notre identité numérique.',
  concepts: [
    { h: 'Identité et traces', fr: 'الهويّة والآثار',
      body: tb(['Type de trace', 'Exemples'], [['Volontaire', 'publications, photos, commentaires, profil'], ['Involontaire', 'historique de navigation, cookies, adresse IP, géolocalisation'], ['Laissée par les autres', 'photo où l’on est identifié, mention dans un message']]) +
        '<p>Les <b>cookies</b> sont de petits fichiers déposés par les sites pour mémoriser des informations (préférences, suivi publicitaire).</p>',
      simple: 'كل حاجة تعملها على النت تخلّي أثر، حتى اللي ما تشوفوش.',
      ex: { q: 'Classer : une photo publiée, l’historique du navigateur, un tag d’un ami sur une photo.', steps: ['Photo publiée : trace volontaire.', 'Historique : trace involontaire.', 'Tag par un ami : trace laissée par les autres.'] } },
    { h: 'Protéger sa vie privée', fr: 'حماية الحياة الخاصّة',
      body: '<ul><li>Régler la <b>confidentialité</b> : profil privé, publications visibles par les amis seulement.</li><li>Refuser les cookies non nécessaires.</li><li>Désactiver la géolocalisation inutile.</li><li>Utiliser la navigation privée sur un ordinateur partagé et se déconnecter.</li><li>Faire régulièrement une recherche sur son propre nom.</li></ul><p>En Tunisie, les données personnelles sont protégées par la loi (loi organique de 2004) et une instance nationale de protection des données.</p>',
      simple: 'ردّ بالك على الإعدادات متاع الخصوصية، وما تخلّيش الـ localisation شاعلة بلاش.',
      ex: { q: 'Donner deux réglages pour protéger un compte de réseau social.', steps: ['Mettre le profil en privé.', 'Limiter la visibilité des publications aux amis et désactiver la localisation.'] },
      memo: 'Ce qui est publié est difficile à effacer.' }
  ],
  rules: ['Identité numérique = ensemble des traces.', 'Traces volontaires et involontaires.', 'Paramétrer la confidentialité.', 'Les données personnelles sont protégées par la loi.'],
  summary: ['Identité numérique.', 'Types de traces.', 'Cookies.', 'Protection de la vie privée.'],
  glossary: [['Trace numérique', 'أثر رقمي', 'Information laissée en ligne.'], ['Cookie', 'ملف تعريف الارتباط', 'Petit fichier déposé par un site.'], ['Confidentialité', 'خصوصية', 'Contrôle de ce que les autres voient.']]
}),
I({
  id: 'i9b', fr: 'Outils collaboratifs en ligne', ar: 'الأدوات التشاركية على الخطّ',
  goals: ['Utiliser le stockage en ligne et le partage de fichiers.', 'Organiser un travail de groupe (calendrier, tâches, visioconférence).', 'Choisir l’outil adapté.'],
  intro: 'Le « nuage » (cloud) permet de stocker, partager et modifier des fichiers depuis n’importe quel appareil connecté.',
  concepts: [
    { h: 'Le nuage', fr: 'السحابة',
      body: '<p>Le <b>stockage en ligne</b> conserve les fichiers sur des serveurs distants. Avantages : accès partout, synchronisation, partage par lien, travail simultané. Limites : besoin d’Internet, confidentialité, espace limité.</p><p>Un <b>lien de partage</b> peut donner un accès en lecture, en commentaire ou en modification ; on peut le désactiver.</p>',
      simple: 'ملفّاتك محطوطة في سرفورات بعيدة، تلقاها من أي تلفون ولا PC.',
      ex: { q: 'Quel droit donner au professeur pour qu’il annote sans modifier ?', steps: ['Le droit « commentaire ».'] } },
    { h: 'Organiser un projet', fr: 'تنظيم مشروع',
      body: tb(['Besoin', 'Outil'], [['Rédiger ensemble', 'traitement de texte en ligne'], ['Calculer, tableaux', 'tableur en ligne'], ['Se réunir à distance', 'visioconférence'], ['Planifier', 'agenda partagé'], ['Répartir les tâches', 'liste de tâches / tableau de suivi'], ['Recueillir des avis', 'formulaire en ligne']]),
      simple: 'كل حاجة عندها أداتها: وثيقة، جدول، اجتماع فيديو، أجندة.',
      ex: { q: 'Votre groupe prépare un sondage dans l’école. Quels outils ?', steps: ['Formulaire en ligne pour collecter les réponses.', 'Tableur en ligne pour analyser.', 'Document partagé pour le rapport.'] },
      memo: 'Partager avec le bon niveau de droits.' }
  ],
  rules: ['Le cloud stocke à distance.', 'Droits : lecture, commentaire, modification.', 'Choisir l’outil selon le besoin.'],
  summary: ['Stockage en ligne.', 'Partage et droits.', 'Outils de travail en groupe.'],
  glossary: [['Nuage', 'سحابة (cloud)', 'Services à distance.'], ['Synchronisation', 'مزامنة', 'Mise à jour sur tous les appareils.'], ['Visioconférence', 'اجتماع بالفيديو', 'Réunion à distance.']]
}),
I({
  id: 'i9c', fr: 'Objets communicants', ar: 'الأشياء المتّصلة',
  goals: ['Définir un objet communicant (objet connecté).', 'Identifier capteurs, actionneurs et unité de traitement.', 'Décrire la chaîne d’information.'],
  intro: 'Montre connectée, thermostat intelligent, arrosage automatique : ces objets mesurent, décident et agissent, souvent en communiquant par réseau.',
  concepts: [
    { h: 'Chaîne d’information', fr: 'سلسلة المعلومات',
      body: tb(['Étape', 'Rôle', 'Exemples'], [['Acquérir', 'capteur', 'température, lumière, humidité, bouton, accéléromètre'], ['Traiter', 'microcontrôleur (programme)', 'carte micro:bit, ESP32, Arduino'], ['Communiquer', 'liaison', 'Bluetooth, Wi-Fi, radio'], ['Agir', 'actionneur', 'moteur, LED, buzzer, écran']]),
      simple: 'الحسّاس يقيس، البطاقة تقرّر، والمحرّك ولا الضوء يخدم.',
      ex: { q: 'Arrosage automatique : identifier capteur, traitement et actionneur.', steps: ['Capteur : humidité du sol.', 'Traitement : la carte compare l’humidité à un seuil.', 'Actionneur : pompe (ou électrovanne).'] } },
    { h: 'Avantages et risques', fr: 'الفوائد والمخاطر',
      body: '<p><b>Avantages</b> : confort, économies d’énergie et d’eau, santé, sécurité. <b>Risques</b> : collecte de données personnelles, piratage, dépendance au réseau, consommation électrique et déchets électroniques.</p>',
      simple: 'تسهّل الحياة، أما تلمّ معلومات عليك ولازم تتحمى.',
      ex: { q: 'Citer un risque d’une montre connectée.', steps: ['Elle collecte des données de santé et de position.', 'Ces données peuvent être exploitées ou piratées.'] },
      memo: 'Acquérir → traiter → communiquer → agir.' }
  ],
  rules: ['Capteur = acquisition.', 'Microcontrôleur = traitement.', 'Actionneur = action.', 'Communication sans fil : Bluetooth, Wi-Fi, radio.'],
  summary: ['Définition.', 'Chaîne d’information.', 'Communication.', 'Avantages et risques.'],
  glossary: [['Capteur', 'مستشعر / حسّاس', 'Mesure une grandeur.'], ['Actionneur', 'مشغّل', 'Produit une action.'], ['Microcontrôleur', 'متحكّم دقيق', 'Petit ordinateur sur une puce.']]
}),
I({
  id: 'i9d', fr: 'Programmation d’objets (micro:bit, MakeCode)', ar: 'برمجة الأشياء (micro:bit وMakeCode)',
  goals: ['Connaître les composants de la carte micro:bit.', 'Programmer avec les blocs MakeCode : au démarrage, toujours, si … alors.', 'Utiliser un capteur et la communication radio.'],
  intro: 'La carte micro:bit est un petit ordinateur avec boutons, écran de LED et capteurs. On la programme en blocs avec MakeCode, comme dans Scratch.',
  concepts: [
    { h: 'La carte et ses blocs', fr: 'البطاقة وبلوكاتها',
      body: tb(['Composant', 'Utilisation'], [['Matrice 5 × 5 LED', 'afficher icônes, nombres, texte'], ['Boutons A et B', 'entrées'], ['Accéléromètre', 'détecter secousse et inclinaison'], ['Capteurs de température et de lumière', 'mesurer'], ['Radio / Bluetooth', 'communiquer avec une autre carte'], ['Broches (pins)', 'brancher LED, moteur, capteur externe']]) +
        '<pre><code>au démarrage\n    afficher icône cœur\ntoujours\n    si température (°C) &gt; 30 alors\n        afficher texte "Chaud"\n    sinon\n        effacer l’écran</code></pre>',
      simple: 'micro:bit فيها 25 ضوء، زوز بوتونات وحسّاسات، ونبرمجوها بالبلوكات.',
      ex: { q: 'Combien de LED sur la matrice de la micro:bit ?', steps: ['5 × 5 = 25 LED.'] } },
    { h: 'Communication radio', fr: 'الاتّصال اللاسلكي',
      body: '<p>Deux cartes réglées sur le <b>même groupe radio</b> peuvent échanger des nombres ou des chaînes : « radio envoyer nombre » d’un côté, « quand une donnée est reçue par radio » de l’autre. Exemple : un « talkie » de messages, un compteur de votes, une alarme à distance.</p><pre><code>au démarrage\n    radio définir groupe 7\nlorsque le bouton A est pressé\n    radio envoyer nombre 1\nquand une donnée est reçue par radio (receivedNumber)\n    afficher nombre receivedNumber</code></pre>',
      simple: 'زوز بطاقات في نفس المجموعة يتحاكاو بالراديو.',
      ex: { q: 'Deux cartes n’échangent rien. Que vérifier en premier ?', steps: ['Qu’elles sont sur le même groupe radio.', 'Que le programme a bien été transféré sur chacune.'] },
      memo: 'au démarrage (une fois) / toujours (en boucle).',
      err: ['Mettre une action répétitive dans « au démarrage » : elle ne s’exécute qu’une fois.'] }
  ],
  rules: ['au démarrage : une fois ; toujours : en boucle.', 'si … alors … sinon pour décider.', 'Même groupe radio pour communiquer.'],
  summary: ['Carte micro:bit.', 'Blocs MakeCode.', 'Capteurs.', 'Radio.'],
  glossary: [['Matrice de LED', 'مصفوفة أضواء', 'Écran 5 × 5.'], ['Accéléromètre', 'مقياس التسارع', 'Détecte les mouvements.'], ['Groupe radio', 'مجموعة الراديو', 'Canal commun.']]
}),
I({
  id: 'i9e', fr: 'Applications mobiles (App Inventor)', ar: 'تطبيقات الهاتف الجوّال (App Inventor)',
  goals: ['Distinguer le mode Designer et le mode Blocs.', 'Placer des composants visibles et non visibles.', 'Programmer des événements et tester sur un téléphone.'],
  intro: 'App Inventor permet de créer une vraie application Android en assemblant une interface puis des blocs, sans écrire de code texte.',
  concepts: [
    { h: 'Designer et composants', fr: 'المصمّم والمكوّنات',
      body: '<p>En mode <b>Designer</b>, on construit l’écran (Screen1) avec des <b>composants</b> :</p>' +
        tb(['Visibles', 'Non visibles'], [['Bouton, Label (texte), Zone de texte, Image', 'Son (Player), Minuteur (Clock)'], ['Case à cocher, Liste', 'Synthèse vocale (TextToSpeech), Capteur d’accélération']]) +
        '<p>Chaque composant a des <b>propriétés</b> (texte, couleur, taille…).</p>',
      simple: 'في Designer تعمل شكل التطبيق، وفي Blocs تقولّو شنوّة يعمل.',
      ex: { q: 'Quel composant pour faire lire un texte à voix haute ?', steps: ['TextToSpeech (synthèse vocale), non visible.'] } },
    { h: 'Blocs et test', fr: 'البلوكات والتجربة',
      body: '<p>En mode <b>Blocs</b>, on programme des <b>événements</b> : « quand Bouton1.Clic », « quand Clock1.Timer ». Exemple d’un convertisseur dinars → euros :</p><pre><code>quand BoutonConvertir.Clic\n    mettre LabelRésultat.Texte à ZoneDinar.Texte / taux</code></pre><p>On teste en direct sur un téléphone avec l’application compagnon (AI Companion) ou sur un émulateur, puis on génère le fichier <b>.apk</b>.</p>',
      simple: 'تكتب: كي نضغط البوتون ⇐ أعمل كذا. وتجرّب على تلفونك مباشرة.',
      ex: { q: 'Écrire l’événement d’un bouton qui affiche « Salam » dans Label1.', steps: ['quand Bouton1.Clic', 'mettre Label1.Texte à "Salam".'] },
      memo: 'Designer = interface ; Blocs = comportement.' }
  ],
  rules: ['Designer : interface et propriétés.', 'Blocs : événements et actions.', 'Composants visibles / non visibles.', 'Test via AI Companion, export .apk.'],
  summary: ['App Inventor.', 'Composants.', 'Événements.', 'Test et export.'],
  glossary: [['Composant', 'مكوّن', 'Élément de l’application.'], ['Propriété', 'خاصّية', 'Caractéristique d’un composant.'], ['APK', 'ملف تثبيت', 'Fichier d’installation Android.']]
})
]);
TR.addEx('9', {
  i9a: [
    { t: 'mcq', d: 1, q: 'L’historique de navigation est une trace :', o: ['volontaire', 'involontaire', 'laissée par les autres', 'imprimée'], a: 1, e: 'Laissée sans action délibérée.' },
    { t: 'tf', d: 2, q: 'Un cookie est un petit fichier déposé par un site web.', a: true, e: 'Définition.' }
  ],
  i9b: [
    { t: 'mcq', d: 1, q: 'Pour annoter un document sans le modifier, on donne le droit :', o: ['lecture', 'commentaire', 'modification', 'propriétaire'], a: 1, e: 'Commentaire.' },
    { t: 'mcq', d: 2, q: 'Outil adapté pour recueillir les réponses d’un sondage :', o: ['visioconférence', 'formulaire en ligne', 'retouche photo', 'antivirus'], a: 1, e: 'Formulaire.' }
  ],
  i9c: [
    { t: 'match', d: 2, q: 'Associer :', pairs: [['Capteur d’humidité', 'acquérir'], ['Microcontrôleur', 'traiter'], ['Pompe', 'agir']], e: 'Chaîne d’information.' },
    { t: 'order', d: 2, q: 'Ordre de la chaîne d’information :', items: ['Acquérir', 'Traiter', 'Communiquer', 'Agir'], e: 'Capteur → carte → liaison → actionneur.' }
  ],
  i9d: [
    { t: 'num', d: 1, q: 'Nombre de LED de la matrice micro:bit ?', a: 25, e: '5 × 5.' },
    { t: 'mcq', d: 2, q: 'Un bloc qui s’exécute en boucle sans fin dans MakeCode :', o: ['au démarrage', 'toujours', 'lorsque le bouton A est pressé', 'afficher icône'], a: 1, e: '« toujours ».' }
  ],
  i9e: [
    { t: 'mcq', d: 1, q: 'Dans App Inventor, l’interface se construit en mode :', o: ['Blocs', 'Designer', 'Console', 'Terminal'], a: 1, e: 'Designer.' },
    { t: 'mcq', d: 2, q: 'Composant non visible :', o: ['Bouton', 'Label', 'Clock (minuteur)', 'Image'], a: 2, e: 'Le minuteur.' }
  ]
});
})();
