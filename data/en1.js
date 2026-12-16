/* 1ère secondaire — English */
(function () {
var tb = TR.tb;
function E(o) { o.subj = 'en'; o.lang = 'fr'; o.tl = 'en'; return o; }
TR.add('1', [
E({
  id: 'en101', fr: 'Grammar: conditional sentences (types 0, 1, 2)', ar: 'القواعد: الجمل الشرطية',
  goals: ['Form zero, first and second conditionals.', 'Choose the right type according to meaning.', 'Use unless.'],
  intro: 'Conditional sentences express a condition (if…) and its result. The tense depends on how real or likely the situation is.',
  concepts: [
    { h: 'Three types', fr: 'ثلاثة أنواع',
      body: tb(['Type', 'If-clause', 'Main clause', 'Meaning', 'Example'], [['0', 'present simple', 'present simple', 'general truth', 'If you heat ice, it melts.'], ['1', 'present simple', 'will + base form', 'real / likely future', 'If it rains, we will stay home.'], ['2', 'past simple', 'would + base form', 'unreal / imaginary present', 'If I had wings, I would fly.']]) +
        '<p>In type 2, we often use <b>were</b> for all persons: “If I <b>were</b> you, I would apologise.”</p>',
      simple: 'حقيقة دايمة ⇐ 0. ممكن ⇐ 1. خيالي ⇐ 2.',
      ex: { q: 'Complete: “If I (win) the lottery, I (travel) around the world.”', steps: ['Imaginary situation → type 2.', 'If I won the lottery, I would travel around the world.'] } },
    { h: 'Unless and word order', fr: 'unless وترتيب الجملة',
      body: '<p><b>unless</b> = if … not: “You will fail <b>unless</b> you study.” = “You will fail if you don’t study.” The if-clause can come first (with a comma) or second (no comma).</p>',
      simple: 'unless = if not.',
      ex: { q: 'Rewrite with unless: “If you don’t hurry, you’ll miss the bus.”', steps: ['Unless you hurry, you’ll miss the bus.'] },
      memo: '0: present/present ; 1: present/will ; 2: past/would.',
      err: ['“If it will rain…” ✗ → “If it rains…” ✓ (no will in the if-clause).'] }
  ],
  rules: ['No will in the if-clause.', 'Type 1: likely ; type 2: unreal.', 'If I were you…', 'unless = if not.'],
  summary: ['Zero conditional.', 'First conditional.', 'Second conditional.', 'unless.'],
  glossary: [['condition', 'شرط', 'What must happen first.'], ['unreal', 'غير واقعي', 'Imaginary.'], ['clause', 'جملة فرعية', 'Part of a sentence with a verb.']]
}),
E({
  id: 'en102', fr: 'Grammar: the passive voice and reported speech', ar: 'القواعد: المبني للمجهول والكلام المنقول',
  goals: ['Form the passive in different tenses.', 'Report statements and questions.', 'Change tenses, pronouns and time expressions.'],
  intro: 'The passive focuses on the action rather than the doer; reported speech tells what someone said without quoting.',
  concepts: [
    { h: 'The passive voice', fr: 'المبني للمجهول',
      body: '<p>Form: <b>be (in the right tense) + past participle</b>. The doer, if important, comes after <b>by</b>.</p>' +
        tb(['Tense', 'Active', 'Passive'], [['Present simple', 'They grow olives here.', 'Olives are grown here.'], ['Past simple', 'Someone stole my bike.', 'My bike was stolen.'], ['Present perfect', 'They have built a bridge.', 'A bridge has been built.'], ['Future', 'They will open the museum.', 'The museum will be opened.'], ['Modal', 'You must wear a helmet.', 'A helmet must be worn.']]),
      simple: 'be + participe، والفاعل بعد by.',
      ex: { q: 'Make passive: “Ibn Khaldun wrote the Muqaddimah.”', steps: ['Object becomes subject; past simple → was + participle.', 'The Muqaddimah was written by Ibn Khaldun.'] } },
    { h: 'Reported speech', fr: 'الكلام المنقول',
      body: tb(['Direct', 'Reported (after said / asked)'], [['present simple: “I am tired.”', 'He said (that) he was tired.'], ['present continuous', 'past continuous'], ['past simple / present perfect', 'past perfect'], ['will', 'would'], ['can', 'could'], ['Question: “Where do you live?”', 'She asked me where I lived.'], ['Yes/no question: “Are you ready?”', 'He asked if I was ready.']]) +
        '<p>Time expressions: now → then, today → that day, tomorrow → the next day, yesterday → the day before.</p>',
      simple: 'كي تنقل الكلام، الأزمنة ترجع خطوة للتالي.',
      ex: { q: 'Report: She said, “I will call you tomorrow.”', steps: ['will → would ; I → she ; you → me ; tomorrow → the next day.', 'She said she would call me the next day.'] },
      memo: 'Passive: be + pp. Reported: one tense back.',
      err: ['Keeping question word order: “She asked where did I live” ✗ → “where I lived” ✓.'] }
  ],
  rules: ['Passive: be + past participle.', 'by + agent if useful.', 'Backshift of tenses in reported speech.', 'Reported questions use statement word order.'],
  summary: ['Passive voice.', 'Reported statements.', 'Reported questions.'],
  glossary: [['agent', 'الفاعل', 'The doer of the action.'], ['backshift', 'إرجاع الزمن', 'Moving the tense back.'], ['report', 'ينقل', 'Tell what someone said.']]
}),
E({
  id: 'en103', fr: 'Communicative functions: requests, offers and permission', ar: 'وظائف التواصل: الطلب والعرض والاستئذان',
  goals: ['Make polite requests.', 'Make and respond to offers.', 'Ask for, give and refuse permission.'],
  intro: 'Politeness in English often depends on the choice of modal verb: can, could, may, would.',
  concepts: [
    { h: 'Requests and offers', fr: 'الطلب والعرض',
      body: tb(['Function', 'Less formal', 'More formal'], [['Request', 'Can you help me?', 'Could you help me, please? / Would you mind helping me?'], ['Offer', 'Shall I open the window?', 'Would you like me to help you?'], ['Accepting', 'Yes, please. That’s very kind.', ''], ['Refusing', 'No, thanks. I can manage.', '']]) +
        '<p><b>Would you mind + -ing</b>: “Would you mind closing the door?” — answer “Not at all” means you agree.</p>',
      simple: 'Could you…? أكثر أدب من Can you…?',
      ex: { q: 'Make polite: “Give me the salt.”', steps: ['Could you pass me the salt, please?'] } },
    { h: 'Permission', fr: 'الاستئذان',
      body: tb(['Function', 'Expressions'], [['Asking', 'Can I…? / Could I…? / May I…? / Do you mind if I…?'], ['Giving', 'Sure. / Of course. / Go ahead.'], ['Refusing', 'I’m afraid you can’t. / Sorry, but…']]),
      simple: 'May I…? رسمية. Can I…? عادية.',
      ex: { q: 'Ask the teacher for permission to leave early.', steps: ['May I leave a bit earlier today, please?'] },
      memo: 'can < could < may / would (politeness).' }
  ],
  rules: ['Could / Would you…? for polite requests.', 'Would you mind + -ing.', 'May I…? is formal.', 'Refuse politely with a reason.'],
  summary: ['Requests.', 'Offers.', 'Permission.'],
  glossary: [['request', 'طلب', 'Ask for something.'], ['offer', 'عرض', 'Propose to do something.'], ['permission', 'إذن', 'Being allowed.']]
}),
E({
  id: 'en104', fr: 'Writing: an opinion paragraph', ar: 'الكتابة: فقرة رأي',
  goals: ['Write a clear topic sentence stating an opinion.', 'Support it with reasons and examples.', 'Use linkers of addition, contrast and conclusion.'],
  intro: 'An opinion paragraph defends a point of view in a short, organised text. It is a key task in exams.',
  concepts: [
    { h: 'Structure', fr: 'الهيكل',
      body: tb(['Part', 'Example (school uniforms)'], [['Topic sentence', 'In my opinion, school uniforms are a good idea.'], ['Reason 1 + example', 'Firstly, they reduce differences between rich and poor students. For example, nobody is judged for wearing cheap clothes.'], ['Reason 2 + example', 'Secondly, they save time in the morning.'], ['Counter-argument', 'Although some students think uniforms limit their freedom, …'], ['Concluding sentence', 'To sum up, uniforms make school life fairer and easier.']]),
      simple: 'رأي، سبب ومثال، سبب ثاني، رأي مخالف، خلاصة.',
      ex: { q: 'Write a topic sentence for “Should teenagers have smartphones?”', steps: ['I believe teenagers should have smartphones, but with clear rules.'] } },
    { h: 'Linkers', fr: 'الروابط',
      body: tb(['Purpose', 'Linkers'], [['Adding', 'firstly, secondly, moreover, in addition, also'], ['Giving examples', 'for example, for instance, such as'], ['Contrasting', 'however, although, but, on the other hand'], ['Concluding', 'to sum up, in conclusion, all in all']]),
      simple: 'firstly، moreover، however، to sum up.',
      ex: { q: 'Join with a contrast linker: “Social media is useful. It can be addictive.”', steps: ['Social media is useful; however, it can be addictive.'] },
      memo: 'Opinion → reasons + examples → counter-argument → conclusion.' }
  ],
  rules: ['State your opinion in the first sentence.', 'Every reason needs an example.', 'Use varied linkers.', 'End with a concluding sentence.'],
  summary: ['Topic sentence.', 'Reasons and examples.', 'Counter-argument.', 'Linkers.'],
  glossary: [['opinion', 'رأي', 'What you think.'], ['counter-argument', 'الرأي المخالف', 'The opposite view.'], ['moreover', 'إضافة إلى ذلك', 'Linker of addition.']]
})
]);
TR.addEx('1', {
  en101: [
    { t: 'mcq', d: 2, q: 'If it ___ tomorrow, we will cancel the trip.', o: ['will rain', 'rains', 'rained', 'would rain'], a: 1, e: 'Type 1: present in the if-clause.' },
    { t: 'mcq', d: 2, q: 'If I ___ rich, I would help the poor.', o: ['am', 'were', 'will be', 'have been'], a: 1, e: 'Type 2.' },
    { t: 'mcq', d: 1, q: '“Unless” means:', o: ['if', 'if not', 'because', 'when'], a: 1, e: 'unless = if not.' }
  ],
  en102: [
    { t: 'mcq', d: 2, q: 'The Colosseum of El Jem ___ in the 3rd century.', o: ['built', 'was built', 'has built', 'is building'], a: 1, e: 'Past passive.' },
    { t: 'mcq', d: 2, q: 'He said, “I can swim.” → He said he ___ swim.', o: ['can', 'could', 'will', 'may'], a: 1, e: 'can → could.' },
    { t: 'mcq', d: 2, q: 'She asked me ___.', o: ['where did I live', 'where I lived', 'where do I live', 'where lived I'], a: 1, e: 'Statement word order.' }
  ],
  en103: [
    { t: 'mcq', d: 1, q: 'The most polite request:', o: ['Give me your pen.', 'Can you give me your pen?', 'Could you give me your pen, please?', 'Pen!'], a: 2, e: 'Could + please.' },
    { t: 'mcq', d: 2, q: 'Would you mind ___ the window?', o: ['open', 'to open', 'opening', 'opened'], a: 2, e: 'mind + -ing.' }
  ],
  en104: [
    { t: 'mcq', d: 1, q: 'A linker for contrast:', o: ['moreover', 'however', 'for example', 'firstly'], a: 1, e: 'However.' },
    { t: 'order', d: 2, q: 'Order the parts of an opinion paragraph:', items: ['Topic sentence', 'Reasons and examples', 'Counter-argument', 'Concluding sentence'], e: 'Structure.' }
  ]
});
})();
