/* NOVA Dental Studio — multilingual UI and D1-backed appointment requests. */

/* Treatment cards: keep the touch lift while the finger remains down, including
   when the browser takes over a vertical scroll and emits pointercancel. */
const treatmentCards = document.querySelector('.service-detail-list');
const touchTreatmentMode = window.matchMedia('(any-pointer: coarse)').matches || navigator.maxTouchPoints > 0;
if (treatmentCards && touchTreatmentMode) {
  let pressedTreatmentCard = null;
  const cardFromTarget = target => target instanceof Element
    ? target.closest('.service-detail-card')
    : null;
  const clearPressedTreatmentCard = () => {
    pressedTreatmentCard?.classList.remove('is-touch-pressed');
    pressedTreatmentCard = null;
  };

  // Touch Events continue to represent the physical contact while native page
  // scrolling is in progress. Pointer Events alone do not: browsers send
  // pointercancel as soon as they take over panning, even though the finger is
  // still on the screen. Therefore touch cards are released on touchend only.
  treatmentCards.addEventListener('touchstart', event => {
    const card = cardFromTarget(event.target);
    if (!card) return;
    clearPressedTreatmentCard();
    pressedTreatmentCard = card;
    card.classList.add('is-touch-pressed');
  }, { passive: true });

  document.addEventListener('touchend', event => {
    if (!event.touches || event.touches.length === 0) clearPressedTreatmentCard();
  }, { capture: true, passive: true });

  // Do not drop the visual state on touchcancel/pointercancel: the browser may
  // emit those while it takes over native scrolling. Clear on physical release.
  treatmentCards.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'pen') return;
    const card = cardFromTarget(event.target);
    if (!card) return;
    clearPressedTreatmentCard();
    pressedTreatmentCard = card;
    card.classList.add('is-touch-pressed');
  }, { passive: true });
  const clearPenPress = event => {
    if (event.pointerType === 'pen') clearPressedTreatmentCard();
  };
  document.addEventListener('pointerup', clearPenPress, true);
  document.addEventListener('pointercancel', clearPenPress, true);

  window.addEventListener('blur', clearPressedTreatmentCard);
  window.addEventListener('pagehide', clearPressedTreatmentCard);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearPressedTreatmentCard();
  });
  ['contextmenu', 'selectstart', 'dragstart'].forEach(type => {
    treatmentCards.addEventListener(type, event => {
      if (cardFromTarget(event.target)) event.preventDefault();
    });
  });
}

const translations = {
  ar: {
    demoTag:"نسخة تجريبية",mainNavigation:"التنقل الرئيسي",chooseLanguage:"اختيار اللغة",openMenu:"فتح القائمة",closeMenu:"إغلاق القائمة",serviceConsultLink:"اطلب استشارة حول هذه الخدمة",homeVisualNote:"صورة مرجعية ضمن العرض التجريبي",demoContentLabel:"محتوى تجريبي",demoPhotoLabel:"صورة مرجعية",mapPreviewAlt:"تصور بصري لخريطة موقع سيُحدد لاحقاً",mapPinTitle:"موقع العيادة",mapPinPending:"يُحدد بعد اعتماد العنوان",mapPreviewState:"بانتظار بيانات الموقع",mapFootNote:"لا تُعرض إحداثيات افتراضية حتى لا توحي بموقع غير صحيح.",formPrivacyNote:"لا تكتب معلومات طبية حساسة أو تفاصيل تشخيصية في هذا النموذج.",faqKicker:"إجابات قبل الزيارة",faqTitle:"أسئلة تساعدك<br><em>على اتخاذ خطوة أوضح.</em>",faqIntro:"معلومات عامة لتوضيح آلية الزيارة. تبقى ملاءمة العلاج مرتبطة بالفحص السريري.",faq1Q:"هل يمكن تحديد العلاج المناسب قبل الفحص؟",faq1A:"لا. تُناقش الخيارات بعد الفحص السريري وفهم الحالة، ثم تُشرح البدائل والخطوات المقترحة.",faq2Q:"هل إرسال النموذج يعني تأكيد الموعد؟",faq2A:"لا. النموذج يرسل طلباً أولياً فقط، ويصبح الموعد مؤكداً بعد تواصل العيادة معك.",faq3Q:"متى أعرف تكلفة العلاج؟",faq3A:"تختلف التكلفة بحسب الحالة والخطة المناسبة. تُناقش التكاليف المتوقعة بعد التقييم وقبل بدء العلاج.",faq4Q:"هل تناسب كل خدمة جميع الأعمار والحالات؟",faq4A:"ليس بالضرورة. يحدد الطبيب مدى ملاءمة الخدمة بعد تقييم العمر والحالة الصحية والاحتياجات الفردية.",
    skipLink:"تجاوز إلى المحتوى",announcement:"رعاية دقيقة، بتجربة أكثر هدوءاً.",announcementCta:"تواصل معنا <b>↗</b>",navHome:"الرئيسية",navServices:"العلاجات",navTeam:"الفريق",navStudio:"العيادة",navContact:"اتصل بنا",bookNow:"احجز موعداً <span>↗</span>",
    homeEyebrow:"طب أسنان معاصر · رعاية إنسانية",homeTitle:"ابتسامة تشبهك،<br><em>وعناية تفهمك.</em>",homeLead:"نؤمن أن أفضل تجربة علاجية تبدأ بالاستماع. نمنحك وقتاً لفهم احتياجاتك، وخيارات واضحة، وعناية تراعي راحتك في كل خطوة.",homeCta:"لنبدأ من هنا",exploreCare:"اكتشف العلاجات",homeNote:"وقتٌ كافٍ للأسئلة. وخطةٌ واضحة قبل أي خطوة.",imageLabel:"مساحة صُممت لراحتك",homeBottom:"وقائي · ترميمي · تجميلي",scrollExplore:"مرّر للاستكشاف",
    manifestoKicker:"فلسفتنا",manifestoTitle:"طب الأسنان ليس موعداً عابراً.<br><em>إنه شعور بالأمان.</em>",manifestoText:"من أول سؤال إلى آخر متابعة، نحرص على أن تعرف ما الذي يحدث، ولماذا نقترحه، وما الخيارات المتاحة أمامك. لا استعجال، ولا وعود مبالغ فيها — فقط عناية مدروسة واحترام لقرارك.",meetTeam:"تعرّف على نهج فريقنا",
    treatKicker:"رعاية متكاملة",treatTitle:"كل ابتسامة لها<br><em>احتياجاتها الخاصة.</em>",treatIntro:"نستمع إلى ما يهمك، ثم نساعدك على فهم خيارات العلاج المناسبة بعد الفحص والتقييم.",allTreatments:"جميع العلاجات",treat1:"الفحص والوقاية",treat1Text:"خطوة أساسية لفهم صحة الفم واكتشاف الاحتياجات مبكراً.",treat2:"تجميل الابتسامة",treat2Text:"خيارات تجميلية تراعي تناسق الأسنان وملامحك الطبيعية.",treat3:"تقويم الأسنان",treat3Text:"تقييم اصطفاف الأسنان والإطباق، ومناقشة الخيارات المتاحة.",treatBottom:"تبدأ كل خطة علاجية بفحص ومناقشة فردية.",discoverAll:"اكتشف كل الخدمات",
    storyCaption:"مساحة هادئة. اهتمام بالتفاصيل.",storyKicker:"تجربة الزيارة",storyTitle:"مساحة تمنحك<br><em>وقتاً لتطمئن.</em>",storyText:"نعمل على أن تكون زيارتك واضحة ومريحة: من استقبال هادئ، إلى شرح مفهوم، وصولاً إلى متابعة تعرف فيها الخطوة التالية.",storyPoint1:"نستمع قبل أن نقترح",storyPoint2:"نشرح بلغة بسيطة",storyPoint3:"نحترم وقتك وقرارك",exploreStudio:"اكتشف العيادة",digitalKicker:"منهج NOVA الرقمي · 02",digitalTitle:"تقنية تخدم<br><em>الإنسان أولاً.</em>",digitalText:"نستخدم التوضيح البصري والتقنيات الرقمية لدعم فهمك لخيارات الرعاية. التقنية وسيلة لشرح الخطة، وليست بديلاً عن الفحص السريري ورأي الطبيب.",digitalLink:"اكتشف مجالات الرعاية",digitalNote:"شرح واضح. قرار واعٍ.",
    journeyKicker:"بخطوات واضحة",journeyTitle:"رحلتك معنا،<br><em>من دون غموض.</em>",journeyIntro:"نعرف أن زيارة طبيب الأسنان قد تثير أسئلة. لذلك نشرح لك ما ينتظرك، خطوة بخطوة.",step1Title:"تواصل أولي",step1Text:"أخبرنا بما تحتاجه، وسنساعدك في تحديد الخطوة المناسبة.",step2Title:"فحص واستماع",step2Text:"نفهم تاريخك واحتياجاتك ونقيّم الحالة قبل اقتراح العلاج.",step3Title:"خطة واضحة",step3Text:"نناقش الخيارات والخطوات والتكاليف المتوقعة بوضوح.",step4Title:"عناية ومتابعة",step4Text:"ننطلق وفق الخطة المتفق عليها ونوضح لك إرشادات المتابعة.",
    closingKicker:"خطوتك الأولى تبدأ بسؤال",closingTitle:"لنتحدث عن<br><em>ابتسامتك.</em>",closingCta:"اطلب موعداً",
    footerTag:"صحة فمك تستحق عناية واعية، وابتسامتك تستحق أن تُسمع قصتها.",footerExplore:"اكتشف",footerVisit:"زيارتك",footerLocation:"الجزائر · يضاف العنوان عند الإطلاق",footerSay:"يسعدنا سماعك",footerPhone:"يضاف رقم الهاتف عند الإطلاق",footerMailPlaceholder:"تُضاف معلومات الاتصال الرسمية",footerDisclaimer:"المعلومات الواردة تعريفية ولا تُغني عن استشارة طبيب الأسنان.",backTop:"العودة للأعلى ↑",floatingBook:"موعدك",
    servicesPageKicker:"العلاجات · NOVA",servicesPageTitle:"عناية دقيقة،<br><em>بخيارات واضحة.</em>",servicesPageLead:"لا توجد خطة واحدة تناسب الجميع. نبدأ بفهم احتياجك، ثم نشرح لك الحلول الممكنة وما يتطلبه كل خيار.",servicesPageMeta:"استكشف مجالات الرعاية",servicesImageLabel:"رعاية تبدأ بالفهم",servicesListKicker:"مجالات الرعاية",servicesListTitle:"خدمات مصممة<br><em>لصحة تدوم.</em>",servicesListText:"نقدم مجموعة من خدمات طب الأسنان، ويُحدد مدى ملاءمة كل علاج بعد الفحص السريري ومناقشة الحالة.",
    sd1Tag:"PREVENTIVE CARE",sd1Title:"الفحص والوقاية",sd1Text:"فحص شامل لصحة الأسنان واللثة، تنظيف احترافي عند الحاجة، وإرشادات يومية تساعدك على الحفاظ على صحة الفم.",sd1Item1:"فحوصات دورية وتقييم الحالة",sd1Item2:"تنظيف الأسنان وإزالة الترسبات",sd1Item3:"إرشادات العناية المنزلية",
    sd2Tag:"AESTHETIC DENTISTRY",sd2Title:"تجميل الأسنان والابتسامة",sd2Text:"مناقشة الخيارات التجميلية الممكنة لتحسين مظهر الابتسامة مع مراعاة صحة الأسنان وتناسقها الطبيعي.",sd2Item1:"تبييض الأسنان بعد التقييم",sd2Item2:"ترميمات تجميلية",sd2Item3:"تخطيط الابتسامة حسب الحالة",
    sd3Tag:"ORTHODONTICS",sd3Title:"تقويم الأسنان",sd3Text:"تقييم اصطفاف الأسنان والإطباق، وشرح خيارات التقويم المناسبة للعمر والحالة والأهداف العلاجية.",sd3Item1:"تقييم الاصطفاف والإطباق",sd3Item2:"مناقشة أنواع التقويم المتاحة",sd3Item3:"متابعة دورية خلال العلاج",
    sd4Tag:"RESTORATIVE CARE",sd4Title:"علاج وترميم الأسنان",sd4Text:"معالجة التسوس واستعادة وظيفة السن وشكله باستخدام الحلول التي تناسب حالتك بعد الفحص.",sd4Item1:"علاج التسوس والحشوات",sd4Item2:"ترميم الأسنان المتضررة",sd4Item3:"تقييم الحاجة إلى علاج العصب",
    sd5Tag:"IMPLANTOLOGY",sd5Title:"زراعة الأسنان",sd5Text:"تقييم إمكانية تعويض الأسنان المفقودة بالزرعات، مع شرح مراحل العلاج والبدائل والمتطلبات الصحية.",sd5Item1:"تقييم صحة اللثة والعظم",sd5Item2:"مناقشة البدائل العلاجية",sd5Item3:"خطة علاج ومتابعة مخصصة",
    sd6Tag:"CHILDREN’S DENTISTRY",sd6Title:"طب أسنان الأطفال",sd6Text:"عناية تراعي عمر الطفل وتساعد على بناء علاقة أكثر إيجابية مع الزيارات الدورية لطبيب الأسنان.",sd6Item1:"فحص ومتابعة نمو الأسنان",sd6Item2:"توجيه الأهل للعناية المنزلية",sd6Item3:"تجربة زيارة هادئة ومناسبة للعمر",sdNote:"تبدأ الخدمة دائماً بالتقييم",medicalNote:"ملاحظة: المعلومات هنا تعريفية فقط. التشخيص واختيار العلاج لا يتمان إلا بعد فحص طبيب الأسنان.",servicesCtaKicker:"هل لديك سؤال؟",servicesCtaTitle:"دعنا نساعدك<br><em>على معرفة الخطوة التالية.</em>",bookConsultation:"اطلب استشارة",
    teamPageKicker:"الأشخاص أولاً · NOVA",teamPageTitle:"العناية تبدأ<br><em>بالإنصات إليك.</em>",teamPageLead:"الثقة لا تُبنى بالأجهزة وحدها. نبنيها بالحوار الواضح، والاحترام، وشرح الخيارات قبل اتخاذ القرار.",teamPageMeta:"نهجنا في رعاية المرضى",teamImageLabel:"حوار قبل العلاج",teamValuesKicker:"ما نؤمن به",teamValuesTitle:"رعاية جيدة،<br><em>وعلاقة إنسانية.</em>",teamValuesText:"كل زيارة فرصة لفهم ما يقلقك وما تتوقعه من العلاج. نحرص على أن تكون جزءاً من القرار، لا متلقياً له فقط.",value1Title:"نستمع بصدق",value1Text:"نمنحك المساحة لشرح ما تشعر به وطرح أسئلتك دون استعجال.",value2Title:"نشرح بوضوح",value2Text:"نوضح ما نراه، وما نقترحه، والبدائل الممكنة بلغة مفهومة.",value3Title:"نحترم قرارك",value3Text:"قرار العلاج مشترك، ويأخذ في الاعتبار احتياجاتك وظروفك.",teamRolesKicker:"الأدوار التي ترافقك",teamRolesTitle:"كل تفصيل<br><em>له من يهتم به.</em>",teamRolesText:"تتكامل أدوار الفريق لتكون تجربتك منظمة من أول تواصل إلى ما بعد الزيارة.",role1Title:"طبيب / طبيبة الأسنان",role1Text:"الفحص والتشخيص ومناقشة الخطة العلاجية والخيارات المناسبة.",role2Title:"مساعد / مساعدة طب الأسنان",role2Text:"المساعدة في تنظيم الزيارة وتهيئة بيئة الرعاية ومساندة الفريق الطبي.",role3Title:"الاستقبال والمتابعة",role3Text:"تنسيق المواعيد والإجابة عن استفساراتك ومساعدتك على معرفة الخطوة التالية.",teamPlaceholderNote:"تعرض هذه الصفحة هيكل الفريق وصوراً مرجعية بصورة تجريبية. تُضاف أسماء الأطباء وصورهم الفعلية وتخصصاتهم ومؤهلاتهم بعد اعتمادها من العيادة.",teamQuote:"أن تشعر بأنك مسموع، جزء أساسي من أن تشعر بأنك في المكان الصحيح.",teamCtaKicker:"نحن هنا للإجابة",teamCtaTitle:"لديك سؤال<br><em>قبل زيارتك؟</em>",contactTeam:"تواصل مع الفريق",
    studioPageKicker:"المكان والتجربة · NOVA",studioPageTitle:"مساحة هادئة،<br><em>لعناية مطمئنة.</em>",studioPageLead:"نؤمن أن أجواء المكان جزء من التجربة. لذلك نولي اهتماماً للخصوصية، والوضوح، والتفاصيل التي تساعدك على الشعور بالراحة.",studioPageMeta:"المكان جزء من الرعاية",studioImageLabel:"تفاصيل تصنع الفرق",studioIntroKicker:"تصميم يراعي الإنسان",studioIntroTitle:"الراحة ليست تفصيلاً<br><em>ثانوياً.</em>",studioIntroText:"من طريقة الاستقبال إلى شرح الإجراءات، نهدف إلى جعل كل مرحلة متوقعة وواضحة. التفاصيل الصغيرة تساعد على بناء تجربة أكثر هدوءاً.",galleryKicker:"نظرة إلى المساحة",galleryTitle:"بيئة نظيفة،<br><em>وتفاصيل مدروسة.</em>",galleryNote:"صور مرجعية لتصور الهوية البصرية، وليست صوراً موثقة لموقع عيادة NOVA الفعلي.",gallery1:"الاستقبال",gallery2:"مساحة الانتظار",gallery3:"غرفة العلاج",studioPrinciplesKicker:"أولوياتنا",studioPrinciplesTitle:"كل زيارة،<br><em>بتفاصيل أوضح.</em>",principle1Title:"الخصوصية",principle1Text:"مساحة تسمح بمناقشة احتياجاتك وأسئلتك باهتمام واحترام.",principle2Title:"التنظيم",principle2Text:"معلومات واضحة حول الموعد والخطوات التالية وما تحتاج إلى معرفته.",principle3Title:"النظافة والسلامة",principle3Text:"تُتبع بروتوكولات النظافة ومكافحة العدوى وفق المتطلبات المهنية المعمول بها.",studioCtaKicker:"نرحب بزيارتك",studioCtaTitle:"خذ الخطوة الأولى<br><em>على راحتك.</em>",
    contactPageKicker:"تواصل معنا · NOVA",contactPageTitle:"سؤال واحد قد<br><em>يكون بداية جيدة.</em>",contactPageLead:"سواء كنت تريد حجز موعد أو الاستفسار عن خدمة، يسعدنا أن نسمع منك ونرشدك إلى الخطوة التالية.",contactPageMeta:"نحن هنا للمساعدة",contactImageNote:"نبدأ بالاستماع",contactInfoKicker:"معلومات الزيارة",contactInfoTitle:"يسعدنا<br><em>التواصل معك.</em>",contactInfoText:"هذا نموذج عرض؛ ستُستبدل بيانات الموقع والتواصل بالمعلومات الرسمية بعد اعتمادها من العيادة.",addressLabel:"العنوان",addressValue:"يُحدد بعد اعتماد عنوان العيادة",phoneLabel:"الهاتف / واتساب",phoneValue:"تُضاف وسيلة التواصل الرسمية",hoursLabel:"أوقات العمل",hoursValue:"تُحدد أيام وساعات الاستقبال",contactUrgent:"في حال وجود ألم شديد أو تورم، يرجى الاتصال بالعيادة مباشرة لطلب التوجيه. الحالات الطارئة التي تؤثر على التنفس أو البلع تتطلب رعاية طبية عاجلة.",formTitle:"لنرتب زيارتك.",formIntro:"أرسل طلباً أولياً عبر النموذج. لا يُعد الموعد مؤكداً حتى تتواصل معك العيادة لتأكيده.",nameLabel:"الاسم الكامل",namePlaceholder:"اكتب اسمك الكامل",phoneLabelShort:"رقم الهاتف",phonePlaceholder:"05 XX XX XX XX",serviceLabel:"الخدمة المطلوبة",selectService:"اختر الخدمة",optionGeneral:"الفحص والوقاية",optionCosmetic:"تجميل الأسنان",optionOrtho:"تقويم الأسنان",optionRestorative:"علاج وترميم الأسنان",optionImplants:"زراعة الأسنان",optionPediatric:"طب أسنان الأطفال",optionOther:"استفسار آخر",messageLabel:"ملاحظة إضافية (اختياري)",messagePlaceholder:"أخبرنا باختصار كيف يمكننا مساعدتك",submitBooking:"إرسال طلب الموعد",formMissingNumber:"لم يُضف رقم واتساب العيادة بعد. لم تُرسل أي معلومات.",formSuccess:"تم إرسال طلبك. ستتواصل معك العيادة لتأكيد الموعد.",formError:"أدخل الاسم والهاتف والخدمة، ووافق على حفظ البيانات للتواصل بشأن الموعد.",formConsentLabel:"أوافق على حفظ بياناتي للتواصل بشأن طلب الموعد.",formSending:"جارٍ حفظ الطلب...",formDbError:"تعذر حفظ الطلب الآن. أعد المحاولة لاحقاً أو اتصل بالعيادة.",formRateLimited:"لقد أرسلت طلباً مؤخراً. يرجى الانتظار قبل المحاولة مجدداً.",mapSectionKicker:"الموقع · نسخة العرض",mapSectionTitle:"تحديد الموقع النهائي",mapSectionLead:"سيُضاف العنوان والخريطة الدقيقة بعد استلام موقع العيادة واعتماده.",openMap:"فتح الخريطة بعد اعتماد العنوان ↗",contactBottomQuote:"الرعاية الجيدة تبدأ بمحادثة واضحة.",backHome:"العودة إلى الرئيسية ↗"
  },
  fr: {
    demoTag:"Version de démonstration",mainNavigation:"Navigation principale",chooseLanguage:"Choisir la langue",openMenu:"Ouvrir le menu",closeMenu:"Fermer le menu",serviceConsultLink:"Demander des informations sur ce soin",homeVisualNote:"Visuel de référence pour la démonstration",demoContentLabel:"Visuel de démonstration",demoPhotoLabel:"Image de référence",mapPreviewAlt:"Aperçu graphique d’un emplacement qui sera défini ultérieurement",mapPinTitle:"Emplacement du cabinet",mapPinPending:"À définir après validation de l’adresse",mapPreviewState:"Adresse en attente",mapFootNote:"Aucune coordonnée fictive n’est affichée afin d’éviter toute confusion.",formPrivacyNote:"N’indiquez pas d’informations médicales sensibles ni de détails diagnostiques dans ce formulaire.",faqKicker:"Avant votre visite",faqTitle:"Quelques réponses<br><em>pour avancer sereinement.</em>",faqIntro:"Des informations générales sur le parcours. Le choix du soin dépend toujours d’un examen clinique.",faq1Q:"Le soin adapté peut-il être défini avant l’examen ?",faq1A:"Non. Les options sont discutées après l’examen clinique et l’évaluation de votre situation.",faq2Q:"L’envoi du formulaire confirme-t-il le rendez-vous ?",faq2A:"Non. Le formulaire transmet une demande initiale. Le rendez-vous est confirmé après un échange avec le cabinet.",faq3Q:"Quand connaîtrai-je le coût du soin ?",faq3A:"Le coût dépend de la situation et du plan retenu. Une estimation est discutée après l’évaluation et avant le début des soins.",faq4Q:"Chaque soin convient-il à tous les âges et à toutes les situations ?",faq4A:"Pas nécessairement. Le praticien évalue l’âge, la santé et les besoins individuels avant de recommander un soin.",
    skipLink:"Aller au contenu",announcement:"Des soins précis, dans une atmosphère plus sereine.",announcementCta:"Nous contacter <b>↗</b>",navHome:"Accueil",navServices:"Soins",navTeam:"Équipe",navStudio:"Le cabinet",navContact:"Contact",bookNow:"Prendre rendez-vous <span>↗</span>",
    homeEyebrow:"Dentisterie contemporaine · Soins humains",homeTitle:"Un sourire qui vous ressemble,<br><em>des soins qui vous comprennent.</em>",homeLead:"Nous croyons que la meilleure expérience de soin commence par l’écoute. Nous prenons le temps de comprendre vos besoins, de présenter des options claires et de veiller à votre confort à chaque étape.",homeCta:"Commençons ici",exploreCare:"Découvrir les soins",homeNote:"Le temps pour vos questions. Un plan clair avant chaque étape.",imageLabel:"Un espace pensé pour votre confort",homeBottom:"Prévention · Restauration · Esthétique",scrollExplore:"Défiler pour explorer",
    manifestoKicker:"Notre philosophie",manifestoTitle:"La dentisterie n’est pas un simple rendez-vous.<br><em>C’est un sentiment de confiance.</em>",manifestoText:"De votre première question à votre dernier suivi, nous tenons à vous expliquer ce qui se passe, pourquoi nous le proposons et quelles options s’offrent à vous. Sans précipitation ni promesses excessives : des soins réfléchis et le respect de vos décisions.",meetTeam:"Découvrir notre approche",
    treatKicker:"Une prise en charge complète",treatTitle:"Chaque sourire a<br><em>ses propres besoins.</em>",treatIntro:"Nous écoutons vos priorités, puis nous vous aidons à comprendre les options adaptées après un examen et une évaluation.",allTreatments:"Tous les soins",treat1:"Examen & prévention",treat1Text:"Une première étape pour comprendre votre santé bucco-dentaire et repérer vos besoins.",treat2:"Esthétique du sourire",treat2Text:"Des options esthétiques respectant l’harmonie de vos dents et vos traits naturels.",treat3:"Orthodontie",treat3Text:"Évaluation de l’alignement et de l’occlusion, puis discussion des options possibles.",treatBottom:"Chaque plan de soin commence par un examen et un échange individuel.",discoverAll:"Voir tous les soins",
    storyCaption:"Un lieu apaisant. Le sens du détail.",storyKicker:"Votre visite",storyTitle:"Un espace qui vous laisse<br><em>le temps d’être rassuré.</em>",storyText:"Nous souhaitons rendre votre visite claire et confortable : un accueil serein, des explications accessibles et un suivi qui vous permet de connaître la prochaine étape.",storyPoint1:"Écouter avant de proposer",storyPoint2:"Expliquer simplement",storyPoint3:"Respecter votre temps et vos choix",exploreStudio:"Découvrir le cabinet",digitalKicker:"LA MÉTHODE NOVA · 02",digitalTitle:"La technologie au service<br><em>de l’humain.</em>",digitalText:"Nous utilisons des supports visuels et des outils numériques pour vous aider à comprendre les options de soins. La technologie éclaire le plan de traitement, sans remplacer l’examen clinique ni l’avis du praticien.",digitalLink:"Découvrir les soins",digitalNote:"Comprendre. Choisir sereinement.",
    journeyKicker:"Des étapes claires",journeyTitle:"Votre parcours,<br><em>en toute transparence.</em>",journeyIntro:"Une visite chez le dentiste peut soulever des questions. Nous vous expliquons donc chaque étape à l’avance.",step1Title:"Premier contact",step1Text:"Expliquez-nous votre besoin ; nous vous aiderons à définir la prochaine étape.",step2Title:"Examen & écoute",step2Text:"Nous comprenons votre historique et évaluons votre situation avant toute proposition.",step3Title:"Un plan clair",step3Text:"Nous discutons des options, des étapes et des coûts prévus en toute clarté.",step4Title:"Soins & suivi",step4Text:"Nous avançons selon le plan convenu et vous expliquons les conseils de suivi.",
    closingKicker:"Votre première étape commence par une question",closingTitle:"Parlons de<br><em>votre sourire.</em>",closingCta:"Demander un rendez-vous",
    footerTag:"Votre santé bucco-dentaire mérite une attention éclairée, et votre sourire mérite que son histoire soit entendue.",footerExplore:"Explorer",footerVisit:"Votre visite",footerLocation:"Algérie · Adresse à ajouter avant lancement",footerSay:"Parlons ensemble",footerPhone:"Numéro à ajouter avant lancement",footerMailPlaceholder:"Coordonnées officielles à ajouter",footerDisclaimer:"Ces informations sont indicatives et ne remplacent pas l’avis d’un dentiste.",backTop:"Retour en haut ↑",floatingBook:"Rendez-vous",
    servicesPageKicker:"Soins · NOVA",servicesPageTitle:"Des soins précis,<br><em>des choix éclairés.</em>",servicesPageLead:"Il n’existe pas de plan universel. Nous commençons par comprendre votre besoin, puis nous vous présentons les solutions possibles et leurs exigences.",servicesPageMeta:"Explorer nos domaines de soins",servicesImageLabel:"Des soins qui commencent par l’écoute",servicesListKicker:"Nos domaines de soins",servicesListTitle:"Des soins pensés<br><em>pour durer.</em>",servicesListText:"Nous proposons plusieurs soins dentaires. La pertinence de chaque traitement est déterminée après un examen clinique et une discussion de votre situation.",
    sd1Tag:"SOINS PRÉVENTIFS",sd1Title:"Examen & prévention",sd1Text:"Examen de la santé des dents et des gencives, nettoyage professionnel si nécessaire et conseils quotidiens pour préserver votre santé bucco-dentaire.",sd1Item1:"Examens réguliers et bilan",sd1Item2:"Détartrage et nettoyage",sd1Item3:"Conseils d’hygiène à domicile",
    sd2Tag:"DENTISTERIE ESTHÉTIQUE",sd2Title:"Esthétique dentaire & sourire",sd2Text:"Échange autour des options esthétiques permettant d’améliorer l’apparence du sourire tout en respectant la santé et l’harmonie naturelles des dents.",sd2Item1:"Éclaircissement après évaluation",sd2Item2:"Restaurations esthétiques",sd2Item3:"Projet de sourire adapté au cas",
    sd3Tag:"ORTHODONTIE",sd3Title:"Orthodontie",sd3Text:"Évaluation de l’alignement et de l’occlusion, puis présentation des options adaptées à l’âge, à la situation et aux objectifs du traitement.",sd3Item1:"Évaluation de l’alignement et de l’occlusion",sd3Item2:"Présentation des appareils possibles",sd3Item3:"Suivi régulier pendant le traitement",
    sd4Tag:"SOINS RESTAURATEURS",sd4Title:"Soins & restaurations dentaires",sd4Text:"Traitement des caries et restauration de la fonction et de la forme de la dent avec des solutions adaptées après examen.",sd4Item1:"Traitement des caries et obturations",sd4Item2:"Restauration des dents abîmées",sd4Item3:"Évaluation du besoin d’un traitement endodontique",
    sd5Tag:"IMPLANTOLOGIE",sd5Title:"Implants dentaires",sd5Text:"Évaluation de la possibilité de remplacer des dents manquantes par des implants, avec explication des étapes, alternatives et conditions de santé.",sd5Item1:"Évaluation des gencives et de l’os",sd5Item2:"Discussion des alternatives",sd5Item3:"Plan de traitement et suivi personnalisés",
    sd6Tag:"DENTISTERIE PÉDIATRIQUE",sd6Title:"Soins dentaires pour enfants",sd6Text:"Des soins adaptés à l’âge de l’enfant pour construire une relation plus positive avec les visites régulières chez le dentiste.",sd6Item1:"Examen et suivi du développement dentaire",sd6Item2:"Conseils aux parents pour les soins à domicile",sd6Item3:"Une visite calme, adaptée à l’âge",sdNote:"Chaque soin commence par une évaluation",medicalNote:"Information : ce contenu est indicatif. Le diagnostic et le choix d’un traitement nécessitent un examen par un dentiste.",servicesCtaKicker:"Une question ?",servicesCtaTitle:"Nous pouvons vous aider<br><em>à choisir la prochaine étape.</em>",bookConsultation:"Demander une consultation",
    teamPageKicker:"L’humain d’abord · NOVA",teamPageTitle:"Les soins commencent<br><em>par vous écouter.</em>",teamPageLead:"La confiance ne repose pas uniquement sur les équipements. Elle se construit par le dialogue, le respect et l’explication des options avant toute décision.",teamPageMeta:"Notre approche des soins",teamImageLabel:"Le dialogue avant les soins",teamValuesKicker:"Nos convictions",teamValuesTitle:"Des soins attentifs,<br><em>une relation humaine.</em>",teamValuesText:"Chaque visite est l’occasion de comprendre vos préoccupations et vos attentes. Nous veillons à ce que vous participiez à la décision.",value1Title:"Écouter vraiment",value1Text:"Nous vous laissons le temps d’exprimer vos ressentis et de poser vos questions.",value2Title:"Expliquer clairement",value2Text:"Nous expliquons nos constats, nos propositions et les alternatives dans un langage accessible.",value3Title:"Respecter votre choix",value3Text:"La décision de soin se prend ensemble, en tenant compte de vos besoins et de votre situation.",teamRolesKicker:"Les personnes qui vous accompagnent",teamRolesTitle:"Chaque détail<br><em>a son attention.</em>",teamRolesText:"Les rôles de l’équipe se complètent pour organiser votre expérience, du premier contact au suivi.",role1Title:"Chirurgien-dentiste",role1Text:"Examen, diagnostic et discussion du plan de traitement et des options adaptées.",role2Title:"Assistant(e) dentaire",role2Text:"Aide à l’organisation de la visite, préparation de l’environnement de soins et soutien à l’équipe.",role3Title:"Accueil & suivi",role3Text:"Coordination des rendez-vous, réponses à vos questions et indication de la prochaine étape.",teamPlaceholderNote:"Cette page présente une structure d’équipe et des visuels de référence. Les noms, portraits réels, spécialités et qualifications seront ajoutés après validation par le cabinet.",teamQuote:"Se sentir écouté fait partie intégrante du sentiment d’être au bon endroit.",teamCtaKicker:"Nous sommes là pour répondre",teamCtaTitle:"Une question<br><em>avant votre visite ?</em>",contactTeam:"Contacter l’équipe",
    studioPageKicker:"Le lieu & l’expérience · NOVA",studioPageTitle:"Un lieu apaisant,<br><em>des soins sereins.</em>",studioPageLead:"Nous croyons que l’atmosphère du lieu fait partie de l’expérience. Nous accordons donc de l’importance à l’intimité, à la clarté et aux détails qui favorisent le confort.",studioPageMeta:"Le lieu fait partie des soins",studioImageLabel:"Les détails font la différence",studioIntroKicker:"Un design centré sur l’humain",studioIntroTitle:"Le confort n’est pas<br><em>un détail secondaire.</em>",studioIntroText:"De l’accueil à l’explication des actes, nous cherchons à rendre chaque étape prévisible et claire. Les petits détails contribuent à une expérience plus sereine.",galleryKicker:"Un aperçu des espaces",galleryTitle:"Un environnement soigné,<br><em>des détails réfléchis.</em>",galleryNote:"Images de référence pour présenter l’identité visuelle ; elles ne représentent pas des photographies vérifiées du cabinet NOVA.",gallery1:"Accueil",gallery2:"Espace d’attente",gallery3:"Salle de soins",studioPrinciplesKicker:"Nos priorités",studioPrinciplesTitle:"Chaque visite,<br><em>en toute clarté.</em>",principle1Title:"Confidentialité",principle1Text:"Un espace pour discuter de vos besoins et de vos questions avec attention et respect.",principle2Title:"Organisation",principle2Text:"Des informations claires sur le rendez-vous, les prochaines étapes et ce qu’il faut savoir.",principle3Title:"Hygiène & sécurité",principle3Text:"Les protocoles d’hygiène et de prévention des infections suivent les exigences professionnelles applicables.",studioCtaKicker:"Nous serons heureux de vous accueillir",studioCtaTitle:"Faites le premier pas<br><em>à votre rythme.</em>",
    contactPageKicker:"Contact · NOVA",contactPageTitle:"Une question peut<br><em>être un bon début.</em>",contactPageLead:"Pour prendre rendez-vous ou obtenir des informations sur un soin, nous serons heureux de vous lire et de vous orienter.",contactPageMeta:"Nous sommes là pour vous aider",contactImageNote:"Tout commence par l’écoute",contactInfoKicker:"Informations pratiques",contactInfoTitle:"Nous serons ravis<br><em>d’échanger avec vous.</em>",contactInfoText:"Cette version de démonstration sera complétée avec les coordonnées officielles après validation par le cabinet.",addressLabel:"Adresse",addressValue:"À définir après validation de l’adresse",phoneLabel:"Téléphone / WhatsApp",phoneValue:"Coordonnée officielle à ajouter",hoursLabel:"Horaires",hoursValue:"Jours et horaires à confirmer",contactUrgent:"En cas de douleur importante ou de gonflement, contactez directement le cabinet pour être orienté. Les urgences affectant la respiration ou la déglutition nécessitent une prise en charge médicale immédiate.",formTitle:"Préparons votre visite.",formIntro:"Envoyez une première demande via ce formulaire. Le rendez-vous sera confirmé après un échange avec le cabinet.",nameLabel:"Nom complet",namePlaceholder:"Votre nom complet",phoneLabelShort:"Téléphone",phonePlaceholder:"05 XX XX XX XX",serviceLabel:"Soin souhaité",selectService:"Choisir un soin",optionGeneral:"Examen & prévention",optionCosmetic:"Esthétique dentaire",optionOrtho:"Orthodontie",optionRestorative:"Soins & restaurations",optionImplants:"Implants dentaires",optionPediatric:"Soins dentaires pour enfants",optionOther:"Autre demande",messageLabel:"Note complémentaire (facultatif)",messagePlaceholder:"Dites-nous brièvement comment nous pouvons vous aider",submitBooking:"Envoyer la demande",formMissingNumber:"Le numéro WhatsApp du cabinet n’a pas encore été configuré. Aucune information n’a été envoyée.",formSuccess:"Votre demande a été envoyée. Le cabinet vous contactera pour confirmer le rendez-vous.",formError:"Vérifiez votre nom, votre téléphone et le soin choisi, puis acceptez l’enregistrement des données.",formConsentLabel:"J’accepte l’enregistrement de mes informations pour le suivi de ma demande de rendez-vous.",formSending:"Enregistrement en cours…",formDbError:"Impossible d’enregistrer la demande pour le moment. Réessayez plus tard ou contactez le cabinet.",formRateLimited:"Vous avez envoyé une demande récemment. Veuillez patienter avant de réessayer.",mapSectionKicker:"Emplacement · Démonstration",mapSectionTitle:"Emplacement à confirmer",mapSectionLead:"L’adresse et la carte précise seront ajoutées après réception et validation de l’emplacement du cabinet.",openMap:"Ouvrir dans Google Maps ↗",contactBottomQuote:"Des soins de qualité commencent par une conversation claire.",backHome:"Retour à l’accueil ↗"
  },
  en: {
    demoTag:"Demo preview",mainNavigation:"Main navigation",chooseLanguage:"Choose language",openMenu:"Open menu",closeMenu:"Close menu",serviceConsultLink:"Ask about this treatment",homeVisualNote:"Reference visual for this demo",demoContentLabel:"Demo content",demoPhotoLabel:"Reference image",mapPreviewAlt:"Visual map preview for a location to be confirmed",mapPinTitle:"Clinic location",mapPinPending:"To be added after address approval",mapPreviewState:"Location details pending",mapFootNote:"No placeholder coordinates are shown, to avoid implying an incorrect clinic location.",formPrivacyNote:"Do not enter sensitive medical information or detailed diagnoses in this form.",faqKicker:"Before your visit",faqTitle:"A few answers<br><em>to help you move forward.</em>",faqIntro:"General information about the visit. Treatment suitability always depends on a clinical examination.",faq1Q:"Can the right treatment be decided before an examination?",faq1A:"No. Options are discussed after a clinical examination and an understanding of your individual situation.",faq2Q:"Does submitting the form confirm an appointment?",faq2A:"No. The form sends an initial request. The appointment is confirmed after the clinic contacts you.",faq3Q:"When will I know the treatment cost?",faq3A:"Costs vary with the condition and proposed plan. Expected costs are discussed after assessment and before treatment begins.",faq4Q:"Is every service suitable for all ages and situations?",faq4A:"Not necessarily. The clinician considers age, health, and individual needs before recommending treatment.",
    skipLink:"Skip to content",announcement:"Thoughtful dentistry, in a calmer setting.",announcementCta:"Get in touch <b>↗</b>",navHome:"Home",navServices:"Treatments",navTeam:"Our team",navStudio:"The clinic",navContact:"Contact",bookNow:"Book a visit <span>↗</span>",
    homeEyebrow:"Contemporary dentistry · Human care",homeTitle:"A smile that feels like you,<br><em>care that understands you.</em>",homeLead:"We believe a better dental experience begins with listening. We take time to understand your needs, explain clear options and consider your comfort at every step.",homeCta:"Start here",exploreCare:"Explore treatments",homeNote:"Time for your questions. A clear plan before every step.",imageLabel:"A space designed around your comfort",homeBottom:"Preventive · Restorative · Cosmetic",scrollExplore:"Scroll to explore",
    manifestoKicker:"Our philosophy",manifestoTitle:"Dentistry is more than an appointment.<br><em>It is a feeling of trust.</em>",manifestoText:"From your first question to your final follow-up, we want you to understand what is happening, why we recommend it and which options are available. No rush and no exaggerated promises — just considered care and respect for your decisions.",meetTeam:"Discover our approach",
    treatKicker:"Complete dental care",treatTitle:"Every smile has<br><em>its own needs.</em>",treatIntro:"We listen to what matters to you, then help you understand suitable treatment options after an examination and assessment.",allTreatments:"All treatments",treat1:"Examinations & prevention",treat1Text:"A first step towards understanding your oral health and identifying needs early.",treat2:"Smile aesthetics",treat2Text:"Aesthetic options that consider dental harmony and your natural features.",treat3:"Orthodontics",treat3Text:"Assessment of alignment and bite, followed by a discussion of available options.",treatBottom:"Every treatment plan begins with an individual examination and conversation.",discoverAll:"Explore all services",
    storyCaption:"A calm space. Thoughtful details.",storyKicker:"The visit experience",storyTitle:"A space that gives you<br><em>time to feel at ease.</em>",storyText:"We want your visit to feel clear and comfortable: from a calm welcome to understandable explanations and follow-up that makes the next step clear.",storyPoint1:"We listen before we recommend",storyPoint2:"We explain in plain language",storyPoint3:"We respect your time and choices",exploreStudio:"Explore the clinic",digitalKicker:"THE NOVA METHOD · 02",digitalTitle:"Technology in service<br><em>of people.</em>",digitalText:"We use visual explanations and digital tools to help you understand care options. Technology helps explain a plan; it does not replace a clinical examination or professional advice.",digitalLink:"Explore treatments",digitalNote:"Clear explanations. Informed choices.",
    journeyKicker:"A clear process",journeyTitle:"Your journey with us,<br><em>without the guesswork.</em>",journeyIntro:"A dental visit can bring questions. We explain what to expect, one step at a time.",step1Title:"First contact",step1Text:"Tell us what you need and we will help identify the next step.",step2Title:"Examination & listening",step2Text:"We understand your history and assess your needs before making recommendations.",step3Title:"A clear plan",step3Text:"We discuss options, steps and expected costs clearly.",step4Title:"Care & follow-up",step4Text:"We proceed with the agreed plan and explain any follow-up guidance.",
    closingKicker:"Your first step begins with a question",closingTitle:"Let’s talk about<br><em>your smile.</em>",closingCta:"Request an appointment",
    footerTag:"Your oral health deserves thoughtful care, and your smile deserves to have its story heard.",footerExplore:"Explore",footerVisit:"Your visit",footerLocation:"Algeria · Address to be added before launch",footerSay:"We would love to hear from you",footerPhone:"Phone number to be added before launch",footerMailPlaceholder:"Official contact details to be added",footerDisclaimer:"This information is for general guidance and does not replace a dental consultation.",backTop:"Back to top ↑",floatingBook:"Book a visit",
    servicesPageKicker:"Treatments · NOVA",servicesPageTitle:"Thoughtful care,<br><em>clearly explained.</em>",servicesPageLead:"There is no single plan for everyone. We begin by understanding your needs, then explain possible solutions and what each option involves.",servicesPageMeta:"Explore our areas of care",servicesImageLabel:"Care begins with understanding",servicesListKicker:"Areas of care",servicesListTitle:"Treatments designed<br><em>for lasting health.</em>",servicesListText:"We provide a range of dental services. The suitability of each treatment is determined after a clinical examination and discussion of your individual needs.",
    sd1Tag:"PREVENTIVE CARE",sd1Title:"Examinations & prevention",sd1Text:"An assessment of your teeth and gum health, professional cleaning when appropriate and daily guidance to help maintain oral health.",sd1Item1:"Routine examinations and assessment",sd1Item2:"Professional cleaning and scale removal",sd1Item3:"At-home oral care guidance",
    sd2Tag:"AESTHETIC DENTISTRY",sd2Title:"Cosmetic dentistry & smile design",sd2Text:"A discussion of aesthetic options to improve the appearance of your smile while considering dental health and natural harmony.",sd2Item1:"Whitening after assessment",sd2Item2:"Aesthetic restorations",sd2Item3:"Case-specific smile planning",
    sd3Tag:"ORTHODONTICS",sd3Title:"Orthodontics",sd3Text:"Assessment of tooth alignment and bite, with an explanation of options suited to age, condition and treatment goals.",sd3Item1:"Alignment and bite assessment",sd3Item2:"Discussion of available appliances",sd3Item3:"Regular reviews during treatment",
    sd4Tag:"RESTORATIVE CARE",sd4Title:"Dental treatment & restorations",sd4Text:"Treatment of decay and restoration of tooth function and shape using options suited to your needs after examination.",sd4Item1:"Decay treatment and fillings",sd4Item2:"Restoration of damaged teeth",sd4Item3:"Assessment for root canal treatment",
    sd5Tag:"IMPLANTOLOGY",sd5Title:"Dental implants",sd5Text:"Assessment of whether implants may replace missing teeth, with an explanation of treatment stages, alternatives and health requirements.",sd5Item1:"Gum and bone health assessment",sd5Item2:"Discussion of treatment alternatives",sd5Item3:"Individual treatment and follow-up plan",
    sd6Tag:"CHILDREN’S DENTISTRY",sd6Title:"Children’s dentistry",sd6Text:"Age-aware dental care that helps children build a more positive relationship with routine dental visits.",sd6Item1:"Examinations and tooth development reviews",sd6Item2:"Home-care guidance for parents",sd6Item3:"A calm visit suited to the child’s age",sdNote:"Every treatment begins with an assessment",medicalNote:"Please note: this information is general. Diagnosis and treatment selection require an examination by a dentist.",servicesCtaKicker:"Have a question?",servicesCtaTitle:"Let us help you<br><em>find the next step.</em>",bookConsultation:"Request a consultation",
    teamPageKicker:"People first · NOVA",teamPageTitle:"Care begins<br><em>by listening to you.</em>",teamPageLead:"Trust is not built with equipment alone. It comes from clear conversation, respect and explaining options before a decision is made.",teamPageMeta:"Our approach to patient care",teamImageLabel:"Conversation before treatment",teamValuesKicker:"What we believe",teamValuesTitle:"Thoughtful care,<br><em>a human connection.</em>",teamValuesText:"Every visit is an opportunity to understand your concerns and expectations. We want you to be part of the decision, not simply receive it.",value1Title:"We listen carefully",value1Text:"We make room for you to explain how you feel and ask questions without being rushed.",value2Title:"We explain clearly",value2Text:"We describe what we find, what we suggest and possible alternatives in accessible language.",value3Title:"We respect your choice",value3Text:"Treatment decisions are shared and take your needs and circumstances into account.",teamRolesKicker:"The people who support your visit",teamRolesTitle:"Every detail<br><em>has someone caring for it.</em>",teamRolesText:"The team’s roles work together to make your experience organised, from first contact through follow-up.",role1Title:"Dentist",role1Text:"Examination, diagnosis and discussion of an appropriate treatment plan and options.",role2Title:"Dental assistant",role2Text:"Helping organise your visit, prepare the care environment and support the clinical team.",role3Title:"Reception & follow-up",role3Text:"Coordinating appointments, answering questions and helping you understand the next step.",teamPlaceholderNote:"This page presents the team layout and reference visuals. Actual dentist names, portraits, specialties, and credentials will be added after clinic approval.",teamQuote:"Feeling heard is an essential part of feeling you are in the right place.",teamCtaKicker:"We are here to answer",teamCtaTitle:"Have a question<br><em>before your visit?</em>",contactTeam:"Contact the team",
    studioPageKicker:"The place & experience · NOVA",studioPageTitle:"A calm space,<br><em>reassuring care.</em>",studioPageLead:"We believe the atmosphere is part of the experience. That is why we value privacy, clarity and the details that help you feel comfortable.",studioPageMeta:"The space is part of care",studioImageLabel:"Details make a difference",studioIntroKicker:"Designed around people",studioIntroTitle:"Comfort is not<br><em>a secondary detail.</em>",studioIntroText:"From the welcome you receive to the explanation of procedures, we aim to make every stage clear and predictable. Small details help create a calmer experience.",galleryKicker:"A look inside",galleryTitle:"A considered environment,<br><em>thoughtful details.</em>",galleryNote:"Reference images for the visual direction; these are not verified photographs of the actual NOVA clinic.",gallery1:"Reception",gallery2:"Waiting area",gallery3:"Treatment room",studioPrinciplesKicker:"Our priorities",studioPrinciplesTitle:"Every visit,<br><em>with greater clarity.</em>",principle1Title:"Privacy",principle1Text:"A space to discuss your needs and questions with attention and respect.",principle2Title:"Organisation",principle2Text:"Clear information about appointments, next steps and what you need to know.",principle3Title:"Hygiene & safety",principle3Text:"Hygiene and infection-prevention protocols follow applicable professional requirements.",studioCtaKicker:"We look forward to welcoming you",studioCtaTitle:"Take the first step<br><em>at your own pace.</em>",
    contactPageKicker:"Contact · NOVA",contactPageTitle:"One question could<br><em>be a good beginning.</em>",contactPageLead:"Whether you would like to request an appointment or ask about a treatment, we would be glad to hear from you and help with the next step.",contactPageMeta:"We are here to help",contactImageNote:"We begin by listening",contactInfoKicker:"Visit information",contactInfoTitle:"We would be glad<br><em>to hear from you.</em>",contactInfoText:"This is a demo preview. The clinic location and contact details will be replaced with approved information.",addressLabel:"Address",addressValue:"To be set after the clinic address is approved",phoneLabel:"Phone / WhatsApp",phoneValue:"Official contact details to be added",hoursLabel:"Opening hours",hoursValue:"Opening days and hours to be confirmed",contactUrgent:"For significant pain or swelling, contact the clinic directly for guidance. Emergencies affecting breathing or swallowing require immediate medical attention.",formTitle:"Let’s arrange your visit.",formIntro:"Send an initial request using this form. Your appointment is not confirmed until the clinic contacts you.",nameLabel:"Full name",namePlaceholder:"Your full name",phoneLabelShort:"Phone number",phonePlaceholder:"05 XX XX XX XX",serviceLabel:"Treatment of interest",selectService:"Choose a treatment",optionGeneral:"Examination & prevention",optionCosmetic:"Cosmetic dentistry",optionOrtho:"Orthodontics",optionRestorative:"Dental treatment & restorations",optionImplants:"Dental implants",optionPediatric:"Children’s dentistry",optionOther:"Another enquiry",messageLabel:"Additional note (optional)",messagePlaceholder:"Briefly tell us how we can help",submitBooking:"Send appointment request",formMissingNumber:"The clinic’s WhatsApp number has not been configured yet. No information was sent.",formSuccess:"Your request has been sent. The clinic will contact you to confirm the appointment.",formError:"Enter your name, phone number and treatment, then consent to saving these details for follow-up.",formConsentLabel:"I agree to have my details stored so the clinic can follow up on this appointment request.",formSending:"Saving your request…",formDbError:"Your request could not be saved right now. Please try again later or contact the clinic.",formRateLimited:"You recently submitted a request. Please wait before trying again.",mapSectionKicker:"Location · Demo preview",mapSectionTitle:"Location to be confirmed",mapSectionLead:"The precise address and map will be added after the clinic location is provided and approved.",openMap:"Open in Google Maps ↗",contactBottomQuote:"Good care begins with a clear conversation.",backHome:"Back to home ↗"
  }
};

let currentLanguage = "ar";
const langButtons = document.querySelectorAll(".lang-btn");
const pageTitles = {
  ar:{home:"NOVA Dental Studio — عناية تبدأ بالثقة",services:"العلاجات | NOVA Dental Studio",team:"فريقنا | NOVA Dental Studio",studio:"العيادة | NOVA Dental Studio",contact:"اتصل بنا | NOVA Dental Studio"},
  fr:{home:"NOVA Dental Studio — Des soins en confiance",services:"Soins | NOVA Dental Studio",team:"Notre équipe | NOVA Dental Studio",studio:"Le cabinet | NOVA Dental Studio",contact:"Contact | NOVA Dental Studio"},
  en:{home:"NOVA Dental Studio — Care begins with trust",services:"Treatments | NOVA Dental Studio",team:"Our team | NOVA Dental Studio",studio:"The clinic | NOVA Dental Studio",contact:"Contact | NOVA Dental Studio"}
};

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* file:// and privacy modes may block storage */
  }
}

function applyLanguage(language) {
  const dictionary = translations[language] || translations.ar;
  currentLanguage = language in translations ? language : "ar";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = dictionary[element.dataset.i18n];
    if (typeof value === "string") element.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const value = dictionary[element.dataset.i18nPlaceholder];
    if (typeof value === "string") element.placeholder = value;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const value = dictionary[element.dataset.i18nAriaLabel];
    if (typeof value === "string") element.setAttribute("aria-label", value);
  });

  langButtons.forEach((button) => {
    const active = button.dataset.lang === currentLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const page = document.body.dataset.page || "home";
  document.title = pageTitles[currentLanguage][page] || pageTitles[currentLanguage].home;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = document.title;

  const description = document.querySelector('meta[name="description"]');
  if (description) {
    const descriptions = {
      ar:"NOVA Dental Studio — رعاية أسنان معاصرة، بتجربة إنسانية هادئة في الجزائر.",
      fr:"NOVA Dental Studio — des soins dentaires contemporains et une expérience humaine en Algérie.",
      en:"NOVA Dental Studio — contemporary dentistry and a thoughtful patient experience in Algeria."
    };

    description.content = descriptions[currentLanguage];
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = descriptions[currentLanguage];
  }

  safeStorageSet("nova-language", currentLanguage);
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

applyLanguage(safeStorageGet("nova-language") || "ar");

// Mark the current page in both desktop and mobile navigation.
const currentPage = document.body.dataset.page || "home";

document.querySelectorAll("[data-nav]").forEach((link) => {
  const active = link.dataset.nav === currentPage;
  link.classList.toggle("is-active", active);

  if (active) link.setAttribute("aria-current", "page");
  else link.removeAttribute("aria-current");
});

// Responsive navigation.
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mobileMenu.hidden = expanded;
    menuToggle.setAttribute("aria-label", expanded ? translations[currentLanguage].openMenu : translations[currentLanguage].closeMenu);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", translations[currentLanguage].openMenu);
    });
  });
}

// Header treatment while scrolling.
const header = document.querySelector(".site-header");

function updateHeader() {
  if (header) {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// Scroll reveals, with a graceful fallback when IntersectionObserver is unavailable.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        activeObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -30px 0px"
  });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Appointment request: submit to the Cloudflare Pages Function, which stores a minimal record in D1.
const bookingForm = document.getElementById("booking-form-element");

if (bookingForm) {
  const submitButton = bookingForm.querySelector('button[type="submit"]');
  const submitLabel = submitButton?.querySelector("[data-i18n]");
  const feedback = document.getElementById("form-feedback");
  const setFeedback = (message, state = "error") => {
    if (!feedback) return;
    feedback.textContent = message;
    feedback.classList.toggle("is-success", state === "success");
    feedback.classList.toggle("is-error", state === "error" && Boolean(message));
  };

  bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const dictionary = translations[currentLanguage];
    const data = new FormData(bookingForm);

    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "");
    const notes = String(data.get("notes") || "").trim();
    const consent = data.get("consent") === "on";
    const honeypot = String(data.get("website") || "");

    const digits = phone.replace(/\D/g, "");

    if (
      name.length < 2 ||
      name.length > 100 ||
      digits.length < 8 ||
      digits.length > 15 ||
      !service ||
      !consent
    ) {
      setFeedback(dictionary.formError, "error");
      return;
    }

    if (submitButton) submitButton.disabled = true;
    if (submitLabel) submitLabel.textContent = dictionary.formSending;

    bookingForm.setAttribute("aria-busy", "true");
    setFeedback("", "clear");

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name,
          phone,
          service,
          notes,
          language: currentLanguage,
          consent,
          website: honeypot
        })
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.ok !== true) {
        if (result.error === "rate_limited") {
          setFeedback(dictionary.formRateLimited, "error");
        } else if (
          result.error === "invalid_input" ||
          result.error === "consent_required"
        ) {
          setFeedback(dictionary.formError, "error");
        } else {
          setFeedback(dictionary.formDbError, "error");
        }

        return;
      }

      setFeedback(dictionary.formSuccess, "success");

      bookingForm.reset();

    } catch (_error) {
      setFeedback(dictionary.formDbError, "error");

    } finally {
      if (submitButton) submitButton.disabled = false;

      if (submitLabel) {
        submitLabel.textContent = translations[currentLanguage].submitBooking;
      }

      bookingForm.removeAttribute("aria-busy");
    }
  });
}

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
                        }



