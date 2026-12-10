import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'en' | 'ru' | 'ar' | 'fr';

type Translation = [string, string, string];

const translations: Record<string, Translation> = {
  'Accueil': ['Home', 'Главная', 'الرئيسية'],
  'Services': ['Services', 'Услуги', 'الخدمات'],
  'Service': ['Service', 'Услуга', 'الخدمة'],
  'Spa hero': ['Spa', 'Спа-центр', 'منتجع صحي'],
  'Contact': ['Contact', 'Контакты', 'اتصل بنا'],
  'Rituels Traditionnels': ['Traditional Rituals', 'Традиционные ритуалы', 'الطقوس التقليدية'],
  'Soins Esthétiques': ['Beauty Treatments', 'Эстетические процедуры', 'العناية التجميلية'],
  'Massages': ['Massages', 'Массажи', 'التدليك'],
  'Cures Bien-être': ['Wellness Programs', 'Оздоровительные программы', 'برامج العافية'],
  'Réserver un soin': ['Book a Treatment', 'Записаться на процедуру', 'احجز جلسة علاجية'],
  'Rituels': ['Rituals', 'Ритуалы', 'الطقوس'],
  'Soins': ['Treatments', 'Процедуры', 'العلاجات'],
  'Cures': ['Programs', 'Программы', 'البرامج'],
  'Menu': ['Menu', 'Меню', 'القائمة'],
  'Language': ['Language', 'Язык', 'اللغة'],
  'Logo': ['Logo', 'Логотип', 'الشعار'],
  'Découvrir nos services': ['Explore our services', 'Откройте наши услуги', 'اكتشفوا خدماتنا'],
  'Une expérience de bien-être unique': ['A unique wellness experience', 'Уникальный отдых для тела и души', 'تجربة عافية فريدة'],
  'pour votre corps et votre esprit.': ['for your body and mind.', 'для тела и души.', 'لجسدك وروحك.'],
  'UN SPA RAFFINÉ POUR UN SÉJOUR BIEN-ÊTRE À THE Houda Yasmine Marina & Spa, DES VACANCES APAISANTES À HAMMAMET EN TUNISIE': [
    'A REFINED SPA FOR A WELLNESS STAY AT HOUDA YASMINE MARINA & SPA, A RELAXING HOLIDAY IN HAMMAMET, TUNISIA',
    'ИЗЫСКАННЫЙ СПА-ЦЕНТР ДЛЯ ОЗДОРОВИТЕЛЬНОГО ОТДЫХА В HOUDA YASMINE MARINA & SPA — СПОКОЙНЫЙ ОТДЫХ В ХАММАМЕТЕ, ТУНИС',
    'منتجع صحي راقٍ لإقامة مليئة بالعافية في HOUDA YASMINE MARINA & SPA، وعطلة هادئة في الحمامات، تونس',
  ],
  'Nos Services': ['Our Services', 'Наши услуги', 'خدماتنا'],
  'Notre Galerie': ['Our Gallery', 'Наша галерея', 'معرضنا'],
  'Pourquoi nous choisir': ['Why Choose Us', 'Почему выбирают нас', 'لماذا تختارنا'],
  'Bien-être et Sérénité': ['Wellness and Serenity', 'Благополучие и спокойствие', 'العافية والسكينة'],
  'Un havre de paix pour votre corps et votre esprit.': ['A peaceful haven for your body and mind.', 'Оазис спокойствия для тела и души.', 'ملاذ هادئ لجسدك وروحك.'],
  'Soins de Qualité': ['Quality Treatments', 'Качественные процедуры', 'علاجات عالية الجودة'],
  'Des produits et techniques soigneusement sélectionnés.': ['Carefully selected products and techniques.', 'Тщательно подобранные средства и методики.', 'منتجات وتقنيات مختارة بعناية.'],
  'Professionnalisme': ['Professionalism', 'Профессионализм', 'الاحترافية'],
  'Une équipe experte à votre service.': ['An expert team at your service.', 'Команда профессионалов к вашим услугам.', 'فريق متخصص في خدمتكم.'],
  'Cadre Relaxant': ['A Relaxing Setting', 'Расслабляющая атмосфера', 'أجواء مريحة'],
  'Un environnement élégant et apaisant.': ['An elegant and soothing environment.', 'Элегантная и умиротворяющая обстановка.', 'بيئة أنيقة تبعث على الهدوء.'],
  'Contactez-nous': ['Contact Us', 'Свяжитесь с нами', 'تواصلوا معنا'],
  'Pour réserver votre moment de détente.': ['To book your moment of relaxation.', 'Чтобы забронировать время для отдыха.', 'لحجز لحظة من الاسترخاء.'],
  'Nous contacter →': ['Get in touch →', 'Связаться с нами →', 'تواصلوا معنا ←'],
  'Votre bien-être avant tout': ['Your well-being comes first', 'Ваше благополучие — прежде всего', 'راحتكم أولويتنا'],
  'Responsable du spa': ['Spa Manager', 'Менеджер спа', 'مديرة المنتجع الصحي'],
  'Toute l’équipe vous accueille avec attention pour faire de chaque visite un véritable moment de détente.': ['Our team welcomes you warmly and makes every visit a truly relaxing experience.', 'Наша команда заботливо встретит вас и превратит каждый визит в настоящий отдых.', 'يرحب بكم فريقنا بكل عناية لتكون كل زيارة لحظة استرخاء حقيقية.'],
  'À votre écoute': ['Here for you', 'Всегда к вашим услугам', 'نحن هنا من أجلكم'],
  'Portrait de la responsable du spa': ['Portrait of the spa manager', 'Портрет менеджера спа', 'صورة مديرة المنتجع الصحي'],
  'Massage relaxant': ['Relaxing massage', 'Расслабляющий массаж', 'تدليك للاسترخاء'],
  'Une expérience authentique alliant tradition et bien-être.': ['An authentic experience combining tradition and well-being.', 'Аутентичный отдых, сочетающий традиции и заботу о себе.', 'تجربة أصيلة تجمع بين التقاليد والعافية.'],
  'Hammam': ['Hammam', 'Хаммам', 'حمّام'],
  'Gommage': ['Exfoliation', 'Пилинг', 'تقشير'],
  'Enveloppement': ['Body wrap', 'Обертывание', 'لف الجسم'],
  'Sauna': ['Sauna', 'Сауна', 'ساونا'],
  'Massage': ['Massage', 'Массаж', 'تدليك'],
  'Des soins adaptés pour révéler votre beauté naturelle.': ['Tailored treatments to reveal your natural beauty.', 'Процедуры, раскрывающие вашу естественную красоту.', 'علاجات مصممة لإبراز جمالك الطبيعي.'],
  'Visage': ['Face', 'Лицо', 'الوجه'],
  'Mains': ['Hands', 'Руки', 'اليدان'],
  'Pieds': ['Feet', 'Ступни', 'القدمان'],
  'Libérez les tensions et retrouvez votre équilibre intérieur.': ['Release tension and restore your inner balance.', 'Снимите напряжение и восстановите внутреннее равновесие.', 'تخلصوا من التوتر واستعيدوا توازِنكم الداخلي.'],
  'Relaxant': ['Relaxing', 'Расслабляющий', 'استرخائي'],
  'Anti-cellulite': ['Anti-cellulite', 'Антицеллюлитный', 'مضاد للسيلوليت'],
  'Spécial Dos': ['Back Special', 'Для спины', 'خاص بالظهر'],
  'Des programmes complets pour une transformation durable.': ['Complete programs for lasting results.', 'Комплексные программы для долгосрочного результата.', 'برامج متكاملة لنتائج تدوم.'],
  '3 jours pour se ressourcer': ['3 days to recharge', '3 дня для восстановления сил', '3 أيام لاستعادة النشاط'],
  'Nos Coordonnées': ['Contact Details', 'Наши контакты', 'معلومات الاتصال'],
  'Téléphone': ['Phone', 'Телефон', 'الهاتف'],
  'WhatsApp': ['WhatsApp', 'WhatsApp', 'واتساب'],
  'Email': ['Email', 'Эл. почта', 'البريد الإلكتروني'],
  'Adresse': ['Address', 'Адрес', 'العنوان'],
  'Horaires': ['Opening Hours', 'Часы работы', 'ساعات العمل'],
  'Lundi – Vendredi': ['Monday – Friday', 'Понедельник – пятница', 'الاثنين – الجمعة'],
  'Samedi – Dimanche': ['Saturday – Sunday', 'Суббота – воскресенье', 'السبت – الأحد'],
  'Contact &amp; Réservation': ['Contact & Booking', 'Контакты и запись', 'الاتصال والحجز'],
  'Contact & Réservation': ['Contact & Booking', 'Контакты и запись', 'الاتصال والحجز'],
  'Réservez votre moment de bien-être ou contactez-nous pour toute question.': ['Book your moment of well-being or contact us with any questions.', 'Запишитесь на отдых или свяжитесь с нами, если у вас есть вопросы.', 'احجزوا لحظتكم للعافية أو تواصلوا معنا لأي استفسار.'],
  '⚙️ Les coordonnées seront affichées ici une fois configurées dans': ['⚙️ Contact details will appear here once configured in', '⚙️ Контактные данные появятся здесь после настройки в', '⚙️ ستظهر معلومات الاتصال هنا بعد إعدادها في'],
  'Voir sur Google Maps': ['View on Google Maps', 'Открыть в Google Картах', 'عرض على خرائط Google'],
  'Carte disponible après ajout de l’adresse': ['Map available once an address is added', 'Карта появится после добавления адреса', 'ستتوفر الخريطة بعد إضافة العنوان'],
  'Réservez un soin': ['Book a Treatment', 'Записаться на процедуру', 'احجزوا جلسة علاجية'],
  'En savoir plus': ['Learn more', 'Подробнее', 'اعرف المزيد'],
  'Découvrez': ['Discover', 'Откройте для себя', 'اكتشفوا'],
  'notre espace Spa': ['our Spa', 'наш спа-центр', 'منتجعنا الصحي'],
  'Voir plus de photos →': ['View more photos →', 'Посмотреть ещё фото →', 'عرض المزيد من الصور ←'],
  'Voir moins': ['Show less', 'Свернуть', 'عرض أقل'],
  'Retour en haut': ['Back to top', 'Наверх', 'العودة إلى الأعلى'],
  'Les Rituels': ['Rituals', 'Ритуалы', 'الطقوس'],
  'Les Soins Esthétiques': ['Beauty Treatments', 'Эстетические процедуры', 'العناية التجميلية'],
  'Les Soins Secs – Massages': ['Dry Treatments – Massages', 'Сухие процедуры — массажи', 'العلاجات الجافة – التدليك'],
  'Les Cures Bien-être': ['Wellness Programs', 'Оздоровительные программы', 'برامج العافية'],
  'Découvrez notre gamme complète de soins et rituels pour votre bien-être.': ['Discover our complete range of treatments and rituals for your well-being.', 'Откройте для себя полный спектр процедур и ритуалов для вашего благополучия.', 'اكتشفوا مجموعتنا الكاملة من العلاجات والطقوس للعافية.'],
  'Europe': ['Europe', 'Европа', 'أوروبا'],
  'Tunisie': ['Tunisia', 'Тунис', 'تونس'],
  'Réserver ce soin': ['Book this treatment', 'Записаться на процедуру', 'احجزوا هذا العلاج'],
  'Soins du Visage': ['Facial Treatments', 'Уход за лицом', 'علاجات الوجه'],
  "De la pose de masque au soin double jeunesse, nos protocoles visage s'adaptent à chaque peau pour un résultat visible et durable.": ['From masks to our double youth facial, our treatments are tailored to every skin type for visible, lasting results.', 'От масок до омолаживающего ухода — процедуры для любого типа кожи с заметным и стойким результатом.', 'من الأقنعة إلى علاج الشباب المزدوج، تناسب بروتوكولاتنا كل أنواع البشرة لنتائج واضحة ومستدامة.'],
  'Soin basique de visage': ['Basic facial', 'Базовый уход за лицом', 'علاج أساسي للوجه'],
  'Mains & Pieds': ['Hands & Feet', 'Руки и ноги', 'اليدان والقدمان'],
  'Beauté des mains à 60 DT · Beauté des pieds à 120 DT': ['Manicure 60 DT · Pedicure 120 DT', 'Маникюр 60 DT · Педикюр 120 DT', 'جمال اليدين 60 د.ت · جمال القدمين 120 د.ت'],
  'Beauté des Mains': ['Manicure', 'Маникюр', 'جمال اليدين'],
  'Prête à vous offrir ce moment ?': ['Ready to treat yourself?', 'Готовы подарить себе этот момент?', 'هل أنتم مستعدون لمنح أنفسكم هذه اللحظة؟'],
  'Contactez-nous pour réserver votre soin ou obtenir plus d’informations.': ['Contact us to book your treatment or get more information.', 'Свяжитесь с нами, чтобы записаться или узнать подробности.', 'تواصلوا معنا لحجز علاجكم أو لمزيد من المعلومات.'],
  'Réserver maintenant →': ['Book now →', 'Записаться →', 'احجزوا الآن ←'],
  'Navigation': ['Navigation', 'Навигация', 'التنقل'],
  'Prenez soin de vous, naturellement.': ['Care for yourself, naturally.', 'Естественная забота о себе.', 'اعتنوا بأنفسكم بطريقة طبيعية.'],
  'Coordonnées à compléter': ['Contact details to be added', 'Контактные данные не указаны', 'يجب إضافة معلومات الاتصال'],
  '©': ['©', '©', '©'],
  'Tous droits réservés': ['All rights reserved', 'Все права защищены', 'جميع الحقوق محفوظة'],
  'Demande envoyée !': ['Request sent!', 'Запрос отправлен!', 'تم إرسال الطلب!'],
  'Nous vous contacterons très prochainement pour confirmer votre rendez-vous.': ['We will contact you shortly to confirm your appointment.', 'Мы скоро свяжемся с вами, чтобы подтвердить запись.', 'سنتواصل معكم قريبًا لتأكيد موعدكم.'],
  'Nouvelle réservation': ['Book another treatment', 'Новая запись', 'حجز جديد'],
  'Le nom est requis': ['Name is required', 'Укажите имя', 'الاسم مطلوب'],
  'Le téléphone est requis': ['Phone number is required', 'Укажите номер телефона', 'رقم الهاتف مطلوب'],
  'Numéro invalide': ['Invalid phone number', 'Неверный номер телефона', 'رقم غير صالح'],
  "L'email est requis": ['Email is required', 'Укажите адрес электронной почты', 'البريد الإلكتروني مطلوب'],
  'Email invalide': ['Invalid email', 'Неверный адрес электронной почты', 'بريد إلكتروني غير صالح'],
  'Veuillez choisir un service': ['Please choose a service', 'Выберите услугу', 'يرجى اختيار خدمة'],
  'La date est requise': ['Date is required', 'Укажите дату', 'التاريخ مطلوب'],
  'Choisir un service…': ['Choose a service…', 'Выберите услугу…', 'اختاروا خدمة…'],
  'Nom complet *': ['Full name *', 'Полное имя *', 'الاسم الكامل *'],
  'Nom': ['Name', 'Имя', 'الاسم'],
  'Réservation': ['Booking', 'Запись', 'حجز'],
  'Date souhaitée': ['Preferred date', 'Желаемая дата', 'التاريخ المطلوب'],
  'Heure': ['Time', 'Время', 'الوقت'],
  'Votre nom': ['Your name', 'Ваше имя', 'اسمكم'],
  'Téléphone *': ['Phone *', 'Телефон *', 'الهاتف *'],
  'Email *': ['Email *', 'Эл. почта *', 'البريد الإلكتروني *'],
  'Service souhaité *': ['Treatment desired *', 'Выберите услугу *', 'الخدمة المطلوبة *'],
  'Date souhaitée *': ['Preferred date *', 'Желаемая дата *', 'التاريخ المطلوب *'],
  'Heure souhaitée': ['Preferred time', 'Желаемое время', 'الوقت المطلوب'],
  'Message': ['Message', 'Сообщение', 'رسالة'],
  'Questions, demandes particulières…': ['Questions or special requests…', 'Вопросы или пожелания…', 'أسئلة أو طلبات خاصة…'],
  'Envoyer ma demande': ['Send my request', 'Отправить запрос', 'أرسلوا طلبي'],
  '* Champs obligatoires. Votre demande sera confirmée par retour.': ['* Required fields. We will reply to confirm your request.', '* Обязательные поля. Мы ответим и подтвердим запись.', '* الحقول المطلوبة. سنرد لتأكيد طلبكم.'],
  'Les informations de contact du spa ne sont pas encore configurées. Veuillez nous contacter directement.': ['Spa contact information is not configured yet. Please contact us directly.', 'Контактные данные спа пока не настроены. Пожалуйста, свяжитесь с нами напрямую.', 'لم يتم إعداد معلومات الاتصال بالمنتجع بعد. يرجى التواصل معنا مباشرة.'],
  'Rituel': ['Ritual', 'Ритуал', 'طقس'],
  'Votre message…': ['Your message…', 'Ваше сообщение…', 'رسالتكم…'],
  'Répond rapidement': ['Usually replies quickly', 'Обычно отвечает быстро', 'يرد بسرعة'],
  'Bonjour 👋 Bienvenue chez Houda Yasmine Marina & Spa !': ['Hello 👋 Welcome to Houda Yasmine Marina & Spa!', 'Здравствуйте 👋 Добро пожаловать в Houda Yasmine Marina & Spa!', 'مرحبًا 👋 بكم في Houda Yasmine Marina & Spa!'],
  'Comment pouvons-nous vous aider ?': ['How can we help you?', 'Чем мы можем вам помочь?', 'كيف يمكننا مساعدتكم؟'],
  'maintenant': ['now', 'сейчас', 'الآن'],
  'Contacter sur WhatsApp': ['Contact us on WhatsApp', 'Связаться через WhatsApp', 'تواصلوا عبر واتساب'],
  'Cabine de soins esthétiques': ['Beauty treatment room', 'Кабинет косметических процедур', 'غرفة العناية التجميلية'],
  'Salle de massage': ['Massage room', 'Массажный кабинет', 'غرفة التدليك'],
  'Hammam traditionnel': ['Traditional hammam', 'Традиционный хаммам', 'حمّام تقليدي'],
  'Hydrothérapie jacuzzi': ['Jacuzzi hydrotherapy', 'Гидротерапия в джакузи', 'العلاج المائي بالجاكوزي'],
  'Salle de soins visage': ['Facial treatment room', 'Кабинет ухода за лицом', 'غرفة علاجات الوجه'],
  'Salle de massage double': ['Double massage room', 'Двухместный массажный кабинет', 'غرفة تدليك مزدوجة'],
  'Cabine esthétique': ['Beauty treatment room', 'Косметический кабинет', 'غرفة تجميل'],
  'Espace massage': ['Massage area', 'Зона массажа', 'مساحة التدليك'],
  'Salle de relaxation': ['Relaxation room', 'Комната отдыха', 'غرفة الاسترخاء'],
  'Hammam, sauna, gommage et massage': ['Hammam, sauna, exfoliation and massage', 'Хаммам, сауна, пилинг и массаж', 'حمّام وساونا وتقشير وتدليك'],
  'Rituel 1': ['Ritual 1', 'Ритуал 1', 'الطقس 1'],
  'Rituel 2': ['Ritual 2', 'Ритуал 2', 'الطقس 2'],
  "Enveloppement D'argile": ['Clay wrap', 'Глиняное обёртывание', 'لف الجسم بالطين'],
  'Massage 50 min': ['50-minute massage', 'Массаж 50 мин', 'تدليك 50 دقيقة'],
  'Soin de Visage': ['Facial treatment', 'Уход за лицом', 'علاج للوجه'],
  'Pose Masque': ['Face mask', 'Маска для лица', 'قناع للوجه'],
  'Modelage visage': ['Facial massage', 'Массаж лица', 'تدليك الوجه'],
  'Nettoyage de peau': ['Skin cleansing', 'Очищение кожи', 'تنظيف البشرة'],
  'Soin lifting visage': ['Lifting facial', 'Лифтинг лица', 'علاج شد الوجه'],
  'Soin double jeunesse': ['Double youth facial', 'Двойной омолаживающий уход', 'علاج الشباب المزدوج'],
  'Beauté des pieds': ['Pedicure', 'Педикюр', 'جمال القدمين'],
  'Abhyanga': ['Abhyanga', 'Абхьянга', 'أبهيانغا'],
  'Réflexologie plantaire': ['Foot reflexology', 'Рефлексология стоп', 'ريفلكسولوجيا القدمين'],
  'Massage anti-cellulite': ['Anti-cellulite massage', 'Антицеллюлитный массаж', 'تدليك مضاد للسيلوليت'],
  'Massage aux Pierres Chaudes': ['Hot stone massage', 'Массаж горячими камнями', 'تدليك بالأحجار الساخنة'],
  'Massage Relaxant – Complet du corps': ['Relaxing full-body massage', 'Расслабляющий массаж всего тела', 'تدليك استرخائي لكامل الجسم'],
  'Massage Californien': ['California massage', 'Калифорнийский массаж', 'التدليك الكاليفورني'],
  'Massage Indien': ['Indian massage', 'Индийский массаж', 'التدليك الهندي'],
  'Massage Orientale': ['Oriental massage', 'Восточный массаж', 'التدليك الشرقي'],
  'Massage Spécial Dos': ['Back massage', 'Массаж спины', 'تدليك خاص للظهر'],
  'Cure Anti-Stress': ['Anti-Stress Program', 'Антистрессовая программа', 'برنامج مضاد للتوتر'],
  'Cure Jambes Lourdes': ['Heavy Legs Program', 'Программа для лёгкости ног', 'برنامج ثقل الساقين'],
  'Cure Spécial Dos': ['Back Care Program', 'Программа для спины', 'برنامج خاص بالظهر'],
  "Massage de la tête aux pieds qui permet d'évacuer les toxines et de recharger le corps en énergie positive. Le masseur presse les carrefours de la circulation lymphatique et veineuse pour en équilibrer les flux ; idéal pour les insomniaques.": ['A head-to-toe massage that helps release toxins and restore positive energy. Pressure is applied to lymphatic and venous pathways to balance circulation; ideal for those with insomnia.', 'Массаж всего тела помогает вывести токсины и наполнить организм энергией. Воздействие на лимфатические и венозные пути улучшает циркуляцию; подходит при бессоннице.', 'تدليك من الرأس إلى القدمين يساعد على التخلص من السموم واستعادة الطاقة الإيجابية. يضغط المعالج على مسارات الدورة اللمفاوية والوريدية لموازنة تدفقها؛ مثالي لمن يعانون من الأرق.'],
  "Technique de santé millénaire utilisée par les Égyptiens et les Chinois, la réflexologie plantaire libère les facultés d'auto-guérison du corps. Elle réduit les tensions, active la circulation sanguine et lymphatique, régule l'influx nerveux et favorise l'équilibre physiologique.": ['An ancient Egyptian and Chinese healing technique, foot reflexology supports the body’s natural self-healing. It reduces tension, stimulates blood and lymph circulation, regulates nerve impulses and supports physiological balance.', 'Древняя египетская и китайская практика, рефлексология стоп поддерживает естественные способности организма к восстановлению. Она снимает напряжение, стимулирует крово- и лимфоток и помогает восстановить баланс.', 'تقنية علاجية قديمة استخدمها المصريون والصينيون، تدعم ريفلكسولوجيا القدمين قدرة الجسم على الشفاء الذاتي. تقلل التوتر وتنشط الدورة الدموية واللمفاوية وتنظم النبضات العصبية وتعزز التوازن الفسيولوجي.'],
  'Technique de modelage profond, manuelle ou mécanique, conçue pour déstocker les graisses, activer la circulation sanguine et lymphatique.': ['A deep manual or mechanical massage technique designed to target fat deposits and stimulate blood and lymph circulation.', 'Глубокая ручная или аппаратная техника массажа, направленная на уменьшение жировых отложений и стимуляцию крово- и лимфотока.', 'تقنية تدليك عميق يدوية أو آلية تهدف إلى تقليل الدهون وتنشيط الدورة الدموية واللمفاوية.'],
  "Permet d'offrir un contraste thermique sur le corps. La chaleur favorise la détente des muscles et des tensions naturelles du corps et rétablit son flux énergétique.": ['Thermal contrast helps relax muscles and natural tension in the body while restoring its energy flow.', 'Контраст температур помогает расслабить мышцы и снять напряжение, восстанавливая энергетический поток организма.', 'يوفر تباين الحرارة استرخاء العضلات وتخفيف توتر الجسم واستعادة تدفق الطاقة فيه.'],
  "Permettant de redonner souplesse, élasticité aux muscles et libérer les différentes tensions.": ['Helps restore muscle flexibility and elasticity while releasing tension.', 'Помогает вернуть мышцам гибкость и эластичность и снять напряжение.', 'يساعد على استعادة مرونة العضلات وتخفيف مختلف أنواع التوتر.'],
  "Massage complet du corps, ses pétrissages détendent les tensions. Il soulage le mal du dos, élimine les toxines, améliore la digestion, réduit la constipation et active la circulation sanguine.": ['A full-body massage with kneading movements that ease tension. It relieves back pain, supports digestion and circulation, and helps the body release toxins.', 'Массаж всего тела с разминающими движениями снимает напряжение, облегчает боль в спине, поддерживает пищеварение и кровообращение.', 'تدليك كامل للجسم بحركات عجن تخفف التوتر وتساعد على تخفيف آلام الظهر ودعم الهضم والدورة الدموية.'],
  "Technique traditionnelle issue de l'Ayurveda. Il utilise des mouvements doux, profonds et rythmiques avec des huiles naturelles pour détendre les muscles, stimuler la circulation sanguine et lymphatique.": ['A traditional Ayurvedic technique using gentle, deep, rhythmic movements with natural oils to relax muscles and stimulate blood and lymph circulation.', 'Традиционная аюрведическая техника с мягкими, глубокими ритмичными движениями и натуральными маслами для расслабления мышц и стимуляции крово- и лимфотока.', 'تقنية تقليدية من الأيورفيدا تستخدم حركات لطيفة وعميقة وإيقاعية مع زيوت طبيعية لإرخاء العضلات وتنشيط الدورة الدموية واللمفاوية.'],
  "Un massage du corps complet. L'huile essentielle de rose fait de gestes lents mais précis pour obtenir une sensation de relâchement intense.": ['A full-body massage with rose essential oil and slow, precise movements for deep relaxation.', 'Массаж всего тела с эфирным маслом розы и медленными точными движениями для глубокого расслабления.', 'تدليك كامل للجسم بزيت الورد العطري وحركات بطيئة ودقيقة تمنح استرخاءً عميقًا.'],
  "Insistant sur la région dorsale, il cible réellement les tensions du dos, des jambes et les dénoue en profondeur, pour une décontraction totale.": ['Focused on the back, this massage deeply releases tension in the back and legs for complete relaxation.', 'Массаж спины глубоко снимает напряжение в спине и ногах, обеспечивая полное расслабление.', 'يركز هذا التدليك على الظهر ويخفف بعمق التوتر في الظهر والساقين لتحقيق استرخاء كامل.'],
  "Soin d'hydrothérapie": ['Hydrotherapy treatment', 'Гидротерапия', 'علاج مائي'],
  "Soin d'enveloppement d'algues": ['Seaweed body wrap', 'Обертывание водорослями', 'لف الجسم بالطحالب'],
  'Massage spécifique': ['Targeted massage', 'Специальный массаж', 'تدليك متخصص'],
  "Soin d'enveloppement cryothérapie": ['Cryotherapy body wrap', 'Криообертывание', 'لف الجسم بالعلاج بالتبريد'],
  'Drainage lymphatique': ['Lymphatic drainage', 'Лимфодренаж', 'تصريف لمفاوي'],
  'Enveloppement de cryothérapie': ['Cryotherapy body wrap', 'Криообертывание', 'لف الجسم بالعلاج بالتبريد'],
  '50 min': ['50 min', '50 мин', '50 دقيقة'],
  '40 min': ['40 min', '40 мин', '40 دقيقة'],
  '30 min': ['30 min', '30 мин', '30 دقيقة'],
  '3 jours': ['3 days', '3 дня', '3 أيام'],
  'Bonjour Houda Yasmine Marina & Spa, je souhaite réserver un soin.': ['Hello Houda Yasmine Marina & Spa, I would like to book a treatment.', 'Здравствуйте, Houda Yasmine Marina & Spa, я хотел(а) бы записаться на процедуру.', 'مرحبًا Houda Yasmine Marina & Spa، أود حجز جلسة علاجية.'],
  'Bonjour Houda Yasmine Marina & Spa, je souhaite réserver ce soin :': ['Hello Houda Yasmine Marina & Spa, I would like to book this treatment:', 'Здравствуйте, Houda Yasmine Marina & Spa, я хотел(а) бы записаться на эту процедуру:', 'مرحبًا Houda Yasmine Marina & Spa، أود حجز هذا العلاج:'],
  'Localisation Houda Yasmine Marina & Spa': ['Houda Yasmine Marina & Spa location', 'Расположение Houda Yasmine Marina & Spa', 'موقع Houda Yasmine Marina & Spa'],
  "Carte disponible après ajout de l'adresse": ['Map available once an address is added', 'Карта появится после добавления адреса', 'ستتوفر الخريطة بعد إضافة العنوان'],
  'Rituel 1 – Hammam + Gommage + Argile + Sauna + Massage 50min': ['Ritual 1 – Hammam + Exfoliation + Clay + Sauna + 50-min massage', 'Ритуал 1 — Хаммам + Пилинг + Глина + Сауна + Массаж 50 мин', 'الطقس 1 – حمّام + تقشير + طين + ساونا + تدليك 50 دقيقة'],
  'Rituel 2 – Rituel 1 + Soin de Visage': ['Ritual 2 – Ritual 1 + Facial treatment', 'Ритуал 2 — Ритуал 1 + Уход за лицом', 'الطقس 2 – الطقس 1 + علاج للوجه'],
  'Cure Anti-Stress (3 jours)': ['Anti-Stress Program (3 days)', 'Антистрессовая программа (3 дня)', 'برنامج مضاد للتوتر (3 أيام)'],
  'Cure Jambes Lourdes (3 jours)': ['Heavy Legs Program (3 days)', 'Программа для лёгкости ног (3 дня)', 'برنامج ثقل الساقين (3 أيام)'],
  'Cure Spécial Dos (3 jours)': ['Back Care Program (3 days)', 'Программа для спины (3 дня)', 'برنامج خاص بالظهر (3 أيام)'],
  'Soin visage': ['Facial treatment', 'Уход за лицом', 'علاج للوجه'],
  'Soins esthétiques': ['Beauty treatments', 'Эстетические процедуры', 'علاجات تجميلية'],
  'Beauté mains pieds': ['Hand and foot care', 'Уход за руками и ногами', 'العناية باليدين والقدمين'],
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function getSavedLanguage(): Language {
  const saved = window.localStorage.getItem('spa-language');
  return saved === 'ru' || saved === 'ar' || saved === 'en' || saved === 'fr' ? saved : 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(getSavedLanguage);

  useEffect(() => {
    window.localStorage.setItem('spa-language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      if (language === 'fr') {
        description.content = 'Une expérience de bien-être unique';
      } else {
        description.content = translations['Une expérience de bien-être unique']?.[['en', 'ru', 'ar'].indexOf(language)] ?? '';
      }
    }
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    t: (text) => language === 'fr'
      ? text
      : translations[text]?.[['en', 'ru', 'ar'].indexOf(language)] ?? text,
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}
