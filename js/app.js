(function () {
  const WA_NUMBER = "971583082934";
  const WA_BASE = "https://wa.me/" + WA_NUMBER;
  const WELCOME_KEY = "vip_spa_silenced_nav";

  const dict = {
    en: {
      brand_name: "VIP HEALTH SPA",
      brand_sub: "DUBAI LUXURY WELLNESS",
      nav_home: "Home",
      nav_about: "About Us",
      nav_services: "Services",
      nav_contact: "Team & Contact",
      nav_whatsapp: "WhatsApp VIP",
      drawer_title: "VIP Concierge Menu",
      drawer_subtitle: "In-Center Suites & Private Out-Call Across Dubai",
      drawer_areas_title: "Dubai Districts Covered",
      lang_btn: "العربية",

      hero_eyebrow: "Dubai Royal Wellness • In & Out Service",
      hero_title_1: "Unlock Pure ",
      hero_title_gold: "Royal Serenity",
      hero_title_2: " in Dubai",
      hero_subtitle: "Indulge in authentic Moroccan Bath rituals and bespoke luxury massage sessions — inside our candlelit sanctuary or privately delivered to your residence across Dubai.",
      hero_cta_wa: "Book via WhatsApp",
      hero_cta_services: "Explore Rituals",
      pill_inout: "In-Center & Out-Call",
      pill_areas: "5 Prime Dubai Areas",
      pill_priv: "Discreet WhatsApp Concierge",

      home_s2_eyebrow: "The Golden Key Sanctuary",
      home_s2_title: "Classic Prestige Meets Joyful Warmth",
      home_s2_p1: "Step inside VIP Health Spa Dubai, where glowing marble architecture, aromatic steam, and attentive care transform every hour into pure restoration.",
      home_s2_p2: "Whether welcoming you at our reception or arriving discreetly at your hotel or apartment, our standard stays uncompromising.",
      home_s2_stat1_val: "In & Out",
      home_s2_stat1_lbl: "Center or Doorstep",
      home_s2_stat2_val: "5 Areas",
      home_s2_stat2_lbl: "Across Dubai",
      home_s2_cta: "Discover Our Story",

      home_s3_eyebrow: "Flexible Luxury",
      home_s3_title: "Your Session, Your Setting",
      home_s3_sub: "Enjoy full flexibility with private sanctuary suites or discreet out-call arrivals anywhere in our five Dubai hubs.",
      incall_tag: "IN-CENTER SUITE",
      incall_title: "In-Center Sanctuary",
      incall_desc: "Immerse yourself in candlelit treatment beds, rose-tinted ambiance, herbal steam hammams, and calm hospitality.",
      outcall_tag: "OUT-CALL SERVICE",
      outcall_title: "Private Out-Call Sessions",
      outcall_desc: "Our therapists bring fresh organic oils, linens, and signature relaxation straight to your hotel suite, villa, or residence.",
      btn_book_incall: "Reserve In-Center",
      btn_book_outcall: "Request Out-Call",

      home_s4_eyebrow: "Moroccan Bath Heritage",
      home_s4_title: "Authentic Hammam Rituals",
      home_s4_sub: "Purify body and mind with warm herbal steam, traditional exfoliation, and mineral-rich organic clay.",
      bath_std_tag: "45 MIN / 60 MIN",
      bath_std_title: "Standard Moroccan Bath",
      bath_std_desc: "Classic aromatic steam awakening, deep black-soap cleansing, and invigorating full-body kessa exfoliation for radiant skin.",
      bath_roy_tag: "60 MIN ROYAL RITUAL",
      bath_roy_title: "Royal Moroccan Bath",
      bath_roy_desc: "60 min Moroccan bath with scrub of your choice (coffee or original scrub) + body mask with organic mud for luminous velvet renewal.",
      btn_inquire_wa: "Book on WhatsApp",

      home_s5_eyebrow: "Signature Massage",
      home_s5_title: "Bespoke Massage Sessions",
      home_s5_sub: "Four distinct touch therapies tailored to melt tension, awaken circulation, and restore deep balance.",
      msg_1_tag: "CALM BALANCE",
      msg_1_title: "Normally Relax Massage",
      msg_1_desc: "Gentle flowing strokes designed to quiet the nervous system and lift everyday stress with effortless grace.",
      msg_2_tag: "TARGETED RELIEF",
      msg_2_title: "Therapeutic Massage",
      msg_2_desc: "Focused rhythmic technique releasing deep muscle knots, stiffness, and physical fatigue.",
      msg_3_tag: "WARM BOTANICALS",
      msg_3_title: "Hot Oil Massage Session",
      msg_3_desc: "Silky warmed aromatic oils glide smoothly over tired muscles, nourishing skin and easing tension.",
      msg_4_tag: "ULTIMATE INDULGENCE",
      msg_4_title: "VIP Royal Massage",
      msg_4_desc: "Our crown multi-sensory ritual combining extended full-body mastery, warm oils, and regal pampering.",

      home_s6_eyebrow: "Tailored Care",
      home_s6_title: "Crafted Around Your Mood & Pace",
      home_s6_desc: "Every detail — room temperature, aromatic oil notes, and touch pressure — adapts harmoniously to what your body seeks today.",
      home_s6_b1: "Pure organic mud & aromatic coffee scrubs",
      home_s6_b2: "Seamless booking exclusively via WhatsApp",
      home_s6_b3: "Both In-Center suites & Out-Call home comfort",
      home_s6_cta: "View All Services",

      home_s7_eyebrow: "Wellness Specialists",
      home_s7_title: "Meet Our Dedicated Team",
      home_s7_sub: "Warm, skilled professionals dedicated to refined hospitality, attentive technique, and complete guest comfort.",
      staff_general_role: "VIP WELLNESS SPECIALIST",
      staff_1_desc: "Dedicated to VIP Royal Massage and warm aromatic relaxation rituals.",
      staff_2_role: "MOROCCAN BATH SPECIALIST",
      staff_2_desc: "Expert in Royal Moroccan Bath, coffee scrub, and organic mud wraps.",
      staff_3_role: "THERAPEUTIC MASSAGE SPECIALIST",
      staff_3_desc: "Focused on Therapeutic Massage and deep muscular recovery.",
      staff_4_role: "HOT OIL MASSAGE SPECIALIST",
      staff_4_desc: "Skilled in soothing Hot Oil Massage sessions with gentle rhythm.",
      staff_5_role: "OUT-CALL VIP SPECIALIST",
      staff_5_desc: "Delivers seamless luxury Out-Call experiences across Dubai suites.",
      staff_6_role: "RELAXATION MASSAGE SPECIALIST",
      staff_6_desc: "Crafts calming Normally Relax and full-body renewal sessions.",
      btn_req_specialist: "Request via WhatsApp",

      home_s8_eyebrow: "Dubai Coverage",
      home_s8_title: "Five Iconic Dubai Locations",
      home_s8_sub: "Fast arrival and premier sanctuary access across Dubai's most sought-after neighborhoods.",
      loc_barsha_name: "AL BARSHA 1",
      loc_barsha_desc: "Central comfort minutes from Mall of the Emirates — In & Out sessions ready.",
      loc_jvc_name: "JVC",
      loc_jvc_desc: "Discreet home, residence, and boutique suite visits in Jumeirah Village Circle.",
      loc_bb_name: "BUSINESS BAY",
      loc_bb_desc: "Executive recovery steps from Downtown — unwind after demanding schedules.",
      loc_marina_name: "MARINA",
      loc_marina_desc: "Waterfront serenity for Dubai Marina towers, hotels, and residences.",
      loc_motor_name: "MOTOR CITY",
      loc_motor_desc: "Peaceful suburban wellness sessions tailored for total privacy.",
      loc_btn: "Book in Area",

      home_s9_eyebrow: "The VIP Promise",
      home_s9_title: "Why Guests Choose Us",
      why_1_t: "Zero Guesswork Privacy",
      why_1_d: "Direct personal scheduling via WhatsApp with swift, confidential confirmation.",
      why_2_t: "Pure Botanical Ingredients",
      why_2_d: "Fresh coffee & original scrubs, authentic black soap, and mineral organic mud.",
      why_3_t: "In & Out Flexibility",
      why_3_d: "Visit our radiant center suites or invite our team to your private address.",
      why_4_t: "Warm Aesthetic Calm",
      why_4_d: "Candlelit suites blending royal plum warmth, marble elegance, and soft music.",

      home_s10_eyebrow: "Instant Concierge",
      home_s10_title: "Ready for Your Royal Escape?",
      home_s10_sub: "Message us directly on WhatsApp at +971 58 308 2934 to reserve your Moroccan Bath or VIP Massage session.",
      btn_wa_direct: "Chat on WhatsApp Now",
      btn_contact_page: "Open Booking Form",

      about_hero_eyebrow: "Our Identity & Craft",
      about_hero_title: "About VIP Health Spa Dubai",
      about_hero_sub: "A refined sanctuary built around the Golden Key — unlocking tranquil Moroccan bathing traditions and elevated massage therapy across Dubai.",
      about_s2_eyebrow: "Brand Story",
      about_s2_title: "Where Classic Elegance Feels Warm & Alive",
      about_s2_p1: "VIP Health Spa was envisioned to elevate everyday wellness in Dubai into a memorable sensory ritual — balancing classic royal dignity with uplifting, joyful hospitality.",
      about_s2_p2: "Every suite radiates gentle amber warmth, fresh floral accents, and calm precision designed to renew both body and spirit.",
      about_s3_eyebrow: "Three Core Pillars",
      about_s3_title: "Guided by Excellence",
      pil_1_t: "Timeless Moroccan Craft",
      pil_1_d: "Respecting generations of hammam steam mastery, natural exfoliation, and organic clay.",
      pil_2_t: "Attentive Personalization",
      pil_2_d: "No rushed routines — every session adapts to your comfort, rhythm, and wellness goals.",
      pil_3_t: "Effortless Accessibility",
      pil_3_d: "Available both inside our suites and via discreet Out-Call across five Dubai districts.",
      about_s4_eyebrow: "Inside the Sanctuary",
      about_s4_title: "Spaces Crafted for Peace",
      about_s4_sub: "Explore the serene rooms where warm wood lighting, marble detail, and plush linens welcome your arrival.",
      gal_1_t: "Candlelit Serenity",
      gal_1_d: "Soft warm ambient glow designed to calm the eyes and quiet busy thoughts.",
      gal_2_t: "Dual VIP Suites",
      gal_2_d: "Spacious treatment settings prepared with fresh royal plum linens and florals.",
      gal_3_t: "Marble Reception",
      gal_3_d: "Warm hospitality greeting you from your very first step inside.",
      about_s5_eyebrow: "Pure Botanicals",
      about_s5_title: "Organic Mud, Coffee Scrub & Warm Oils",
      about_s5_desc: "We never compromise on skin wellness. Our Royal Moroccan Bath features your choice of roasted coffee scrub or original Moroccan exfoliation paired with nutrient-rich organic mud masks and silky botanical massage oils.",
      about_s6_eyebrow: "Dual Comfort",
      about_s6_title: "In-Center vs Out-Call Standards",
      about_s6_sub: "Both options carry identical care, hygiene, and VIP dedication.",
      about_s7_eyebrow: "Service Zones",
      about_s7_title: "Rooted Across Dubai",
      about_s8_eyebrow: "Your Journey",
      about_s8_title: "Four Steps to Pure Restoration",
      step_1_t: "1. WhatsApp Greeting",
      step_1_d: "Send a quick message to +971 58 308 2934 with your preferred service.",
      step_2_t: "2. Choose In or Out",
      step_2_d: "Select an In-Center suite visit or an Out-Call arrival in Dubai.",
      step_3_t: "3. Custom Ritual",
      step_3_d: "Pick your Moroccan Bath scrub, mud mask, or massage intensity.",
      step_4_t: "4. Radiant Renewal",
      step_4_d: "Step away feeling light, refreshed, and deeply restored.",
      about_s9_eyebrow: "Our People",
      about_s9_title: "Trained Hands, Warm Presence",
      about_s9_desc: "Our international specialists bring years of spa artistry, respectful etiquette, and intuitive technique to every appointment.",
      about_s9_cta: "Meet Full Team",
      about_s10_title: "Experience VIP Care Today",
      about_s10_sub: "Connect directly on WhatsApp to reserve your preferred time and Dubai district.",

      srv_hero_eyebrow: "Curated Menu",
      srv_hero_title: "Moroccan Bath & VIP Massage",
      srv_hero_sub: "Available In-Center and Out-Call across Al Barsha 1, JVC, Business Bay, Marina & Motor City — tailored exclusively via WhatsApp.",
      srv_filter_all: "All Rituals",
      srv_filter_bath: "Moroccan Bath",
      srv_filter_msg: "Massage Sessions",
      srv_s2_eyebrow: "Hammam Tradition",
      srv_s2_title: "The Art of the Moroccan Bath",
      srv_s2_desc: "Stepping into warm herbal steam opens pores, softens tension, and prepares skin for deep exfoliation and mineral nourishment.",
      srv_s3_eyebrow: "Classic Purification",
      srv_s3_title: "Standard Moroccan Bath",
      srv_s3_dur: "Duration: 45 min / 60 min",
      srv_s3_desc: "An invigorating traditional hammam featuring gentle steam immersion, authentic Moroccan black soap lather, and full-body kessa glove exfoliation to sweep away dullness.",
      srv_s4_eyebrow: "Crown Hammam",
      srv_s4_title: "Royal Moroccan Bath",
      srv_s4_dur: "Duration: 60 min",
      srv_s4_desc: "60 min Moroccan bath with scrub of your choice (coffee or original scrub) + body mask with organic mud — unveiling irresistibly smooth, glowing skin.",
      srv_s5_eyebrow: "Touch Therapies",
      srv_s5_title: "Luxury Massage Collection",
      srv_s5_sub: "Choose your ideal rhythm, available both In-Center and Out-Call.",
      srv_s6_eyebrow: "Custom Builder",
      srv_s6_title: "Compose Your Ideal Session",
      srv_s6_sub: "Select your ritual, In/Out preference, and Dubai neighborhood to send a ready WhatsApp reservation.",
      lbl_pick_srv: "Select Service",
      lbl_pick_mode: "Session Mode",
      lbl_pick_area: "Dubai Location",
      mode_in: "In-Center (At the Spa)",
      mode_out: "Out-Call (Home / Hotel)",
      btn_launch_custom_wa: "Send Session Request on WhatsApp",
      srv_s7_eyebrow: "In-Center Sanctuary",
      srv_s7_title: "Step Into Our Golden Suites",
      srv_s7_desc: "Enjoy serene marble surroundings, dedicated hammam chambers, candlelit massage beds, and effortless calm away from city rush.",
      srv_s8_eyebrow: "Out-Call Comfort",
      srv_s8_title: "Luxury Brought to Your Door",
      srv_s8_desc: "Prefer complete privacy in Al Barsha 1, JVC, Business Bay, Dubai Marina, or Motor City? Our therapists arrive promptly with everything required.",
      srv_s9_eyebrow: "Guest Guide",
      srv_s9_title: "Session Questions Answered",
      faq_1_q: "How do I book an In-Center or Out-Call session?",
      faq_1_a: "All bookings are handled privately and quickly through WhatsApp at +971 58 308 2934. Simply choose your service and area.",
      faq_2_q: "What is included in the Royal Moroccan Bath?",
      faq_2_a: "It includes a 60-minute Moroccan bath with a scrub of your choice (coffee scrub or original scrub) plus a nourishing organic mud body mask.",
      faq_3_q: "Which Dubai areas do you cover for Out-Call?",
      faq_3_a: "We serve Al Barsha 1, JVC, Business Bay, Dubai Marina, and Motor City for both residence and hotel visits.",
      faq_4_q: "Can I choose Standard Moroccan Bath duration?",
      faq_4_a: "Yes — Standard Moroccan Bath is available in 45 min or 60 min options depending on your schedule.",
      srv_s10_title: "Book Your Session in Seconds",
      srv_s10_sub: "Tap below to message VIP Health Spa directly on WhatsApp.",

      cnt_hero_eyebrow: "Specialists & Reservations",
      cnt_hero_title: "Our Team & WhatsApp Concierge",
      cnt_hero_sub: "Choose your preferred wellness specialist or send your reservation request directly via WhatsApp for In-Center or Out-Call care.",
      cnt_s2_eyebrow: "Full Staff Directory",
      cnt_s2_title: "Your Wellness Specialists",
      cnt_s2_sub: "Skilled professionals dedicated to calm elegance, attentive technique, and personalized Dubai hospitality.",
      cnt_s3_eyebrow: "Service Standard",
      cnt_s3_title: "What Defines Our Team",
      eth_1_t: "Verified Expertise",
      eth_1_d: "Trained extensively in Moroccan hammam rituals and bespoke relaxation therapy.",
      eth_2_t: "Absolute Discretion",
      eth_2_d: "Respectful guest privacy for every In-Center and Out-Call appointment.",
      eth_3_t: "Warm Hospitality",
      eth_3_d: "Gracious, calm presence ensuring you feel valued from hello to farewell.",
      cnt_s4_eyebrow: "WhatsApp Reservation Form",
      cnt_s4_title: "Send Your Private Request",
      cnt_s4_sub: "Fill in your preferences below and tap Submit to open WhatsApp directly with your formatted booking details.",
      form_name: "Your Name",
      form_name_ph: "Enter your name",
      form_service: "Preferred Service",
      form_mode: "Session Location",
      form_area: "Dubai District",
      form_time: "Preferred Time",
      form_time_ph: "e.g., Today 7:00 PM",
      form_notes: "Special Preferences (Optional)",
      form_notes_ph: "Coffee or original scrub, oil preference, or session notes...",
      form_submit: "Send via WhatsApp (+971 58 308 2934)",
      form_sent_msg: "Opening WhatsApp with your curated VIP booking details...",
      cnt_s5_eyebrow: "WhatsApp Only Concierge",
      cnt_s5_title: "Direct, Fast & Discreet Communication",
      cnt_s5_p: "To protect your privacy and respond immediately, all reservations and inquiries are handled exclusively via WhatsApp on +971 58 308 2934.",
      cnt_s6_eyebrow: "Five Dubai Hubs",
      cnt_s6_title: "Tap Your Neighborhood to Book",
      cnt_s7_eyebrow: "Our Sanctuary",
      cnt_s7_title: "Warmth From the Moment You Arrive",
      cnt_s7_desc: "Our marble reception radiates warm Edison light, subtle oud notes, and serene hospitality before your ritual even begins.",
      cnt_s8_eyebrow: "Out-Call Protocol",
      cnt_s8_title: "Seamless Home & Hotel Arrivals",
      out_1_t: "Prompt Dispatch",
      out_1_d: "Coordinated arrival across Al Barsha 1, JVC, Business Bay, Marina & Motor City.",
      out_2_t: "Complete Spa Kit",
      out_2_d: "Fresh towels, warm botanical oils, and gentle ambient care brought directly to you.",
      out_3_t: "Zero Hassle",
      out_3_d: "Relax in your own space with full sanctuary quality.",
      cnt_s9_eyebrow: "Concierge Answers",
      cnt_s9_title: "Before You Message Us",
      cfaq_1_q: "Is communication strictly via WhatsApp?",
      cfaq_1_a: "Yes, +971 58 308 2934 is our dedicated WhatsApp concierge line for quick, clear, and discreet arrangements.",
      cfaq_2_q: "Can I request a specific specialist from the staff section?",
      cfaq_2_a: "Absolutely — click Request via WhatsApp under any specialist card to reserve directly.",
      cnt_s10_title: "We Look Forward to Welcoming You",
      cnt_s10_sub: "Take a breath, leave the city noise behind, and message VIP Health Spa Dubai on WhatsApp today.",

      map_eyebrow: "Find Us",
      map_title: "Visit Our Golden Key Sanctuary",
      map_sub: "Find our In-Center suites in Dubai and get directions with a single tap.",
      map_card_title: "VIP Health Spa Dubai",
      map_card_addr: "Dubai, United Arab Emirates",
      map_note: "In-Center visits by WhatsApp appointment",
      map_btn_dir: "Get Directions",
      map_btn_open: "Open in Google Maps",

      footer_desc: "Luxury Moroccan Bath & Royal Massage sanctuary in Dubai — In-Center suites and private Out-Call sessions.",
      footer_nav_t: "Explore Pages",
      footer_areas_t: "Dubai Locations",
      footer_wa_t: "WhatsApp Concierge",
      footer_wa_note: "WhatsApp Reservations Only",
      footer_rights: "© 2026 VIP Health Spa Dubai. All Rights Reserved.",
      footer_credit_pre: "Designed by",
      float_wa: "WhatsApp VIP"
    },
    ar: {
      brand_name: "VIP HEALTH SPA",
      brand_sub: "الرفاهية الملكية في دبي",
      nav_home: "الرئيسية",
      nav_about: "من نحن",
      nav_services: "الخدمات",
      nav_contact: "طاقم العمل وتواصل معنا",
      nav_whatsapp: "واتساب VIP",
      drawer_title: "قائمة VIP الخاصة",
      drawer_subtitle: "جلسات داخل المركز وخارج المركز في أرقى مناطق دبي",
      drawer_areas_title: "مناطق الخدمة في دبي",
      lang_btn: "English",

      hero_eyebrow: "فخامة دبي • جلسات داخل وخارج المركز",
      hero_title_1: "افتح باب ",
      hero_title_gold: "الاسترخاء الملكي",
      hero_title_2: " في دبي",
      hero_subtitle: "استمتع بطقوس الحمام المغربي الأصيل وجلسات المساج الفاخرة — داخل أجنحتنا الهادئة أو في خصوصية منزلك وفندقك في دبي.",
      hero_cta_wa: "احجز عبر واتساب",
      hero_cta_services: "اكتشف الخدمات",
      pill_inout: "داخل المركز وخارج المركز (In & Out)",
      pill_areas: "5 مناطق رئيسية في دبي",
      pill_priv: "تواصل واتساب فقط بكل خصوصية",

      home_s2_eyebrow: "ملاذ المفتاح الذهبي",
      home_s2_title: "فخامة كلاسيكية بروح دافئة ومبهجة",
      home_s2_p1: "أهلاً بك في VIP Health Spa دبي، حيث يلتقي الرخام الدافئ والبخار العطري والعناية الدقيقة ليمنحك ساعة من التجدد الخالص.",
      home_s2_p2: "سواء شرفتنا داخل المركز أو طلبتنا في فندقك أو شقتك، يظل مستوى الرفاهية ثابتاً بلا أي تنازل.",
      home_s2_stat1_val: "In & Out",
      home_s2_stat1_lbl: "في المركز أو عندك",
      home_s2_stat2_val: "5 مناطق",
      home_s2_stat2_lbl: "في قلب دبي",
      home_s2_cta: "اكتشف قصتنا",

      home_s3_eyebrow: "مرونة فاخرة",
      home_s3_title: "جلستك في المكان الذي يريحك",
      home_s3_sub: "اختر بين أجنحتنا الهادئة داخل المركز أو خدمة Out-Call الفندقية والمنزلية في خمس مناطق بدبي.",
      incall_tag: "داخل المركز (IN-CENTER)",
      incall_title: "أجنحة المركز الفاخرة",
      incall_desc: "أجواء على ضوء الشموع، أسرّة مريحة بألوان ملكية دافئة، وحمام مغربي بالبخار العطري.",
      outcall_tag: "خارج المركز (OUT-CALL)",
      outcall_title: "جلسات خاصة في مكانك",
      outcall_desc: "يصل طاقمنا إليك بالزيوت العضوية الدافئة وكامل مستلزمات الراحة داخل فندقك أو منزلك.",
      btn_book_incall: "احجز داخل المركز",
      btn_book_outcall: "اطلب جلسة Out-Call",

      home_s4_eyebrow: "تراث الحمام المغربي",
      home_s4_title: "طقوس الحمام المغربي الأصيل",
      home_s4_sub: "تنقية عميقة للبشرة والجسم ببخار الأعشاب الدافئ والليفة المغربية والطمي العضوي الطبيعي.",
      bath_std_tag: "45 دقيقة / 60 دقيقة",
      bath_std_title: "حمام مغربي تقليدي",
      bath_std_desc: "تفتيح المسام بالبخار العطري وتنظيف عميق بالصابون المغربي الأصلي وتقشير كامل لبشرة ناعمة ومنتعشة.",
      bath_roy_tag: "60 دقيقة تجربة ملكية",
      bath_roy_title: "حمام مغربي ملكي",
      bath_roy_desc: "60 دقيقة حمام مغربي مع سنفرة من اختيارك (سنفرة القهوة أو الأصلية) + ماسك للجسم بالطمي العضوي لإشراقة مخملية.",
      btn_inquire_wa: "احجز عبر واتساب",

      home_s5_eyebrow: "عالم المساج",
      home_s5_title: "جلسات مساج مصممة لراحتك",
      home_s5_sub: "أربع جلسات مميزة تخفف التوتر، تنشط الدورة الدموية، وتعيد لك التوازن والحيوية.",
      msg_1_tag: "هدوء وتوازن",
      msg_1_title: "مساج استرخائي عادي",
      msg_1_desc: "لمسات انسيابية هادئة تريح الأعصاب وتزيل إجهاد اليوم بكل رقة.",
      msg_2_tag: "عناية مركزة",
      msg_2_title: "مساج علاجي",
      msg_2_desc: "تقنية مدروسة لفك الشد العضلي والتعب البدني واستعادة مرونة الجسم.",
      msg_3_tag: "دفء الزيوت",
      msg_3_title: "جلسة مساج بالزيت الساخن",
      msg_3_desc: "زيوت عطرية دافئة تنساب بنعومة لتغذية البشرة وإذابة الإرهاق بعمق.",
      msg_4_tag: "قمة الفخامة",
      msg_4_title: "مساج VIP ملكي",
      msg_4_desc: "أرقى جلساتنا الشاملة التي تمزج بين الاحترافية العالية والزيوت الدافئة والدلال الملكي.",

      home_s6_eyebrow: "عناية مخصصة",
      home_s6_title: "تفاصيل تُصمم على مزاجك وإيقاعك",
      home_s6_desc: "كل تفصيلة من حرارة الغرفة ورائحة الزيوت إلى درجة الضغط تتناغم مع احتياج جسمك في تلك اللحظة.",
      home_s6_b1: "طمي عضوي نقي وسنفرة قهوة أو أصلية",
      home_s6_b2: "حجز سريع وسري عبر الواتساب فقط",
      home_s6_b3: "متاح داخل المركز وخارج المركز (In & Out)",
      home_s6_cta: "استعرض كل الخدمات",

      home_s7_eyebrow: "طاقم العمل",
      home_s7_title: "تعرف على فريق المتخصصات",
      home_s7_sub: "نخبة من المتخصصات المتميزات باللباقة والخبرة والمهارة لمنحك تجربة استرخاء لا تُنسى.",
      staff_general_role: "أخصائية VIP",
      staff_1_desc: "متخصصة في جلسات المساج الملكي VIP وطقوس الاسترخاء العطرية الدافئة.",
      staff_2_role: "أخصائية حمام مغربي",
      staff_2_desc: "خبيرة في الحمام المغربي الملكي بسنفرة القهوة والطمي العضوي.",
      staff_3_role: "أخصائية مساج علاجي",
      staff_3_desc: "متمرسة في المساج العلاجي وتخفيف التوتر العضلي بمهارة عالية.",
      staff_4_role: "أخصائية مساج بالزيت الساخن",
      staff_4_desc: "مميزة في جلسات المساج بالزيت الساخن بإيقاع هادئ ومريح.",
      staff_5_role: "أخصائية جلسات Out-Call",
      staff_5_desc: "تقدم جلسات فاخرة داخل الفنادق والمنازل في مختلف مناطق دبي.",
      staff_6_role: "أخصائية مساج استرخائي",
      staff_6_desc: "تعتني بتفاصيل المساج الاسترخائي وتجديد حيوية الجسم بالكامل.",
      btn_req_specialist: "اطلب الأخصائية واتساب",

      home_s8_eyebrow: "تغطية دبي",
      home_s8_title: "خمس مناطق حيوية في دبي",
      home_s8_sub: "حضور سريع وخدمة راقية داخل المركز وخارجه في أبرز أحياء دبي.",
      loc_barsha_name: "البرشاء 1 (AL BARSHA 1)",
      loc_barsha_desc: "موقع حيوي قريب من مول الإمارات — جاهزون لجلسات داخل وخارج المركز.",
      loc_jvc_name: "JVC",
      loc_jvc_desc: "خدمة سريعة وخاصة للشقق والفلل في قرية جميرا الدائرية.",
      loc_bb_name: "BUSINESS BAY",
      loc_bb_desc: "استرخاء فوري لرجال الأعمال وسكان الخليج التجاري وداون تاون.",
      loc_marina_name: "MARINA",
      loc_marina_desc: "رفاهية متكاملة لأبراج وفنادق دبي مارينا بإطلالة مريحة.",
      loc_motor_name: "MOTOR CITY",
      loc_motor_desc: "جلسات هادئة وخاصة لسكان موتور سيتي بأعلى معايير الراحة.",
      loc_btn: "احجز في هذه المنطقة",

      home_s9_eyebrow: "لماذا VIP",
      home_s9_title: "ما يميز تجربتك معنا",
      why_1_t: "خصوصية وتواصل واتساب",
      why_1_d: "تنسيق سريع ومباشر عبر واتساب فقط دون أي تعقيد أو مكالمات مزعجة.",
      why_2_t: "مكونات طبيعية فاخرة",
      why_2_d: "سنفرة القهوة والأصلية والطمي العضوي والزيوت الدافئة النقية.",
      why_3_t: "مرونة In & Out",
      why_3_d: "زيارتنا في المركز أو استقبال الأخصائية في منزلك أو فندقك.",
      why_4_t: "أجواء كلاسيكية مبهجة",
      why_4_d: "إضاءة دافئة وتصميم أنيق يجمع بين الفخامة والبهجة والهدوء.",

      home_s10_eyebrow: "حجز فوري",
      home_s10_title: "جاهز لتجربة ملكية استثنائية؟",
      home_s10_sub: "راسلنا الآن عبر واتساب على الرقم ‎+971 58 308 2934 لحجز الحمام المغربي أو جلسة المساج.",
      btn_wa_direct: "تواصل واتساب الآن",
      btn_contact_page: "افتح فورم التواصل",

      about_hero_eyebrow: "الهوية والرسالة",
      about_hero_title: "عن VIP Health Spa دبي",
      about_hero_sub: "عالم من الراحة يحمل شعار المفتاح الذهبي — يجمع بين أصالة الحمام المغربي ورفاهية المساج في دبي.",
      about_s2_eyebrow: "حكايتنا",
      about_s2_title: "فخامة كلاسيكية تنبض بالدفء",
      about_s2_p1: "تأسس VIP Health Spa ليحول العناية الشخصية في دبي إلى طقس حسي راقٍ يجمع بين الهيبة الكلاسيكية والبهجة الدافئة.",
      about_s2_p2: "كل ركن صُمم بإضاءة ذهبية ناعمة وتفاصيل رخامية أنيقة تمنحك راحة نفسية من اللحظة الأولى.",
      about_s3_eyebrow: "ركائزنا",
      about_s3_title: "معايير لا تقبل التنازل",
      pil_1_t: "حرفية الحمام المغربي",
      pil_1_d: "حفاظ أصيل على تقاليد البخار المغربي والسنفرة الطبيعية والطمي العضوي.",
      pil_2_t: "اهتمام شخصي دقيق",
      pil_2_d: "كل جلسة تُضبط حسب راحتك ووقتك دون استعجال.",
      pil_3_t: "سهولة الوصول In & Out",
      pil_3_d: "خدمة متكاملة داخل المركز وخارجه في خمس مناطق رئيسية بدبي.",
      about_s4_eyebrow: "أجواء المكان",
      about_s4_title: "مساحات صُممت لهدوئك",
      about_s4_sub: "استكشف غرفنا الدافئة المجهزة بإضاءة هادئة ومفروشات فاخرة ومناشف معقمة.",
      gal_1_t: "هدوء الشموع الدافئة",
      gal_1_d: "إضاءة لطيفة تريح النظر وتهيئ الجسم للاسترخاء الكامل.",
      gal_2_t: "أجنحة VIP مزدوجة",
      gal_2_d: "غرف رحبة بتفاصيل أنيقة ولمسات وردية مبهجة.",
      gal_3_t: "استقبال رخامي أنيق",
      gal_3_d: "ترحيب راقٍ يبدأ من خطوتك الأولى داخل المركز.",
      about_s5_eyebrow: "نقاء طبيعي",
      about_s5_title: "طمي عضوي وسنفرة قهوة وزيوت دافئة",
      about_s5_desc: "نختار لبشرتك أجود الخامات الطبيعية: سنفرة القهوة المنشطة أو السنفرة الأصلية مع ماسك الطمي العضوي في الحمام المغربي الملكي.",
      about_s6_eyebrow: "تجربتان بمستوى واحد",
      about_s6_title: "داخل المركز وخارج المركز",
      about_s6_sub: "نفس الجودة والنظافة والعناية سواء في المركز أو في مكان إقامتك.",
      about_s7_eyebrow: "المناطق المخدومة",
      about_s7_title: "حضورنا في قلب دبي",
      about_s8_eyebrow: "رحلة الضيف",
      about_s8_title: "أربع خطوات نحو التجديد",
      step_1_t: "1. رسالة واتساب",
      step_1_d: "تواصل معنا على ‎+971 58 308 2934 باختيار الخدمة المناسبة.",
      step_2_t: "2. اختر داخل أو خارج المركز",
      step_2_d: "حدد الحضور للمركز أو خدمة Out-Call في منطقتك بدبي.",
      step_3_t: "3. تفاصيل جلستك",
      step_3_d: "اختر نوع السنفرة أو درجة المساج التي تفضلها.",
      step_4_t: "4. انتعاش متكامل",
      step_4_d: "استمتع بإحساس خفة وحيوية ونعومة تدوم طويلاً.",
      about_s9_eyebrow: "فريقنا",
      about_s9_title: "أيادٍ خبيرة وحضور راقٍ",
      about_s9_desc: "متخصصاتنا يجمعن بين الخبرة العملية والذوق الرفيع لراحة كل ضيف.",
      about_s9_cta: "شاهد طاقم العمل",
      about_s10_title: "ابدأ تجربتك الملكية اليوم",
      about_s10_sub: "تواصل مباشرة عبر واتساب لتأكيد موعدك في دقائق.",

      srv_hero_eyebrow: "قائمة الطقوس",
      srv_hero_title: "الحمام المغربي وجلسات المساج",
      srv_hero_sub: "متاحة داخل المركز وخارج المركز في البرشاء 1، JVC، الخليج التجاري، مارينا، وموتور سيتي — الحجز واتساب فقط.",
      srv_filter_all: "كل الخدمات",
      srv_filter_bath: "حمام مغربي",
      srv_filter_msg: "جلسات المساج",
      srv_s2_eyebrow: "طقوس الحمام",
      srv_s2_title: "أسرار الحمام المغربي الأصيل",
      srv_s2_desc: "البخار الدافئ يهيئ الجسم بلطف لتنظيف عميق وتجديد طبيعي لبشرة أكثر إشراقاً ومرونة.",
      srv_s3_eyebrow: "النقاء التقليدي",
      srv_s3_title: "حمام مغربي تقليدي",
      srv_s3_dur: "المدة: 45 دقيقة / 60 دقيقة",
      srv_s3_desc: "جلسة حمام مغربي كلاسيكية تجمع بين البخار العطري والصابون المغربي وتقشير كامل بالليفة المغربية لإزالة الشوائب.",
      srv_s4_eyebrow: "التجربة الملكية",
      srv_s4_title: "حمام مغربي ملكي",
      srv_s4_dur: "المدة: 60 دقيقة",
      srv_s4_desc: "60 دقيقة حمام مغربي مع سنفرة من اختيارك (سنفرة القهوة أو السنفرة الأصلية) + ماسك للجسم بالطمي العضوي.",
      srv_s5_eyebrow: "عالم اللمسة الهادئة",
      srv_s5_title: "مجموعة جلسات المساج",
      srv_s5_sub: "اختر الجلسة المناسبة لمزاجك سواء داخل المركز أو Out-Call.",
      srv_s6_eyebrow: "صمّم جلستك",
      srv_s6_title: "اختر تفاصيل جلستك الآن",
      srv_s6_sub: "حدد الخدمة والمكان (داخل أو خارج المركز) والمنطقة في دبي لإرسال طلبك جاهزاً على واتساب.",
      lbl_pick_srv: "اختر الخدمة",
      lbl_pick_mode: "مكان الجلسة",
      lbl_pick_area: "المنطقة في دبي",
      mode_in: "داخل المركز (In-Center)",
      mode_out: "خارج المركز (Out-Call / منزل أو فندق)",
      btn_launch_custom_wa: "أرسل طلب الجلسة على واتساب",
      srv_s7_eyebrow: "داخل المركز",
      srv_s7_title: "جولة في أجنحتنا الهادئة",
      srv_s7_desc: "ديكور رخامي دافئ وأسرّة مريحة وإضاءة ناعمة تمنحك فصلاً تاماً عن ضجيج المدينة.",
      srv_s8_eyebrow: "خدمة Out-Call",
      srv_s8_title: "الفخامة تصل إلى بابك",
      srv_s8_desc: "تفضل الراحة في مكانك بالبرشاء 1 أو JVC أو الخليج التجاري أو دبي مارينا أو موتور سيتي؟ نصل إليك بكامل التجهيز.",
      srv_s9_eyebrow: "إجابات سريعة",
      srv_s9_title: "أسئلة شائعة حول الجلسات",
      faq_1_q: "كيف يمكنني الحجز داخل أو خارج المركز؟",
      faq_1_a: "الحجز متاح حصرياً وسريعاً عبر واتساب على الرقم ‎+971 58 308 2934 بتحديد الخدمة والمنطقة والوقت.",
      faq_2_q: "ماذا يشمل الحمام المغربي الملكي؟",
      faq_2_a: "يشمل 60 دقيقة حمام مغربي مع سنفرة من اختيارك (قهوة أو أصلية) بالإضافة إلى ماسك للجسم بالطمي العضوي.",
      faq_3_q: "ما هي المناطق المتاحة لخدمة Out-Call؟",
      faq_3_a: "نغطي البرشاء 1، قرية جميرا الدائرية JVC، الخليج التجاري Business Bay، دبي مارينا، وموتور سيتي.",
      faq_4_q: "هل تتوفر مدد مختلفة للحمام المغربي التقليدي؟",
      faq_4_a: "نعم، يتوفر الحمام المغربي التقليدي بمدة 45 دقيقة أو 60 دقيقة حسب رغبتك.",
      srv_s10_title: "احجز جلستك في ثوانٍ",
      srv_s10_sub: "اضغط للتواصل المباشر عبر واتساب وتأكيد الموعد المناسب لك.",

      cnt_hero_eyebrow: "طاقم العمل والحجز",
      cnt_hero_title: "فريق العمل وتواصل واتساب",
      cnt_hero_sub: "اختر الأخصائية المفضلة لديك أو أرسل طلب حجزك عبر الفورم ليصل مباشرة إلى واتساب المركز.",
      cnt_s2_eyebrow: "طاقم المتخصصات",
      cnt_s2_title: "فريق VIP Health Spa",
      cnt_s2_sub: "احترافية عالية وهدوء راقٍ لتجربة داخل المركز أو في منزلك وفندقك.",
      cnt_s3_eyebrow: "معايير الفريق",
      cnt_s3_title: "ما يميز أخصائياتنا",
      eth_1_t: "خبرة متخصصة",
      eth_1_d: "إتقان كامل لطقوس الحمام المغربي وأنواع المساج العلاجي والاسترخائي.",
      eth_2_t: "خصوصية تامة",
      eth_2_d: "التزام صارم بالسرية والاحترام في جميع الجلسات.",
      eth_3_t: "لباقة وضيافة",
      eth_3_d: "حضور مريح يجعلك تشعر بالاهتمام منذ اللحظة الأولى.",
      cnt_s4_eyebrow: "فورم التواصل السريع",
      cnt_s4_title: "رتّب موعدك برسالة واحدة",
      cnt_s4_sub: "اكتب بياناتك البسيطة واضغط إرسال ليفتح واتساب مباشرة برسالة منسقة وجاهزة للتأكيد.",
      form_name: "الاسم الكريم",
      form_name_ph: "اكتب اسمك",
      form_service: "الخدمة المطلوبة",
      form_mode: "نوع الجلسة (In / Out)",
      form_area: "المنطقة في دبي",
      form_time: "الوقت المفضل",
      form_time_ph: "مثال: اليوم الساعة 7 مساءً",
      form_notes: "ملاحظات إضافية (اختياري)",
      form_notes_ph: "نوع السنفرة أو أي ملاحظات تفضلها للجلسة...",
      form_submit: "إرسال عبر واتساب (+971 58 308 2934)",
      form_sent_msg: "جارٍ فتح واتساب بتفاصيل طلبك المنسقة...",
      cnt_s5_eyebrow: "واتساب فقط",
      cnt_s5_title: "تواصل مباشر وسريع عبر واتساب",
      cnt_s5_p: "لضمان سرعة الرد والحفاظ على خصوصيتك، جميع الحجوزات والاستفسارات تتم عبر الواتساب فقط على الرقم ‎+971 58 308 2934.",
      cnt_s6_eyebrow: "مناطقنا الخمس",
      cnt_s6_title: "اضغط على منطقتك للحجز الفوري",
      cnt_s7_eyebrow: "استقبال المركز",
      cnt_s7_title: "راحة تبدأ من خطوتك الأولى",
      cnt_s7_desc: "تصميم رخامي دافئ مع إضاءة ذهبية هادئة لاستقبال يليق بذوقك قبل بدء الجلسة.",
      cnt_s8_eyebrow: "نظام Out-Call",
      cnt_s8_title: "كيف تصل جلستك إليك",
      out_1_t: "وصول دقيق",
      out_1_d: "تنسيق سريع في البرشاء 1، JVC، الخليج التجاري، مارينا، وموتور سيتي.",
      out_2_t: "تجهيز متكامل",
      out_2_d: "نحضر المناشف النظيفة والزيوت الطبيعية الدافئة.",
      out_3_t: "راحة مطلقة",
      out_3_d: "نفس جودة المركز في هدوء مكانك الخاص.",
      cnt_s9_eyebrow: "توضيحات سريعة",
      cnt_s9_title: "قبل أن تراسلنا",
      cfaq_1_q: "هل التواصل متاح عبر واتساب فقط؟",
      cfaq_1_a: "نعم، الرقم ‎+971 58 308 2934 مخصص للواتساب فقط لضمان أسرع استجابة وخصوصية كاملة.",
      cfaq_2_q: "هل يمكنني اختيار أخصائية محددة عند الحجز؟",
      cfaq_2_a: "بكل تأكيد، اضغط على زر طلب الأخصائية أسفل صورتها لتنسيق موعدك مباشرة.",
      cnt_s10_title: "يسعدنا استقبالك في أي وقت",
      cnt_s10_sub: "امنح نفسك استراحة تستحقها من صخب اليوم وتواصل معنا الآن عبر واتساب.",

      map_eyebrow: "موقعنا",
      map_title: "زورونا في ملاذ المفتاح الذهبي",
      map_sub: "اعثر على أجنحتنا داخل المركز في دبي بسهولة، واحصل على الاتجاهات بلمسة واحدة.",
      map_card_title: "VIP Health Spa دبي",
      map_card_addr: "دبي، الإمارات العربية المتحدة",
      map_note: "الزيارة داخل المركز بموعد مسبق عبر واتساب",
      map_btn_dir: "احصل على الاتجاهات",
      map_btn_open: "افتح في خرائط جوجل",

      footer_desc: "مركز VIP Health Spa دبي للحمام المغربي والمساج الملكي — جلسات داخل المركز وخارج المركز بأعلى مستوى من الرفاهية.",
      footer_nav_t: "صفحات الموقع",
      footer_areas_t: "مناطق دبي",
      footer_wa_t: "تواصل واتساب فقط",
      footer_wa_note: "الحجز عبر واتساب فقط",
      footer_rights: "© 2026 VIP Health Spa دبي. جميع الحقوق محفوظة.",
      footer_credit_pre: "تم التصميم بواسطة",
      float_wa: "واتساب VIP"
    }
  };

  function getLang() {
    const saved = localStorage.getItem("vip_spa_lang");
    return saved === "ar" ? "ar" : "en";
  }

  function applyLanguage(lang) {
    const safeLang = lang === "ar" ? "ar" : "en";
    localStorage.setItem("vip_spa_lang", safeLang);
    const htmlEl = document.documentElement;
    htmlEl.setAttribute("lang", safeLang);
    htmlEl.setAttribute("dir", safeLang === "ar" ? "rtl" : "ltr");

    const bsLink = document.getElementById("bsCssLink");
    if (bsLink) {
      bsLink.href =
        safeLang === "ar"
          ? "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css"
          : "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css";
    }

    const activeDict = dict[safeLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (activeDict[key] !== undefined) {
        el.textContent = activeDict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (activeDict[key] !== undefined) {
        el.setAttribute("placeholder", activeDict[key]);
      }
    });

    const toggleBtn = document.getElementById("langToggleBtn");
    if (toggleBtn) {
      const lbl = toggleBtn.querySelector("span");
      if (lbl) lbl.textContent = activeDict.lang_btn;
    }

    syncSelectTranslations(safeLang);
  }

  function syncSelectTranslations(lang) {
    document.querySelectorAll("option[data-en][data-ar]").forEach((opt) => {
      opt.textContent = lang === "ar" ? opt.getAttribute("data-ar") : opt.getAttribute("data-en");
    });
  }

  function openWhatsApp(message) {
    const url = WA_BASE + "?text=" + encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function initWhatsAppButtons() {
    document.querySelectorAll("[data-wa-topic]").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        const lang = getLang();
        const topicEn = btn.getAttribute("data-wa-topic-en") || btn.getAttribute("data-wa-topic") || "VIP Session";
        const topicAr = btn.getAttribute("data-wa-topic-ar") || topicEn;
        const msg =
          lang === "ar"
            ? "مرحباً VIP Health Spa دبي، أرغب في الاستفسار والحجز لـ: " + topicAr
            : "Hello VIP Health Spa Dubai, I would like to inquire and reserve: " + topicEn;
        openWhatsApp(msg);
      });
    });

    const ritualBtn = document.getElementById("ritualBuilderBtn");
    if (ritualBtn) {
      ritualBtn.addEventListener("click", function () {
        const srv = document.getElementById("rbService")?.value || "VIP Royal Massage";
        const mode = document.getElementById("rbMode")?.value || "In-Center";
        const area = document.getElementById("rbArea")?.value || "AL BARSHA 1";
        const lang = getLang();
        const msg =
          lang === "ar"
            ? "مرحباً VIP Health Spa دبي، طلب حجز مخصص:\n- الخدمة: " + srv + "\n- المكان: " + mode + "\n- المنطقة: " + area
            : "Hello VIP Health Spa Dubai, Custom Session Request:\n- Service: " + srv + "\n- Mode: " + mode + "\n- Area: " + area;
        openWhatsApp(msg);
      });
    }

    const contactForm = document.getElementById("vipWhatsappForm");
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const name = (document.getElementById("cfName")?.value || "").trim();
        const srv = document.getElementById("cfService")?.value || "";
        const mode = document.getElementById("cfMode")?.value || "";
        const area = document.getElementById("cfArea")?.value || "";
        const time = (document.getElementById("cfTime")?.value || "").trim();
        const notes = (document.getElementById("cfNotes")?.value || "").trim();
        const lang = getLang();

        if (!name) {
          document.getElementById("cfName")?.focus();
          return;
        }

        const feedback = document.getElementById("cfFeedback");
        if (feedback) {
          feedback.classList.remove("d-none");
        }

        const msg =
          lang === "ar"
            ? "مرحباً VIP Health Spa دبي، طلب حجز جديد:\n- الاسم: " +
              name +
              "\n- الخدمة: " +
              srv +
              "\n- نوع الجلسة: " +
              mode +
              "\n- المنطقة: " +
              area +
              (time ? "\n- الوقت المفضل: " + time : "") +
              (notes ? "\n- ملاحظات: " + notes : "")
            : "Hello VIP Health Spa Dubai, New Reservation Request:\n- Name: " +
              name +
              "\n- Service: " +
              srv +
              "\n- Session Mode: " +
              mode +
              "\n- District: " +
              area +
              (time ? "\n- Preferred Time: " + time : "") +
              (notes ? "\n- Notes: " + notes : "");

        openWhatsApp(msg);
      });
    }
  }

  function initServiceFilters() {
    const btns = document.querySelectorAll("[data-filter]");
    const items = document.querySelectorAll("[data-category]");
    if (!btns.length || !items.length) return;

    btns.forEach((btn) => {
      btn.addEventListener("click", function () {
        btns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const target = btn.getAttribute("data-filter");
        items.forEach((item) => {
          const cat = item.getAttribute("data-category");
          if (target === "all" || cat === target) {
            item.classList.remove("d-none");
          } else {
            item.classList.add("d-none");
          }
        });
      });
    });
  }

  function initHeroSmoke() {
    const canvas = document.getElementById("heroSmokeCanvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const puffs = [];
    const puffCount = 22;

    function resize() {
      const parent = canvas.parentElement;
      width = canvas.width = parent ? parent.clientWidth : window.innerWidth;
      height = canvas.height = parent ? parent.clientHeight : 600;
    }

    function createPuff(randomY) {
      const colors = [
        "rgba(246, 216, 125, ",
        "rgba(255, 244, 232, ",
        "rgba(217, 83, 143, "
      ];
      return {
        x: Math.random() * (width || 1200),
        y: randomY ? Math.random() * (height || 650) : (height || 650) + 80,
        r: 70 + Math.random() * 145,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -(0.22 + Math.random() * 0.42),
        alpha: 0.03 + Math.random() * 0.055,
        color: colors[Math.floor(Math.random() * colors.length)],
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.005 + Math.random() * 0.008
      };
    }

    resize();
    for (let i = 0; i < puffCount; i++) {
      puffs.push(createPuff(true));
    }

    window.addEventListener("resize", resize);

    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < puffs.length; i++) {
        const p = puffs[i];
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.32;
        p.y += p.vy;

        if (p.y < -p.r * 1.4 || p.x < -p.r * 2 || p.x > width + p.r * 2) {
          puffs[i] = createPuff(false);
          continue;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, p.r * 0.08, p.x, p.y, p.r);
        grad.addColorStop(0, p.color + p.alpha + ")");
        grad.addColorStop(0.55, p.color + (p.alpha * 0.45) + ")");
        grad.addColorStop(1, p.color + "0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  function initWelcomeExperience() {
    const audioEl = document.getElementById("vipWelcomeAudio");
    const navEntries = performance.getEntriesByType ? performance.getEntriesByType("navigation") : [];
    const navType = navEntries && navEntries[0] ? navEntries[0].type : "";
    const pathLower = (window.location.pathname || "").toLowerCase();
    const isHomePage = pathLower === "/" || pathLower === "" || pathLower.endsWith("/index.html") || pathLower.endsWith("index.html");

    if (isHomePage && navType === "reload") {
      sessionStorage.removeItem(WELCOME_KEY);
    }

    const isSilenced = sessionStorage.getItem(WELCOME_KEY) === "1";

    function stopAllVoice() {
      if (audioEl) {
        audioEl.pause();
        audioEl.currentTime = 0;
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }

    function silenceAndMark() {
      sessionStorage.setItem(WELCOME_KEY, "1");
      stopAllVoice();
      const existingToast = document.getElementById("welcomeToastBox");
      if (existingToast) {
        existingToast.classList.remove("is-visible");
      }
    }

    window.addEventListener("pagehide", silenceAndMark);
    window.addEventListener("beforeunload", silenceAndMark);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") {
        stopAllVoice();
      }
    });

    document.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href && !href.startsWith("#") && !href.startsWith("https://wa.me")) {
        link.addEventListener("click", silenceAndMark);
      }
    });

    if (!isHomePage || isSilenced || !audioEl) {
      stopAllVoice();
      return;
    }

    const toast = document.createElement("div");
    toast.id = "welcomeToastBox";
    toast.className = "welcome-toast-box";
    toast.setAttribute("role", "status");
    toast.setAttribute("dir", "ltr");
    toast.setAttribute("lang", "en");
    toast.innerHTML =
      '<button type="button" id="welcomeVoiceBtn" class="welcome-play-orb" aria-label="Play English voice greeting"><i class="bi bi-volume-up-fill fs-5"></i></button>' +
      '<div class="flex-grow-1"><div style="font-weight:700;color:#f6d87d;font-size:0.95rem;">Welcome to VIP Health Spa Dubai</div><div id="welcomeToastSub" style="font-size:0.82rem;color:#ebe0d8;line-height:1.45;">Tap anywhere to hear your royal voice welcome.</div></div>' +
      '<button type="button" class="welcome-close-btn" aria-label="Close welcome message">&times;</button>';
    document.body.appendChild(toast);

    setTimeout(function () {
      if (sessionStorage.getItem(WELCOME_KEY) !== "1") {
        toast.classList.add("is-visible");
      }
    }, 220);

    const closeBtn = toast.querySelector(".welcome-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        silenceAndMark();
      });
    }

    let hasPlayed = false;
    let isAttempting = false;

    function speakFallback() {
      if (!("speechSynthesis" in window)) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(
          "Welcome to VIP Health Spa Dubai. Where royal Moroccan serenity awaits you."
        );
        utter.lang = "en-GB";
        utter.rate = 0.96;
        utter.volume = 0.95;
        window.speechSynthesis.speak(utter);
      } catch (err) {}
    }

    function playWelcomeVoice(forceReplay) {
      if (!forceReplay && (hasPlayed || isAttempting || sessionStorage.getItem(WELCOME_KEY) === "1")) return;
      isAttempting = true;
      if (forceReplay) {
        audioEl.currentTime = 0;
      }
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(function () {
            hasPlayed = true;
            isAttempting = false;
            const sub = document.getElementById("welcomeToastSub");
            if (sub) {
              sub.textContent = "Your Royal Moroccan Bath & Luxury Massage sanctuary awaits.";
            }
          })
          .catch(function () {
            isAttempting = false;
          });
      }
    }

    audioEl.addEventListener("ended", function () {
      sessionStorage.setItem(WELCOME_KEY, "1");
      setTimeout(function () {
        toast.classList.remove("is-visible");
      }, 1500);
    });

    audioEl.addEventListener("error", function () {
      speakFallback();
    });

    const voiceBtn = document.getElementById("welcomeVoiceBtn");
    if (voiceBtn) {
      voiceBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        playWelcomeVoice(true);
      });
    }

    playWelcomeVoice(false);

    function unlockOnFirstGesture(ev) {
      const targetAnchor = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
      if (targetAnchor) {
        const href = targetAnchor.getAttribute("href") || "";
        if (href && !href.startsWith("#")) {
          silenceAndMark();
          cleanupListeners();
          return;
        }
      }
      if (!hasPlayed && sessionStorage.getItem(WELCOME_KEY) !== "1") {
        playWelcomeVoice(false);
      }
      if (hasPlayed) {
        cleanupListeners();
      }
    }

    function cleanupListeners() {
      document.removeEventListener("pointerdown", unlockOnFirstGesture, true);
      document.removeEventListener("keydown", unlockOnFirstGesture, true);
      document.removeEventListener("touchend", unlockOnFirstGesture, true);
    }

    document.addEventListener("pointerdown", unlockOnFirstGesture, true);
    document.addEventListener("keydown", unlockOnFirstGesture, true);
    document.addEventListener("touchend", unlockOnFirstGesture, true);
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal-up");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initNavbarState() {
    const nav = document.querySelector(".vip-navbar");
    if (!nav) return;
    function checkScroll() {
      if (window.scrollY > 24) {
        nav.classList.add("is-scrolled");
      } else {
        nav.classList.remove("is-scrolled");
      }
    }
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const initialLang = getLang();
    applyLanguage(initialLang);

    const toggleBtn = document.getElementById("langToggleBtn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const nextLang = getLang() === "en" ? "ar" : "en";
        applyLanguage(nextLang);
      });
    }

    const drawerLangBtn = document.getElementById("drawerLangBtn");
    if (drawerLangBtn) {
      drawerLangBtn.addEventListener("click", function () {
        const nextLang = getLang() === "en" ? "ar" : "en";
        applyLanguage(nextLang);
      });
    }

    initNavbarState();
    initHeroSmoke();
    initScrollReveal();
    initWhatsAppButtons();
    initServiceFilters();
    initWelcomeExperience();
  });
})();