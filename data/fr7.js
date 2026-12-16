/* 7ème — Français */
(function () {
var tb = TR.tb;
function F(o) { o.subj = 'fr'; o.lang = 'fr'; return o; }
TR.add('7', [
F({
  id: 'fr7a', fr: 'Produire un récit simple', ar: 'إنتاج قصّة بسيطة',
  goals: ['Connaître le schéma narratif.', 'Employer le passé simple et l’imparfait.', 'Utiliser les connecteurs temporels.'],
  intro: 'Raconter une histoire, c’est présenter des personnages, un lieu, un moment, puis enchaîner des événements jusqu’à une fin.',
  concepts: [
    { h: 'Le schéma narratif', fr: 'البنية السردية',
      body: tb(['Étape', 'Contenu', 'Indices'], [['Situation initiale', 'qui ? où ? quand ? situation calme', 'imparfait : « Il était une fois… »'], ['Élément perturbateur', 'un événement change tout', '« Soudain… », « Un jour… »'], ['Péripéties', 'actions des personnages', '« Alors… », « Ensuite… »'], ['Dénouement', 'le problème est résolu', '« Finalement… »'], ['Situation finale', 'nouvel équilibre', '« Depuis ce jour… »']]),
      simple: 'البداية هادية، حاجة تصير، أحداث، حلّ، ونهاية.',
      ex: { q: 'Quel est l’élément perturbateur : « Sami jouait dans le jardin. Soudain, un chien s’échappa et le poursuivit… » ?', steps: ['Situation initiale : Sami jouait (imparfait).', 'Élément perturbateur : un chien s’échappa (passé simple, introduit par « soudain »).'] } },
    { h: 'Les temps du récit', fr: 'أزمنة السرد',
      body: '<p><b>L’imparfait</b> sert au décor, aux descriptions et aux habitudes. <b>Le passé simple</b> sert aux actions brèves et successives.</p>' +
        tb(['Verbe', 'Imparfait (il)', 'Passé simple (il)', 'Passé simple (ils)'], [['marcher', 'il marchait', 'il marcha', 'ils marchèrent'], ['finir', 'il finissait', 'il finit', 'ils finirent'], ['prendre', 'il prenait', 'il prit', 'ils prirent'], ['être', 'il était', 'il fut', 'ils furent'], ['avoir', 'il avait', 'il eut', 'ils eurent']]),
      simple: 'imparfait للديكور، passé simple للأحداث.',
      ex: { q: 'Conjuguer : « Il (faire) beau. Le garçon (ouvrir) la porte et (sortir). »', steps: ['Décor : Il faisait beau (imparfait).', 'Actions : Le garçon ouvrit la porte et sortit (passé simple).'] },
      memo: 'Imparfait = décor ; passé simple = actions.',
      err: ['Écrire « il marcha » avec un -t : au 1er groupe, la 3e personne du passé simple se termine par -a.'] }
  ],
  rules: ['Cinq étapes du schéma narratif.', 'Imparfait pour décrire, passé simple pour raconter.', 'Les connecteurs organisent la chronologie.'],
  summary: ['Schéma narratif.', 'Imparfait et passé simple.', 'Connecteurs temporels.'],
  glossary: [['Récit', 'قصّة / سرد', 'Histoire racontée.'], ['Péripétie', 'حدث', 'Événement du récit.'], ['Dénouement', 'الحلّ', 'Fin du problème.']]
}),
F({
  id: 'fr7b', fr: 'Récit avec description et répliques', ar: 'قصّة فيها وصف وحوار',
  goals: ['Insérer un court passage descriptif.', 'Écrire une ou deux répliques correctement ponctuées.', 'Choisir des verbes de parole variés.'],
  intro: 'Une description fait « voir » un personnage ou un lieu ; un dialogue fait « entendre » les personnages. Les deux rendent le récit vivant.',
  concepts: [
    { h: 'Décrire', fr: 'الوصف',
      body: '<p>On décrit avec des <b>adjectifs</b>, des <b>compléments du nom</b> et des <b>comparaisons</b> : « une vieille maison aux volets bleus, blanche comme la neige ». On suit un ordre : de loin à près, de haut en bas. Le temps de la description est l’<b>imparfait</b>.</p>',
      simple: 'وصّف بالـ adjectifs والتشبيه، وبالـ imparfait.',
      ex: { q: 'Enrichir : « Il y avait un arbre. »', steps: ['Ajouter des adjectifs : un grand arbre centenaire.', 'Ajouter un complément du nom et une comparaison : un grand arbre centenaire aux branches tordues comme des bras.'] } },
    { h: 'Insérer un dialogue', fr: 'إدراج الحوار',
      body: '<ul><li>Deux-points et guillemets ouvrent le dialogue : <b>Le père dit : « Viens ici ! »</b></li><li>Un tiret marque le changement de personnage.</li><li>Verbes de parole : dire, demander, répondre, crier, murmurer, s’exclamer.</li><li>Une incise inverse sujet et verbe : « Viens, <b>dit le père</b>. »</li></ul>',
      simple: 'الحوار: « … » وتيري كي يتبدّل اللي يحكي.',
      ex: { q: 'Ponctuer : Le maître demanda qui a fini.', steps: ['Le maître demanda : « Qui a fini ? »'] },
      memo: ': « … » et — pour le dialogue.' }
  ],
  rules: ['Description à l’imparfait.', 'Adjectifs, compléments du nom, comparaisons.', 'Dialogue : deux-points, guillemets, tirets.', 'Varier les verbes de parole.'],
  summary: ['Procédés de description.', 'Ponctuation du dialogue.', 'Verbes de parole.'],
  glossary: [['Réplique', 'ردّ / جملة حوار', 'Parole d’un personnage.'], ['Incise', 'جملة اعتراضية', '« dit-il ».'], ['Comparaison', 'تشبيه', 'Rapprochement avec « comme ».']]
}),
F({
  id: 'fr7c', fr: 'Écrire à quelqu’un : la lettre', ar: 'الكتابة إلى شخص: الرسالة',
  goals: ['Respecter la présentation d’une lettre.', 'Adapter le registre au destinataire.', 'Employer le présent et le futur.'],
  intro: 'Inviter un ami, remercier, donner des nouvelles : la lettre (ou le courriel) obéit à des règles de présentation.',
  concepts: [
    { h: 'La présentation', fr: 'الشكل',
      body: tb(['Élément', 'Exemple'], [['Lieu et date (en haut à droite)', 'Sfax, le 12 mars'], ['Formule d’appel', 'Cher Ali, / Chère tante,'], ['Corps de la lettre', 'introduction, nouvelles ou demande, conclusion'], ['Formule finale', 'Amicalement, / Je t’embrasse,'], ['Signature', 'Ton ami Karim']]),
      simple: 'البلاصة والتاريخ، «Cher…»، المحتوى، تحيّة، والإمضاء.',
      ex: { q: 'Quelle formule d’appel pour écrire à son grand-père ?', steps: ['« Cher grand-père, » (registre familier mais respectueux).'] } },
    { h: 'Registre et temps', fr: 'السجلّ والأزمنة',
      body: '<p>Avec un ami : <b>tutoiement</b>, ton familier. Avec un adulte inconnu : <b>vouvoiement</b>, ton courant ou soutenu (« Madame, Monsieur »). On parle du présent (nouvelles) au <b>présent</b> et des projets au <b>futur</b> : « Je viendrai samedi. »</p>',
      simple: 'صاحبك: tu. واحد كبير ما تعرفوش: vous.',
      ex: { q: 'Mettre au futur : « Nous (partir) demain et nous (être) chez vous à midi. »', steps: ['Nous partirons demain et nous serons chez vous à midi.'] },
      memo: 'Lieu-date, appel, corps, formule finale, signature.' }
  ],
  rules: ['Lieu et date en haut à droite.', 'Formule d’appel adaptée.', 'Tu / vous selon le destinataire.', 'Futur pour les projets.'],
  summary: ['Présentation de la lettre.', 'Registre de langue.', 'Présent et futur.'],
  glossary: [['Destinataire', 'المرسَل إليه', 'Personne qui reçoit la lettre.'], ['Vouvoiement', 'المخاطبة بـ vous', 'Forme de politesse.'], ['Formule finale', 'عبارة الختام', 'Salutation de fin.']]
}),
F({
  id: 'fr7d', fr: 'Justifier un choix : texte argumentatif simple', ar: 'تبرير اختيار: نصّ حجاجي بسيط',
  goals: ['Exprimer une opinion.', 'Donner deux arguments avec des exemples.', 'Utiliser les connecteurs logiques.'],
  intro: 'Préférer la mer ou la montagne, le livre ou le film : défendre son choix demande des raisons claires.',
  concepts: [
    { h: 'Opinion, argument, exemple', fr: 'الرأي، الحجّة، المثال',
      body: tb(['Élément', 'Exemple'], [['Opinion', 'Je préfère lire un livre.'], ['Argument 1', 'D’abord, la lecture enrichit mon vocabulaire.'], ['Exemple', 'Grâce aux romans, j’ai appris des mots nouveaux.'], ['Argument 2', 'Ensuite, je peux lire partout.'], ['Conclusion', 'C’est pourquoi le livre reste mon loisir préféré.']]),
      simple: 'رأيك، حجّة أولى مع مثال، حجّة ثانية، وخلاصة.',
      ex: { q: 'Donner un argument et un exemple pour « J’aime le sport ».', steps: ['Argument : le sport est bon pour la santé.', 'Exemple : depuis que je cours, je suis moins fatigué.'] } },
    { h: 'Les connecteurs', fr: 'أدوات الربط',
      body: tb(['Rôle', 'Connecteurs'], [['Exprimer l’opinion', 'je pense que, à mon avis, selon moi'], ['Énumérer', 'd’abord, ensuite, de plus, enfin'], ['Expliquer', 'car, parce que, en effet'], ['Conclure', 'donc, c’est pourquoi, en conclusion']]),
      simple: 'd’abord، ensuite، car، donc…',
      ex: { q: 'Relier : « Je reste à la maison. Il pleut. »', steps: ['Je reste à la maison car il pleut.'] },
      memo: 'Opinion + arguments + exemples + conclusion.' }
  ],
  rules: ['Exprimer clairement son opinion.', 'Un argument = une raison ; un exemple = un fait concret.', 'Connecteurs pour organiser.'],
  summary: ['Opinion.', 'Arguments et exemples.', 'Connecteurs logiques.'],
  glossary: [['Opinion', 'رأي', 'Ce que l’on pense.'], ['Argument', 'حجّة', 'Raison qui justifie.'], ['Connecteur', 'رابط', 'Mot de liaison.']]
})
]);
TR.addEx('7', {
  fr7a: [
    { t: 'order', d: 1, q: 'Ordre du schéma narratif :', items: ['Situation initiale', 'Élément perturbateur', 'Péripéties', 'Dénouement', 'Situation finale'], e: 'Cinq étapes.' },
    { t: 'mcq', d: 2, q: 'Passé simple de « finir » (il) :', o: ['il finissait', 'il finit', 'il finira', 'il a fini'], a: 1, e: 'Il finit.' },
    { t: 'fill', d: 2, q: 'Compléter (être, imparfait) : Il ___ une fois un roi.', a: [['était']], e: 'Imparfait du décor.' }
  ],
  fr7b: [
    { t: 'mcq', d: 1, q: 'Signe qui marque le changement d’interlocuteur :', o: ['la virgule', 'le tiret', 'le point', 'les parenthèses'], a: 1, e: 'Le tiret.' },
    { t: 'mcq', d: 2, q: 'Temps habituel de la description dans un récit au passé :', o: ['passé simple', 'imparfait', 'futur', 'impératif'], a: 1, e: 'Imparfait.' }
  ],
  fr7c: [
    { t: 'mcq', d: 1, q: 'Où place-t-on le lieu et la date ?', o: ['en bas à gauche', 'en haut à droite', 'au milieu', 'après la signature'], a: 1, e: 'En haut à droite.' },
    { t: 'fill', d: 2, q: 'Futur : Nous ___ (venir) samedi.', a: [['viendrons']], e: 'Venir → viendr-.' }
  ],
  fr7d: [
    { t: 'mcq', d: 1, q: 'Connecteur pour conclure :', o: ['d’abord', 'car', 'donc', 'ensuite'], a: 2, e: 'Donc.' },
    { t: 'mcq', d: 2, q: '« Le vélo ne pollue pas » est :', o: ['une opinion', 'un argument', 'une formule d’appel', 'un dialogue'], a: 1, e: 'Une raison.' }
  ]
});
})();
