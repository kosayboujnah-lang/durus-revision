/* Durus Revision — البرنامج الرسمي: المستويات، المواد، الفصول.
   مصدر قوائم الفصول: صفحات GoBac لكل مادة (اطّلعنا عليها يوم 13/12/2026)، و college.mourajaa.com لقائمة المواد.
   tri: 1/2/3 = الثلاثي، 0 = على امتداد السنة. في المواد التي لم يحدّد مصدرها الثلاثيات (auto) نوزّع الفصول حسب ترتيب البرنامج. */
var TR = window.TR || (window.TR = {});

TR.LEVELS = [
  { id: '7', ar: 'السابعة أساسي', fr: '7ème année de base', short: '7', cycle: { ar: 'المرحلة الإعدادية', fr: 'Collège' }, gb: '7eme' },
  { id: '8', ar: 'الثامنة أساسي', fr: '8ème année de base', short: '8', cycle: { ar: 'المرحلة الإعدادية', fr: 'Collège' }, gb: '8eme' },
  { id: '9', ar: 'التاسعة أساسي', fr: '9ème année de base', short: '9', cycle: { ar: 'المرحلة الإعدادية', fr: 'Collège' }, gb: '9eme' },
  { id: '1', ar: 'الأولى ثانوي', fr: '1ère année secondaire', short: '1', cycle: { ar: 'التعليم الثانوي', fr: 'Lycée' }, gb: '1ere-secondaire' }
];

TR.SUBJECTS = {
  math: { ar: 'الرياضيات', fr: 'Mathématiques', color: '#2563eb', gb: 'mathematiques' },
  phys: { ar: 'العلوم الفيزيائية', fr: 'Sciences physiques', color: '#7c3aed', gb: 'sciences-physiques' },
  svt: { ar: 'علوم الحياة والأرض', fr: 'Sciences de la vie et de la Terre', color: '#059669', gb: 'svt' },
  tech: { ar: 'التربية التكنولوجية', fr: 'Technologie', color: '#ea580c', gb: 'technique' },
  info: { ar: 'الإعلامية', fr: 'Informatique', color: '#0891b2', gb: 'informatique' },
  ar: { ar: 'العربية', fr: 'Arabe', color: '#b45309', gb: 'arabe' },
  fr: { ar: 'الفرنسية', fr: 'Français', color: '#db2777', gb: 'francais' },
  en: { ar: 'الإنقليزية', fr: 'Anglais', color: '#4f46e5', gb: 'anglais' },
  hg: { ar: 'التاريخ والجغرافيا', fr: 'Histoire-Géographie', color: '#a16207', gb: 'histoire-geographie' },
  civ: { ar: 'التربية المدنية', fr: 'Éducation civique', color: '#0d9488' },
  isl: { ar: 'التربية الإسلامية', fr: 'Éducation islamique', color: '#15803d' }
};

/* lang: لغة تدريس المادة. ch: قائمة الفصول. للتكنولوجيا: [العنوان، الثلاثي، [معرّفات الدروس]]. */
TR.PROG = {
  '7': {
    math: { lang: 'ar', auto: 1, ch: ['الأعداد الصحيحة الطبيعية', 'التعامد والتوازي', 'الزوايا', 'الأعداد العشرية – الأعداد الكسرية', 'التعيين في المستوي', 'التناظر المحوري', 'المثلّثات', 'أنشطة في الجبر', 'الإحصاء والاحتمالات', 'رباعيات الأضلاع', 'الموشور القائم – الأسطوانة الدائرية القائمة', 'القيس (الوحدات والسلّم)'] },
    phys: { lang: 'ar', auto: 1, ch: ['الغلاف الجوّي: الضغط الجوّي', 'الحجم – الكتلة', 'حالات المادّة وتغيّرات الحالة', 'المغانط', 'التيّار الكهربائيّ', 'المادّة في المحيط', 'الماء في الطبيعة', 'الهواء: تلوّثه وطبقة الأوزون', 'دورة الماء في الطبيعة'] },
    svt: { lang: 'ar', auto: 1, ch: ['دراسة وسط بيئي محلي', 'تنوّع الأوساط البيئية', 'الصخور', 'التربة وعلاقتها بالكائنات الحيّة', 'تنوّع الفقاريات وتصنيفها', 'تنوّع اللافقاريات وتصنيفها', 'تنوّع النباتات الزهرية وتصنيفها', 'تنوّع الكائنات الدقيقة', 'الخلية', 'دور الإنسان في المحافظة على التنوّع البيولوجي'] },
    tech: { lang: 'ar', ch: [
      ['المحيط التكنولوجي: المنتج التقني وتطوّره', 1, ['p1']],
      ['التغذية الكهربائية', 1, ['gen7']],
      ['التحكّم: الأزرار والقواطع', 1, ['ctl7']],
      ['الاستقبال: المصباح والمقاوم والصمام', 1, ['el2', 'el3']],
      ['الحماية: الصهيرة', 1, ['saf']],
      ['رسم الدارة وتركيبها ومحاكاتها', 1, ['el1', 'mes']],
      ['الرسم الثلاثي الأبعاد والرسوم التقنية', 2, ['dr1', 'dr2']],
      ['الرسم التقني بالبرمجيات (DAO)', 2, ['dao7']],
      ['عناصر الربط والتثبيت ومخطّط التفكيك والتركيب', 2, ['fix7']],
      ['المواد المستعملة وخاصياتها', 2, ['mat7']],
      ['الطاقة المستعملة: المتجدّدة وغير المتجدّدة', 3, ['en7']],
      ['برمجة لوحات التحكّم', 3, ['prg7']],
      ['إنجاز عمليات تقنية', 3, ['op7']]
    ] },
    info: { lang: 'fr', year: 1, ch: ['Environnement informatique de travail', 'Création de contenus numériques (texte et image)', 'Internet : rechercher, publier, e-réputation', 'Premiers programmes Scratch', 'Scratch : conditions, capteurs et interactions'] },
    ar: { lang: 'ar', auto: 1, ch: ['الجملة البسيطة', 'الأشكال الأساسيّة للجملة الفعليّة', 'الجملة الاسميّة: أشكالها الأساسيّة', 'متمّمات الجملة البسيطة', 'التّواصل الشّفويّ: أداء نصّ سرديّ', 'المطالعة: النّقاش حول قصّة', 'التّواصل الشّفويّ: أداء محفوظة شعريّة', 'إصلاح الإنشاء ودراسة النّصّ', 'التّدرّب على دراسة النّصّ', 'إنتاج نصّ سرديّ', 'اشتقاق الأسماء من الفعل الثّلاثيّ المجرّد', 'الجذر', 'تصريف الفعل المجرّد', 'محور حكايات وأساطير', 'محور المدرسة', 'محور الأطفال في العالم', 'محور الأسرة', 'محور الحيّ', 'محور تونس الجميلة', 'تقنيات النّصّ: السّرد والوصف والحوار والشّعر'] },
    fr: { lang: 'fr', year: 1, ch: ['L’écriture : produire un récit simple', 'L’écriture : récit intégrant des éléments descriptifs / une ou deux répliques', 'L’écriture : écrire à quelqu’un', 'L’écriture : texte argumentatif simple (justifier un choix, une préférence)', 'L’écriture : répondre à des questions (étude de texte)', 'La lecture : lire des textes et des documents variés', 'L’oral : communiquer oralement'] },
    en: { lang: 'en', year: 1, ch: ['Communicative functions and exponents', 'Grammar', 'Input and output materials', 'Process writing', 'Reading and listening skills and strategies', 'Speaking and writing skills and strategies', 'Topics'] },
    hg: { lang: 'ar', auto: 1, ch: ['خرائط العالم', 'الحضارات القديمة في الشّرق واليونان', 'البلاد التّونسيّة في العهدين البونيّ والرّومانيّ', 'نشأة الحضارة العربيّة الإسلاميّة وتطوّرها إلى القرن 5 هـ / 11 م', 'المشاهد الحضريّة والمشاهد الرّيفيّة'] },
    civ: { lang: 'ar', ch: [] },
    isl: { lang: 'ar', ch: [] }
  },
  '8': {
    math: { lang: 'ar', auto: 1, ch: ['التناظر المركزي', 'التعيين في المستوي', 'أنشطة في الحساب', 'مجموعة الأعداد الصحيحة النسبية', 'الزوايا الحاصلة عن تقاطع مستقيمين متوازيين مع مستقيم', 'الجمع والطرح والضرب في المجموعة ℤ', 'الأعداد الكسرية النسبية', 'الجمع والطرح في ℚ', 'المثلثات المتقايسة', 'الضرب والقسمة في مجموعة الأعداد الكسرية النسبية', 'القوى في ℚ', 'رباعيات الأضلاع', 'العبارات الجبرية', 'المعادلات من الدرجة الأولى ذات مجهول واحد', 'الهرم والمخروط والكرة', 'التناسب', 'القيس: الوحدات والسلّم', 'التوازي في الفضاء', 'الإحصاء والاحتمالات'] },
    phys: { lang: 'ar', auto: 1, ch: ['الكتلة الحجمية والأجسام الطافية', 'الطقس والتنبّؤات الجوّية', 'قانون العقد', 'التوتّر الكهربائي', 'ملاءمة المولّد للعنصر المستقبل', 'مصادر الضوء والرؤية والكواشف الضوئيّة', 'الأوساط الضوئيّة', 'الانتشار المستقيم للضوء والحزم الضوئيّة', 'تطبيقات: الغرفة المظلمة، الظلّ، الكسوف والخسوف', 'المحاليل المائية', 'بنية المادّة', 'دور الهواء في الاحتراق'] },
    svt: { lang: 'ar', auto: 1, ch: ['التغذية المعدنية للنبات الأخضر', 'التغذية الكربونية للنبات الأخضر', 'تكاثر النباتات الزهرية', 'الإنتاش والنموّ', 'الفلاحة البيولوجية', 'التغذية عند الحيوان', 'التكاثر عند الطيور', 'النموّ عند الحيوان', 'العلاقات الغذائية', 'التوازن البيئي'] },
    tech: { lang: 'ar', ch: [
      ['التعبير الوظيفي', 1, ['fx8']],
      ['الرسم التقني والإسقاط المتعامد', 1, ['pj8']],
      ['القطاع البسيط', 1, ['cp8']],
      ['مخطّط التفكيك والتركيب', 1, ['ec8']],
      ['الرسم التقني بالحاسوب', 2, ['dao8']],
      ['عناصر التركيب الصناعي', 2, ['ass8']],
      ['المكوّنات الإلكترونية والمراقبة والقياس', 2, ['elc8']],
      ['دارات الإنارة المنزلية', 2, ['hl8']],
      ['خصائص المواد المعدنية', 3, ['met8']],
      ['خصائص المواد البلاستيكية', 3, ['pla8']],
      ['الطاقات المتجدّدة: الشمسية والريحية', 3, ['en8']],
      ['برمجة بطاقات التحكّم', 3, ['prg8']],
      ['إنجاز العمليات التقنية', 3, ['op8']]
    ] },
    info: { lang: 'fr', year: 1, ch: ['Sécurité de l’environnement de travail', 'Écriture collaborative, publication et nétiquette', 'Création multimédia : son et vidéo', 'Scratch : variables et événements', 'Scratch : programmer un jeu'] },
    ar: { lang: 'ar', auto: 1, ch: ['الجملة المركّبة', 'المتمّمات في الجملة المركّبة', 'الوظائف في الجملة الفعليّة المركّبة', 'الوظائف في الجملة الاسميّة المركّبة', 'المحفوظات والعروض: المتقارب والمتدارك والرّمل والرّجز', 'مشاريع المحور الشّفويّة: المقابلة والموقف التّمثيليّ ورواية القصّة', 'المطالعة: النّقاش حول قصّة', 'إصلاح الإنتاج الكتابيّ ودراسة النّصّ', 'التّدرّب على دراسة النّصّ', 'إنتاج نصّ وصفيّ', 'أسماء الحدث وملابساته', 'اشتقاق الأسماء من الفعل المزيد', 'الجنس والعدد في الاسم', 'تصريف الفعل المزيد', 'محور الثّقافة والتّرفيه', 'محور الطّبيعة', 'محور أعلام ومشاهير', 'محور الأحلام والطّموحات', 'محور المدينة والرّيف', 'تقنيات النّصّ: الوصف والحوار والشّعر'] },
    fr: { lang: 'fr', year: 1, ch: ['L’écriture : produire un récit intégrant un court passage descriptif', 'L’écriture : produire un récit intégrant un court dialogue', 'L’écriture : écrire à quelqu’un', 'L’écriture : produire un texte argumentatif simple (justifier un choix)', 'L’écriture : répondre à des questions (étude de texte)', 'La lecture : lire des textes et des documents variés', 'L’oral : communiquer oralement'] },
    en: { lang: 'en', year: 1, ch: ['Communicative functions and exponents', 'Grammar', 'Input and output materials', 'Process writing', 'Reading and listening skills and strategies', 'Speaking and writing skills and strategies', 'Topics'] },
    hg: { lang: 'ar', auto: 1, ch: ['العالم العربيّ الإسلاميّ من القرن 6 هـ (12 م) إلى القرن 10 هـ (16 م)', 'أوروبا الغربيّة من النّهضة إلى الثّورة الصّناعيّة', 'البلاد التّونسيّة من الهيمنة العثمانيّة إلى الحماية', 'خريطة التّفاوت في التّنمية', 'نماذج من العالم المتقدّم', 'نماذج من العالم النّامي'] },
    civ: { lang: 'ar', ch: [] },
    isl: { lang: 'ar', ch: [] }
  },
  '9': {
    math: { lang: 'ar', auto: 1, ch: ['الحسابيات والتعداد', 'مجموعة الأعداد الحقيقية', 'العمليات في ℝ (الجذور التربيعية)', 'القوى في ℝ', 'الترتيب والمقارنة في مجموعة الأعداد الحقيقية', 'المعيّن في المستوي', 'مبرهنة طالس', 'الجداءات المعتبرة والعبارات الجبرية', 'المعادلات والمتراجحات', 'العلاقات القياسية في المثلث القائم', 'الرباعيّات', 'الإحصاء والاحتمالات', 'التعامد في الفضاء', 'القيس: الوحدات البسيطة والمركّبة'] },
    phys: { lang: 'ar', auto: 1, ch: ['الكهرباء الساكنة', 'التيّار الكهربائي المتغيّر', 'الكهرباء المنزلية', 'انعكاس الضوء', 'انكسار الضوء', 'الضوء الأبيض وتحليله', 'الذرّة والاحتراق', 'الرموز الكيميائية والمعادلة الكيميائية', 'المحاليل الشاردية', 'الحوامض والقواعد والـ pH'] },
    svt: { lang: 'ar', auto: 1, ch: ['مفهوم وظيفة الاتّصال', 'دراسة حركة انعكاسية', 'الإبصار', 'الهضم', 'الدم والدورة الدموية', 'التنفس', 'الإخراج', 'البلوغ والجهاز التناسلي والخلايا الجنسية', 'الدورة الجنسية عند المرأة', 'الإخصاب والتعشيش وتنظيم الولادات'] },
    tech: { lang: 'ar', ch: [
      ['الإسقاط العمودي وترقيم الأبعاد', 1, ['pj9']],
      ['القطاع البسيط واللوالب وقراءة الرسم', 1, ['cp9']],
      ['الرسم التقني بالبرمجيات', 1, ['dao9']],
      ['عناصر الربط بين الأعمدة', 2, ['lk9']],
      ['الروابط الميكانيكية', 2, ['lm9']],
      ['الدالات المنطقية الأساسية', 2, ['lg9']],
      ['طرائق إنتاج المعادن', 3, ['met9']],
      ['تخزين الطاقة الكهربائية', 3, ['st9']],
      ['تصنيع المنتج التقني', 3, ['fab9']]
    ] },
    info: { lang: 'fr', year: 1, ch: ['Traces et identité numériques', 'Outils collaboratifs en ligne', 'Objets communicants', 'Programmation d’objets (micro:bit, MakeCode)', 'Applications mobiles (App Inventor)'] },
    ar: { lang: 'ar', auto: 1, ch: ['العدد والمعدود', 'العلاقات بين الجمل', 'الأعمال اللّغويّة: المواقف والانفعالات', 'الحدث في الزمن', 'المحفوظات والعروض: الكامل والوافر والطّويل والبسيط والخفيف', 'التّواصل الشّفويّ: المقابلة', 'التّواصل الشّفويّ: النّقاش حول قضيّة', 'التّواصل الشّفويّ: تقديم محتوى ملفّ', 'المطالعة: أقرأ كتابًا كاملًا وأناقشه', 'إصلاح الإنتاج الكتابيّ ودراسة النّصّ', 'التّدرّب على دراسة النّصّ', 'إنتاج نصّ حجاجيّ', 'معاني صيغ الفعل المزيد', 'المقصور والمنقوص والممدود', 'التّصغير والنّسبة والمصدر الصّناعيّ', 'محور الفنون', 'محور تفاعل الثّقافات والحضارات', 'محور المرأة في المجتمعات المعاصرة', 'محور: مشاغل عالمنا المعاصر', 'محور العمل', 'تقنيات الحجاج في النّصّ'] },
    fr: { lang: 'fr', year: 1, ch: ['L’écriture : produire un récit intégrant une description', 'L’écriture : produire un récit intégrant un dialogue', 'L’écriture : produire un texte informatif (lettre)', 'L’écriture : produire un texte argumentatif simple', 'L’écriture : répondre à des questions (étude de texte)', 'La lecture : lire des textes et des documents variés', 'L’oral : communiquer oralement', 'Les projets de l’année'] },
    en: { lang: 'en', year: 1, ch: ['Communicative functions and exponents', 'Grammar', 'Input and output materials', 'Process writing', 'Reading and listening skills and strategies', 'Speaking and writing skills and strategies', 'Topics'] },
    hg: { lang: 'ar', auto: 1, ch: ['تونس والعالم من الحرب العالميّة الأولى إلى الحرب العالميّة الثّانية', 'العالم بعد الحرب العالميّة الثّانية', 'استقلال بلدان المغرب العربي', 'البلاد التّونسيّة', 'المغرب العربي'] },
    civ: { lang: 'ar', ch: [] },
    isl: { lang: 'ar', ch: [] }
  },
  '1': {
    math: { lang: 'fr', auto: 1, ch: ['Activités de mise à niveau', 'Activités numériques I', 'Angles', 'Activités numériques II', 'Théorème de Thalès et sa réciproque', 'Activités algébriques', 'Rapports trigonométriques d’un angle aigu – Relations métriques', 'Fonctions linéaires', 'Vecteurs et translations', 'Équations et inéquations du premier degré à une inconnue', 'Somme de deux vecteurs – Vecteurs colinéaires', 'Fonctions affines', 'Système de deux équations à deux inconnues', 'Activités dans un repère', 'Quart de tour', 'Exploitation de l’information', 'Sections planes d’un solide'] },
    phys: { lang: 'fr', auto: 1, ch: ['Électrisation', 'Le circuit électrique', 'L’intensité du courant électrique', 'La tension électrique', 'Constitution de la matière', 'Structure de la matière (à l’échelle microscopique)', 'Structure de la matière (à l’échelle macroscopique)', 'États physiques de la matière', 'Dilatation', 'Conductibilité thermique', 'Masse, masse volumique, densité', 'Changements d’états des corps purs', 'Dissolution et concentrations', 'Préparation d’une solution', 'Solution saturée, solubilité', 'Facteurs dont dépend la solubilité', 'Le mouvement', 'Les actions mécaniques', 'Forces et équilibres', 'Forces et pression', 'Notion de réaction chimique', 'Caractères qualitatifs d’une réaction chimique', 'Rôle d’un catalyseur', 'Équation d’une réaction chimique', 'Stœchiométrie et réactif limitant', 'Hydrocarbures : définition, exemples, formules', 'Combustion d’un hydrocarbure'] },
    svt: { lang: 'fr', auto: 1, ch: ['Diversité du monde microbien', 'Défense de l’organisme', 'Nutrition minérale', 'La nutrition carbonée', 'La multiplication végétative', 'Étude d’un paysage local', 'Exploitation d’une roche locale'] },
    tech: { lang: 'fr', ch: [
      ['Analyse fonctionnelle d’un système technique', 1, ['af1', 'af2']],
      ['Définition graphique d’un objet technique et DAO', 1, ['dg1', 'dg2', 'dg3']],
      ['Les liaisons mécaniques', 2, ['lia1']],
      ['Système combinatoire', 2, ['comb1']],
      ['Transmission de puissance : poulies-courroie, pignons-chaîne, roues de friction', 2, ['trans1']],
      ['Les matériaux utilisés', 3, ['mat1']],
      ['Les énergies mises en œuvre : solaire, éolien, convertisseurs', 3, ['ener1']],
      ['Réalisation et production : carte de commande, mise en forme, assemblages', 3, ['real1']]
    ] },
    info: { lang: 'fr', year: 1, ch: ['Objets 3D', 'Communautés de partage (usage avisé d’Internet)', 'Programmation en Python (Turtle)', 'Robotique : carte ESP32'] },
    ar: { lang: 'ar', auto: 1, ch: ['الغزل في القرن الأوّل للهجرة', 'الحكاية المثليّة', 'الشّعر الوطنيّ', 'الأقصوصة', 'علم البيان', 'علم المعاني', 'البلاغة: التّخاطب', 'مظاهر من الحياة المعاصرة', 'موسيقى وأذواق', 'الرّياضة والقيم', 'أدوات المعاني', 'بنية النّصّ وبنية الجملة', 'المركّب الموصوليّ', 'المركّب شبه الإسناديّ', 'المحفوظات', 'المطالعة: المسرحيّة', 'المطالعة: الرّواية', 'المطالعة: الأقصوصة', 'الإنتاج الكتابيّ: المقال الأدبيّ', 'الإنتاج الكتابيّ: تحليل النّصّ'] },
    fr: { lang: 'fr', year: 1, ch: ['L’écriture : produire un texte narratif (description, dialogue)', 'L’écriture : produire un texte explicatif/argumentatif', 'La lecture : lire des textes variés', 'L’oral : communiquer oralement'] },
    en: { lang: 'en', year: 1, ch: ['Communicative functions and exponents', 'Grammar', 'Reading / Listening skills and strategies', 'Speaking / Writing skills and strategies', 'Topics'] },
    hg: { lang: 'ar', auto: 1, ch: ['قرطاج قطب حضاري في المتوسّط', 'القيروان وتونس مركزا إشعاع', 'البلاد التّونسيّة من الإصلاح إلى التّحديث', 'الإنسان والأوساط الطّبيعيّة', 'الإنسان يستغلّ الموارد الطّبيعيّة', 'الإنسان يعمّر الأرض'] }
  }
};

/* ملفات الدروس لكل مستوى (تُحمَّل عند الحاجة فقط) */
/* lessons of the other subjects: TR.LES[level][subject][chapterIndex] = [lesson ids] */
TR.LES = {
  '7': {
    math: { 0: ['m7a'], 1: ['m7b'], 2: ['m7c'], 3: ['m7d'], 4: ['m7e'], 5: ['m7f'], 6: ['m7g'], 7: ['m7h'], 8: ['m7i'], 9: ['m7j'], 10: ['m7k'], 11: ['m7l'] },
    phys: { 0: ['p7a'], 1: ['p7b'], 2: ['p7c'], 3: ['p7d'], 4: ['p7e'], 5: ['p7f'], 6: ['p7g'], 7: ['p7h'], 8: ['p7i'] },
    ar: { 0: ['ar7a'], 1: ['ar7b'], 2: ['ar7c'], 3: ['ar7d'], 9: ['ar7e'], 10: ['ar7f'], 11: ['ar7g'], 12: ['ar7h'] },
    fr: { 0: ['fr7a'], 1: ['fr7b'], 2: ['fr7c'], 3: ['fr7d'] },
    en: { 0: ['en7b'], 1: ['en7a'], 3: ['en7c'] },
    hg: { 0: ['h7a'], 1: ['h7b'], 2: ['h7c'], 3: ['h7d'], 4: ['h7e'] },
    info: { 0: ['i7a'], 1: ['i7b'], 2: ['i7c'], 3: ['i7d'], 4: ['i7e'] },
    svt: { 0: ['s7a'], 1: ['s7b'], 2: ['s7c'], 3: ['s7d'], 4: ['s7e'], 5: ['s7f'], 6: ['s7g'], 7: ['s7h'], 8: ['s7i'], 9: ['s7j'] }
  },
  '8': {
    math: { 0: ['m8a'], 1: ['m8b'], 2: ['m8c'], 3: ['m8d'], 4: ['m8e'], 5: ['m8f'], 6: ['m8g'], 7: ['m8h'], 8: ['m8i'], 9: ['m8j'], 10: ['m8k'], 11: ['m8l'], 12: ['m8m'], 13: ['m8n'], 14: ['m8o'], 15: ['m8p'], 16: ['m8q'], 17: ['m8r'], 18: ['m8s'] },
    phys: { 0: ['p8a'], 1: ['p8b'], 2: ['p8c'], 3: ['p8d'], 4: ['p8e'], 5: ['p8f'], 6: ['p8g'], 7: ['p8h'], 8: ['p8i'], 9: ['p8j'], 10: ['p8k'], 11: ['p8l'] },
    ar: { 0: ['ar8a'], 1: ['ar8b'], 4: ['ar8c'], 9: ['ar8d'], 10: ['ar8e'], 11: ['ar8f'], 12: ['ar8g'], 13: ['ar8h'] },
    fr: { 0: ['fr8a'], 1: ['fr8b'], 2: ['fr8c'], 3: ['fr8d'] },
    en: { 0: ['en8b'], 1: ['en8a'], 3: ['en8c'] },
    hg: { 0: ['h8a'], 1: ['h8b'], 2: ['h8c'], 3: ['h8d'], 4: ['h8e'], 5: ['h8f'] },
    info: { 0: ['i8a'], 1: ['i8b'], 2: ['i8c'], 3: ['i8d'], 4: ['i8e'] },
    svt: { 0: ['s8a'], 1: ['s8b'], 2: ['s8c'], 3: ['s8d'], 4: ['s8e'], 5: ['s8f'], 6: ['s8g'], 7: ['s8h'], 8: ['s8i'], 9: ['s8j'] }
  },
  '9': {
    math: { 0: ['m9a'], 1: ['m9b'], 2: ['m9c'], 3: ['m9d'], 4: ['m9e'], 5: ['m9f'], 6: ['m9g'], 7: ['m9h'], 8: ['m9i'], 9: ['m9j'], 10: ['m9k'], 11: ['m9l'], 12: ['m9m'], 13: ['m9n'] },
    phys: { 0: ['p9a'], 1: ['p9b'], 2: ['p9c'], 3: ['p9d'], 4: ['p9e'], 5: ['p9f'], 6: ['p9g'], 7: ['p9h'], 8: ['p9i'], 9: ['p9j'] },
    ar: { 0: ['ar9a'], 1: ['ar9b'], 3: ['ar9c'], 4: ['ar9d'], 11: ['ar9e'], 12: ['ar9f'], 13: ['ar9g'], 14: ['ar9h'] },
    fr: { 0: ['fr9a'], 1: ['fr9b'], 2: ['fr9c'], 3: ['fr9d'] },
    en: { 0: ['en9c'], 1: ['en9a', 'en9b'], 4: ['en9d'] },
    hg: { 0: ['h9a'], 1: ['h9b'], 2: ['h9c'], 3: ['h9d'], 4: ['h9e'] },
    info: { 0: ['i9a'], 1: ['i9b'], 2: ['i9c'], 3: ['i9d'], 4: ['i9e'] },
    svt: { 0: ['s9a'], 1: ['s9b'], 2: ['s9c'], 3: ['s9d'], 4: ['s9e'], 5: ['s9f'], 6: ['s9g'], 7: ['s9h'], 8: ['s9i'], 9: ['s9j'] }
  },
  '1': {
    math: { 0: ['m101'], 1: ['m102'], 2: ['m103'], 3: ['m104'], 4: ['m105'], 5: ['m106'], 6: ['m107'], 7: ['m108'], 8: ['m109'], 9: ['m110'], 10: ['m111'], 11: ['m112'], 12: ['m113'], 13: ['m114'], 14: ['m115'], 15: ['m116'], 16: ['m117'] },
    phys: { 0: ['p101'], 1: ['p102'], 2: ['p103'], 3: ['p104'], 4: ['p105'], 5: ['p106'], 6: ['p107'], 7: ['p108'], 8: ['p109'], 9: ['p110'], 10: ['p111'], 11: ['p112'], 12: ['p113'], 13: ['p114'], 14: ['p115'], 15: ['p116'], 16: ['p117'], 17: ['p118'], 18: ['p119'], 19: ['p120'], 20: ['p121'], 21: ['p122'], 22: ['p123'], 23: ['p124'], 24: ['p125'], 25: ['p126'], 26: ['p127'] },
    ar: { 4: ['ar101'], 5: ['ar102'], 10: ['ar103'], 12: ['ar104'], 13: ['ar105'], 19: ['ar106'] },
    fr: { 0: ['fr101'], 1: ['fr102'], 2: ['fr103'] },
    en: { 0: ['en103'], 1: ['en101', 'en102'], 3: ['en104'] },
    hg: { 0: ['h101'], 1: ['h102'], 2: ['h103'], 3: ['h104'], 4: ['h105'], 5: ['h106'] },
    info: { 0: ['i101'], 1: ['i102'], 2: ['i103', 'i104'], 3: ['i105'] },
    svt: { 0: ['s101'], 1: ['s102'], 2: ['s103'], 3: ['s104'], 4: ['s105'], 5: ['s106'], 6: ['s107'] }
  }
};
TR.FILES = { '7': ['t7a', 't7b', 'q7a', 'q7b', 'm7', 'm7b', 'p7', 's7', 'h7', 'i7', 'ar7', 'fr7', 'en7'], '8': ['t8a', 't8b', 'q8', 'm8', 'm8b', 'p8', 's8', 'h8', 'i8', 'ar8', 'fr8', 'en8'], '9': ['t9', 'q9', 'm9', 'm9b', 'p9', 's9', 'h9', 'i9', 'ar9', 'fr9', 'en9'], '1': ['t1a', 't1b', 'q1a', 'q1b', 'm1', 'm1b', 'p1', 'p1b', 's1', 'h1', 'i1', 'ar1', 'fr1', 'en1'] };

/* المصادر */
TR.SRC = {
  gobac: 'https://gobac.tn',
  mourajaa: 'https://college.mourajaa.com'
};
