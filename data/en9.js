/* 9ème — English */
(function () {
var tb = TR.tb;
function E(o) { o.subj = 'en'; o.lang = 'fr'; o.tl = 'en'; return o; }
TR.add('9', [
E({
  id: 'en9a', fr: 'Grammar: present perfect and past simple', ar: 'القواعد: المضارع التامّ والماضي البسيط',
  goals: ['Form the present perfect.', 'Use ever, never, already, yet, for and since.', 'Choose between present perfect and past simple.'],
  intro: 'The present perfect links the past to the present: experiences, recent results, and situations that continue until now.',
  concepts: [
    { h: 'Form and use', fr: 'التكوين والاستعمال',
      body: '<p>Form: <b>have / has + past participle</b>: I have visited, she has eaten, they have gone.</p>' +
        tb(['Use', 'Key words', 'Example'], [['Life experience', 'ever, never', 'Have you ever seen snow?'], ['Recent action / result', 'just, already, yet', 'I have just finished. Have you finished yet?'], ['Duration until now', 'for (a period), since (a starting point)', 'We have lived here for ten years / since 2015.']]),
      simple: 'have/has + participe: حاجة من الماضي مازالت مرتبطة بتوّا.',
      ex: { q: 'for or since: “I have known her ___ 2019” / “___ three years”.', steps: ['2019 is a starting point → since.', 'three years is a period → for.'] } },
    { h: 'Present perfect or past simple?', fr: 'التامّ أم البسيط؟',
      body: '<p>Past simple: <b>finished time</b> (yesterday, last year, in 2010, ago). Present perfect: <b>no precise time</b> or time not finished.</p><p>I <b>have visited</b> Rome. (experience) — I <b>visited</b> Rome <b>last summer</b>. (precise time)</p>',
      simple: 'كان فمّا وقت محدّد (yesterday, ago) ⇐ past simple.',
      ex: { q: 'Choose: “She (has lost / lost) her keys yesterday.”', steps: ['“yesterday” is a finished time.', 'She lost her keys yesterday.'] },
      memo: 'ever, never, just, already, yet, for, since → present perfect.',
      err: ['“I have seen him yesterday” ✗ → “I saw him yesterday” ✓.'] }
  ],
  rules: ['have/has + past participle.', 'for + period ; since + starting point.', 'Precise past time → past simple.'],
  summary: ['Form.', 'Uses.', 'for / since.', 'Contrast with past simple.'],
  glossary: [['past participle', 'اسم المفعول (التصريف الثالث)', 'gone, seen, played.'], ['experience', 'تجربة', 'Something lived.'], ['since', 'منذ', 'From a point in time.']]
}),
E({
  id: 'en9b', fr: 'Grammar: future forms and comparison', ar: 'القواعد: صيغ المستقبل والمقارنة',
  goals: ['Use will and be going to.', 'Form comparatives and superlatives.'],
  intro: 'We talk about the future in different ways, and we compare people and things with comparatives and superlatives.',
  concepts: [
    { h: 'will / be going to', fr: 'will و be going to',
      body: tb(['Form', 'Use', 'Example'], [['will + base form', 'predictions, sudden decisions, promises', 'I think it will rain. / I’ll help you!'], ['be going to + base form', 'plans and intentions, evidence', 'I’m going to study medicine. / Look at the clouds! It’s going to rain.']]),
      simple: 'قرار توّا ⇐ will. مخطّط من قبل ⇐ going to.',
      ex: { q: 'Choose: “We have bought the tickets. We (will travel / are going to travel) to Tozeur.”', steps: ['A plan already decided.', 'We are going to travel to Tozeur.'] } },
    { h: 'Comparatives and superlatives', fr: 'المقارنة والتفضيل',
      body: tb(['Adjective', 'Comparative', 'Superlative'], [['short: tall', 'taller than', 'the tallest'], ['ending in -y: easy', 'easier than', 'the easiest'], ['long: expensive', 'more expensive than', 'the most expensive'], ['good', 'better than', 'the best'], ['bad', 'worse than', 'the worst']]),
      simple: 'كلمة قصيرة: er / est. كلمة طويلة: more / most.',
      ex: { q: 'Complete: “Mount Everest is (high) mountain in the world.”', steps: ['Superlative of a short adjective.', 'Mount Everest is the highest mountain in the world.'] },
      memo: 'short: -er/-est ; long: more/most ; good → better → best.' }
  ],
  rules: ['will: prediction, sudden decision.', 'going to: plan, evidence.', 'than after a comparative.', 'the + superlative.'],
  summary: ['will.', 'be going to.', 'Comparatives.', 'Superlatives.'],
  glossary: [['prediction', 'توقّع', 'What you think will happen.'], ['plan', 'مخطّط', 'Something decided.'], ['compare', 'يقارن', 'Show differences.']]
}),
E({
  id: 'en9c', fr: 'Communicative functions: advice and opinions', ar: 'وظائف التواصل: النصيحة والرأي',
  goals: ['Ask for and give advice.', 'Express, agree and disagree with opinions.'],
  intro: 'Discussing problems and ideas with others requires polite ways to advise and to give your opinion.',
  concepts: [
    { h: 'Advice', fr: 'النصيحة',
      body: tb(['Function', 'Expressions'], [['Asking for advice', 'What should I do? / Can you give me some advice?'], ['Giving advice', 'You should… / You shouldn’t… / If I were you, I would… / Why don’t you…?']]) +
        '<p><b>should + base form</b>: You should sleep earlier. (not “should to sleep”)</p>',
      simple: 'You should + فعل بلا to.',
      ex: { q: 'Give advice: “I’m always tired in class.”', steps: ['You should go to bed earlier.', 'You shouldn’t use your phone late at night.'] } },
    { h: 'Opinions', fr: 'الرأي',
      body: tb(['Function', 'Expressions'], [['Giving an opinion', 'I think… / In my opinion… / I believe…'], ['Agreeing', 'I agree with you. / That’s true. / Exactly!'], ['Disagreeing politely', 'I’m not sure about that. / I see your point, but… / I don’t agree because…']]),
      simple: 'In my opinion… وكي ما توافقش: I see your point, but…',
      ex: { q: 'Disagree politely: “Video games are a waste of time.”', steps: ['I see your point, but some video games improve problem-solving skills.'] },
      memo: 'should + base form ; I think / In my opinion.' }
  ],
  rules: ['should / shouldn’t + base form.', 'If I were you, I would…', 'Justify your opinion with because.', 'Disagree politely.'],
  summary: ['Asking for advice.', 'Giving advice.', 'Opinions, agreement, disagreement.'],
  glossary: [['advice', 'نصيحة', 'Uncountable noun: some advice.'], ['agree', 'يوافق', 'Have the same opinion.'], ['point', 'وجهة نظر', 'Idea in a discussion.']]
}),
E({
  id: 'en9d', fr: 'Reading strategies: skimming, scanning, guessing meaning', ar: 'استراتيجيات القراءة',
  goals: ['Skim a text for the general idea.', 'Scan a text for specific information.', 'Guess the meaning of new words from context.'],
  intro: 'You don’t need to understand every word to understand a text. Good readers use strategies.',
  concepts: [
    { h: 'Skimming and scanning', fr: 'القراءة السريعة والبحث',
      body: tb(['Strategy', 'Purpose', 'How'], [['Skimming', 'get the general idea (gist)', 'read the title, first and last sentences, look at pictures'], ['Scanning', 'find specific information (a date, a name, a number)', 'move your eyes quickly to find the key word'], ['Reading for detail', 'understand everything', 'read carefully, line by line']]),
      simple: 'skim: الفكرة العامّة. scan: تلوّج على معلومة محدّدة.',
      ex: { q: 'Which strategy to find the year a museum opened?', steps: ['You look for a specific number.', 'Scanning.'] } },
    { h: 'Guessing meaning', fr: 'استنتاج المعنى',
      body: '<ul><li>Look at the <b>context</b>: words around the unknown word.</li><li>Identify the <b>word class</b> (noun, verb, adjective).</li><li>Use <b>word parts</b>: un- (not), -ful (full of), -less (without), re- (again).</li></ul><p>“The desert is <b>arid</b>: it rarely rains there.” → arid = very dry.</p>',
      simple: 'افهم الكلمة من الجملة اللي حذاها.',
      ex: { q: 'Guess “careless”: “He is careless; he always loses his things.”', steps: ['care + -less (without).', 'careless = not careful.'] },
      memo: 'Skim for gist, scan for details, use context.' }
  ],
  rules: ['Skim for the main idea.', 'Scan for specific information.', 'Use context and word parts.'],
  summary: ['Skimming.', 'Scanning.', 'Guessing meaning.'],
  glossary: [['gist', 'الفكرة العامّة', 'General idea.'], ['context', 'سياق', 'Surrounding words.'], ['prefix', 'سابقة', 'Part added at the start.']]
})
]);
TR.addEx('9', {
  en9a: [
    { t: 'mcq', d: 2, q: 'I have lived in Monastir ___ 2018.', o: ['for', 'since', 'ago', 'yet'], a: 1, e: 'Starting point.' },
    { t: 'mcq', d: 2, q: 'We ___ the film last night.', o: ['have seen', 'saw', 'see', 'has seen'], a: 1, e: 'Precise past time.' },
    { t: 'fill', d: 1, q: 'Have you ___ (be) to Djerba? (past participle)', a: [['been']], e: 'be → been.' }
  ],
  en9b: [
    { t: 'mcq', d: 2, q: 'The phone is ringing. — I ___ answer it!', o: ['’ll', '’m going to', 'am', 'was'], a: 0, e: 'Sudden decision.' },
    { t: 'mcq', d: 1, q: 'This book is ___ than that one.', o: ['interestinger', 'more interesting', 'most interesting', 'the most interesting'], a: 1, e: 'Long adjective.' },
    { t: 'fill', d: 2, q: 'She is the ___ (good) player in the team.', a: [['best']], e: 'good → best.' }
  ],
  en9c: [
    { t: 'mcq', d: 1, q: 'You ___ drink more water.', o: ['should to', 'should', 'shoulds', 'shouldn’t to'], a: 1, e: 'should + base form.' },
    { t: 'mcq', d: 2, q: 'Polite disagreement:', o: ['You’re wrong!', 'I see your point, but…', 'Exactly!', 'That’s true.'], a: 1, e: 'Polite.' }
  ],
  en9d: [
    { t: 'match', d: 2, q: 'Match strategy and purpose:', pairs: [['Skimming', 'general idea'], ['Scanning', 'specific information'], ['Reading for detail', 'full understanding']], e: 'Reading strategies.' },
    { t: 'mcq', d: 2, q: '“unhappy” means:', o: ['very happy', 'not happy', 'happy again', 'full of happiness'], a: 1, e: 'un- = not.' }
  ]
});
})();
