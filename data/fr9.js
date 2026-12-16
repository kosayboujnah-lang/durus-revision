/* 9ème — Français */
(function () {
var tb = TR.tb;
function F(o) { o.subj = 'fr'; o.lang = 'fr'; return o; }
TR.add('9', [
F({
  id: 'fr9a', fr: 'Le récit : temps et point de vue', ar: 'السرد: الأزمنة ووجهة النظر',
  goals: ['Employer le plus-que-parfait pour l’antériorité.', 'Identifier le point de vue du narrateur.', 'Écrire un récit cohérent intégrant une description.'],
  intro: 'Un bon récit maîtrise la chronologie (ce qui s’est passé avant) et le regard du narrateur (que sait-il ?).',
  concepts: [
    { h: 'Les temps du récit', fr: 'أزمنة السرد',
      body: tb(['Temps', 'Valeur', 'Exemple'], [['Passé simple', 'actions de premier plan', 'Il ouvrit la lettre.'], ['Imparfait', 'arrière-plan, description, habitude', 'Le ciel était gris.'], ['Plus-que-parfait', 'action antérieure à une autre action passée', 'Il comprit qu’il avait oublié ses clés.']]) +
        '<p>Plus-que-parfait = auxiliaire <b>avoir / être à l’imparfait</b> + participe passé : j’avais mangé, elle était partie.</p>',
      simple: 'plus-que-parfait: حاجة صارت قبل حاجة أخرى في الماضي.',
      ex: { q: 'Conjuguer : « Quand je suis arrivé, le train (partir). »', steps: ['Le départ du train précède l’arrivée.', 'Le train était parti (plus-que-parfait).'] } },
    { h: 'Le point de vue', fr: 'وجهة نظر الراوي',
      body: tb(['Point de vue', 'Le narrateur…', 'Indice'], [['Omniscient', 'sait tout, même les pensées de tous', '« Chacun pensait secrètement que… »'], ['Interne', 'voit à travers un personnage', '« Elle aperçut une ombre… »'], ['Externe', 'décrit seulement ce qui se voit, comme une caméra', '« Un homme entra et s’assit. »']]),
      simple: 'الراوي يعرف كلّ شيء؟ ولا يشوف بعيون شخصية؟ ولا كيف الكاميرا؟',
      ex: { q: 'Quel point de vue : « Un homme entra. Il portait un sac. Nul ne savait d’où il venait. » ?', steps: ['On ne connaît pas ses pensées ni son identité.', 'Point de vue externe.'] },
      memo: 'PS = actions ; imparfait = décor ; PQP = antériorité.' }
  ],
  rules: ['Plus-que-parfait = antériorité dans le passé.', 'Trois points de vue : omniscient, interne, externe.', 'Garder le même système de temps.'],
  summary: ['Valeurs des temps.', 'Plus-que-parfait.', 'Points de vue.'],
  glossary: [['Antériorité', 'الأسبقية', 'Ce qui se passe avant.'], ['Narrateur', 'الراوي', 'Celui qui raconte.'], ['Omniscient', 'عليم', 'Qui sait tout.']]
}),
F({
  id: 'fr9b', fr: 'Le dialogue : types et formes de phrases', ar: 'الحوار: أنواع الجمل وأشكالها',
  goals: ['Reconnaître les quatre types de phrases.', 'Transformer une phrase à la forme négative.', 'Poser une question de trois manières.'],
  intro: 'Dans un dialogue, les personnages affirment, questionnent, s’exclament ou ordonnent : chaque intention a son type de phrase.',
  concepts: [
    { h: 'Les types de phrases', fr: 'أنواع الجمل',
      body: tb(['Type', 'Intention', 'Ponctuation', 'Exemple'], [['Déclaratif', 'informer', '.', 'Il pleut.'], ['Interrogatif', 'questionner', '?', 'Viens-tu ?'], ['Exclamatif', 'exprimer une émotion', '!', 'Quelle belle journée !'], ['Impératif (injonctif)', 'ordonner, conseiller', '. ou !', 'Ferme la porte.']]),
      simple: 'كل نيّة عندها نوع جملة: نخبر، نسأل، نتعجّب، نأمر.',
      ex: { q: 'Poser la question de trois manières : « Tu viens. »', steps: ['Intonation : Tu viens ?', 'Est-ce que : Est-ce que tu viens ?', 'Inversion : Viens-tu ?'] } },
    { h: 'Les formes de phrases', fr: 'أشكال الجمل',
      body: '<p>Toute phrase est <b>affirmative</b> ou <b>négative</b>. La négation encadre le verbe conjugué (ou l’auxiliaire) : ne … pas, ne … jamais, ne … plus, ne … rien, ne … personne.</p><p>Je mange → Je <b>ne</b> mange <b>pas</b>. J’ai vu quelqu’un → Je <b>n’</b>ai vu <b>personne</b>.</p>',
      simple: 'النفي: ne قبل الفعل و pas بعدو.',
      ex: { q: 'Mettre à la forme négative : « Il a encore faim. »', steps: ['encore → ne … plus.', 'Il n’a plus faim.'] },
      memo: 'Ne + verbe/auxiliaire + pas.',
      err: ['Oublier « ne » à l’écrit : « J’ai pas faim ».'] }
  ],
  rules: ['Quatre types : déclaratif, interrogatif, exclamatif, impératif.', 'Deux formes : affirmative, négative.', 'La négation encadre le verbe conjugué.'],
  summary: ['Types de phrases.', 'Interrogation.', 'Négation.'],
  glossary: [['Interrogation', 'استفهام', 'Question.'], ['Négation', 'نفي', 'Forme négative.'], ['Inversion', 'قلب', 'Verbe avant le sujet.']]
}),
F({
  id: 'fr9c', fr: 'Le texte informatif', ar: 'النصّ الإخباري',
  goals: ['Organiser une information claire et objective.', 'Utiliser la voix passive.', 'Rédiger une lettre d’information.'],
  intro: 'Informer, c’est transmettre des faits exacts de façon claire et neutre : un compte rendu, une notice, une lettre d’information.',
  concepts: [
    { h: 'Caractéristiques', fr: 'الخصائص',
      body: tb(['Critère', 'Moyens'], [['Clarté', 'titre, paragraphes, une idée par paragraphe'], ['Précision', 'dates, chiffres, lieux, noms'], ['Objectivité', 'pas de « je pense », vocabulaire neutre, 3e personne'], ['Organisation', 'du général au particulier, connecteurs (d’abord, puis, enfin)']]),
      simple: 'تعطي معلومات صحيحة، واضحة، ومن غير رأيك.',
      ex: { q: 'Rendre objectif : « Je trouve que la fête était géniale, il y avait plein de monde. »', steps: ['Supprimer le jugement personnel.', 'La fête a réuni environ deux cents personnes.'] } },
    { h: 'La voix passive', fr: 'المبني للمجهول',
      body: '<p>La voix passive met en valeur l’objet de l’action : « Le musée <b>a été inauguré</b> en 2020 <b>par le ministre</b>. » Formation : <b>être</b> au temps du verbe actif + <b>participe passé</b> accordé avec le sujet. Le complément d’agent (par…) peut être omis.</p>',
      simple: 'passive: être + participe passé، والفاعل بعد par.',
      ex: { q: 'Mettre au passif : « Les élèves ont planté des arbres. »', steps: ['Le COD devient sujet : des arbres.', 'Des arbres ont été plantés par les élèves.'] },
      memo: 'Informer = clair + précis + objectif.' }
  ],
  rules: ['Le texte informatif est objectif.', 'Une idée par paragraphe.', 'Passif : être + participe passé accordé.'],
  summary: ['Clarté, précision, objectivité.', 'Organisation.', 'Voix passive.'],
  glossary: [['Objectif', 'موضوعي', 'Sans opinion personnelle.'], ['Complément d’agent', 'الفاعل في المبني للمجهول', 'par + nom.'], ['Compte rendu', 'تقرير', 'Récit objectif d’un événement.']]
}),
F({
  id: 'fr9d', fr: 'Texte argumentatif : thèse, concession, opposition', ar: 'نصّ حجاجي: الأطروحة والتنازل والمعارضة',
  goals: ['Formuler une thèse et réfuter une thèse adverse.', 'Exprimer la concession et l’opposition.', 'Employer le subjonctif après « bien que ».'],
  intro: 'Un argumentaire solide reconnaît d’abord ce qui est juste chez l’adversaire, puis montre pourquoi sa propre thèse est meilleure.',
  concepts: [
    { h: 'Thèse et réfutation', fr: 'الأطروحة والدحض',
      body: tb(['Élément', 'Exemple (les écrans)'], [['Thèse réfutée', 'Certains pensent que les écrans sont nuisibles.'], ['Concession', 'Certes, un usage excessif fatigue les yeux.'], ['Opposition', 'Cependant, bien utilisés, ils permettent d’apprendre.'], ['Thèse défendue', 'Les écrans sont donc utiles s’ils sont maîtrisés.']]),
      simple: 'نعترف بشويّة صحّ عند الآخر (certes) ومن بعد نردّ (mais).',
      ex: { q: 'Construire une concession sur « Les devoirs sont inutiles ».', steps: ['Certes, les devoirs prennent du temps.', 'Mais ils permettent de consolider les leçons.'] } },
    { h: 'Les outils', fr: 'الأدوات',
      body: tb(['Rapport', 'Outils'], [['Concession', 'certes, il est vrai que, bien que + subjonctif, même si'], ['Opposition', 'mais, cependant, pourtant, en revanche, alors que']]) +
        '<p><b>Bien que</b> est suivi du <b>subjonctif</b> : bien qu’il <b>soit</b> fatigué, bien que nous <b>ayons</b> peu de temps, bien qu’elle <b>fasse</b> des efforts.</p>',
      simple: 'bien que + subjonctif: bien qu’il soit…',
      ex: { q: 'Compléter : « Bien qu’il (pleuvoir), nous sortons. »', steps: ['Subjonctif de pleuvoir : qu’il pleuve.', 'Bien qu’il pleuve, nous sortons.'] },
      memo: 'Certes … mais … ; bien que + subjonctif.',
      err: ['« Bien qu’il est » au lieu de « bien qu’il soit ».'] }
  ],
  rules: ['Concéder avant de réfuter.', 'Opposition : mais, cependant, pourtant.', 'Bien que + subjonctif.'],
  summary: ['Thèse et thèse adverse.', 'Concession.', 'Opposition.', 'Subjonctif.'],
  glossary: [['Thèse', 'أطروحة', 'Opinion défendue.'], ['Concession', 'تنازل', 'Admettre une partie de l’idée adverse.'], ['Réfuter', 'دحض', 'Montrer qu’une idée est fausse.']]
})
]);
TR.addEx('9', {
  fr9a: [
    { t: 'mcq', d: 2, q: '« Il comprit qu’il ___ ses clés. »', o: ['oublie', 'avait oublié', 'oubliera', 'oublierait'], a: 1, e: 'Antériorité → plus-que-parfait.' },
    { t: 'mcq', d: 2, q: 'Le narrateur qui connaît les pensées de tous les personnages a un point de vue :', o: ['externe', 'interne', 'omniscient', 'neutre'], a: 2, e: 'Omniscient.' }
  ],
  fr9b: [
    { t: 'mcq', d: 1, q: '« Quelle belle mer ! » est une phrase :', o: ['déclarative', 'interrogative', 'exclamative', 'impérative'], a: 2, e: 'Émotion.' },
    { t: 'mcq', d: 2, q: 'Forme négative de « Je vois quelqu’un » :', o: ['Je ne vois pas quelqu’un', 'Je ne vois personne', 'Je vois personne', 'Je ne vois rien'], a: 1, e: 'ne … personne.' }
  ],
  fr9c: [
    { t: 'mcq', d: 2, q: 'Passif de « Le vent a cassé la branche » :', o: ['La branche a cassé le vent', 'La branche a été cassée par le vent', 'La branche est cassant', 'Le vent est cassé'], a: 1, e: 'être + participe passé.' },
    { t: 'tf', d: 1, q: 'Un texte informatif exprime surtout l’opinion de l’auteur.', a: false, e: 'Il est objectif.' }
  ],
  fr9d: [
    { t: 'mcq', d: 2, q: '« Bien qu’il ___ malade, il est venu. »', o: ['est', 'soit', 'était', 'sera'], a: 1, e: 'Subjonctif.' },
    { t: 'mcq', d: 1, q: 'Connecteur d’opposition :', o: ['donc', 'cependant', 'car', 'ensuite'], a: 1, e: 'Cependant.' }
  ]
});
})();
