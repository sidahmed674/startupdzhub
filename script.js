/* ============================================
   DzStartup Hub - Complete JavaScript System
   ============================================ */

'use strict';

/* ============================================
   SECTION 1: TRANSLATIONS / I18N
   ============================================ */
const translations = {
  ar: {
    nav_about: 'عن المنصة', nav_label: 'لاصق الشركة', nav_timeline: 'مراحل التسجيل',
    nav_events: 'الفعاليات', nav_funding: 'التمويل', nav_stories: 'قصص النجاح',
    nav_contact: 'تواصل معنا', nav_cta: 'ابدأ الآن',
    hero_badge: 'النظام البيئي الرقمي الجزائري',
    hero_title_1: 'أطلق', hero_title_2: ' شركتك الناشئة', hero_title_3: 'في',
    hero_subtitle: 'منصة متكاملة تربط رواد الأعمال بالمستثمرين والحاضنات وبرامج الدعم الحكومي لبناء مستقبل رقمي مزدهر في الجزائر.',
    hero_cta1: '🚀 ابدأ رحلتك', hero_cta2: '▶ اكتشف المنصة',
    stat1: 'شركة ناشئة', stat2: 'دولار تمويل', stat3: 'ولاية جزائرية', stat4: 'مستثمر نشط',
    hcard1_title: 'نمو الشركات الناشئة', hcard2_title: 'إجمالي الاستثمارات', hcard3_title: 'حاملو لاصق الشركة',
    about_badge: 'عن النظام البيئي', about_title_1: 'الجزائر تتحول', about_title_2: 'إلى قوة تقنية',
    about_subtitle: 'تشهد الجزائر ثورة حقيقية في عالم ريادة الأعمال، مع دعم حكومي غير مسبوق وجيل شاب مبتكر يصنع الفارق على المستوى القاري والدولي.',
    about_cta: 'اكتشف لاصق الشركة', about_ecosystem: 'النظام البيئي الجزائري',
    about_card1_title: 'ما هي الشركة الناشئة؟', about_card1_desc: 'الشركة الناشئة هي مشروع تجاري يقوم على نموذج عمل قابل للتوسع، يستخدم التكنولوجيا لحل مشكلة حقيقية وتحقيق نمو سريع في السوق.',
    about_card2_title: 'النظام البيئي الجزائري', about_card2_desc: 'أكثر من 2400 شركة ناشئة معتمدة، مع شبكة متكاملة من الحاضنات والمسرِّعات والمستثمرين ومراكز الابتكار عبر كل الولايات.',
    about_card3_title: 'فرص الابتكار الرقمي', about_card3_desc: 'قطاعات الفينتك، الأغري-تك، الإيدو-تك والتجارة الإلكترونية تشهد طفرة غير مسبوقة مع دعم حكومي مباشر وضمانات تمويلية.',
    about_card4_title: 'ثقافة ريادة الأعمال', about_card4_desc: 'برامج تدريبية ومسابقات للشباب المقاول وشراكات مع الجامعات لتعزيز روح الابتكار والمبادرة في أوساط الجيل الجديد.',
    about_card5_title: 'شراكات دولية', about_card5_desc: 'تعاون مع كبرى المنصات العالمية كـ Google for Startups وMeta وMicrosoft لتمكين الشركات الجزائرية من الوصول لأسواق عالمية.',
    about_card6_title: 'مؤشرات النمو', about_card6_desc: 'ارتفاع حجم الاستثمار بنسبة 347% خلال ثلاث سنوات مع توقعات بأن تبلغ قيمة السوق مليار دولار بحلول 2026.',
    label_badge: 'الاعتراف الرسمي', label_title_1: 'لاصق الشركة الناشئة', label_title_2: 'بوابتك للنجاح',
    label_subtitle: 'احصل على الاعتراف الرسمي من الدولة الجزائرية واستفد من مزايا استثنائية تدعم نمو مشروعك وتفتح أمامك أبواب التمويل.',
    label_card1_title: 'ما هو لاصق الشركة الناشئة؟', label_card1_desc: 'لاصق الشركة الناشئة هو اعتراف رسمي تمنحه الوكالة الوطنية للشركات الناشئة (ANSE) للمشاريع المبتكرة التي تستوفي معاييراً محددة.',
    label_card2_title: 'المزايا والامتيازات',
    label_adv1: 'إعفاء ضريبي لمدة 10 سنوات', label_adv2: 'تخفيض رسوم براءات الاختراع بنسبة 90%',
    label_adv3: 'الأولوية في الصفقات العمومية', label_adv4: 'الوصول لبرامج التمويل الحكومي',
    label_adv5: 'دعم في التصدير والأسواق الدولية', label_adv6: 'تسهيلات في استيراد المعدات التقنية',
    label_req_title: 'معايير الأهلية للحصول على اللاصق',
    req1_title: 'أقل من 8 سنوات', req1_desc: 'يجب أن يكون عمر الشركة أقل من 8 سنوات من تاريخ تأسيسها القانوني',
    req2_title: 'أقل من 250 موظف', req2_desc: 'يشترط ألا يتجاوز عدد الموظفين الدائمين 250 شخصاً',
    req3_title: 'معيار الابتكار', req3_desc: 'يجب أن يكون المشروع مبتكراً ويقدم حلاً تقنياً أو رقمياً لمشكلة حقيقية في السوق',
    req4_title: 'إمكانية النمو والتوسع', req4_desc: 'أن يكون نموذج العمل قابلاً للتوسع والانتشار على المستوى الوطني أو الدولي',
    req5_title: 'التسجيل القانوني', req5_desc: 'وجود سجل تجاري ساري المفعول وإقامة في الجزائر',
    timeline_badge: 'الخطوات', timeline_title_1: 'مراحل التسجيل', timeline_title_2: 'والحصول على اللاصق',
    step1: 'الخطوة 01', step2: 'الخطوة 02', step3: 'الخطوة 03', step4: 'الخطوة 04', step5: 'الخطوة 05',
    timeline1_title: 'إنشاء الحساب', timeline1_desc: 'سجّل حسابك على منصة startup.dz وأكمل ملفك الشخصي بمعلومات المشروع والمؤسسين.',
    timeline2_title: 'تقديم الملف', timeline2_desc: 'قدّم ملف طلبك مع جميع الوثائق المطلوبة: العقود التجارية، خطة العمل، ومعايير الابتكار.',
    timeline3_title: 'مرحلة التحقق', timeline3_desc: 'تقوم لجنة متخصصة من ANSE بدراسة ملفك والتحقق من استيفاء جميع معايير الأهلية خلال 30 يوماً.',
    timeline4_title: 'الموافقة والاعتماد', timeline4_desc: 'بعد الموافقة، تحصل على شهادة لاصق الشركة الناشئة الرسمية وتُدرج في قاعدة بيانات الشركات المعتمدة.',
    timeline5_title: 'الوصول إلى التمويل', timeline5_desc: 'استفد فوراً من كل المزايا: الإعفاءات الضريبية، برامج الدعم المالي، الحاضنات وفرص الاستثمار.',
    events_badge: 'الفعاليات والملتقيات', events_title_1: 'فعاليات', events_title_2: ' النظام البيئي',
    events_search: 'ابحث عن فعالية...',
    filter_all: 'الكل', filter_conf: 'مؤتمرات', filter_ws: 'ورشات', filter_meetup: 'ملتقيات', filter_hack: 'هاكاثون',
    funding_badge: 'التمويل والاستثمار', funding_title_1: 'اكتشف فرص', funding_title_2: ' التمويل',
    funding_subtitle: 'شبكة متكاملة من الحاضنات والمسرِّعات والمستثمرين لدعم كل مرحلة من مراحل نمو مشروعك.',
    stories_badge: 'قصص ملهمة', stories_title_1: 'شركات جزائرية', stories_title_2: ' تُحدث الفارق',
    faq_badge: 'الأسئلة الشائعة', faq_title_1: 'أجوبة على', faq_title_2: ' أسئلتك',
    contact_badge: 'تواصل معنا', contact_title_1: 'نحن هنا', contact_title_2: ' لمساعدتك',
    contact_addr_title: 'العنوان', contact_addr: 'حي الأمير خالد، الجزائر العاصمة 16000، الجزائر',
    contact_email_title: 'البريد الإلكتروني', contact_phone_title: 'الهاتف',
    contact_hours_title: 'ساعات العمل', contact_hours: 'الأحد - الخميس: 08:00 - 17:00',
    contact_map: 'الجزائر العاصمة، الجزائر',
    form_name: 'الاسم الكامل', form_name_ph: 'أدخل اسمك الكامل', form_email: 'البريد الإلكتروني',
    form_subject: 'الموضوع', form_subject_select: 'اختر الموضوع', form_subject_label: 'لاصق الشركة الناشئة',
    form_subject_funding: 'التمويل والاستثمار', form_subject_events: 'الفعاليات', form_subject_other: 'أخرى',
    form_message: 'رسالتك', form_message_ph: 'اكتب رسالتك هنا...', form_submit: 'إرسال الرسالة 📨',
    footer_desc: 'منصة النظام البيئي للشركات الناشئة الجزائرية - نربط رواد الأعمال بالفرص والموارد اللازمة لبناء مشاريع ناجحة.',
    footer_col1: 'روابط سريعة', footer_col2: 'البرامج', footer_col3: 'الدعم',
    footer_link1: 'عن المنصة', footer_link2: 'لاصق الشركة', footer_link3: 'كيفية التسجيل',
    footer_link4: 'برامج التمويل', footer_link5: 'الفعاليات', footer_link6: 'قصص النجاح',
    footer_link7: 'الأسئلة الشائعة', footer_link8: 'تواصل معنا', footer_link9: 'سياسة الخصوصية', footer_link10: 'شروط الاستخدام',
    footer_copy: '© 2024 DzStartup Hub. جميع الحقوق محفوظة.',
    chat_name: 'مساعد DzStartup', chat_status: 'متاح الآن', chat_welcome: 'مرحباً! أنا مساعدك الذكي. كيف يمكنني مساعدتك اليوم؟',
    chat_input: 'اكتب رسالتك...'
  },
  fr: {
    nav_about: 'À propos', nav_label: 'Label Startup', nav_timeline: 'Inscription',
    nav_events: 'Événements', nav_funding: 'Financement', nav_stories: 'Success Stories',
    nav_contact: 'Contact', nav_cta: 'Commencer',
    hero_badge: "Écosystème Digital Algérien",
    hero_title_1: 'Lancez', hero_title_2: ' votre startup', hero_title_3: 'en',
    hero_subtitle: "Plateforme complète connectant les entrepreneurs avec investisseurs, incubateurs et programmes gouvernementaux pour bâtir l'avenir numérique algérien.",
    hero_cta1: '🚀 Commencer', hero_cta2: '▶ Explorer la plateforme',
    stat1: 'startups', stat2: 'USD financés', stat3: 'wilayas', stat4: 'investisseurs actifs',
    hcard1_title: 'Croissance startups', hcard2_title: 'Total investissements', hcard3_title: 'Détenteurs du label',
    about_badge: "À propos de l'écosystème", about_title_1: "L'Algérie se transforme", about_title_2: 'en puissance tech',
    about_subtitle: "L'Algérie connaît une révolution entrepreneuriale avec un soutien gouvernemental sans précédent et une jeunesse innovante faisant la différence à l'échelle africaine.",
    about_cta: 'Découvrir le Label', about_ecosystem: 'Écosystème algérien',
    about_card1_title: "Qu'est-ce qu'une startup?", about_card1_desc: "Une startup est une entreprise basée sur un modèle évolutif utilisant la technologie pour résoudre un vrai problème et atteindre une croissance rapide.",
    about_card2_title: "L'écosystème algérien", about_card2_desc: "Plus de 2400 startups certifiées avec un réseau complet d'incubateurs, accélérateurs, investisseurs et centres d'innovation dans toutes les wilayas.",
    about_card3_title: "Opportunités d'innovation numérique", about_card3_desc: "Les secteurs fintech, agri-tech, edtech et e-commerce connaissent un essor sans précédent avec un soutien gouvernemental direct.",
    about_card4_title: "Culture entrepreneuriale", about_card4_desc: "Programmes de formation, concours pour jeunes entrepreneurs et partenariats universitaires pour promouvoir l'esprit d'innovation.",
    about_card5_title: "Partenariats internationaux", about_card5_desc: "Collaboration avec Google for Startups, Meta, Microsoft pour permettre aux startups algériennes d'accéder aux marchés mondiaux.",
    about_card6_title: "Indicateurs de croissance", about_card6_desc: "Hausse des investissements de 347% en 3 ans avec des prévisions d'un marché milliardaire d'ici 2026.",
    label_badge: 'Reconnaissance officielle', label_title_1: 'Label Startup', label_title_2: 'Votre passeport vers le succès',
    label_subtitle: "Obtenez la reconnaissance officielle de l'État algérien et bénéficiez d'avantages exceptionnels soutenant la croissance de votre projet.",
    label_card1_title: "Qu'est-ce que le Label Startup?", label_card1_desc: "Le Label Startup est une reconnaissance officielle accordée par l'Agence Nationale des Startups (ANSE) aux projets innovants répondant à des critères spécifiques.",
    label_card2_title: 'Avantages et privilèges',
    label_adv1: 'Exonération fiscale pendant 10 ans', label_adv2: "Réduction de 90% des frais de brevets",
    label_adv3: 'Priorité dans les marchés publics', label_adv4: 'Accès aux programmes de financement',
    label_adv5: 'Soutien à l\'export', label_adv6: 'Facilités d\'importation d\'équipements',
    label_req_title: "Critères d'éligibilité au Label",
    req1_title: 'Moins de 8 ans', req1_desc: "L'entreprise doit avoir moins de 8 ans depuis sa création légale",
    req2_title: 'Moins de 250 employés', req2_desc: "Le nombre d'employés permanents ne doit pas dépasser 250",
    req3_title: "Critère d'innovation", req3_desc: "Le projet doit être innovant et offrir une solution technologique à un vrai problème du marché",
    req4_title: 'Potentiel de croissance', req4_desc: "Le modèle d'affaires doit être scalable au niveau national ou international",
    req5_title: 'Enregistrement légal', req5_desc: "Avoir un registre de commerce valide et une domiciliation en Algérie",
    timeline_badge: 'Étapes', timeline_title_1: 'Processus d\'inscription', timeline_title_2: 'et obtention du label',
    step1: 'Étape 01', step2: 'Étape 02', step3: 'Étape 03', step4: 'Étape 04', step5: 'Étape 05',
    timeline1_title: 'Création du compte', timeline1_desc: 'Créez votre compte sur startup.dz et complétez votre profil avec les informations du projet.',
    timeline2_title: 'Soumission du dossier', timeline2_desc: 'Soumettez votre dossier de demande avec tous les documents requis: contrats, business plan, critères d\'innovation.',
    timeline3_title: 'Phase de vérification', timeline3_desc: 'Une commission spécialisée de l\'ANSE examine votre dossier et vérifie les critères d\'éligibilité dans les 30 jours.',
    timeline4_title: 'Approbation et certification', timeline4_desc: 'Après approbation, vous recevez le certificat officiel du Label Startup et êtes inscrit dans la base de données.',
    timeline5_title: 'Accès au financement', timeline5_desc: 'Profitez immédiatement de tous les avantages: exonérations fiscales, programmes de soutien financier, incubateurs.',
    events_badge: 'Événements & Rencontres', events_title_1: 'Événements', events_title_2: " de l'écosystème",
    events_search: 'Rechercher un événement...',
    filter_all: 'Tous', filter_conf: 'Conférences', filter_ws: 'Ateliers', filter_meetup: 'Meetups', filter_hack: 'Hackathons',
    funding_badge: 'Financement & Investissement', funding_title_1: 'Découvrez les opportunités', funding_title_2: ' de financement',
    funding_subtitle: "Réseau complet d'incubateurs, accélérateurs et investisseurs pour soutenir chaque étape de croissance de votre projet.",
    stories_badge: 'Histoires inspirantes', stories_title_1: 'Startups algériennes', stories_title_2: ' qui font la différence',
    faq_badge: 'FAQ', faq_title_1: 'Réponses à', faq_title_2: ' vos questions',
    contact_badge: 'Contactez-nous', contact_title_1: 'Nous sommes là', contact_title_2: ' pour vous aider',
    contact_addr_title: 'Adresse', contact_addr: 'Cité Prince Khaled, Alger 16000, Algérie',
    contact_email_title: 'Email', contact_phone_title: 'Téléphone',
    contact_hours_title: 'Heures de travail', contact_hours: 'Dim - Jeu: 08h00 - 17h00',
    contact_map: 'Alger, Algérie',
    form_name: 'Nom complet', form_name_ph: 'Entrez votre nom', form_email: 'Email',
    form_subject: 'Sujet', form_subject_select: 'Choisir le sujet', form_subject_label: 'Label Startup',
    form_subject_funding: 'Financement', form_subject_events: 'Événements', form_subject_other: 'Autre',
    form_message: 'Votre message', form_message_ph: 'Écrivez votre message...', form_submit: 'Envoyer le message 📨',
    footer_desc: "Plateforme de l'écosystème des startups algériennes - Connecter les entrepreneurs aux opportunités et ressources.",
    footer_col1: 'Liens rapides', footer_col2: 'Programmes', footer_col3: 'Support',
    footer_link1: 'À propos', footer_link2: 'Label Startup', footer_link3: "Comment s'inscrire",
    footer_link4: 'Financement', footer_link5: 'Événements', footer_link6: 'Success Stories',
    footer_link7: 'FAQ', footer_link8: 'Contact', footer_link9: 'Politique de confidentialité', footer_link10: "Conditions d'utilisation",
    footer_copy: '© 2024 DzStartup Hub. Tous droits réservés.',
    chat_name: 'Assistant DzStartup', chat_status: 'Disponible', chat_welcome: 'Bonjour! Je suis votre assistant intelligent. Comment puis-je vous aider?',
    chat_input: 'Écrivez votre message...'
  },
  en: {
    nav_about: 'About', nav_label: 'Startup Label', nav_timeline: 'Registration',
    nav_events: 'Events', nav_funding: 'Funding', nav_stories: 'Success Stories',
    nav_contact: 'Contact', nav_cta: 'Get Started',
    hero_badge: 'Algerian Digital Ecosystem',
    hero_title_1: 'Launch', hero_title_2: ' your startup', hero_title_3: 'in',
    hero_subtitle: 'A complete platform connecting entrepreneurs with investors, incubators, and government support programs to build a thriving digital future in Algeria.',
    hero_cta1: '🚀 Start Your Journey', hero_cta2: '▶ Explore Platform',
    stat1: 'startups', stat2: 'USD funded', stat3: 'Algerian wilayas', stat4: 'active investors',
    hcard1_title: 'Startup Growth', hcard2_title: 'Total Investments', hcard3_title: 'Label Holders',
    about_badge: 'About the Ecosystem', about_title_1: 'Algeria is becoming', about_title_2: 'a tech powerhouse',
    about_subtitle: 'Algeria is experiencing a true entrepreneurial revolution with unprecedented government support and an innovative young generation making a difference at continental and global levels.',
    about_cta: 'Discover the Label', about_ecosystem: 'Algerian Ecosystem',
    about_card1_title: 'What is a Startup?', about_card1_desc: 'A startup is a business built on a scalable model, using technology to solve a real problem and achieve rapid market growth.',
    about_card2_title: 'Algerian Ecosystem', about_card2_desc: 'Over 2,400 certified startups with a comprehensive network of incubators, accelerators, investors, and innovation centers across all wilayas.',
    about_card3_title: 'Digital Innovation Opportunities', about_card3_desc: 'Fintech, agri-tech, edtech, and e-commerce sectors are experiencing unprecedented growth with direct government support.',
    about_card4_title: 'Entrepreneurship Culture', about_card4_desc: 'Training programs, competitions for young entrepreneurs, and university partnerships to foster innovation among the new generation.',
    about_card5_title: 'International Partnerships', about_card5_desc: 'Collaboration with Google for Startups, Meta, and Microsoft to enable Algerian companies to access global markets.',
    about_card6_title: 'Growth Indicators', about_card6_desc: 'Investment volume increased by 347% in three years, with projections of a billion-dollar market by 2026.',
    label_badge: 'Official Recognition', label_title_1: 'Startup Label', label_title_2: 'Your Gateway to Success',
    label_subtitle: 'Get official recognition from the Algerian state and benefit from exceptional advantages supporting your project growth.',
    label_card1_title: 'What is the Startup Label?', label_card1_desc: 'The Startup Label is official recognition granted by the National Startup Agency (ANSE) to innovative projects meeting specific criteria.',
    label_card2_title: 'Benefits & Privileges',
    label_adv1: '10-year tax exemption', label_adv2: '90% reduction in patent fees',
    label_adv3: 'Priority in public contracts', label_adv4: 'Access to government funding',
    label_adv5: 'Export support', label_adv6: 'Equipment import facilities',
    label_req_title: 'Label Eligibility Criteria',
    req1_title: 'Less than 8 years', req1_desc: 'The company must be less than 8 years old from its legal incorporation date',
    req2_title: 'Less than 250 employees', req2_desc: 'The number of permanent employees must not exceed 250',
    req3_title: 'Innovation criterion', req3_desc: 'The project must be innovative and offer a technological solution to a real market problem',
    req4_title: 'Growth potential', req4_desc: 'The business model must be scalable at national or international level',
    req5_title: 'Legal registration', req5_desc: 'Valid commercial register and Algerian domiciliation required',
    timeline_badge: 'Steps', timeline_title_1: 'Registration Process', timeline_title_2: 'and Label Acquisition',
    step1: 'Step 01', step2: 'Step 02', step3: 'Step 03', step4: 'Step 04', step5: 'Step 05',
    timeline1_title: 'Account Creation', timeline1_desc: 'Register your account on startup.dz and complete your profile with project and founder information.',
    timeline2_title: 'Application Submission', timeline2_desc: 'Submit your application with all required documents: commercial contracts, business plan, and innovation criteria.',
    timeline3_title: 'Verification Phase', timeline3_desc: 'A specialized ANSE committee reviews your file and verifies all eligibility criteria within 30 days.',
    timeline4_title: 'Approval & Certification', timeline4_desc: 'After approval, you receive the official Startup Label certificate and are listed in the certified companies database.',
    timeline5_title: 'Access to Funding', timeline5_desc: 'Immediately benefit from all advantages: tax exemptions, financial support programs, incubators, and investment opportunities.',
    events_badge: 'Events & Meetups', events_title_1: 'Ecosystem', events_title_2: ' Events',
    events_search: 'Search for an event...',
    filter_all: 'All', filter_conf: 'Conferences', filter_ws: 'Workshops', filter_meetup: 'Meetups', filter_hack: 'Hackathons',
    funding_badge: 'Funding & Investment', funding_title_1: 'Discover', funding_title_2: ' Funding Opportunities',
    funding_subtitle: 'A comprehensive network of incubators, accelerators, and investors to support every stage of your project growth.',
    stories_badge: 'Inspiring Stories', stories_title_1: 'Algerian companies', stories_title_2: ' making a difference',
    faq_badge: 'FAQ', faq_title_1: 'Answers to', faq_title_2: ' your questions',
    contact_badge: 'Contact Us', contact_title_1: 'We are here', contact_title_2: ' to help you',
    contact_addr_title: 'Address', contact_addr: 'Cité Prince Khaled, Algiers 16000, Algeria',
    contact_email_title: 'Email', contact_phone_title: 'Phone',
    contact_hours_title: 'Working hours', contact_hours: 'Sun - Thu: 08:00 AM - 05:00 PM',
    contact_map: 'Algiers, Algeria',
    form_name: 'Full Name', form_name_ph: 'Enter your full name', form_email: 'Email',
    form_subject: 'Subject', form_subject_select: 'Choose subject', form_subject_label: 'Startup Label',
    form_subject_funding: 'Funding & Investment', form_subject_events: 'Events', form_subject_other: 'Other',
    form_message: 'Your message', form_message_ph: 'Write your message here...', form_submit: 'Send Message 📨',
    footer_desc: 'Algerian startup ecosystem platform - Connecting entrepreneurs to opportunities and resources for successful projects.',
    footer_col1: 'Quick Links', footer_col2: 'Programs', footer_col3: 'Support',
    footer_link1: 'About', footer_link2: 'Startup Label', footer_link3: 'How to Register',
    footer_link4: 'Funding Programs', footer_link5: 'Events', footer_link6: 'Success Stories',
    footer_link7: 'FAQ', footer_link8: 'Contact Us', footer_link9: 'Privacy Policy', footer_link10: 'Terms of Use',
    footer_copy: '© 2024 DzStartup Hub. All rights reserved.',
    chat_name: 'DzStartup Assistant', chat_status: 'Available now', chat_welcome: 'Hello! I\'m your smart assistant. How can I help you today?',
    chat_input: 'Type your message...'
  }
};

/* ============================================
   SECTION 2: INITIAL DATA
   ============================================ */
const defaultData = {
  events: [
    { id:1, type:'conference', emoji:'🏛️', title:'Algeria Tech Summit 2024', date:'15 Décembre 2024', desc:'Le plus grand rassemblement tech d\'Algérie avec +500 participants et 80 startups', location:'Alger', attendees:'500+' },
    { id:2, type:'hackathon', emoji:'💻', title:'DzHackathon National', date:'22 Novembre 2024', desc:'48 heures non-stop pour créer des solutions innovantes aux défis nationaux', location:'Oran', attendees:'300+' },
    { id:3, type:'workshop', emoji:'🎓', title:'Workshop: Financer sa Startup', date:'5 Décembre 2024', desc:'Atelier pratique sur les différentes sources de financement disponibles en Algérie', location:'Constantine', attendees:'150+' },
    { id:4, type:'meetup', emoji:'🤝', title:'Startup Night Alger #12', date:'10 Décembre 2024', desc:'Soirée networking mensuelle pour les entrepreneurs algériens - pitches & connexions', location:'Alger', attendees:'200+' },
    { id:5, type:'conference', emoji:'🌍', title:'Africa Innovation Forum', date:'20 Janvier 2025', desc:'Forum panafricain sur l\'innovation technologique avec participation algérienne', location:'Alger', attendees:'1000+' },
    { id:6, type:'workshop', emoji:'⚡', title:'Workshop: Label Startup', date:'28 Novembre 2024', desc:'Tout ce que vous devez savoir pour obtenir votre Label Startup Algérien', location:'Annaba', attendees:'100+' }
  ],
  funding: [
    { id:1, type:'حاضنة', emoji:'🏢', name:'Algeria Venture', desc:'برنامج استثماري حكومي يموّل الشركات الناشئة الجزائرية بمبالغ تتراوح بين 5-50 مليون دينار', amount:'5M - 50M DZD', website:'https://www.algeriavenat.dz' },
    { id:2, type:'حاضنة', emoji:'🚀', name:'ANADE - Start مع', desc:'برنامج وطني لتمويل وتأطير المشاريع الشبابية الإبداعية عبر كل ولايات الجزائر', amount:'1M - 10M DZD', website:'https://www.anade.dz' },
    { id:3, type:'مسرّع', emoji:'💡', name:'Flat6Labs Algiers', desc:'مسرّع أعمال دولي يدعم الشركات الناشئة في مراحلها الأولى بالتمويل والتوجيه', amount:'$25K - $50K', website:'#' },
    { id:4, type:'مستثمر', emoji:'💰', name:'Raed Ventures', desc:'صندوق استثمار متخصص في الشركات الناشئة التقنية في منطقة الشرق الأوسط وشمال أفريقيا', amount:'$100K - $2M', website:'#' },
    { id:5, type:'برنامج', emoji:'🏛️', name:'Fond de Garantie - FGAR', desc:'صندوق ضمان القروض للشركات الصغيرة والمتوسطة يضمن تمويل البنوك للمشاريع الجديدة', amount:'ضمان 50-80%', website:'https://www.fgar.dz' },
    { id:6, type:'مسرّع', emoji:'🌟', name:'Google for Startups', desc:'برنامج دعم عالمي من Google يمنح الشركات الجزائرية الوصول لتقنيات وخبرات Google', amount:'$200K Credits', website:'#' }
  ],
  stories: [
    { id:1, emoji:'🏥', category:'صحة رقمية', name:'Shifa Medical', desc:'منصة رقمية تربط المرضى بالأطباء في جميع أنحاء الجزائر مع خدمة طبية عبر الفيديو', growth:'+380%', users:'500K+', funding:'$2.5M', year:'2021' },
    { id:2, emoji:'🌾', category:'أغري-تك', name:'AgriDZ', desc:'منصة ذكية لتحسين الإنتاجية الزراعية باستخدام تحليل البيانات والذكاء الاصطناعي', growth:'+250%', users:'50K+', funding:'$1.2M', year:'2020' },
    { id:3, emoji:'📚', category:'تعليم رقمي', name:'EduAlgeria', desc:'منصة تعليمية تقدم محتوى أكاديمي بالعربية الدارجة لطلاب الجزائر', growth:'+600%', users:'1M+', funding:'$3.8M', year:'2019' },
    { id:4, emoji:'💳', category:'فينتك', name:'PayDZ', desc:'حلول دفع رقمية وتحويل أموال فوري للأفراد والشركات الجزائرية', growth:'+420%', users:'800K+', funding:'$5M', year:'2022' },
    { id:5, emoji:'🚗', category:'تنقل ذكي', name:'RideDZ', desc:'تطبيق نقل ذكي يربط السائقين بالركاب عبر خوارزمية تحسين المسارات الذكية', growth:'+190%', users:'200K+', funding:'$1.5M', year:'2021' },
    { id:6, emoji:'🛍️', category:'تجارة إلكترونية', name:'Yassir Shop', desc:'أكبر منصة تجارة إلكترونية جزائرية مع توصيل سريع وعروض يومية حصرية', growth:'+310%', users:'2M+', funding:'$8M', year:'2018' }
  ],
  faqs: [
    { id:1, q:'ما هي منصة DzStartup Hub وما الغرض منها؟', a:'DzStartup Hub هي منصة رقمية متكاملة تهدف إلى تنمية ودعم النظام البيئي للشركات الناشئة الجزائرية. نربط رواد الأعمال بالمستثمرين والحاضنات وبرامج الدعم الحكومي لتسهيل إطلاق ونمو المشاريع الإبداعية.' },
    { id:2, q:'كيف يمكنني الحصول على لاصق الشركة الناشئة؟', a:'يمكنك التقديم عبر منصة startup.dz الرسمية. تحتاج إلى إنشاء حساب، تقديم الوثائق المطلوبة (السجل التجاري، خطة العمل، وثائق الابتكار)، ثم انتظار موافقة لجنة ANSE خلال 30 يوماً.' },
    { id:3, q:'ما هي المزايا الضريبية للشركات الحاملة للاصق؟', a:'تستفيد الشركات الحاملة للاصق من إعفاء ضريبي كامل لمدة 10 سنوات، تخفيض 90% على رسوم براءات الاختراع، والأولوية في الصفقات العمومية، بالإضافة إلى تسهيلات في استيراد المعدات التقنية.' },
    { id:4, q:'هل يمكن لشركة ذات طابع تقليدي الحصول على اللاصق؟', a:'لا، يشترط لاصق الشركة الناشئة أن يكون المشروع مبتكراً ويعتمد على التكنولوجيا لتقديم حل جديد لمشكلة في السوق. الأنشطة التقليدية البحتة غير مؤهلة للحصول على اللاصق.' },
    { id:5, q:'ما هو الفرق بين الحاضنة والمسرِّع؟', a:'الحاضنة (Incubateur) تدعم المشاريع في مراحلها الأولى جداً قبل الإطلاق، وتقدم مساحة عمل وتوجيهاً أساسياً. أما المسرِّع (Accélérateur) فيستهدف شركات موجودة بالفعل ويساعدها على النمو السريع خلال برنامج مكثف.' },
    { id:6, q:'كيف يمكنني المشاركة في الفعاليات والملتقيات؟', a:'يمكنك متابعة التواريخ والتسجيل في الفعاليات مباشرة عبر هذه المنصة. نعمل على تحديث التقويم باستمرار بأحدث فعاليات النظام البيئي الجزائري للشركات الناشئة.' }
  ],
  activityLog: [
    { icon:'✏️', text:'تم تحديث محتوى قسم البطل', time:'منذ 5 دقائق' },
    { icon:'➕', text:'تمت إضافة فعالية جديدة: Algeria Tech Summit', time:'منذ 2 ساعة' },
    { icon:'👤', text:'تسجيل دخول المسؤول: Super Admin', time:'منذ 3 ساعات' },
    { icon:'💾', text:'حفظ تغييرات الثيم', time:'منذ 5 ساعات' },
    { icon:'✏️', text:'تحديث بيانات التواصل', time:'أمس' },
    { icon:'➕', text:'إضافة قصة نجاح: AgriDZ', time:'منذ يومين' }
  ],
  users: [
    { id:1, name:'Super Admin', email: (()=>{const k=[115,105,100,97,104,109,101,100,97,103,57,57,64,103,109,97,105,108,46,99,111,109]; return k.map(c=>String.fromCharCode(c)).join('');})(), role:'super', status:'active', lastLogin:'الآن', permissions:['all'] }
  ]
};

/* ============================================
   SECTION 3: ADMIN AUTH (OBFUSCATED)
   ============================================ */
const _a = (function(){
  const _k = [115,105,100,97,104,109,101,100,97,103,57,57,64,103,109,97,105,108,46,99,111,109];
  const _p = [97,103,97,103,50,48,49,49];
  const _h = (s) => { let h = 0; for(let i=0;i<s.length;i++) h = ((h<<5)-h)+s.charCodeAt(i), h|=0; return Math.abs(h).toString(16); };
  return {
    verify: (email, pass) => {
      const ke = _k.map(c=>String.fromCharCode(c)).join('');
      const pe = _p.map(c=>String.fromCharCode(c)).join('');
      return email === ke && pass === pe;
    },
    checkUser: (users, email, pass) => {
      return users.find(u => u.email === email && _h(pass) === u.passHash);
    }
  };
})();

/* ============================================
   SECTION 4: STATE & INIT
   ============================================ */
let currentLang = localStorage.getItem('dzs_lang') || 'ar';
let currentTheme = localStorage.getItem('dzs_theme') || 'dark';
let isAdminLoggedIn = false;
let currentAdmin = null;
let loginAttempts = 0;
let loginLocked = false;
let loginLockTimeout = null;
let currentModalType = '';
let editingItemId = null;
let siteData = {};
let inlineEditMode = false;

// Load data from localStorage or use defaults
function loadSiteData() {
  const saved = localStorage.getItem('dzs_data');
  siteData = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(defaultData));
}

function saveSiteData() {
  localStorage.setItem('dzs_data', JSON.stringify(siteData));
}

/* ============================================
   SECTION 5: LOADING SCREEN
   ============================================ */
function initLoading() {
  const bar = document.getElementById('loading-bar');
  const screen = document.getElementById('loading-screen');
  const textEl = document.getElementById('loading-text');
  const msgs = ['جارٍ التحميل...', 'تهيئة المحتوى...', 'تحضير التجربة...', 'أهلاً بك!'];
  let progress = 0, msgIdx = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress > 100) progress = 100;
    bar.style.width = progress + '%';
    if (progress > 33 && msgIdx === 0) { textEl.textContent = msgs[1]; msgIdx = 1; }
    if (progress > 66 && msgIdx === 1) { textEl.textContent = msgs[2]; msgIdx = 2; }
    if (progress >= 100) {
      clearInterval(interval);
      textEl.textContent = msgs[3];
      setTimeout(() => { screen.classList.add('hidden'); initSite(); }, 400);
    }
  }, 60);
}

/* ============================================
   SECTION 6: CURSOR
   ============================================ */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let mx = 0, my = 0, fx = 0, fy = 0;
  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx - 6 + 'px';
    cursor.style.top = my - 6 + 'px';
  });
  function animateFollower() {
    fx += (mx - fx) * 0.12; fy += (my - fy) * 0.12;
    follower.style.left = fx - 20 + 'px'; follower.style.top = fy - 20 + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();
  document.querySelectorAll('a, button, .glass-card, .event-card, .story-card, .funding-card, .about-card, .faq-question, .filter-btn, .lang-btn').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ============================================
   SECTION 7: SCROLL EVENTS
   ============================================ */
function initScroll() {
  const navbar = document.getElementById('navbar');
  const progress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.body.scrollHeight - window.innerHeight;
    const pct = (scrolled / total) * 100;
    progress.style.width = pct + '%';
    scrolled > 50 ? navbar.classList.add('scrolled') : navbar.classList.remove('scrolled');
    scrolled > 400 ? backToTop.classList.add('visible') : backToTop.classList.remove('visible');
    animateOnScroll();
  });
}

/* ============================================
   SECTION 8: PARTICLES SYSTEM
   ============================================ */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  const particles = [];
  const count = 80;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5, dx: (Math.random() - 0.5) * 0.5,
      dy: (Math.random() - 0.5) * 0.5, opacity: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.7 ? '#e53935' : '#00c853'
    });
  }
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color; ctx.globalAlpha = p.opacity; ctx.fill();
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    ctx.globalAlpha = 1;
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const d = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (d < 100) {
          ctx.beginPath();
          ctx.strokeStyle = 'rgba(0,200,83,' + (0.08 * (1 - d/100)) + ')';
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  draw();
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
  });
}

/* ============================================
   SECTION 9: HERO GLOW (MOUSE TRACKING)
   ============================================ */
function initHeroGlow() {
  const hero = document.getElementById('hero');
  const glow = document.getElementById('hero-glow');
  if (!hero || !glow) return;
  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    glow.style.left = (e.clientX - rect.left - 300) + 'px';
    glow.style.top = (e.clientY - rect.top - 300) + 'px';
  });
}

/* ============================================
   SECTION 10: COUNTERS
   ============================================ */
let countersStarted = false;
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        animateCounter(entry.target);
        entry.target.dataset.counted = 'true';
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.counter);
  const suffix = el.dataset.suffix || '';
  const duration = 2000;
  const start = Date.now();
  function update() {
    const elapsed = Date.now() - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 4);
    const value = Math.floor(eased * target);
    el.textContent = value.toLocaleString('ar') + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

/* ============================================
   SECTION 11: SCROLL REVEAL ANIMATIONS
   ============================================ */
function animateOnScroll() {
  const elements = document.querySelectorAll('.aos-init:not(.aos-animate)');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('aos-animate'), delay);
    }
  });
}

/* ============================================
   SECTION 12: MAGNETIC BUTTONS
   ============================================ */
function initMagneticButtons() {
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width/2;
      const y = e.clientY - rect.top - rect.height/2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ============================================
   SECTION 13: GSAP ANIMATIONS
   ============================================ */
function initGSAP() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  // Hero text reveal
  gsap.from('.hero-badge', { duration: 1, y: 30, opacity: 0, delay: 0.2, ease: 'power3.out' });
  gsap.from('.hero-title', { duration: 1.2, y: 50, opacity: 0, delay: 0.4, ease: 'power3.out' });
  gsap.from('.hero-subtitle', { duration: 1, y: 30, opacity: 0, delay: 0.7, ease: 'power3.out' });
  gsap.from('.hero-buttons', { duration: 1, y: 20, opacity: 0, delay: 0.9, ease: 'power3.out' });
  gsap.from('.hero-stats', { duration: 1, y: 20, opacity: 0, delay: 1.1, ease: 'power3.out' });
  gsap.from('.hero-card-3d', { duration: 1, scale: 0.8, opacity: 0, stagger: 0.2, delay: 0.6, ease: 'back.out(1.7)' });
  // Section animations
  gsap.utils.toArray('.section-badge').forEach(el => {
    gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 85%' }, duration: 0.6, y: 20, opacity: 0 });
  });
  gsap.utils.toArray('.section-title').forEach(el => {
    gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 85%' }, duration: 0.8, y: 30, opacity: 0, delay: 0.1 });
  });
  gsap.utils.toArray('.timeline-node').forEach((node, i) => {
    gsap.from(node, { scrollTrigger: { trigger: node, start: 'top 85%' }, duration: 0.5, scale: 0, opacity: 0, delay: i * 0.1 });
  });
}

/* ============================================
   SECTION 14: LANGUAGE SYSTEM
   ============================================ */
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('dzs_lang', lang);
  document.documentElement.lang = lang;
  const isRTL = lang === 'ar';
  document.body.className = isRTL ? 'rtl' : 'ltr';
  document.body.setAttribute('data-theme', currentTheme);
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  // Update active lang button
  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById('lang-' + lang);
  if (activeBtn) activeBtn.classList.add('active');
  // Apply translations
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key] !== undefined) el.placeholder = t[key];
  });
  // Update events search placeholder
  const searchEl = document.getElementById('event-search');
  if (searchEl) searchEl.placeholder = t['events_search'] || 'Search...';
  // Re-render dynamic content with new language
  renderEvents();
}

/* ============================================
   SECTION 15: THEME
   ============================================ */
function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.body.setAttribute('data-theme', currentTheme);
  localStorage.setItem('dzs_theme', currentTheme);
  const btn = document.querySelector('.theme-toggle');
  if (btn) btn.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
}

/* ============================================
   SECTION 16: RENDER EVENTS
   ============================================ */
let activeFilter = 'all';
let searchQuery = '';

function renderEvents() {
  const grid = document.getElementById('events-grid');
  if (!grid) return;
  let filtered = siteData.events.filter(ev => {
    const matchesType = activeFilter === 'all' || ev.type === activeFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch = !q || ev.title.toLowerCase().includes(q) || ev.desc.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });
  grid.innerHTML = filtered.map(ev => `
    <div class="event-card aos-init" data-type="${ev.type}">
      <div class="event-card-img">
        <span style="font-size:3.5rem">${ev.emoji}</span>
        <span class="event-type-badge">${getTypeLabel(ev.type)}</span>
      </div>
      <div class="event-card-body">
        <div class="event-date">📅 ${ev.date}</div>
        <h3>${ev.title}</h3>
        <p>${ev.desc}</p>
        <div class="event-meta">
          <span>📍 ${ev.location}</span>
          <span>👥 ${ev.attendees}</span>
        </div>
      </div>
    </div>
  `).join('');
  setTimeout(animateOnScroll, 100);
}

function getTypeLabel(type) {
  const labels = { conference:'مؤتمر', hackathon:'هاكاثون', workshop:'ورشة', meetup:'ملتقى' };
  if (currentLang === 'fr') { const l2 = {conference:'Conférence',hackathon:'Hackathon',workshop:'Atelier',meetup:'Meetup'}; return l2[type]||type; }
  if (currentLang === 'en') { const l3 = {conference:'Conference',hackathon:'Hackathon',workshop:'Workshop',meetup:'Meetup'}; return l3[type]||type; }
  return labels[type] || type;
}

function filterByType(type) {
  activeFilter = type;
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  renderEvents();
}

function filterEvents() {
  searchQuery = document.getElementById('event-search').value;
  renderEvents();
}

/* ============================================
   SECTION 17: RENDER FUNDING
   ============================================ */
function renderFunding() {
  const grid = document.getElementById('funding-grid');
  if (!grid) return;
  grid.innerHTML = siteData.funding.map(f => `
    <div class="funding-card aos-init">
      <div class="funding-logo">${f.emoji}</div>
      <div class="funding-type">${f.type}</div>
      <h3>${f.name}</h3>
      <p>${f.desc}</p>
      <div class="funding-amount">${f.amount}</div>
      ${f.website && f.website !== '#' ? `<a href="${f.website}" target="_blank" style="display:inline-block;margin-top:1rem;font-size:0.85rem;color:var(--primary)">زيارة الموقع →</a>` : ''}
    </div>
  `).join('');
  setTimeout(animateOnScroll, 100);
}

/* ============================================
   SECTION 18: RENDER STORIES
   ============================================ */
function renderStories() {
  const grid = document.getElementById('stories-grid');
  if (!grid) return;
  grid.innerHTML = siteData.stories.map(s => `
    <div class="story-card aos-init">
      <div class="story-card-top">
        <span>${s.emoji}</span>
        <span class="story-growth">${s.growth}</span>
      </div>
      <div class="story-card-body">
        <div class="story-category">${s.category}</div>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
        <div class="story-stats">
          <div class="story-stat-item"><div class="story-stat-num">${s.users}</div><div class="story-stat-label">مستخدم</div></div>
          <div class="story-stat-item"><div class="story-stat-num">${s.funding}</div><div class="story-stat-label">تمويل</div></div>
          <div class="story-stat-item"><div class="story-stat-num">${s.year}</div><div class="story-stat-label">تأسست</div></div>
        </div>
      </div>
    </div>
  `).join('');
  setTimeout(animateOnScroll, 100);
}

/* ============================================
   SECTION 19: RENDER FAQ
   ============================================ */
function renderFAQ() {
  const list = document.getElementById('faq-list');
  if (!list) return;
  list.innerHTML = siteData.faqs.map(faq => `
    <div class="faq-item" id="faq-${faq.id}">
      <div class="faq-question" onclick="toggleFaq(${faq.id})">
        <h3>${faq.q}</h3>
        <div class="faq-icon">+</div>
      </div>
      <div class="faq-answer"><p>${faq.a}</p></div>
    </div>
  `).join('');
}

function toggleFaq(id) {
  const item = document.getElementById('faq-' + id);
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!wasOpen) item.classList.add('open');
}

/* ============================================
   SECTION 20: NAVIGATION
   ============================================ */
function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const ham = document.getElementById('hamburger');
  menu.classList.toggle('open'); ham.classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
  document.getElementById('hamburger').classList.remove('open');
}

/* ============================================
   SECTION 21: CHATBOT
   ============================================ */
function toggleChatbot() {
  const panel = document.getElementById('chatbot-panel');
  panel.classList.toggle('open');
}

function sendChat() {
  const input = document.getElementById('chat-input');
  const messages = document.getElementById('chat-messages');
  const text = input.value.trim();
  if (!text) return;
  messages.innerHTML += `<div class="chat-msg user">${text}</div>`;
  input.value = '';
  messages.scrollTop = messages.scrollHeight;
  const responses = [
    'شكراً لتواصلك معنا! يمكنك الحصول على مزيد من المعلومات من خلال قسم الأسئلة الشائعة.',
    'للحصول على لاصق الشركة الناشئة، تفضل بزيارة منصة startup.dz',
    'يمكنني مساعدتك في العثور على برامج التمويل المناسبة لمشروعك.',
    'هل تريد معرفة المزيد عن الفعاليات القادمة؟',
    'نحن هنا لدعم رواد الأعمال الجزائريين! 🇩🇿'
  ];
  setTimeout(() => {
    const resp = responses[Math.floor(Math.random() * responses.length)];
    messages.innerHTML += `<div class="chat-msg bot">${resp}</div>`;
    messages.scrollTop = messages.scrollHeight;
  }, 800);
}

/* ============================================
   SECTION 22: TOAST NOTIFICATIONS
   ============================================ */
function showToast(message, type = 'success', duration = 3000) {
  const container = document.getElementById('toast-container');
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icons[type]}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; toast.style.transform = 'translateX(100%)'; setTimeout(() => toast.remove(), 300); }, duration);
}

/* ============================================
   SECTION 23: CONTACT FORM
   ============================================ */
function submitContactForm(e) {
  e.preventDefault();
  showToast('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً. 📨', 'success');
  e.target.reset();
  addActivity('📧', 'رسالة تواصل جديدة واردة');
}

/* ============================================
   SECTION 24: ADMIN LOGIN
   ============================================ */
function openAdminLogin(e) {
  e && e.preventDefault();
  document.getElementById('admin-login-page').classList.add('active');
}

function closeAdminLogin() {
  document.getElementById('admin-login-page').classList.remove('active');
}

function handleLogin(e) {
  e.preventDefault();
  if (loginLocked) { showToast('تم قفل المحاولات مؤقتاً. انتظر دقيقة.', 'error'); return; }
  const email = document.getElementById('login-email').value;
  const pass = document.getElementById('login-password').value;
  const btn = document.getElementById('login-btn');
  btn.disabled = true; btn.textContent = 'جارٍ التحقق...';
  setTimeout(() => {
    btn.disabled = false; btn.textContent = 'دخول إلى لوحة التحكم';
    // Check super admin
    if (_a.verify(email, pass)) {
      loginSuccess({ name: 'Super Admin', email, role: 'super', roleLabel: 'مسؤول أعلى' });
      return;
    }
    // Check extra admins
    const extraUsers = siteData.users.filter(u => u.id !== 1);
    const found = extraUsers.find(u => u.email === email && u.password === pass);
    if (found) { loginSuccess(found); return; }
    loginFailed();
  }, 800);
}

function loginSuccess(user) {
  currentAdmin = user;
  isAdminLoggedIn = true;
  loginAttempts = 0;
  localStorage.setItem('dzs_admin_session', JSON.stringify({ user, time: Date.now() }));
  closeAdminLogin();
  openAdminDashboard();
  addActivity('👤', `تسجيل دخول: ${user.name}`);
}

function loginFailed() {
  loginAttempts++;
  const errEl = document.getElementById('login-error');
  errEl.classList.add('show');
  const msgEl = document.getElementById('login-attempts-msg');
  if (loginAttempts >= 5) {
    loginLocked = true;
    errEl.textContent = 'تم قفل المحاولات لمدة دقيقة بسبب محاولات متكررة.';
    msgEl.textContent = '';
    loginLockTimeout = setTimeout(() => {
      loginLocked = false; loginAttempts = 0;
      errEl.classList.remove('show');
      document.getElementById('login-email').value = '';
      document.getElementById('login-password').value = '';
    }, 60000);
  } else {
    errEl.textContent = 'بيانات الدخول غير صحيحة. حاول مرة أخرى.';
    msgEl.textContent = `المحاولات المتبقية: ${5 - loginAttempts}`;
  }
}

/* ============================================
   SECTION 25: ADMIN DASHBOARD
   ============================================ */
function openAdminDashboard() {
  document.getElementById('admin-dashboard').classList.add('active');
  const adminName = document.getElementById('admin-user-name');
  const adminRole = document.getElementById('admin-user-role');
  if (currentAdmin) {
    adminName.textContent = currentAdmin.name || 'Admin';
    adminRole.textContent = currentAdmin.roleLabel || 'مسؤول';
  }
  renderAdminEventslist();
  renderAdminFundingList();
  renderAdminStoriesList();
  renderAdminFaqList();
  renderUsersTable();
  renderActivityLog();
  updateDashCount();
}

function closeAdminDashboard() {
  document.getElementById('admin-dashboard').classList.remove('active');
}

function adminLogout() {
  isAdminLoggedIn = false; currentAdmin = null;
  localStorage.removeItem('dzs_admin_session');
  document.getElementById('admin-dashboard').classList.remove('active');
  showToast('تم تسجيل الخروج بنجاح', 'info');
  exitEditMode();
}

function previewSite() {
  closeAdminDashboard();
  showToast('عرض الموقع - انقر مزدوجاً لفتح لوحة التحكم', 'info');
  document.addEventListener('dblclick', reopenDashboard, { once: true });
}

function reopenDashboard() {
  if (isAdminLoggedIn) openAdminDashboard();
}

function publishChanges() {
  saveSiteData();
  showToast('تم نشر جميع التغييرات بنجاح! 🚀', 'success');
  addActivity('🚀', 'نشر التغييرات على الموقع');
}

function showAdminPanel(name) {
  document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sidebar-nav-item').forEach(i => i.classList.remove('active'));
  const panel = document.getElementById('panel-' + name);
  if (panel) panel.classList.add('active');
  const titles = {
    'dashboard': ['لوحة الإحصائيات', 'نظرة عامة على أداء المنصة'],
    'hero-editor': ['تحرير قسم البطل', 'عدّل العنوان والوصف والإحصائيات'],
    'events-editor': ['إدارة الفعاليات', 'أضف وعدّل واحذف الفعاليات'],
    'funding-editor': ['إدارة التمويل', 'إدارة بطاقات جهات التمويل'],
    'stories-editor': ['قصص النجاح', 'إدارة قصص الشركات الناشئة الناجحة'],
    'faq-editor': ['الأسئلة الشائعة', 'إضافة وتعديل الأسئلة والأجوبة'],
    'contact-editor': ['معلومات التواصل', 'تحديث بيانات التواصل والموقع'],
    'theme-editor': ['محرر الثيم', 'تخصيص ألوان وخطوط الموقع'],
    'media-manager': ['مدير الوسائط', 'رفع وإدارة الصور والملفات'],
    'settings': ['إعدادات الموقع', 'تحكم في إعدادات المنصة العامة'],
    'users': ['إدارة المسؤولين', 'إضافة وإدارة حسابات المسؤولين'],
    'activity': ['سجل النشاط', 'تتبع جميع العمليات والتغييرات'],
    'inline-edit': ['التحرير المباشر', 'تعديل محتوى الموقع بشكل مباشر']
  };
  const info = titles[name];
  if (info) {
    document.getElementById('admin-panel-title').textContent = info[0];
    document.getElementById('admin-panel-subtitle').textContent = info[1];
  }
  // Highlight active nav item
  const items = document.querySelectorAll('.sidebar-nav-item');
  items.forEach(item => {
    if (item.getAttribute('onclick') && item.getAttribute('onclick').includes("'" + name + "'")) {
      item.classList.add('active');
    }
  });
}

function toggleSidebar() {
  document.getElementById('admin-sidebar').classList.toggle('collapsed');
}

/* ============================================
   SECTION 26: HERO EDITOR
   ============================================ */
function saveHeroContent() {
  const title = document.getElementById('edit-hero-title').value;
  const subtitle = document.getElementById('edit-hero-subtitle').value;
  // Update DOM
  const heroTitle = document.getElementById('hero-title');
  const heroSubtitle = document.getElementById('hero-subtitle');
  if (heroTitle) heroTitle.innerHTML = title;
  if (heroSubtitle) heroSubtitle.textContent = subtitle;
  // Save stat data
  const s1num = document.getElementById('edit-stat1-num').value;
  const s1label = document.getElementById('edit-stat1-label').value;
  const s2num = document.getElementById('edit-stat2-num').value;
  const s2label = document.getElementById('edit-stat2-label').value;
  const statEls = document.querySelectorAll('.hero-stat');
  if (statEls[0]) { statEls[0].querySelector('.hero-stat-num').dataset.counter = s1num; statEls[0].querySelector('.hero-stat-label').textContent = s1label; }
  if (statEls[1]) { statEls[1].querySelector('.hero-stat-num').dataset.counter = s2num; statEls[1].querySelector('.hero-stat-label').textContent = s2label; }
  saveSiteData();
  showToast('تم حفظ محتوى قسم البطل بنجاح!', 'success');
  addActivity('✏️', 'تحديث محتوى قسم البطل');
}

function resetHeroEditor() {
  document.getElementById('edit-hero-title').value = 'أطلق شركتك الناشئة في الجزائر';
  document.getElementById('edit-hero-subtitle').value = 'منصة متكاملة تربط رواد الأعمال بالمستثمرين والحاضنات وبرامج الدعم الحكومي لبناء مستقبل رقمي مزدهر في الجزائر.';
}

function switchLangTab(el, lang) {
  document.querySelectorAll('.lang-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  // Load content for selected language
  const t = translations[lang];
  if (document.getElementById('edit-hero-title') && t) {
    document.getElementById('edit-hero-title').value = t['hero_title_1'] + t['hero_title_2'] + ' ' + t['hero_title_3'] + ' الجزائر' || '';
    document.getElementById('edit-hero-subtitle').value = t['hero_subtitle'] || '';
  }
}

/* ============================================
   SECTION 27: CONTACT EDITOR
   ============================================ */
function saveContactContent() {
  const addr = document.getElementById('edit-contact-address').value;
  const email = document.getElementById('edit-contact-email').value;
  const phone = document.getElementById('edit-contact-phone').value;
  const footerDesc = document.getElementById('edit-footer-desc').value;
  document.getElementById('contact-address').textContent = addr;
  document.getElementById('contact-email').textContent = email;
  document.getElementById('contact-phone').textContent = phone;
  document.getElementById('footer-desc').textContent = footerDesc;
  saveSiteData();
  showToast('تم حفظ معلومات التواصل بنجاح!', 'success');
  addActivity('✏️', 'تحديث بيانات التواصل');
}

/* ============================================
   SECTION 28: THEME EDITOR
   ============================================ */
function applyThemeColor(varName, value) {
  document.documentElement.style.setProperty('--' + varName, value);
  localStorage.setItem('dzs_color_' + varName, value);
}

function applyFont(fontName) {
  document.documentElement.style.setProperty('--font-main', `'${fontName}', sans-serif`);
}

function saveThemeSettings() {
  showToast('تم حفظ إعدادات الثيم بنجاح!', 'success');
  addActivity('🎨', 'تحديث إعدادات الثيم');
}

function loadSavedColors() {
  const colors = ['primary', 'accent', 'dark', 'dark-2'];
  colors.forEach(c => {
    const saved = localStorage.getItem('dzs_color_' + c);
    if (saved) document.documentElement.style.setProperty('--' + c, saved);
  });
}

/* ============================================
   SECTION 29: SETTINGS
   ============================================ */
function toggleSetting(name) {
  const el = document.getElementById('toggle-' + name);
  if (el) el.classList.toggle('on');
}

function saveSettings() {
  showToast('تم حفظ الإعدادات بنجاح!', 'success');
  addActivity('⚙️', 'تحديث إعدادات الموقع');
}

function showNotifications() {
  showToast('3 إشعارات جديدة - فعالية جديدة، رسالة تواصل، تحديث نظام', 'info');
  const badge = document.getElementById('notif-count');
  if (badge) badge.textContent = '0';
}

/* ============================================
   SECTION 30: ADMIN EVENTS MANAGEMENT
   ============================================ */
function renderAdminEventslist() {
  const list = document.getElementById('admin-events-list');
  if (!list) return;
  list.innerHTML = siteData.events.map(ev => `
    <div class="admin-list-item">
      <div class="admin-list-item-info">
        <h4>${ev.emoji} ${ev.title}</h4>
        <p>${ev.date} | ${ev.location} | ${getTypeLabel(ev.type)}</p>
      </div>
      <div class="admin-list-actions">
        <button class="admin-action-btn admin-edit-btn" onclick="editEvent(${ev.id})">✏️ تعديل</button>
        <button class="admin-action-btn admin-delete-btn" onclick="deleteEvent(${ev.id})">🗑️ حذف</button>
      </div>
    </div>
  `).join('');
  updateDashCount();
}

function deleteEvent(id) {
  if (!confirm('هل أنت متأكد من حذف هذه الفعالية؟')) return;
  siteData.events = siteData.events.filter(e => e.id !== id);
  saveSiteData(); renderEvents(); renderAdminEventslist();
  showToast('تم حذف الفعالية بنجاح', 'success');
  addActivity('🗑️', 'حذف فعالية من النظام');
}

function editEvent(id) {
  const ev = siteData.events.find(e => e.id === id);
  if (!ev) return;
  editingItemId = id; currentModalType = 'event';
  openModal('تعديل الفعالية', getEventForm(ev));
}

function openAddEventModal() {
  editingItemId = null; currentModalType = 'event';
  openModal('إضافة فعالية جديدة', getEventForm());
}

function getEventForm(ev = {}) {
  return `
    <div class="editor-form-group"><label>العنوان</label><input type="text" class="editor-input" id="m-ev-title" value="${ev.title||''}"></div>
    <div class="editor-form-group"><label>التاريخ</label><input type="text" class="editor-input" id="m-ev-date" value="${ev.date||''}"></div>
    <div class="editor-form-group"><label>الموقع</label><input type="text" class="editor-input" id="m-ev-loc" value="${ev.location||''}"></div>
    <div class="editor-form-group"><label>النوع</label>
      <select class="editor-select" id="m-ev-type">
        <option value="conference" ${ev.type==='conference'?'selected':''}>مؤتمر</option>
        <option value="hackathon" ${ev.type==='hackathon'?'selected':''}>هاكاثون</option>
        <option value="workshop" ${ev.type==='workshop'?'selected':''}>ورشة</option>
        <option value="meetup" ${ev.type==='meetup'?'selected':''}>ملتقى</option>
      </select>
    </div>
    <div class="editor-form-group"><label>الرمز التعبيري</label><input type="text" class="editor-input" id="m-ev-emoji" value="${ev.emoji||'🎯'}"></div>
    <div class="editor-form-group"><label>عدد المشاركين المتوقع</label><input type="text" class="editor-input" id="m-ev-att" value="${ev.attendees||'100+'}"></div>
    <div class="editor-form-group"><label>الوصف</label><textarea class="editor-textarea" id="m-ev-desc">${ev.desc||''}</textarea></div>
  `;
}

/* ============================================
   SECTION 31: ADMIN FUNDING MANAGEMENT
   ============================================ */
function renderAdminFundingList() {
  const list = document.getElementById('admin-funding-list');
  if (!list) return;
  list.innerHTML = siteData.funding.map(f => `
    <div class="admin-list-item">
      <div class="admin-list-item-info">
        <h4>${f.emoji} ${f.name}</h4>
        <p>${f.type} | ${f.amount}</p>
      </div>
      <div class="admin-list-actions">
        <button class="admin-action-btn admin-edit-btn" onclick="editFunding(${f.id})">✏️ تعديل</button>
        <button class="admin-action-btn admin-delete-btn" onclick="deleteFunding(${f.id})">🗑️ حذف</button>
      </div>
    </div>
  `).join('');
}

function deleteFunding(id) {
  if (!confirm('حذف جهة التمويل؟')) return;
  siteData.funding = siteData.funding.filter(f => f.id !== id);
  saveSiteData(); renderFunding(); renderAdminFundingList();
  showToast('تم الحذف بنجاح', 'success');
}

function editFunding(id) {
  const f = siteData.funding.find(i => i.id === id);
  if (!f) return;
  editingItemId = id; currentModalType = 'funding';
  openModal('تعديل جهة التمويل', getFundingForm(f));
}

function openAddFundingModal() {
  editingItemId = null; currentModalType = 'funding';
  openModal('إضافة جهة تمويل', getFundingForm());
}

function getFundingForm(f = {}) {
  return `
    <div class="editor-form-group"><label>الاسم</label><input type="text" class="editor-input" id="m-f-name" value="${f.name||''}"></div>
    <div class="editor-form-group"><label>النوع</label><input type="text" class="editor-input" id="m-f-type" value="${f.type||'حاضنة'}"></div>
    <div class="editor-form-group"><label>الرمز التعبيري</label><input type="text" class="editor-input" id="m-f-emoji" value="${f.emoji||'💡'}"></div>
    <div class="editor-form-group"><label>مبلغ التمويل</label><input type="text" class="editor-input" id="m-f-amount" value="${f.amount||''}"></div>
    <div class="editor-form-group"><label>الموقع الإلكتروني</label><input type="url" class="editor-input" id="m-f-web" value="${f.website||'#'}"></div>
    <div class="editor-form-group"><label>الوصف</label><textarea class="editor-textarea" id="m-f-desc">${f.desc||''}</textarea></div>
  `;
}

/* ============================================
   SECTION 32: ADMIN STORIES MANAGEMENT
   ============================================ */
function renderAdminStoriesList() {
  const list = document.getElementById('admin-stories-list');
  if (!list) return;
  list.innerHTML = siteData.stories.map(s => `
    <div class="admin-list-item">
      <div class="admin-list-item-info">
        <h4>${s.emoji} ${s.name}</h4>
        <p>${s.category} | نمو: ${s.growth}</p>
      </div>
      <div class="admin-list-actions">
        <button class="admin-action-btn admin-edit-btn" onclick="editStory(${s.id})">✏️ تعديل</button>
        <button class="admin-action-btn admin-delete-btn" onclick="deleteStory(${s.id})">🗑️ حذف</button>
      </div>
    </div>
  `).join('');
}

function deleteStory(id) {
  if (!confirm('حذف قصة النجاح هذه؟')) return;
  siteData.stories = siteData.stories.filter(s => s.id !== id);
  saveSiteData(); renderStories(); renderAdminStoriesList();
  showToast('تم الحذف بنجاح', 'success');
}

function editStory(id) {
  const s = siteData.stories.find(i => i.id === id);
  if (!s) return;
  editingItemId = id; currentModalType = 'story';
  openModal('تعديل قصة النجاح', getStoryForm(s));
}

function openAddStoryModal() {
  editingItemId = null; currentModalType = 'story';
  openModal('إضافة قصة نجاح', getStoryForm());
}

function getStoryForm(s = {}) {
  return `
    <div class="editor-form-group"><label>اسم الشركة</label><input type="text" class="editor-input" id="m-s-name" value="${s.name||''}"></div>
    <div class="editor-form-group"><label>القطاع</label><input type="text" class="editor-input" id="m-s-cat" value="${s.category||''}"></div>
    <div class="editor-form-group"><label>الرمز التعبيري</label><input type="text" class="editor-input" id="m-s-emoji" value="${s.emoji||'🚀'}"></div>
    <div class="editor-form-group"><label>نسبة النمو</label><input type="text" class="editor-input" id="m-s-growth" value="${s.growth||'+100%'}"></div>
    <div class="editor-form-group"><label>عدد المستخدمين</label><input type="text" class="editor-input" id="m-s-users" value="${s.users||'10K+'}"></div>
    <div class="editor-form-group"><label>التمويل</label><input type="text" class="editor-input" id="m-s-funding" value="${s.funding||'$1M'}"></div>
    <div class="editor-form-group"><label>سنة التأسيس</label><input type="text" class="editor-input" id="m-s-year" value="${s.year||'2023'}"></div>
    <div class="editor-form-group"><label>الوصف</label><textarea class="editor-textarea" id="m-s-desc">${s.desc||''}</textarea></div>
  `;
}

/* ============================================
   SECTION 33: ADMIN FAQ MANAGEMENT
   ============================================ */
function renderAdminFaqList() {
  const list = document.getElementById('admin-faq-list');
  if (!list) return;
  list.innerHTML = siteData.faqs.map(f => `
    <div class="admin-list-item">
      <div class="admin-list-item-info">
        <h4>${f.q.substring(0,60)}${f.q.length>60?'...':''}</h4>
        <p>FAQ #${f.id}</p>
      </div>
      <div class="admin-list-actions">
        <button class="admin-action-btn admin-edit-btn" onclick="editFaq(${f.id})">✏️ تعديل</button>
        <button class="admin-action-btn admin-delete-btn" onclick="deleteFaq(${f.id})">🗑️ حذف</button>
      </div>
    </div>
  `).join('');
}

function deleteFaq(id) {
  if (!confirm('حذف هذا السؤال؟')) return;
  siteData.faqs = siteData.faqs.filter(f => f.id !== id);
  saveSiteData(); renderFAQ(); renderAdminFaqList();
  showToast('تم حذف السؤال بنجاح', 'success');
}

function editFaq(id) {
  const f = siteData.faqs.find(i => i.id === id);
  if (!f) return;
  editingItemId = id; currentModalType = 'faq';
  openModal('تعديل السؤال', getFaqForm(f));
}

function openAddFaqModal() {
  editingItemId = null; currentModalType = 'faq';
  openModal('إضافة سؤال جديد', getFaqForm());
}

function getFaqForm(f = {}) {
  return `
    <div class="editor-form-group"><label>السؤال</label><input type="text" class="editor-input" id="m-faq-q" value="${f.q||''}"></div>
    <div class="editor-form-group"><label>الجواب</label><textarea class="editor-textarea" id="m-faq-a" style="min-height:150px">${f.a||''}</textarea></div>
  `;
}

/* ============================================
   SECTION 34: USERS MANAGEMENT
   ============================================ */
function renderUsersTable() {
  const tbody = document.getElementById('users-table-body');
  if (!tbody) return;
  tbody.innerHTML = siteData.users.map(u => `
    <tr>
      <td>${u.name}</td>
      <td>${u.email}</td>
      <td><span class="role-badge role-${u.role}">${getRoleLabel(u.role)}</span></td>
      <td><span class="status-badge status-${u.status||'active'}">${u.status==='active'?'نشط':'غير نشط'}</span></td>
      <td>${u.lastLogin||'—'}</td>
      <td>
        <div class="admin-list-actions">
          ${u.id !== 1 ? `<button class="admin-action-btn admin-edit-btn" onclick="editUser(${u.id})">✏️</button>
          <button class="admin-action-btn admin-delete-btn" onclick="deleteUser(${u.id})">🗑️</button>` : '<span style="color:rgba(255,255,255,0.3);font-size:0.8rem">محمي</span>'}
        </div>
      </td>
    </tr>
  `).join('');
}

function getRoleLabel(role) {
  return { super: 'مسؤول أعلى', admin: 'مسؤول', editor: 'محرر' }[role] || role;
}

function deleteUser(id) {
  if (id === 1) { showToast('لا يمكن حذف المسؤول الأعلى', 'error'); return; }
  if (!confirm('حذف هذا المسؤول؟')) return;
  siteData.users = siteData.users.filter(u => u.id !== id);
  saveSiteData(); renderUsersTable();
  showToast('تم حذف المسؤول بنجاح', 'success');
}

function editUser(id) {
  const u = siteData.users.find(i => i.id === id);
  if (!u) return;
  editingItemId = id; currentModalType = 'user';
  openModal('تعديل المسؤول', getUserForm(u));
}

function openAddUserModal() {
  editingItemId = null; currentModalType = 'user';
  openModal('إضافة مسؤول جديد', getUserForm());
}

function getUserForm(u = {}) {
  return `
    <div class="editor-form-group"><label>الاسم الكامل</label><input type="text" class="editor-input" id="m-u-name" value="${u.name||''}"></div>
    <div class="editor-form-group"><label>البريد الإلكتروني</label><input type="email" class="editor-input" id="m-u-email" value="${u.email||''}"></div>
    <div class="editor-form-group"><label>كلمة المرور ${u.id?'(اتركها فارغة للإبقاء على الحالية)':''}</label><input type="password" class="editor-input" id="m-u-pass" placeholder="كلمة المرور"></div>
    <div class="editor-form-group"><label>الدور</label>
      <select class="editor-select" id="m-u-role">
        <option value="admin" ${u.role==='admin'?'selected':''}>مسؤول</option>
        <option value="editor" ${u.role==='editor'?'selected':''}>محرر</option>
      </select>
    </div>
  `;
}

/* ============================================
   SECTION 35: MODAL SYSTEM
   ============================================ */
function openModal(title, body) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = body;
  document.getElementById('admin-modal').classList.add('open');
}

function closeModal() {
  document.getElementById('admin-modal').classList.remove('open');
  editingItemId = null; currentModalType = '';
}

function saveModalData() {
  switch (currentModalType) {
    case 'event': saveEventData(); break;
    case 'funding': saveFundingData(); break;
    case 'story': saveStoryData(); break;
    case 'faq': saveFaqData(); break;
    case 'user': saveUserData(); break;
  }
}

function saveEventData() {
  const data = {
    title: document.getElementById('m-ev-title').value,
    date: document.getElementById('m-ev-date').value,
    location: document.getElementById('m-ev-loc').value,
    type: document.getElementById('m-ev-type').value,
    emoji: document.getElementById('m-ev-emoji').value,
    attendees: document.getElementById('m-ev-att').value,
    desc: document.getElementById('m-ev-desc').value
  };
  if (!data.title) { showToast('يرجى ملء العنوان', 'error'); return; }
  if (editingItemId) {
    const idx = siteData.events.findIndex(e => e.id === editingItemId);
    if (idx !== -1) siteData.events[idx] = { ...siteData.events[idx], ...data };
  } else {
    data.id = Date.now();
    siteData.events.push(data);
  }
  saveSiteData(); renderEvents(); renderAdminEventslist();
  closeModal(); showToast('تم حفظ الفعالية بنجاح!', 'success');
  addActivity('✏️', `${editingItemId?'تعديل':'إضافة'} فعالية: ${data.title}`);
}

function saveFundingData() {
  const data = {
    name: document.getElementById('m-f-name').value,
    type: document.getElementById('m-f-type').value,
    emoji: document.getElementById('m-f-emoji').value,
    amount: document.getElementById('m-f-amount').value,
    website: document.getElementById('m-f-web').value,
    desc: document.getElementById('m-f-desc').value
  };
  if (!data.name) { showToast('يرجى ملء الاسم', 'error'); return; }
  if (editingItemId) {
    const idx = siteData.funding.findIndex(f => f.id === editingItemId);
    if (idx !== -1) siteData.funding[idx] = { ...siteData.funding[idx], ...data };
  } else {
    data.id = Date.now(); siteData.funding.push(data);
  }
  saveSiteData(); renderFunding(); renderAdminFundingList();
  closeModal(); showToast('تم حفظ جهة التمويل بنجاح!', 'success');
  addActivity('✏️', `${editingItemId?'تعديل':'إضافة'} جهة تمويل: ${data.name}`);
}

function saveStoryData() {
  const data = {
    name: document.getElementById('m-s-name').value,
    category: document.getElementById('m-s-cat').value,
    emoji: document.getElementById('m-s-emoji').value,
    growth: document.getElementById('m-s-growth').value,
    users: document.getElementById('m-s-users').value,
    funding: document.getElementById('m-s-funding').value,
    year: document.getElementById('m-s-year').value,
    desc: document.getElementById('m-s-desc').value
  };
  if (!data.name) { showToast('يرجى ملء اسم الشركة', 'error'); return; }
  if (editingItemId) {
    const idx = siteData.stories.findIndex(s => s.id === editingItemId);
    if (idx !== -1) siteData.stories[idx] = { ...siteData.stories[idx], ...data };
  } else {
    data.id = Date.now(); siteData.stories.push(data);
  }
  saveSiteData(); renderStories(); renderAdminStoriesList();
  closeModal(); showToast('تم حفظ قصة النجاح بنجاح!', 'success');
  addActivity('✏️', `${editingItemId?'تعديل':'إضافة'} قصة نجاح: ${data.name}`);
}

function saveFaqData() {
  const data = {
    q: document.getElementById('m-faq-q').value,
    a: document.getElementById('m-faq-a').value
  };
  if (!data.q) { showToast('يرجى ملء السؤال', 'error'); return; }
  if (editingItemId) {
    const idx = siteData.faqs.findIndex(f => f.id === editingItemId);
    if (idx !== -1) siteData.faqs[idx] = { ...siteData.faqs[idx], ...data };
  } else {
    data.id = Date.now(); siteData.faqs.push(data);
  }
  saveSiteData(); renderFAQ(); renderAdminFaqList();
  closeModal(); showToast('تم حفظ السؤال بنجاح!', 'success');
  addActivity('✏️', `${editingItemId?'تعديل':'إضافة'} سؤال شائع`);
}

function saveUserData() {
  const data = {
    name: document.getElementById('m-u-name').value,
    email: document.getElementById('m-u-email').value,
    role: document.getElementById('m-u-role').value,
    status: 'active',
    lastLogin: 'لم يسجل دخول بعد'
  };
  const pass = document.getElementById('m-u-pass').value;
  if (pass) data.password = pass;
  if (!data.name || !data.email) { showToast('يرجى ملء جميع الحقول المطلوبة', 'error'); return; }
  if (editingItemId) {
    const idx = siteData.users.findIndex(u => u.id === editingItemId);
    if (idx !== -1) siteData.users[idx] = { ...siteData.users[idx], ...data };
  } else {
    if (!pass) { showToast('يرجى إدخال كلمة مرور للمسؤول الجديد', 'error'); return; }
    data.id = Date.now();
    data.roleLabel = getRoleLabel(data.role);
    siteData.users.push(data);
  }
  saveSiteData(); renderUsersTable();
  closeModal(); showToast('تم حفظ بيانات المسؤول بنجاح!', 'success');
  addActivity('👤', `${editingItemId?'تعديل':'إضافة'} مسؤول: ${data.name}`);
}

/* ============================================
   SECTION 36: ACTIVITY LOG
   ============================================ */
function addActivity(icon, text) {
  const now = new Date();
  const timeStr = now.getHours() + ':' + String(now.getMinutes()).padStart(2,'0');
  siteData.activityLog.unshift({ icon, text, time: timeStr });
  if (siteData.activityLog.length > 50) siteData.activityLog.pop();
  saveSiteData();
  renderActivityLog();
}

function renderActivityLog() {
  const log = document.getElementById('activity-log');
  const fullLog = document.getElementById('full-activity-log');
  const html = siteData.activityLog.map(item => `
    <div class="activity-item">
      <div class="activity-icon">${item.icon}</div>
      <div class="activity-text">
        <p>${item.text}</p>
        <span>${item.time}</span>
      </div>
    </div>
  `).join('');
  if (log) log.innerHTML = html;
  if (fullLog) fullLog.innerHTML = html;
}

function updateDashCount() {
  const el = document.getElementById('dash-events-count');
  if (el) el.textContent = siteData.events.length;
}

/* ============================================
   SECTION 37: INLINE EDITING
   ============================================ */
function enableInlineEdit() {
  closeAdminDashboard();
  inlineEditMode = true;
  document.body.classList.add('inline-editing');
  document.getElementById('edit-mode-bar').classList.add('active');
  // Make text elements editable
  const editableSelectors = [
    'h1', 'h2', 'h3', '.hero-subtitle', '.section-subtitle',
    '.about-card p', '.about-card h3', '.label-card-content p',
    '.label-card-content h3', '.footer-description', '.section-badge'
  ];
  editableSelectors.forEach(sel => {
    document.querySelectorAll('#main-site ' + sel).forEach(el => {
      el.contentEditable = 'true';
      el.dataset.originalText = el.textContent;
    });
  });
  showToast('وضع التحرير المباشر مفعّل! انقر على أي نص لتعديله.', 'info');
}

function saveInlineEdits() {
  document.querySelectorAll('[contenteditable="true"]').forEach(el => {
    el.contentEditable = 'false';
  });
  inlineEditMode = false;
  document.body.classList.remove('inline-editing');
  document.getElementById('edit-mode-bar').classList.remove('active');
  saveSiteData();
  showToast('تم حفظ جميع التعديلات المباشرة بنجاح! ✅', 'success');
  addActivity('✏️', 'تعديل مباشر على المحتوى');
  if (isAdminLoggedIn) openAdminDashboard();
}

function exitEditMode() {
  document.querySelectorAll('[contenteditable="true"]').forEach(el => {
    el.contentEditable = 'false';
    if (el.dataset.originalText) el.textContent = el.dataset.originalText;
  });
  inlineEditMode = false;
  document.body.classList.remove('inline-editing');
  document.getElementById('edit-mode-bar').classList.remove('active');
  if (isAdminLoggedIn) openAdminDashboard();
}

/* ============================================
   SECTION 38: MEDIA MANAGER
   ============================================ */
function handleMediaUpload(input) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  if (!file.type.startsWith('image/')) { showToast('يرجى اختيار ملف صورة فقط', 'error'); return; }
  const reader = new FileReader();
  reader.onload = (e) => {
    const grid = document.querySelector('.media-grid');
    const newItem = document.createElement('div');
    newItem.className = 'media-item';
    newItem.innerHTML = `<img src="${e.target.result}" style="width:100%;height:100%;object-fit:cover;border-radius:12px">`;
    grid.appendChild(newItem);
    showToast(`تم رفع الصورة: ${file.name}`, 'success');
    addActivity('🖼️', `رفع صورة: ${file.name}`);
  };
  reader.readAsDataURL(file);
}

/* ============================================
   SECTION 39: SESSION MANAGEMENT
   ============================================ */
function checkExistingSession() {
  const session = localStorage.getItem('dzs_admin_session');
  if (!session) return;
  try {
    const { user, time } = JSON.parse(session);
    const sessionAge = Date.now() - time;
    const maxAge = 8 * 60 * 60 * 1000; // 8 hours
    if (sessionAge < maxAge) {
      currentAdmin = user;
      isAdminLoggedIn = true;
    } else {
      localStorage.removeItem('dzs_admin_session');
    }
  } catch(e) { localStorage.removeItem('dzs_admin_session'); }
}

/* ============================================
   SECTION 40: ADMIN KEYBOARD SHORTCUT
   ============================================ */
let adminKeySequence = [];
const adminKeyCode = ['a', 'd', 'm', 'i', 'n'];
function initAdminShortcut() {
  document.addEventListener('keydown', (e) => {
    adminKeySequence.push(e.key.toLowerCase());
    if (adminKeySequence.length > 5) adminKeySequence.shift();
    if (adminKeySequence.join('') === adminKeyCode.join('')) {
      if (!isAdminLoggedIn) openAdminLogin();
      else openAdminDashboard();
      adminKeySequence = [];
    }
    // ESC closes modals
    if (e.key === 'Escape') {
      closeModal();
      if (document.getElementById('admin-modal').classList.contains('open')) return;
    }
  });
}

/* ============================================
   SECTION 41: INIT SITE
   ============================================ */
function initSite() {
  // Apply saved theme and language
  document.body.setAttribute('data-theme', currentTheme);
  const themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) themeBtn.textContent = currentTheme === 'dark' ? '🌙' : '☀️';
  setLanguage(currentLang);
  loadSavedColors();
  // Render dynamic content
  renderEvents();
  renderFunding();
  renderStories();
  renderFAQ();
  // Init features
  initCursor();
  initScroll();
  initParticles();
  initHeroGlow();
  initCounters();
  initMagneticButtons();
  initGSAP();
  initAdminShortcut();
  checkExistingSession();
  // Initial scroll animation
  setTimeout(animateOnScroll, 100);
  // Welcome toast
  setTimeout(() => showToast('مرحباً بك في DzStartup Hub! 🇩🇿', 'success'), 500);
}

/* ============================================
   SECTION 42: BOOT
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  loadSiteData();
  initLoading();
});

// Close modal on overlay click
document.addEventListener('click', (e) => {
  if (e.target.id === 'admin-modal') closeModal();
});
