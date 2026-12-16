/* 8ème — English */
(function () {
var tb = TR.tb;
function E(o) { o.subj = 'en'; o.lang = 'fr'; o.tl = 'en'; return o; }
TR.add('8', [
E({
  id: 'en8a', fr: 'Grammar: past simple and past continuous', ar: 'القواعد: الماضي البسيط والماضي المستمرّ',
  goals: ['Form the past simple of regular and irregular verbs.', 'Use the past continuous for background actions.', 'Combine both tenses with when and while.'],
  intro: 'To tell a story in English, we use the past simple for completed actions and the past continuous for actions in progress.',
  concepts: [
    { h: 'Past simple', fr: 'الماضي البسيط',
      body: '<p>Regular verbs: + <b>-ed</b> (play → played, stop → stopped, study → studied). Irregular verbs must be learned:</p>' +
        tb(['Base form', 'Past simple'], [['go', 'went'], ['see', 'saw'], ['have', 'had'], ['take', 'took'], ['buy', 'bought'], ['write', 'wrote']]) +
        '<p>Negative and question with <b>did</b> + base form: I <b>didn’t go</b>. <b>Did</b> you <b>see</b> it?</p>',
      simple: 'الماضي: ed، والأفعال الشاذّة نحفظوها. في السؤال did + الفعل بلا تغيير.',
      ex: { q: 'Make a question: “They visited Carthage.”', steps: ['Use did + base form.', 'Did they visit Carthage?'] } },
    { h: 'Past continuous', fr: 'الماضي المستمرّ',
      body: '<p>Form: <b>was / were + verb-ing</b>. Use: an action in progress at a moment in the past, often interrupted by a short action.</p><p>I <b>was reading</b> <b>when</b> the phone <b>rang</b>. <b>While</b> she <b>was cooking</b>, he <b>was setting</b> the table.</p>',
      simple: 'كنت نعمل حاجة (was + ing) وفجأة صارت حاجة (past simple).',
      ex: { q: 'Complete: “We (play) football when it (start) to rain.”', steps: ['Long action → past continuous: were playing.', 'Short action → past simple: started.', 'We were playing football when it started to rain.'] },
      memo: 'Long action: was/were + ing. Short action: past simple.',
      err: ['“Did you went?” ✗ → “Did you go?” ✓.'] }
  ],
  rules: ['Regular verbs: -ed.', 'Irregular verbs: learn the list.', 'did + base form in questions and negatives.', 'was/were + -ing for actions in progress.'],
  summary: ['Past simple.', 'Irregular verbs.', 'Past continuous.', 'When / while.'],
  glossary: [['irregular', 'شاذّ', 'Does not follow the -ed rule.'], ['while', 'بينما', 'During the time that.'], ['interrupt', 'يقطع', 'Stop an action.']]
}),
E({
  id: 'en8b', fr: 'Communicative functions: suggestions, invitations, directions', ar: 'وظائف التواصل: الاقتراح والدعوة والإرشاد',
  goals: ['Make, accept and refuse suggestions and invitations.', 'Ask for and give directions.'],
  intro: 'Planning an outing with friends or finding your way in a new town requires some useful expressions.',
  concepts: [
    { h: 'Suggestions and invitations', fr: 'الاقتراح والدعوة',
      body: tb(['Function', 'Expressions'], [['Suggesting', 'Let’s go to the beach. / Why don’t we…? / How about going…?'], ['Inviting', 'Would you like to come to my party?'], ['Accepting', 'Great idea! / I’d love to. / Sure!'], ['Refusing politely', 'Sorry, I can’t. I have to study. / I’d love to, but…']]),
      simple: 'Let’s… / How about + ing… والرفض بأدب: Sorry, I can’t.',
      ex: { q: 'Refuse politely: “Would you like to play tennis on Saturday?”', steps: ['Thank and give a reason.', 'I’d love to, but I’m visiting my grandparents on Saturday.'] } },
    { h: 'Directions', fr: 'الإرشاد',
      body: tb(['Asking', 'Giving'], [['Excuse me, where is the post office?', 'Go straight ahead.'], ['How can I get to the station?', 'Turn left / right at the traffic lights.'], ['Is there a bank near here?', 'It’s next to / opposite / between… / on your left.']]),
      simple: 'go straight، turn left / right، next to، opposite.',
      ex: { q: 'Give directions: the museum is after the second street on the right.', steps: ['Go straight ahead and take the second street on the right. The museum is there.'] },
      memo: 'Let’s + base form ; How about + verb-ing.' }
  ],
  rules: ['Let’s + base verb.', 'How about / What about + -ing.', 'Refuse politely with a reason.', 'Prepositions of place: next to, opposite, between.'],
  summary: ['Suggesting.', 'Inviting, accepting, refusing.', 'Directions.'],
  glossary: [['suggest', 'يقترح', 'Propose an idea.'], ['opposite', 'مقابل', 'In front of, across.'], ['traffic lights', 'الأضواء', 'Road signals.']]
}),
E({
  id: 'en8c', fr: 'Process writing: an informal email', ar: 'الكتابة المرحلية: رسالة إلكترونية غير رسمية',
  goals: ['Organise an informal email.', 'Use appropriate openings and closings.', 'Tell news using past tenses.'],
  intro: 'Writing to a friend or a pen friend is a common task: give news, ask questions and keep a friendly tone.',
  concepts: [
    { h: 'Structure', fr: 'الهيكل',
      body: tb(['Part', 'Example'], [['Greeting', 'Dear Tom, / Hi Sara,'], ['Opening', 'Thanks for your email. How are you?'], ['Body', 'news, description, questions (one paragraph per topic)'], ['Closing', 'Write back soon. / Hope to hear from you.'], ['Signing off', 'Love, / Best wishes, / Take care, + your name']]),
      simple: 'Hi…، شكرًا على رسالتك، أخبارك، Write soon، والإسم.',
      ex: { q: 'Write an opening sentence for a reply.', steps: ['Thanks for your email, it was great to hear from you!'] } },
    { h: 'Language', fr: 'اللغة',
      body: '<ul><li>Informal style: contractions (I’m, I’ve, didn’t), exclamations.</li><li>Past simple to tell news: “Last week, we went to Djerba.”</li><li>Questions to keep contact: “What about you? How was your holiday?”</li><li>Linkers: first, then, after that, finally, because.</li></ul>',
      simple: 'أسلوب ودّي، اختصارات، وأحداث في الماضي.',
      ex: { q: 'Write two sentences about last weekend.', steps: ['Last Saturday I went to the cinema with my cousins.', 'We watched a funny film and then we ate pizza.'] },
      memo: 'Greeting → opening → news → questions → closing.' }
  ],
  rules: ['Informal greeting and closing.', 'One paragraph per topic.', 'Past simple for news.', 'Ask questions to the reader.'],
  summary: ['Email structure.', 'Informal language.', 'Telling news.'],
  glossary: [['pen friend', 'صديق بالمراسلة', 'Friend you write to.'], ['contraction', 'اختصار', 'I’m = I am.'], ['sign off', 'يختم', 'End the letter.']]
})
]);
TR.addEx('8', {
  en8a: [
    { t: 'fill', d: 1, q: 'Yesterday we ___ (go) to the zoo.', a: [['went']], e: 'Irregular verb.' },
    { t: 'mcq', d: 2, q: 'I ___ TV when you called me.', o: ['watched', 'was watching', 'am watching', 'watch'], a: 1, e: 'Action in progress.' },
    { t: 'mcq', d: 2, q: '___ you finish your homework?', o: ['Do', 'Did', 'Was', 'Were'], a: 1, e: 'Past question.' }
  ],
  en8b: [
    { t: 'mcq', d: 1, q: 'How about ___ to the park?', o: ['go', 'going', 'to go', 'went'], a: 1, e: 'How about + -ing.' },
    { t: 'mcq', d: 2, q: 'A polite refusal:', o: ['No!', 'Sorry, I can’t. I’m busy.', 'Great idea!', 'Let’s go.'], a: 1, e: 'Reason + apology.' }
  ],
  en8c: [
    { t: 'mcq', d: 1, q: 'A good informal closing:', o: ['Yours faithfully', 'Best wishes', 'Dear Sir', 'To whom it may concern'], a: 1, e: 'Informal.' },
    { t: 'tf', d: 1, q: 'Contractions are common in informal emails.', a: true, e: 'I’m, didn’t…' }
  ]
});
})();
