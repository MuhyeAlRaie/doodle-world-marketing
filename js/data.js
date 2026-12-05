/* ============================================================
   Doodle World — Marketing site copy (EN / AR)
   All visible text lives here. Keys are dot-paths, e.g. "hero.title".
   "{year}" placeholders are replaced at runtime by js/main.js.

   PRICES: edit window.DW_PRICING below (one place, both languages).
   ============================================================ */

/* ---------------------------------------------------------- PRICES
   Placeholder prices — replace with your final prices.
   Numbers only (no commas). The currency symbol is shown before the amount. */
window.DW_PRICING = {
  currency: { en: "JD ", ar: "د.أ " },   // per language; a plain string like "$" also works
  currencyNote: { en: "Prices in Jordanian dinars (JOD), excluding taxes.", ar: "الأسعار بالدينار الأردني ولا تشمل الضرائب." },

  // Plan 1 — Ready-made worlds & stories (subscription)
  ready: { day: 35, month: 105, year: 1050 },

  // Plan 2 — Your own world & story
  custom: {
    setup: 1050,              // one-time: building the world + story, includes the first month
    month: 140,               // then per month…
    year: 1400                // …or per year
  },

  // Plan 3 — Your creative team (starting price per month)
  team: { from: 1750, worlds: 2, stories: 4 }
};

window.DW_STRINGS = {

  /* ------------------------------------------------ ENGLISH -- */
  en: {
    meta: {
      title: "Doodle World — Children's drawings star in their own stories",
      description: "Doodle World by Vortigate turns children's drawings into living characters in magical 3D worlds — then into the heroes of a narrated story where every child hears their own name. Made for nurseries, schools and play venues."
    },

    a11y: {
      skip: "Skip to main content",
      nav: "Main navigation",
      langSwitch: "Switch language to Arabic",
      menu: "Open menu"
    },

    nav: {
      brandTitle: "Doodle World",
      brandBy: "by Vortigate",
      how: "How It Works",
      story: "Story Time",
      audiences: "Who It's For",
      occasions: "Occasions",
      worlds: "Worlds",
      pricing: "Pricing",
      faq: "FAQ",
      cta: "Request a Demo",
      launchDemo: "Launch Demo",
      langLabel: "العربية"
    },

    hero: {
      badge: "For nurseries, schools & play venues",
      title: "Every Drawing Becomes a Hero in Its Own Story.",
      subtitle: "Children draw on paper, snap it with a phone, and watch their drawing come alive in a magical 3D world. Then, with one tap, the whole group stars in a narrated story — and every child hears their own name.",
      ctaLaunch: "Launch Demo",
      ctaPrimary: "See Pricing",
      ctaSecondary: "Request a Demo",
      caption: "From crayon sketch to story hero — in minutes.",
      ribbon: "Draw · Play · Tell"
    },

    how: {
      eyebrow: "How It Works",
      title: "From Paper to Story in Four Simple Steps",
      subtitle: "No app to install and nothing complicated to run — a screen, a phone and the children's imagination.",
      steps: [
        { title: "Draw", text: "Every adventure starts with crayons and paper. Children draw whatever they love — a cat, a rocket, a friendly monster." },
        { title: "Snap", text: "A teacher, staff member or parent scans the QR code on the screen and photographs the drawing. The background is removed automatically." },
        { title: "Come Alive", text: "Seconds later the drawing jumps into the world on the big screen — walking, hopping, flying or swimming, just as the child chose." },
        { title: "Story Time", text: "One tap starts a narrated story starring every drawing in the world, with music, movement and each child's name." }
      ]
    },

    story: {
      eyebrow: "New · Story Mode",
      title: "One Tap — and the Children Are the Stars",
      subtitle: "Story Mode turns everything the group has drawn into a short animated story, told by a narrator in Arabic or English.",
      points: [
        { title: "Everyone gets a part", text: "Whether 5 or 30 children took part, the story casts every drawing automatically — main roles, best friends and whole teams." },
        { title: "Every child hears their name", text: "The narrator introduces each hero by name, and the names light up on screen. Pure pride." },
        { title: "A special world for every story", text: "Each story plays in its own setting — a starry valley, a coral reef, a trip to the Moon — with music and effects." },
        { title: "Interactive moments", text: "The narrator invites the room to count, clap and laugh along, so the whole group takes part." }
      ],
      mock: {
        role: "Starring as the hero…",
        name: "Sara!",
        subtitle: "And the star rose up… and lit the whole sky again!",
        credits: "The End · Starring"
      },
      note: "Stories last 2–3 minutes, so they fit circle time, a class break or an hourly show."
    },

    audiences: {
      eyebrow: "Who It's For",
      title: "Made for Places Where Children Learn and Play",
      subtitle: "Doodle World fits the rhythm of your day — from morning circle to birthday parties.",
      items: [
        {
          title: "Nurseries & Kindergartens",
          text: "A magical circle-time ritual that builds confidence and language.",
          bullets: ["Story time starring the whole class", "Children hear their names and feel proud", "Arabic and English narration", "A lovely moment to share at parents' events"]
        },
        {
          title: "Schools",
          text: "Turns art, language and teamwork into one shared experience.",
          bullets: ["Art and language lessons that end in a story", "Teams that cheer each other on", "Open days, reading weeks and school events", "A themed world and story for your curriculum"]
        },
        {
          title: "Play Areas & Play Venues",
          text: "A signature attraction that keeps children busy and families coming back.",
          bullets: ["Hourly story shows on the big screen", "Birthday parties where the guests are the heroes", "Parents relax while children create", "New worlds and stories bring families back"]
        }
      ],
    },

    sectors: {
      eyebrow: "Also Great For",
      title: "A Family Magnet for Many Other Spaces",
      subtitle: "Anywhere children wait, gather or celebrate, Doodle World turns that time into a memorable experience.",
      items: [
        { title: "Cafés", text: "A drawing corner that keeps children happily busy while parents enjoy their coffee — and a reason for families to stay longer and come back." },
        { title: "Restaurants", text: "Children draw while waiting for their food and watch their creations play on the screen. Calmer tables, happier families." },
        { title: "Malls & Family Centers", text: "A crowd-pulling activity zone with hourly story shows that draws families in and keeps them on site longer." },
        { title: "Hotels & Resorts", text: "A memorable highlight for the kids' club, with stories that star young guests and a world in your hotel's own style." },
        { title: "Museums", text: "Children draw what they saw in the exhibition and watch it come alive in a themed world — learning that sticks." },
        { title: "Libraries & Learning Centers", text: "Reading sessions that end with a story starring the children, encouraging a love of books and storytelling." },
        { title: "Events & Exhibitions", text: "A day pass turns festivals, launches and family days into an interactive show with your brand in the world." }
      ]
    },

    occasions: {
      eyebrow: "Celebrations & Seasons",
      title: "Made for Every Celebration",
      subtitle: "Turn special days into a story the children will remember — with a world and a story that fit the occasion.",
      items: [
        { title: "Birthday Parties", text: "The birthday child stars as the hero and every guest joins the cast. A party moment families film and share." },
        { title: "Christmas & New Year", text: "A snowy winter world and a holiday story where the children save the celebration together." },
        { title: "Ramadan & Eid", text: "Lanterns, a crescent moon and a festive story about kindness and sharing — in Arabic and English." },
        { title: "National Days", text: "Your country's colors and flags fill the world as the children star in a proud, joyful story." },
        { title: "Graduation & End of Year", text: "A farewell story starring the whole class — the perfect finale for a ceremony or a parents' show." },
        { title: "Holidays & Summer Camps", text: "Back-to-school welcomes, summer camps and holiday clubs: a shared story that helps every child feel part of the group." }
      ],
      note: "One event? Book a one-day pass. A yearly calendar of occasions? Ask us about a custom world and story — or your own creative team."
    },

    benefits: {
      eyebrow: "Why It Works",
      title: "More Than Screen Time — Creative Time",
      subtitle: "Children don't just watch: they create the characters, star in the story and share the moment.",
      items: [
        { title: "Creativity & Imagination", text: "Every story begins with something a child imagined and drew with their own hands." },
        { title: "Confidence & Belonging", text: "Seeing their drawing on the big screen and hearing their name makes every child feel seen." },
        { title: "Bilingual Storytelling", text: "Narration and subtitles in Arabic or English — perfect for bilingual classrooms." },
        { title: "Teamwork", text: "In bigger groups, children are split into teams that the story calls by name." },
        { title: "Safe & Private", text: "No camera points at children — only their drawings are photographed. Drawings stay on your screen and are never published." },
        { title: "Easy for Your Team", text: "Runs in the browser on your computer and screen or projector. Phones just scan a QR code — no app needed." },
        { title: "Always Something New", text: "We keep adding new worlds and stories, so every visit feels fresh." }
      ]
    },

    worlds: {
      eyebrow: "The Worlds",
      title: "Magical Worlds, Each With Its Own Story",
      subtitle: "Ready-made worlds with growing story adventures — and we can build one just for you.",
      items: [
        { title: "Magical Garden", text: "Flowers, butterflies and friendly bugs. Story: The Lost Star — the friends must make the room laugh to send a fallen star home." },
        { title: "Underwater Adventure", text: "Coral reefs and bubbles. Story: The Coral Treasure — a map in a bottle, a playful octopus-style trickster and a team that pushes the big rock." },
        { title: "Outer Space", text: "Planets and rockets. Story: Trip to the Moon — the children count down the launch and plant a flag with all their names on it." }
      ]
    },

    pricing: {
      eyebrow: "Pricing",
      title: "Simple Plans for Every Space",
      subtitle: "Start with our ready-made worlds, get a world and story made just for you, or have a full creative team on call.",
      periods: { day: "Day", month: "Monthly", year: "Yearly" },
      per: { day: "/ day", month: "/ month", year: "/ year" },
      plans: [
        {
          name: "Ready Worlds",
          badge: "Most popular",
          desc: "All our worlds and story adventures, always growing.",
          notes: { day: "Perfect for events, birthdays and open days.", month: "Cancel anytime.", year: "Best value — about two months free." },
          features: [
            "All ready-made worlds and stories",
            "New worlds and stories added regularly",
            "Story Mode with Arabic & English narration",
            "Up to 30 drawings live in each world",
            "Upload from any phone with a QR code",
            "Setup guidance and support"
          ],
          cta: "Get Started"
        },
        {
          name: "Your Own World & Story",
          badge: "Custom",
          desc: "A world and a story designed around your space, your brand or your curriculum.",
          setupLabel: "one-time creation",
          setupNote: "Includes building your world and story, plus your first month.",
          thenLabel: "then",
          features: [
            "1 custom world built for you",
            "1 custom narrated story (Arabic & English)",
            "Your logo, colors and characters",
            "Private to your nursery, school or venue",
            "Story Mode, phone upload, up to 30 drawings",
            "Monthly or yearly — cancel anytime"
          ],
          cta: "Plan My World"
        },
        {
          name: "Your Creative Team",
          badge: "For groups & chains",
          fromLabel: "From",
          desc: "Like hiring an employee — except you get a whole team of designers, story writers and developers dedicated to your company.",
          quota: "{worlds} custom worlds + {stories} custom stories every month",
          features: [
            "Dedicated designers, writers and developers",
            "New custom worlds and stories every month",
            "Seasonal content: Ramadan, Eid, national days, back to school",
            "Branded for every branch",
            "Monthly planning session",
            "Priority support"
          ],
          cta: "Talk to Us"
        }
      ]
    },

    gallery: {
      eyebrow: "Gallery",
      title: "Moments from the Magic",
      subtitle: "A peek at the wonder Doodle World brings to children's spaces."
    },

    faq: {
      eyebrow: "FAQ",
      title: "Frequently Asked Questions",
      items: [
        { q: "How does it work?", a: "Children draw on paper. A teacher, staff member or parent scans the QR code on the screen and photographs the drawing. Within seconds it appears as a living character in the world — and one tap turns everyone's drawings into a narrated story." },
        { q: "What equipment do we need?", a: "A computer with Chrome or Edge connected to a TV, large screen or projector, an internet connection, and any smartphone to photograph the drawings. Speakers make story time even better." },
        { q: "Do children need their own phones?", a: "No. One phone held by a teacher or staff member is enough. At play venues, parents can also scan the code themselves." },
        { q: "Is it safe for children?", a: "Yes. Only the drawing is photographed — never the child. The picture travels to your screen, is saved only on your own computer and is deleted from our relay straight away. First names are optional." },
        { q: "How does Story Mode work?", a: "When the group is ready, press “Start the story”. Every drawing in the world gets a part automatically, the narrator introduces each child by name, and a 2–3 minute animated story plays in its own special world." },
        { q: "Which languages are supported?", a: "Arabic and English — the screens, the narrator's voice and the subtitles." },
        { q: "How many children can take part?", a: "Up to 30 drawings live in a world at once, and all of them can star in the same story. When the world is full, the oldest drawing makes room for the newest." },
        { q: "Can you build a world and story for us?", a: "Yes. With “Your Own World & Story” we design a world and a story around your space, brand or curriculum. With “Your Creative Team” you get new custom worlds and stories every month." },
        { q: "Can we cancel our subscription?", a: "Yes. Monthly and yearly subscriptions can be cancelled at any time — just let us know." }
      ]
    },

    contact: {
      eyebrow: "Contact & Demo",
      title: "Book a Demo or Get a Quote",
      subtitle: "Tell us about your nursery, school or play venue and we'll show you the magic — online or on-site.",
      panelTitle: "Let's Bring Story Time to Your Children",
      panelText: "Share a few details — how many children, your space and the plan you're interested in — and we'll prepare a live demo.",
      emailLabel: "Email",
      whatsappLabel: "WhatsApp",
      phoneLabel: "Phone",
      addressLabel: "Location",
      websiteLabel: "Website",
      ctaMail: "Write Us an Email",
      ctaWhatsApp: "Chat on WhatsApp",
      replyNote: "We reply within one business day."
    },

    footer: {
      brandLine: "Doodle World — by Vortigate",
      tagline: "Children's drawings that come alive and star in their own stories — in nurseries, schools and play venues.",
      rights: "© {year} Vortigate. All rights reserved."
    }
  },

  /* ------------------------------------------------- ARABIC -- */
  ar: {
    meta: {
      title: "Doodle World — رسومات الأطفال أبطال قصصهم",
      description: "Doodle World من Vortigate يحوّل رسومات الأطفال إلى شخصيات حية في عوالم ثلاثية الأبعاد، ثم إلى أبطال قصة مروية يسمع فيها كل طفل اسمه. مصمم للحضانات والمدارس وأماكن لعب الأطفال."
    },

    a11y: {
      skip: "انتقل إلى المحتوى الرئيسي",
      nav: "القائمة الرئيسية",
      langSwitch: "التبديل إلى اللغة الإنجليزية",
      menu: "فتح القائمة"
    },

    nav: {
      brandTitle: "Doodle World",
      brandBy: "من Vortigate",
      how: "كيف يعمل",
      story: "وقت القصة",
      audiences: "لمن صُمّم",
      occasions: "المناسبات",
      worlds: "العوالم",
      pricing: "الأسعار",
      faq: "الأسئلة الشائعة",
      cta: "اطلبوا عرضًا تجريبيًا",
      launchDemo: "جرّب العرض",
      langLabel: "English"
    },

    hero: {
      badge: "للحضانات والمدارس وأماكن لعب الأطفال",
      title: "كل رسمة تصبح بطلة في قصتها.",
      subtitle: "يرسم الأطفال على الورق، تُصوَّر الرسمة بالهاتف، فتظهر حيّة داخل عالم ساحر ثلاثي الأبعاد. وبضغطة زر واحدة تصبح المجموعة كلها أبطال قصة يرويها راوٍ — ويسمع كل طفل اسمه.",
      ctaLaunch: "جرّب العرض",
      ctaPrimary: "شاهد الأسعار",
      ctaSecondary: "اطلبوا عرضًا تجريبيًا",
      caption: "من رسمة بالألوان إلى بطل قصة — خلال دقائق.",
      ribbon: "ارسم · العب · احكِ"
    },

    how: {
      eyebrow: "كيف يعمل",
      title: "من الورقة إلى القصة في أربع خطوات بسيطة",
      subtitle: "لا تطبيق للتثبيت ولا تشغيل معقّد — شاشة، وهاتف، وخيال الأطفال.",
      steps: [
        { title: "ارسم", text: "تبدأ كل مغامرة بالألوان والورق. يرسم الأطفال ما يحبون — قطة، صاروخًا، أو وحشًا لطيفًا." },
        { title: "صوّر", text: "تمسح المعلمة أو أحد الموظفين أو الأهل رمز QR الظاهر على الشاشة وتصوّر الرسمة، وتُزال الخلفية تلقائيًا." },
        { title: "تنبض بالحياة", text: "بعد ثوانٍ تقفز الرسمة إلى العالم على الشاشة الكبيرة — تمشي أو تقفز أو تطير أو تسبح، كما اختار الطفل." },
        { title: "وقت القصة", text: "ضغطة واحدة تبدأ قصة مروية أبطالها كل الرسومات في العالم، مع موسيقى وحركة واسم كل طفل." }
      ]
    },

    story: {
      eyebrow: "جديد · وضع القصة",
      title: "ضغطة واحدة — والأطفال هم الأبطال",
      subtitle: "يحوّل وضع القصة كل ما رسمته المجموعة إلى قصة متحركة قصيرة يرويها راوٍ بالعربية أو الإنجليزية.",
      points: [
        { title: "لكل طفل دور", text: "سواء شارك 5 أطفال أو 30، توزّع القصة الأدوار على كل الرسومات تلقائيًا — أبطال رئيسيون وأصدقاء وفرق كاملة." },
        { title: "كل طفل يسمع اسمه", text: "يعرّف الراوي كل بطل باسمه، وتضيء الأسماء على الشاشة. فخر خالص." },
        { title: "عالم خاص لكل قصة", text: "تجري كل قصة في مكانها الخاص — وادٍ تحت النجوم، شعاب مرجانية، رحلة إلى القمر — مع موسيقى ومؤثرات." },
        { title: "لحظات تفاعلية", text: "يدعو الراوي الحضور إلى العدّ والتصفيق والضحك معًا، فتشارك المجموعة كلها." }
      ],
      mock: {
        role: "في دور البطل…",
        name: "سارة!",
        subtitle: "فارتفعت النجمة عاليًا… وأضاءت السماء من جديد!",
        credits: "النهاية · بطولة"
      },
      note: "تستغرق القصة 2–3 دقائق، فتناسب وقت الحلقة الصباحية أو استراحة الصف أو عرضًا كل ساعة."
    },

    audiences: {
      eyebrow: "لمن صُمّم",
      title: "صُمّم للأماكن التي يتعلم فيها الأطفال ويلعبون",
      subtitle: "يندمج Doodle World في إيقاع يومكم — من الحلقة الصباحية إلى حفلات أعياد الميلاد.",
      items: [
        {
          title: "الحضانات ورياض الأطفال",
          text: "طقس سحري لوقت الحلقة يبني الثقة واللغة.",
          bullets: ["وقت قصة أبطاله الصف كله", "يسمع الأطفال أسماءهم ويشعرون بالفخر", "رواية بالعربية والإنجليزية", "لحظة جميلة تُعرض في فعاليات الأهالي"]
        },
        {
          title: "المدارس",
          text: "يجمع الفن واللغة والعمل الجماعي في تجربة واحدة مشتركة.",
          bullets: ["حصص فن ولغة تنتهي بقصة", "فرق يشجّع بعضها بعضًا", "الأيام المفتوحة وأسابيع القراءة والفعاليات", "عالم وقصة بموضوع منهجكم"]
        },
        {
          title: "أماكن اللعب و Play Venues",
          text: "معلم جذب مميز يُبقي الأطفال منشغلين ويعيد العائلات مرة بعد مرة.",
          bullets: ["عروض قصص على الشاشة الكبيرة كل ساعة", "حفلات أعياد ميلاد يكون الضيوف أبطالها", "الأهل يرتاحون بينما يبدع الأطفال", "عوالم وقصص جديدة تعيد العائلات"]
        }
      ],
    },

    sectors: {
      eyebrow: "يناسب أيضًا",
      title: "عامل جذب للعائلات في أماكن كثيرة أخرى",
      subtitle: "أينما ينتظر الأطفال أو يجتمعون أو يحتفلون، يحوّل Doodle World ذلك الوقت إلى تجربة لا تُنسى.",
      items: [
        { title: "المقاهي", text: "ركن رسم يُبقي الأطفال منشغلين بسعادة بينما يستمتع الأهل بقهوتهم — وسبب لتبقى العائلات أطول وتعود مجددًا." },
        { title: "المطاعم", text: "يرسم الأطفال أثناء انتظار الطعام ويشاهدون رسوماتهم تلعب على الشاشة. طاولات أهدأ وعائلات أسعد." },
        { title: "المراكز التجارية ومراكز العائلات", text: "منطقة نشاط تجذب الزوار، مع عروض قصص كل ساعة تستقطب العائلات وتُبقيها في المكان لوقت أطول." },
        { title: "الفنادق والمنتجعات", text: "لحظة مميزة في نادي الأطفال، بقصص أبطالها الضيوف الصغار وعالم بطابع فندقكم الخاص." },
        { title: "المتاحف", text: "يرسم الأطفال ما شاهدوه في المعرض ويرونه ينبض بالحياة في عالم بنفس الموضوع — تعلّم يبقى في الذاكرة." },
        { title: "المكتبات ومراكز التعلّم", text: "جلسات قراءة تنتهي بقصة أبطالها الأطفال، فتعزز حب الكتب والحكايات." },
        { title: "الفعاليات والمعارض", text: "اشتراك اليوم الواحد يحوّل المهرجانات وحفلات الإطلاق والأيام العائلية إلى عرض تفاعلي بهوية علامتكم." }
      ]
    },

    occasions: {
      eyebrow: "المناسبات والمواسم",
      title: "مصمَّم لكل مناسبة",
      subtitle: "حوّلوا الأيام المميزة إلى قصة لا ينساها الأطفال — بعالم وقصة يناسبان المناسبة.",
      items: [
        { title: "أعياد الميلاد", text: "صاحب عيد الميلاد هو بطل القصة، وكل الضيوف يشاركونه الأدوار. لحظة يصوّرها الأهل ويشاركونها." },
        { title: "الكريسماس ورأس السنة", text: "عالم شتوي مثلج وقصة احتفالية ينقذ فيها الأطفال الاحتفال معًا." },
        { title: "رمضان والعيد", text: "فوانيس وهلال وقصة احتفالية عن العطاء والمشاركة — بالعربية والإنجليزية." },
        { title: "الأعياد الوطنية", text: "ألوان وطنكم وأعلامه تملأ العالم، والأطفال أبطال قصة مليئة بالفخر والفرح." },
        { title: "التخرّج ونهاية العام", text: "قصة وداع أبطالها الصف كله — ختام مثالي لحفل التخرّج أو عرض الأهالي." },
        { title: "العطلات والمخيّمات الصيفية", text: "استقبال العودة إلى المدارس، والمخيّمات الصيفية، ونوادي العطلات: قصة مشتركة تُشعر كل طفل بأنه جزء من المجموعة." }
      ],
      note: "مناسبة واحدة؟ احجزوا اشتراك اليوم الواحد. تقويم سنوي من المناسبات؟ اسألونا عن عالم وقصة مخصصين — أو فريقكم الإبداعي."
    },

    benefits: {
      eyebrow: "لماذا ينجح",
      title: "أكثر من وقت أمام الشاشة — إنه وقت إبداع",
      subtitle: "الأطفال لا يشاهدون فقط: هم من يصنعون الشخصيات، ويؤدّون البطولة، ويتشاركون اللحظة.",
      items: [
        { title: "الإبداع والخيال", text: "كل قصة تبدأ بشيء تخيّله طفل ورسمه بيديه." },
        { title: "الثقة والانتماء", text: "رؤية الرسمة على الشاشة الكبيرة وسماع الاسم يجعلان كل طفل يشعر بأنه مرئي ومهم." },
        { title: "رواية بلغتين", text: "رواية وترجمة نصية بالعربية أو الإنجليزية — مثالية للصفوف ثنائية اللغة." },
        { title: "العمل الجماعي", text: "في المجموعات الكبيرة يُقسَّم الأطفال إلى فرق تناديها القصة بأسمائها." },
        { title: "آمن وخاص", text: "لا كاميرا موجّهة إلى الأطفال — تُصوَّر الرسومات فقط. تبقى الرسومات على شاشتكم ولا تُنشر أبدًا." },
        { title: "سهل لفريقكم", text: "يعمل في المتصفح على حاسوبكم وشاشتكم أو جهاز العرض. الهواتف تمسح رمز QR فقط — دون أي تطبيق." },
        { title: "دائمًا شيء جديد", text: "نضيف عوالم وقصصًا جديدة باستمرار، فتبدو كل زيارة مختلفة." }
      ]
    },

    worlds: {
      eyebrow: "العوالم",
      title: "عوالم ساحرة، لكل منها قصته",
      subtitle: "عوالم جاهزة مع مغامرات قصصية تتزايد باستمرار — ويمكننا بناء عالم خاص بكم.",
      items: [
        { title: "الحديقة السحرية", text: "أزهار وفراشات وحشرات لطيفة. القصة: النجمة الضائعة — على الأصدقاء أن يُضحكوا الجميع لتعود نجمة سقطت إلى السماء." },
        { title: "مغامرة تحت الماء", text: "شعاب مرجانية وفقاعات. القصة: كنز الشعاب — خريطة في زجاجة، ومشاكس ظريف، وفريق يدفع الصخرة الكبيرة." },
        { title: "الفضاء الخارجي", text: "كواكب وصواريخ. القصة: رحلة إلى القمر — يعدّ الأطفال تنازليًا للانطلاق ويرفعون علمًا عليه أسماؤهم جميعًا." }
      ]
    },

    pricing: {
      eyebrow: "الأسعار",
      title: "خطط بسيطة تناسب كل مكان",
      subtitle: "ابدأوا بعوالمنا الجاهزة، أو احصلوا على عالم وقصة مصممين لكم خصيصًا، أو فريق إبداعي كامل في خدمتكم.",
      periods: { day: "يوم", month: "شهري", year: "سنوي" },
      per: { day: "/ يوم", month: "/ شهريًا", year: "/ سنويًا" },
      plans: [
        {
          name: "العوالم الجاهزة",
          badge: "الأكثر طلبًا",
          desc: "كل عوالمنا ومغامراتنا القصصية، وتزداد باستمرار.",
          notes: { day: "مثالي للفعاليات وأعياد الميلاد والأيام المفتوحة.", month: "يمكن الإلغاء في أي وقت.", year: "القيمة الأفضل — نحو شهرين مجانًا." },
          features: [
            "كل العوالم والقصص الجاهزة",
            "عوالم وقصص جديدة تُضاف باستمرار",
            "وضع القصة برواية عربية وإنجليزية",
            "حتى 30 رسمة حية في كل عالم",
            "رفع الرسومات من أي هاتف عبر رمز QR",
            "إرشاد في الإعداد ودعم فني"
          ],
          cta: "ابدأ الآن"
        },
        {
          name: "عالمك وقصتك الخاصة",
          badge: "مخصص",
          desc: "عالم وقصة مصممان حول مكانكم أو علامتكم التجارية أو منهجكم.",
          setupLabel: "تكلفة إنشاء لمرة واحدة",
          setupNote: "تشمل بناء عالمكم وقصتكم، واشتراك الشهر الأول.",
          thenLabel: "ثم",
          features: [
            "عالم واحد مخصص مبني لكم",
            "قصة واحدة مخصصة مروية (عربي وإنجليزي)",
            "شعاركم وألوانكم وشخصياتكم",
            "خاص بحضانتكم أو مدرستكم أو مكانكم",
            "وضع القصة، الرفع بالهاتف، حتى 30 رسمة",
            "شهريًا أو سنويًا — والإلغاء متى شئتم"
          ],
          cta: "خطّط لعالمي"
        },
        {
          name: "فريقك الإبداعي",
          badge: "للمجموعات والفروع",
          fromLabel: "يبدأ من",
          desc: "كأنه موظف لديكم — لكنه فريق كامل من المصممين وكتّاب القصص والمطورين مخصّص لشركتكم.",
          quota: "{worlds} عوالم مخصصة + {stories} قصص مخصصة كل شهر",
          features: [
            "مصممون وكتّاب ومطورون مخصّصون لكم",
            "عوالم وقصص مخصصة جديدة كل شهر",
            "محتوى موسمي: رمضان، العيد، الأعياد الوطنية، العودة إلى المدارس",
            "بهوية كل فرع من فروعكم",
            "جلسة تخطيط شهرية",
            "دعم بأولوية"
          ],
          cta: "تحدثوا معنا"
        }
      ]
    },

    gallery: {
      eyebrow: "المعرض",
      title: "لحظات من السحر",
      subtitle: "لمحة عن الدهشة التي يضيفها Doodle World إلى أماكن الأطفال."
    },

    faq: {
      eyebrow: "الأسئلة الشائعة",
      title: "أسئلة يتكرر طرحها",
      items: [
        { q: "كيف تعمل التجربة؟", a: "يرسم الأطفال على الورق، ثم تمسح المعلمة أو أحد الموظفين أو الأهل رمز QR على الشاشة وتصوّر الرسمة. خلال ثوانٍ تظهر كشخصية حية في العالم — وضغطة واحدة تحوّل رسومات الجميع إلى قصة مروية." },
        { q: "ما الأجهزة المطلوبة؟", a: "حاسوب بمتصفح Chrome أو Edge موصول بتلفاز أو شاشة كبيرة أو جهاز عرض، واتصال بالإنترنت، وأي هاتف ذكي لتصوير الرسومات. والسمّاعات تجعل وقت القصة أجمل." },
        { q: "هل يحتاج الأطفال إلى هواتف؟", a: "لا. يكفي هاتف واحد مع المعلمة أو أحد الموظفين. وفي أماكن اللعب يمكن للأهل مسح الرمز بأنفسهم." },
        { q: "هل التجربة آمنة للأطفال؟", a: "نعم. تُصوَّر الرسمة فقط — وليس الطفل أبدًا. تنتقل الصورة إلى شاشتكم، وتُحفظ على حاسوبكم فقط، وتُحذف من خادم النقل فورًا. والاسم الأول اختياري." },
        { q: "كيف يعمل وضع القصة؟", a: "عندما تكون المجموعة جاهزة اضغطوا «ابدأ القصة». تأخذ كل رسمة في العالم دورًا تلقائيًا، ويعرّف الراوي كل طفل باسمه، وتُعرض قصة متحركة مدتها 2–3 دقائق في عالمها الخاص." },
        { q: "ما اللغات المدعومة؟", a: "العربية والإنجليزية — في الشاشات وصوت الراوي والترجمة النصية." },
        { q: "كم طفلًا يمكنه المشاركة؟", a: "حتى 30 رسمة حية في العالم في الوقت نفسه، ويمكن أن تكون جميعها أبطال القصة نفسها. وعندما يمتلئ العالم تفسح أقدم رسمة المكان للأحدث." },
        { q: "هل يمكنكم بناء عالم وقصة لنا؟", a: "نعم. مع خطة «عالمك وقصتك الخاصة» نصمم عالمًا وقصة حول مكانكم أو علامتكم أو منهجكم. ومع «فريقك الإبداعي» تحصلون على عوالم وقصص مخصصة جديدة كل شهر." },
        { q: "هل يمكننا إلغاء الاشتراك؟", a: "نعم. يمكن إلغاء الاشتراك الشهري أو السنوي في أي وقت — فقط أخبرونا." }
      ]
    },

    contact: {
      eyebrow: "تواصل وعرض تجريبي",
      title: "احجزوا عرضًا تجريبيًا أو اطلبوا عرض سعر",
      subtitle: "أخبرونا عن حضانتكم أو مدرستكم أو مكان اللعب، وسنريكم السحر — عن بُعد أو في مقرّكم.",
      panelTitle: "لنُحضر وقت القصة إلى أطفالكم",
      panelText: "شاركونا بعض التفاصيل — عدد الأطفال، ومساحتكم، والخطة التي تهمّكم — وسنجهز لكم عرضًا حيًا.",
      emailLabel: "البريد الإلكتروني",
      whatsappLabel: "واتساب",
      phoneLabel: "الهاتف",
      addressLabel: "الموقع",
      websiteLabel: "الموقع الإلكتروني",
      ctaMail: "راسلونا عبر البريد",
      ctaWhatsApp: "تحدثوا معنا عبر واتساب",
      replyNote: "نردّ عليكم خلال يوم عمل واحد."
    },

    footer: {
      brandLine: "Doodle World — من Vortigate",
      tagline: "رسومات أطفال تنبض بالحياة وتصبح أبطال قصصها — في الحضانات والمدارس وأماكن اللعب.",
      rights: "© {year} Vortigate. جميع الحقوق محفوظة."
    }
  }
};

/* Built-in fallback contact details — used only if config/contact.config.json
   cannot be fetched (e.g. when the page is opened directly from the file system). */
window.DW_CONTACT_FALLBACK = {
  email: "hello@vortigate.example",
  phone: "+962 7 0000 0000",
  whatsapp: "962700000000",
  website: "https://vortigate.com",
  address: { en: "Amman, Jordan", ar: "عمّان، الأردن" }
};
