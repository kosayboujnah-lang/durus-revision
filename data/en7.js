/* 7ème — English */
(function () {
var tb = TR.tb;
function E(o) { o.subj = 'en'; o.lang = 'fr'; o.tl = 'en'; return o; }
TR.add('7', [
E({
  id: 'en7a', fr: 'Grammar: present simple and present continuous', ar: 'القواعد: المضارع البسيط والمضارع المستمرّ',
  goals: ['Form the present simple and the present continuous.', 'Choose the right tense (habit or action now).', 'Make negatives and questions.'],
  intro: 'English has two present tenses: one for habits and facts, one for actions happening now.',
  concepts: [
    { h: 'Present simple', fr: 'المضارع البسيط',
      body: '<p>Use: <b>habits, routines, facts</b>. Key words: always, usually, often, sometimes, never, every day.</p>' +
        tb(['Form', 'Example'], [['I / you / we / they + verb', 'I play football every Sunday.'], ['he / she / it + verb + <b>s</b>', 'She plays the piano.'], ['Negative', 'He <b>doesn’t</b> play. / They <b>don’t</b> play.'], ['Question', '<b>Does</b> she play? / <b>Do</b> you play?']]) +
        '<p>Spelling: watch → watches, go → goes, study → studies.</p>',
      simple: 'العادة = present simple. مع he/she/it زيد s.',
      ex: { q: 'Complete: “My brother (watch) TV every evening.”', steps: ['Habit → present simple.', 'he → verb + es after -ch: My brother watches TV every evening.'] } },
    { h: 'Present continuous', fr: 'المضارع المستمرّ',
      body: '<p>Use: <b>actions happening now</b>. Key words: now, at the moment, look!, listen!</p>' +
        tb(['Form', 'Example'], [['am / is / are + verb-<b>ing</b>', 'I am reading. She is running.'], ['Negative', 'They aren’t sleeping.'], ['Question', 'Are you listening?']]) +
        '<p>Spelling: run → running, write → writing, swim → swimming.</p>',
      simple: 'توّا = be + ing.',
      ex: { q: 'Choose: “Look! The baby (sleep / is sleeping).”', steps: ['“Look!” shows an action now.', 'The baby is sleeping.'] },
      memo: 'Every day → present simple. Now → present continuous.',
      err: ['Forgetting the -s: “She play” ✗ → “She plays” ✓.', '“I am go” ✗ → “I am going” ✓.'] }
  ],
  rules: ['Present simple for habits and facts.', 'he / she / it + s.', 'Present continuous = be + verb-ing for now.', 'do / does for questions and negatives in the present simple.'],
  summary: ['Present simple.', 'Present continuous.', 'Time expressions.'],
  glossary: [['habit', 'عادة', 'Something you do regularly.'], ['now', 'توّا / الآن', 'At this moment.'], ['spelling', 'الكتابة الصحيحة', 'How a word is written.']]
}),
E({
  id: 'en7b', fr: 'Communicative functions: introducing yourself and others', ar: 'وظائف التواصل: التعريف بالنفس وبالآخرين',
  goals: ['Greet people and introduce yourself.', 'Ask for and give personal information.', 'Describe a person.'],
  intro: 'Meeting someone new? You need a few simple expressions to greet, introduce and ask questions.',
  concepts: [
    { h: 'Greeting and introducing', fr: 'التحيّة والتعريف',
      body: tb(['Function', 'Expressions'], [['Greeting', 'Hello! / Hi! / Good morning.'], ['Introducing yourself', 'My name is… / I’m… / I’m twelve years old. / I’m from Sousse.'], ['Introducing someone', 'This is my friend Amira.'], ['Responding', 'Nice to meet you. / Nice to meet you too.'], ['Leaving', 'Goodbye! / See you later!']]),
      simple: 'Hello، My name is…، Nice to meet you.',
      ex: { q: 'Complete the dialogue: A: “Hi, I’m Sami.” B: “…”', steps: ['B: “Hello Sami, I’m Lina. Nice to meet you.”'] } },
    { h: 'Personal information and description', fr: 'المعلومات الشخصية والوصف',
      body: tb(['Question', 'Answer'], [['What’s your name?', 'My name is Youssef.'], ['How old are you?', 'I’m thirteen.'], ['Where are you from?', 'I’m from Tunisia.'], ['What’s your hobby?', 'I like drawing.'], ['What does he look like?', 'He is tall and has short black hair.']]) +
        '<p>Order of adjectives: size → age → colour: “a <b>small old red</b> car”.</p>',
      simple: 'What / How old / Where باش تسأل.',
      ex: { q: 'Ask the question: “I’m fourteen.”', steps: ['The answer gives the age.', 'How old are you?'] },
      memo: 'What? How old? Where? What … like?' }
  ],
  rules: ['Greet → introduce → respond.', 'Wh- questions for personal information.', 'Adjectives come before the noun.'],
  summary: ['Greetings.', 'Introductions.', 'Personal information.', 'Describing people.'],
  glossary: [['greet', 'يسلّم', 'Say hello.'], ['hobby', 'هواية', 'Free-time activity.'], ['tall', 'طويل', 'High in height.']]
}),
E({
  id: 'en7c', fr: 'Process writing: a short paragraph', ar: 'الكتابة المرحلية: فقرة قصيرة',
  goals: ['Follow the writing steps: plan, draft, revise.', 'Write a topic sentence and supporting sentences.', 'Use capitals, punctuation and linkers.'],
  intro: 'Good writing is a process: you do not write the final text immediately; you plan, write a draft, then correct it.',
  concepts: [
    { h: 'The writing process', fr: 'مراحل الكتابة',
      body: tb(['Step', 'What to do'], [['1. Brainstorm', 'list ideas and words'], ['2. Plan', 'choose and order the ideas'], ['3. Draft', 'write a first version'], ['4. Revise and edit', 'check grammar, spelling, punctuation'], ['5. Final copy', 'write it neatly']]),
      simple: 'أفكار، ترتيب، مسودّة، تصحيح، نسخة نهائية.',
      ex: { q: 'Topic: “My best friend”. Give three ideas for brainstorming.', steps: ['Name and age.', 'Physical description and personality.', 'What we do together.'] } },
    { h: 'A good paragraph', fr: 'فقرة جيّدة',
      body: '<p>A paragraph has a <b>topic sentence</b> (main idea), <b>supporting sentences</b> (details, examples) and a <b>concluding sentence</b>. Use linkers: <b>and, but, because, also, first, then, finally</b>. Start sentences with a <b>capital letter</b>; use a capital for names, countries, days (Monday), and the pronoun <b>I</b>.</p>',
      simple: 'جملة رئيسية، تفاصيل، خاتمة، والحرف الكبير في البداية.',
      ex: { q: 'Correct: “my friend ali lives in tunis and he like football.”', steps: ['Capitals: My, Ali, Tunis.', 'Verb: he likes.', 'My friend Ali lives in Tunis and he likes football.'] },
      memo: 'Topic sentence → details → conclusion.' }
  ],
  rules: ['Plan before writing.', 'One main idea per paragraph.', 'Capitals and full stops.', 'Revise your draft.'],
  summary: ['Writing steps.', 'Paragraph structure.', 'Mechanics: capitals and punctuation.'],
  glossary: [['draft', 'مسودّة', 'First version.'], ['topic sentence', 'الجملة الرئيسية', 'Main idea.'], ['linker', 'رابط', 'Connecting word.']]
})
]);
TR.addEx('7', {
  en7a: [
    { t: 'fill', d: 1, q: 'She ___ (go) to school by bus every day.', a: [['goes']], e: 'he/she/it + es.' },
    { t: 'mcq', d: 2, q: 'Listen! Somebody ___ at the door.', o: ['knock', 'knocks', 'is knocking', 'knocking'], a: 2, e: 'Action now.' },
    { t: 'mcq', d: 2, q: '___ your father work in a bank?', o: ['Do', 'Does', 'Is', 'Are'], a: 1, e: 'he → does.' }
  ],
  en7b: [
    { t: 'mcq', d: 1, q: 'Answer to “Nice to meet you”:', o: ['I’m fine.', 'Nice to meet you too.', 'Goodbye.', 'I’m twelve.'], a: 1, e: 'Polite reply.' },
    { t: 'match', d: 2, q: 'Match questions and answers:', pairs: [['How old are you?', 'I’m thirteen.'], ['Where are you from?', 'From Bizerte.'], ['What’s your hobby?', 'Reading.']], e: 'Personal information.' }
  ],
  en7c: [
    { t: 'order', d: 1, q: 'Put the writing steps in order:', items: ['Brainstorm', 'Plan', 'Draft', 'Revise', 'Final copy'], e: 'Process writing.' },
    { t: 'mcq', d: 1, q: 'Which needs a capital letter?', o: ['football', 'monday', 'school', 'book'], a: 1, e: 'Days: Monday.' }
  ]
});
})();
