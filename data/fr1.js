/* 1ère secondaire — Français */
(function () {
var tb = TR.tb;
function F(o) { o.subj = 'fr'; o.lang = 'fr'; return o; }
TR.add('1', [
F({
  id: 'fr101', fr: 'Le texte narratif : schéma actantiel et rythme', ar: 'النصّ السردي: النموذج العاملي والإيقاع',
  goals: ['Analyser les forces d’un récit avec le schéma actantiel.', 'Identifier le rythme : scène, sommaire, pause, ellipse.', 'Produire un récit intégrant description et dialogue.'],
  intro: 'Au lycée, on n’analyse plus seulement ce qui se passe, mais comment le récit est construit : qui agit, pour quoi, et à quelle vitesse l’histoire est racontée.',
  concepts: [
    { h: 'Le schéma actantiel', fr: 'النموذج العاملي',
      body: tb(['Actant', 'Question', 'Exemple (un élève veut réussir son bac)'], [['Sujet', 'Qui agit ?', 'l’élève'], ['Objet', 'Que cherche-t-il ?', 'la réussite'], ['Destinateur', 'Qui le pousse ?', 'son ambition, sa famille'], ['Destinataire', 'Pour qui ?', 'lui-même, ses parents'], ['Adjuvants', 'Qui l’aide ?', 'un professeur, un ami'], ['Opposants', 'Qui le gêne ?', 'la paresse, une maladie']]),
      simple: 'شكون يحبّ شنوّة، شكون يعاونو وشكون يعطّلو.',
      ex: { q: 'Dans un conte, un prince veut sauver une princesse ; une fée l’aide ; un dragon l’en empêche. Identifier sujet, objet, adjuvant, opposant.', steps: ['Sujet : le prince ; objet : sauver la princesse.', 'Adjuvant : la fée ; opposant : le dragon.'] } },
    { h: 'Le rythme du récit', fr: 'إيقاع السرد',
      body: tb(['Procédé', 'Effet', 'Exemple'], [['Scène', 'temps du récit ≈ temps de l’histoire (dialogue)', '« — Où vas-tu ? — Au port. »'], ['Sommaire', 'accélère : beaucoup d’événements en peu de mots', '« Les années passèrent… »'], ['Pause', 'l’histoire s’arrête (description)', 'description d’un paysage'], ['Ellipse', 'saute une période', '« Dix ans plus tard… »']]),
      simple: 'الراوي يسرّع (sommaire, ellipse) ولا يبطّأ (pause) ولا يمشي عادي (scène).',
      ex: { q: 'Quel procédé : « Trois jours plus tard, il revint. » ?', steps: ['Trois jours ne sont pas racontés.', 'C’est une ellipse.'] },
      memo: 'Scène, sommaire, pause, ellipse.' }
  ],
  rules: ['Six actants : sujet, objet, destinateur, destinataire, adjuvant, opposant.', 'Le rythme varie selon les procédés.', 'La description crée une pause.'],
  summary: ['Schéma actantiel.', 'Rythme narratif.', 'Production d’un récit.'],
  glossary: [['Actant', 'عامل', 'Force agissante du récit.'], ['Adjuvant', 'مساعد', 'Ce qui aide le sujet.'], ['Ellipse', 'حذف', 'Période passée sous silence.']]
}),
F({
  id: 'fr102', fr: 'Texte explicatif et argumentatif', ar: 'النصّ التفسيري والحجاجي',
  goals: ['Reconnaître les procédés explicatifs.', 'Distinguer les types d’arguments.', 'Rédiger un paragraphe explicatif ou argumentatif.'],
  intro: 'Expliquer, c’est faire comprendre (pourquoi ? comment ?) ; argumenter, c’est faire adhérer à une opinion. Les deux utilisent des procédés précis.',
  concepts: [
    { h: 'Procédés explicatifs', fr: 'أساليب التفسير',
      body: tb(['Procédé', 'Marques', 'Exemple'], [['Définition', 'est, désigne, on appelle', 'La photosynthèse est…'], ['Reformulation', 'c’est-à-dire, autrement dit', 'les herbivores, c’est-à-dire les animaux qui mangent des plantes'], ['Exemple', 'par exemple, ainsi, comme', 'comme le blé'], ['Cause / conséquence', 'car, donc, ainsi', 'L’eau s’évapore car elle est chauffée.'], ['Comparaison', 'comme, de même que', 'Le cœur fonctionne comme une pompe.']]),
      simple: 'نفسّر بالتعريف، إعادة الصياغة، الأمثلة والتشبيه.',
      ex: { q: 'Quel procédé : « Le volcan est actif, autrement dit il peut entrer en éruption » ?', steps: ['« autrement dit » introduit une reformulation.'] } },
    { h: 'Types d’arguments', fr: 'أنواع الحجج',
      body: tb(['Type', 'Exemple'], [['Argument logique (fait, chiffre)', 'Le tabac cause de nombreux décès chaque année.'], ['Argument d’autorité', 'Selon les médecins, le sport protège le cœur.'], ['Argument d’expérience', 'Moi-même, j’ai progressé grâce à la lecture.'], ['Argument par l’exemple', 'Ainsi, cette ville a réduit sa pollution en développant le vélo.']]),
      simple: 'حجّة بالأرقام، حجّة بقول خبير، حجّة بالتجربة، حجّة بالمثال.',
      ex: { q: 'Type : « D’après l’UNESCO, l’éducation réduit la pauvreté. »', steps: ['On s’appuie sur une institution reconnue.', 'Argument d’autorité.'] },
      memo: 'Expliquer : définir, reformuler, illustrer. Argumenter : convaincre.' }
  ],
  rules: ['Le texte explicatif répond à pourquoi / comment.', 'Procédés : définition, reformulation, exemple, comparaison.', 'Arguments : logique, autorité, expérience, exemple.'],
  summary: ['Procédés explicatifs.', 'Types d’arguments.', 'Paragraphe structuré.'],
  glossary: [['Reformulation', 'إعادة صياغة', 'Dire autrement.'], ['Argument d’autorité', 'حجّة السلطة', 'Appui sur un expert.'], ['Explicatif', 'تفسيري', 'Qui fait comprendre.']]
}),
F({
  id: 'fr103', fr: 'Lire des textes variés : les figures de style', ar: 'قراءة نصوص متنوّعة: الصور البلاغية',
  goals: ['Identifier les principales figures de style.', 'Interpréter leur effet.', 'Utiliser l’analyse dans un commentaire de texte.'],
  intro: 'Les écrivains jouent avec les mots pour créer des images et des émotions. Reconnaître une figure ne suffit pas : il faut dire son effet.',
  concepts: [
    { h: 'Figures d’analogie et d’insistance', fr: 'صور التشبيه والتأكيد',
      body: tb(['Figure', 'Définition', 'Exemple'], [['Comparaison', 'rapprochement avec un outil (comme, tel…)', 'Ses yeux brillent comme des étoiles.'], ['Métaphore', 'rapprochement sans outil', 'Ses yeux sont des étoiles.'], ['Personnification', 'attribuer des traits humains à une chose', 'La ville dort.'], ['Hyperbole', 'exagération', 'Je meurs de faim.'], ['Anaphore', 'répétition en début de phrase ou de vers', '« Paris outragé, Paris brisé… »']]),
      simple: 'comparaison فيها comme، métaphore بلاش comme.',
      ex: { q: 'Identifier : « Le vent hurlait dans la nuit. »', steps: ['« hurler » est une action humaine ou animale attribuée au vent.', 'Personnification : elle rend le vent menaçant.'] } },
    { h: 'Figures d’opposition et d’atténuation', fr: 'صور التقابل والتلطيف',
      body: tb(['Figure', 'Définition', 'Exemple'], [['Antithèse', 'rapprochement de deux idées opposées', 'Il est riche de pauvreté.'], ['Oxymore', 'deux termes contradictoires accolés', 'une obscure clarté'], ['Euphémisme', 'atténuer une réalité dure', 'Il nous a quittés (= il est mort).'], ['Litote', 'dire moins pour suggérer plus', 'Ce n’est pas mauvais (= c’est très bon).']]),
      simple: 'antithèse: زوز أفكار متعاكسين. euphémisme: نخفّفو كلمة قاسية.',
      ex: { q: 'Quelle figure dans « un silence assourdissant » ?', steps: ['« silence » et « assourdissant » se contredisent et sont accolés.', 'Oxymore.'] },
      memo: 'Identifier → expliquer → interpréter l’effet.' }
  ],
  rules: ['Comparaison : avec outil ; métaphore : sans outil.', 'Personnification : chose humanisée.', 'Antithèse / oxymore : opposition.', 'Toujours préciser l’effet.'],
  summary: ['Analogie.', 'Insistance.', 'Opposition.', 'Atténuation.'],
  glossary: [['Figure de style', 'صورة بلاغية', 'Procédé d’expression.'], ['Métaphore', 'استعارة', 'Comparaison sans outil.'], ['Hyperbole', 'مبالغة', 'Exagération.']]
})
]);
TR.addEx('1', {
  fr101: [
    { t: 'mcq', d: 2, q: 'Dans le schéma actantiel, ce qui aide le sujet est :', o: ['l’opposant', 'l’adjuvant', 'le destinataire', 'l’objet'], a: 1, e: 'Adjuvant.' },
    { t: 'mcq', d: 2, q: '« Des années passèrent sans nouvelles » :', o: ['scène', 'pause', 'sommaire', 'dialogue'], a: 2, e: 'Accélération.' }
  ],
  fr102: [
    { t: 'mcq', d: 1, q: '« c’est-à-dire » introduit :', o: ['une définition', 'une reformulation', 'une opposition', 'une conséquence'], a: 1, e: 'Reformulation.' },
    { t: 'mcq', d: 2, q: '« Selon les scientifiques, … » est un argument :', o: ['d’expérience', 'd’autorité', 'par l’absurde', 'affectif'], a: 1, e: 'Autorité.' }
  ],
  fr103: [
    { t: 'match', d: 2, q: 'Associer :', pairs: [['La mer chante', 'personnification'], ['Il est fort comme un lion', 'comparaison'], ['une obscure clarté', 'oxymore'], ['Je te l’ai dit mille fois', 'hyperbole']], e: 'Figures.' },
    { t: 'mcq', d: 1, q: '« Il nous a quittés » pour « il est mort » :', o: ['litote', 'euphémisme', 'antithèse', 'métaphore'], a: 1, e: 'Atténuation.' }
  ]
});
})();
