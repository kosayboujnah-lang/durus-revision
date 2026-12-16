/* 8ème — Français */
(function () {
var tb = TR.tb;
function F(o) { o.subj = 'fr'; o.lang = 'fr'; return o; }
TR.add('8', [
F({
  id: 'fr8a', fr: 'Récit intégrant un passage descriptif', ar: 'قصّة تتضمّن مقطعًا وصفيًّا',
  goals: ['Organiser une description avec des indicateurs de lieu.', 'Accorder les adjectifs qualificatifs.', 'Faire appel aux cinq sens.'],
  intro: 'Dans un récit, la description fait une pause : le temps s’arrête pour montrer un lieu ou un personnage.',
  concepts: [
    { h: 'Organiser la description', fr: 'تنظيم الوصف',
      body: '<p>On choisit un <b>point de vue</b> (où est l’observateur ?) et un <b>ordre</b>. On utilise des <b>indicateurs de lieu</b> : au premier plan, au fond, à gauche, à droite, au-dessus, en face, au loin.</p><p>On mobilise les <b>sens</b> : la vue (couleurs, formes), l’ouïe (bruits), l’odorat (parfums), le toucher, le goût.</p>',
      simple: 'وصّف بالترتيب: au premier plan، au fond… واستعمل الحواس.',
      ex: { q: 'Organiser la description d’un marché.', steps: ['Vue d’ensemble : une place animée.', 'Premier plan : étals de fruits colorés.', 'Au fond : la mosquée ; sons des marchands, odeur des épices.'] } },
    { h: 'L’accord de l’adjectif', fr: 'مطابقة الصفة',
      body: tb(['Masculin', 'Féminin', 'Règle'], [['petit', 'petite', '+ e'], ['joyeux', 'joyeuse', '-eux → -euse'], ['actif', 'active', '-if → -ive'], ['ancien', 'ancienne', '-en → -enne'], ['blanc', 'blanche', 'irrégulier'], ['beau / bel', 'belle', 'irrégulier']]) +
        '<p>Au pluriel on ajoute en général <b>-s</b> ; -al → -aux (des chemins étroits, des repas familiaux).</p>',
      simple: 'الصفة تتّبع الاسم: مؤنّث ولا جمع.',
      ex: { q: 'Accorder : « des maisons (ancien) et (blanc) ».', steps: ['maisons : féminin pluriel.', 'des maisons anciennes et blanches.'] },
      memo: 'Point de vue + ordre + sens + adjectifs accordés.',
      err: ['Oublier l’accord au pluriel : « des fleurs rouge ».'] }
  ],
  rules: ['La description utilise l’imparfait.', 'Indicateurs de lieu pour l’ordre.', 'L’adjectif s’accorde en genre et en nombre.'],
  summary: ['Point de vue et ordre.', 'Les cinq sens.', 'Accord de l’adjectif.'],
  glossary: [['Point de vue', 'زاوية النظر', 'Position de l’observateur.'], ['Indicateur de lieu', 'مؤشّر مكاني', 'Mot qui situe.'], ['Accord', 'مطابقة', 'Changement de forme selon le nom.']]
}),
F({
  id: 'fr8b', fr: 'Récit intégrant un dialogue : discours direct et indirect', ar: 'قصّة تتضمّن حوارًا: الكلام المباشر وغير المباشر',
  goals: ['Distinguer discours direct et indirect.', 'Transformer un discours direct en discours indirect.', 'Concorder les temps.'],
  intro: 'On peut rapporter les paroles d’un personnage telles quelles (discours direct) ou les intégrer au récit (discours indirect).',
  concepts: [
    { h: 'Direct et indirect', fr: 'المباشر وغير المباشر',
      body: tb(['', 'Discours direct', 'Discours indirect'], [['Exemple', 'Il dit : « Je suis fatigué. »', 'Il dit qu’il est fatigué.'], ['Ponctuation', 'deux-points, guillemets', 'pas de guillemets'], ['Pronoms', 'je, tu', 'il, elle'], ['Lien', '—', 'que, si, ce que, où, quand…']]),
      simple: 'المباشر: الكلام كيف ما هو بين « ». غير المباشر: نحكيوه بـ que.',
      ex: { q: 'Transformer : Elle demande : « Tu viens ? »', steps: ['Question totale → si.', 'tu → je/il selon le contexte : Elle me demande si je viens.'] } },
    { h: 'La concordance des temps', fr: 'توافق الأزمنة',
      body: '<p>Si le verbe introducteur est au <b>passé</b>, les temps changent :</p>' +
        tb(['Discours direct', 'Discours indirect (après un passé)'], [['présent', 'imparfait'], ['passé composé', 'plus-que-parfait'], ['futur', 'conditionnel présent']]) +
        '<p>Il a dit : « Je partirai demain. » → Il a dit qu’il partirait le lendemain.</p>',
      simple: 'كي الفعل الأوّل في الماضي، الأزمنة ترجع لتالي.',
      ex: { q: 'Transformer : Il a dit : « J’ai perdu mes clés. »', steps: ['passé composé → plus-que-parfait.', 'Il a dit qu’il avait perdu ses clés.'] },
      memo: 'présent → imparfait ; futur → conditionnel.',
      err: ['Garder les guillemets au discours indirect.'] }
  ],
  rules: ['Discours direct : « … ».', 'Discours indirect : que / si + changement de pronoms.', 'Concordance après un verbe au passé.', 'demain → le lendemain ; hier → la veille.'],
  summary: ['Discours direct.', 'Discours indirect.', 'Concordance des temps.'],
  glossary: [['Discours direct', 'الكلام المباشر', 'Paroles rapportées telles quelles.'], ['Discours indirect', 'الكلام غير المباشر', 'Paroles intégrées au récit.'], ['Concordance', 'توافق', 'Accord des temps.']]
}),
F({
  id: 'fr8c', fr: 'Écrire à quelqu’un : lettre de demande', ar: 'رسالة طلب',
  goals: ['Rédiger une lettre formelle de demande.', 'Employer le conditionnel de politesse.', 'Utiliser les formules de politesse adaptées.'],
  intro: 'Pour demander une information ou une autorisation à un adulte (directeur, association), on écrit une lettre formelle polie et précise.',
  concepts: [
    { h: 'Structure de la lettre formelle', fr: 'هيكل الرسالة الرسمية',
      body: tb(['Partie', 'Contenu'], [['Expéditeur (en haut à gauche)', 'nom, adresse'], ['Destinataire (à droite)', 'Monsieur le Directeur…'], ['Lieu et date', 'Tunis, le 5 avril'], ['Objet', 'Objet : demande d’autorisation'], ['Formule d’appel', 'Monsieur le Directeur,'], ['Corps', 'présentation, demande, justification, remerciement'], ['Formule finale', 'Veuillez agréer, Monsieur, l’expression de mes salutations respectueuses.']]),
      simple: 'رسالة رسمية: شكون باعث، لمن، الموضوع، الطلب، وتحيّة رسمية.',
      ex: { q: 'Écrire l’objet d’une lettre pour organiser une sortie de classe.', steps: ['Objet : demande d’autorisation pour une sortie pédagogique.'] } },
    { h: 'Le conditionnel de politesse', fr: 'الشرطي للتأدّب',
      body: '<p>Le conditionnel adoucit une demande : <b>je voudrais</b>, <b>pourriez-vous</b>, <b>j’aimerais</b>, <b>il serait possible</b>. Formation : radical du futur + terminaisons de l’imparfait (-ais, -ais, -ait, -ions, -iez, -aient).</p>',
      simple: 'je voudrais أحسن من je veux.',
      ex: { q: 'Rendre polie : « Je veux une information. »', steps: ['Je voudrais une information.', 'Ou : Pourriez-vous me donner une information ?'] },
      memo: 'Futur + -ais = conditionnel.' }
  ],
  rules: ['Lettre formelle : objet, vouvoiement, formule finale.', 'Conditionnel de politesse.', 'Demande claire et justifiée.'],
  summary: ['Structure.', 'Formules de politesse.', 'Conditionnel.'],
  glossary: [['Objet', 'الموضوع', 'Sujet de la lettre.'], ['Expéditeur', 'المرسِل', 'Celui qui écrit.'], ['Conditionnel', 'الشرطي', 'Mode de la politesse.']]
}),
F({
  id: 'fr8d', fr: 'Texte argumentatif : cause et conséquence', ar: 'نصّ حجاجي: السبب والنتيجة',
  goals: ['Exprimer la cause et la conséquence.', 'Construire un paragraphe argumentatif.', 'Annoncer et conclure.'],
  intro: 'Pour convaincre, on explique pourquoi (cause) et ce qui en résulte (conséquence).',
  concepts: [
    { h: 'Cause et conséquence', fr: 'السبب والنتيجة',
      body: tb(['Rapport', 'Outils', 'Exemple'], [['Cause', 'parce que, car, puisque, à cause de, grâce à', 'Il a réussi grâce à son travail.'], ['Conséquence', 'donc, alors, c’est pourquoi, si bien que, par conséquent', 'Il a travaillé, si bien qu’il a réussi.']]) +
        '<p><b>Grâce à</b> introduit une cause positive, <b>à cause de</b> une cause négative.</p>',
      simple: 'parce que للسبب، donc للنتيجة.',
      ex: { q: 'Compléter : « La route est glissante ___ la pluie. » (grâce à / à cause de)', steps: ['Cause négative.', 'à cause de la pluie.'] } },
    { h: 'Le paragraphe argumentatif', fr: 'الفقرة الحجاجية',
      body: '<p>Un paragraphe = <b>une idée</b>. On commence par l’argument, on l’explique, on donne un exemple, puis on conclut : « Il faut protéger les arbres. <b>En effet</b>, ils produisent de l’oxygène. <b>Par exemple</b>, une forêt purifie l’air d’une ville. <b>Donc</b>, planter un arbre, c’est protéger notre santé. »</p>',
      simple: 'كل فقرة: حجّة، شرح، مثال، نتيجة.',
      ex: { q: 'Quelle phrase sert d’exemple : « Lire est utile. En effet, cela développe l’imagination. Ainsi, Le Petit Prince m’a fait voyager. »', steps: ['La 3e phrase donne un cas concret (« Ainsi, … »).'] },
      memo: 'Argument → explication → exemple → conclusion.' }
  ],
  rules: ['Cause : parce que, car, puisque.', 'Conséquence : donc, si bien que.', 'Une idée par paragraphe.'],
  summary: ['Exprimer la cause.', 'Exprimer la conséquence.', 'Construire un paragraphe.'],
  glossary: [['Cause', 'سبب', 'Origine d’un fait.'], ['Conséquence', 'نتيجة', 'Résultat.'], ['Paragraphe', 'فقرة', 'Bloc d’une idée.']]
})
]);
TR.addEx('8', {
  fr8a: [
    { t: 'mcq', d: 1, q: 'Féminin de « joyeux » :', o: ['joyeuxe', 'joyeuse', 'joyeuze', 'joyeuxse'], a: 1, e: '-eux → -euse.' },
    { t: 'mcq', d: 1, q: 'Indicateur de lieu :', o: ['soudain', 'au fond', 'parce que', 'ensuite'], a: 1, e: 'Au fond.' }
  ],
  fr8b: [
    { t: 'mcq', d: 2, q: 'Il a dit : « Je viendrai. » → Il a dit qu’il…', o: ['viendra', 'viendrait', 'vient', 'venait'], a: 1, e: 'Futur → conditionnel.' },
    { t: 'mcq', d: 2, q: 'Elle demande : « Tu as faim ? » → Elle demande…', o: ['que j’ai faim', 'si j’ai faim', 'qu’as-tu faim', 'où j’ai faim'], a: 1, e: 'Question totale → si.' }
  ],
  fr8c: [
    { t: 'mcq', d: 1, q: 'Forme polie :', o: ['Je veux', 'Je voudrais', 'Donne-moi', 'Il faut'], a: 1, e: 'Conditionnel.' },
    { t: 'tf', d: 1, q: 'Dans une lettre formelle, on tutoie le destinataire.', a: false, e: 'On vouvoie.' }
  ],
  fr8d: [
    { t: 'match', d: 2, q: 'Associer :', pairs: [['parce que', 'cause'], ['si bien que', 'conséquence'], ['par exemple', 'illustration']], e: 'Connecteurs.' },
    { t: 'mcq', d: 2, q: '« Il a gagné ___ son entraînement. »', o: ['à cause de', 'grâce à', 'donc', 'si bien que'], a: 1, e: 'Cause positive.' }
  ]
});
})();
