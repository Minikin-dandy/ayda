// تنظیمات قابل ویرایش سایت
// برای شخصی‌سازی، فقط این فایل را تغییر بده.

window.SITE_CONFIG = {
  names: {
    sender: "",
    receiver: "آیدا",
  },

  // عکس اصلی (placeholder؛ مسیر عکس واقعی رو اینجا بذار)
  hero: {
    badge: "یه صحفه ی کوچولو برای لبخند یه کوچولو",
    title: " خوش اومدی به دنیای خودت دختر خوشگله :)",
    subtitle:
      "  تازه اول آشنایی‌مونِه، ولی میخوام یکمی جدی ترش کنیم.",
    primaryCta: "بریم ببینیم چی داریم؟",
    secondaryCta: "یه پیام کوچولو",
    image:
      "snuggling kittens.jpg",
    imageAlt: "",
  },
intro: {
  label: "Episode 01",
  title: "داستان از یه جای عجیب شروع شد",
  quote: "میو",
  text: "اگه زندگی یه انیمه بود، احتمالاً این قسمت همون اپیزودیه که شخصیت اصلی هنوز نمی‌دونه قراره با چه آدم‌های جالبی آشنا بشه. چندتا اتفاق غیرمنتظره و کلی دیالوگ مسخره! فعلاً چیزی معلوم نیست، ولی امیدوارم فصل‌های بعدی جذاب‌تر بشن."
},

  loveLetter: {
    label: "یه نامه‌ی کوچولو",
    title: "برای تو، از تهِ دل",
    paragraphs: [
      "دختر قشنگم آیدایه نازنینم",
      "انیمه فن پرو مکس قشنگ ترین فرشته میدونی که از‌ وقتی دیدمت چشمام درخشید نتونستم دیگه یه لحظه از چشمام دورت کنم.",
      "واقعا از ته دلم قبولت دارم و نمی‌دونم چجوری حسمو بهت توضیح بدم بدون‌ من دوست دارم جلوت خودم باشم و مال خودم باشی✨"
    ],
    signature: "- لوسی  "
  },

  compliments: {
    label: "چرا دوست‌داشتنی‌ای؟",
    title: "چند تا چیز که تو رو خاص می‌کنه",
    items: [
      {
        icon: "✨",
        title: "شبیه فرشته هایی",
        text: "« چون فرشته ای »"
      },
      {
        icon: "💎",
        title: "خیلی خوشگلیییییی",
        text: "شبیه پونیو ای💕"
      },
      {
        icon: "👻",
        title: "انیمه فنییی",
        text: "پونی کوچولو کی بودی تو؟"
      },
      {
        icon: "👀",
        title: "",
        text: "You're Mine"
      }
    ]
  },

  timeline: {
    label: "قصه‌ی ما",
    title: "چندتا لحظه‌ی کوچیک، ولی مهم",
    items: [
      {
        date: "اولین سلام",
        title: "از همین‌جا شروع شد",
        text: "همون اولین گفت‌وگو که یه حس خوب و تازه با خودش آورد."
      },
      {
        date: "خنده‌های ریز",
        title: "وقتی همه‌چی راحت شد",
        text: "همون لحظه‌هایی که بدون برنامه، لبخند اومد رو لبمون."
      },
      {
        date: "حالا",
        title: "یه شروعِ خوش‌قلب",
        text: "نه عجله‌ای داریم نه قراری؛ فقط یه آشنایی قشنگ که دلم می‌خواد ادامه پیدا کنه."
      }
    ]
  },

  // تصویرهای گالری (placeholder؛ می‌تونی با عکس‌های خودتون جایگزین کنید)
  gallery: {
    label: "چندتا حس قشنگ",
    title: "گالریِ حالِ خوب",
    subtitle: "تصویرها رو می‌تونی با عکس‌های خودتون عوض کنی.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80",
        alt: "قلب‌های نورانی",
        caption: "یه حس گرم و قشنگ"
      },
      {
        src: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80",
        alt: "گل‌های رز",
        caption: "یه ذره لطافت"
      },
      {
        src: "https://images.unsplash.com/photo-1474552226712-ac0f0961a954?auto=format&fit=crop&w=900&q=80",
        alt: "لحظه‌ی عاشقانه",
        caption: "یه لبخند بی‌دلیل"
      },
      {
        src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=900&q=80",
        alt: "دو نفر در حال قدم زدن",
        caption: "یه مسیرِ دوست‌داشتنی"
      }
    ]
  },

  valentine: {
    label: "Love You",
    title: "یه سؤالِ کوچولوی بامزه...",
    question: "هرکاری میکنی روی نه نزن",
    yesText: "اره",
    noText: "نه...",
    yesReply: "دستوش",
    // هر بار کلیک روی «نه»، دکمه به اندازه‌ی noShrinkSteps مرحله کوچیک میشه تا noMinScale
    noShrinkSteps: 6,
    noMinScale: 0.32,
    maybeReplies: [
      "ای بچه بازه کوچولو",
      "قدرت دست منه "
      
    ],
    // به‌طور پیش‌فرض از کاراکتر انیمیشنی داخلی (خرس کوچولو با قلب) استفاده میشه.
    // اگه دوست داری گیف اصلی رو بذاری، useGifCharacter رو true کن.
    useGifCharacter: false,
    gif: "https://media.giphy.com/media/FTGah7Mx3ss04PcasF/giphy.gif",
    yesGif: "https://media.giphy.com/media/UMon0fuimoAN9ueUNP/giphy.gif"
  },

  surprise: {
    label: " یه چیز مهمم", 
    title: " بزن روش",
    boxText: "روی جعبه کلیک کن",
    revealTitle: "",
    message:
      "با ابجیت اشتی کن گناه داره",
    closeText: "بستن"
  },

  music: {
    // می‌تونی این مسیر رو با آدرس فایل موسیقی خودت (مثلاً assets/my-song.mp3) عوض کنی
    src: "mus.m4a",
    buttonLabel: "پخش موسیقی",
    playingLabel: "در حال پخش"
  },

  footer: {
    note: " • Liliom Blue",
    tiny: "لوسی"
  }
};
