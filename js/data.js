/**
 * ============================================================================
 * CENTRAL CUSTOMIZATION & PERSONALIZATION FILE (js/data.js)
 * ============================================================================
 * This is the ONLY file you need to edit to personalize the whole website.
 *
 * QUICK CHECKLIST
 *  1. Names, date and sender are set at the top of section 1.
 *  2. Put photos in assets/images/ using the filenames listed in README.md.
 *  3. The supplied birthday song is bundled in assets/audio/nuvole-bianche.mp3.
 *  4. Review every memory, reason and letter paragraph and make it your own.
 *  5. Optional: add a real detail in any `personalNote` field. Leave it ""
 *     to hide it. Nothing in this file is hidden or required to run the site.
 *
 * TOKENS (automatically replaced everywhere on the site)
 *   [FRIEND_NAME]   -> friendName
 *   [FULL_NAME]     -> fullName
 *   [BIRTHDAY_DATE] -> birthdayDate
 *   [SENDER_NAME]   -> senderName
 * ============================================================================
 */

window.SITE_DATA = {
  // --------------------------------------------------------------------------
  // 1. RECIPIENT & SENDER IDENTITY
  // --------------------------------------------------------------------------
  fullName: "Samiya Jannat Bristy",
  friendName: "Bristy",
  senderName: "Emroj",
  birthdayDate: "26th December",
  siteTitle: "Happy Birthday, [FRIEND_NAME] — A Little World Made for You",
  navBrand: "For [FRIEND_NAME]",

  // Set to true while you are preparing the site: photo fallback cards will show
  // the exact file path to add. Keep it false before sharing the link.
  showSetupHints: false,

  // --------------------------------------------------------------------------
  // 2. OPTIONAL COLOR OVERRIDES
  // Leave empty "" to keep the curated editorial palette for each page.
  // --------------------------------------------------------------------------
  themeOverrides: {
    accentPrimary: "",   // Example: "#b66d78"
    accentSecondary: "", // Example: "#c59b5f"
    accentDeep: ""       // Example: "#662e3d"
  },

  // --------------------------------------------------------------------------
  // 3. CONTINUOUS BACKGROUND BIRTHDAY MUSIC
  // The supplied track is bundled locally. Playback starts after a user action.
  // The single global audio element remains alive while SPA pages change.
  // --------------------------------------------------------------------------
  audio: {
    src: "assets/audio/nuvole-bianche.mp3",
    title: "Nuvole Bianche",
    defaultVolume: 0.40
  },

  // --------------------------------------------------------------------------
  // 3b. MOBILE MENU SUB-LABELS (shown under each chapter name in the phone menu)
  // --------------------------------------------------------------------------
  navSubtitles: {
    home: "Where the day begins",
    memories: "Moments worth keeping",
    reasons: "Why you are valued",
    wishes: "A personal birthday letter",
    surprise: "The grand finale"
  },

  // --------------------------------------------------------------------------
  // 4. CONTEXTUAL PAGE TRANSITION MESSAGES
  // --------------------------------------------------------------------------
  transitions: {
    home: "Returning to where your day begins...",
    memories: "Opening a page of moments worth keeping...",
    reasons: "A few quiet reminders of why you matter...",
    wishes: "Unfolding a letter written from the heart...",
    surprise: "Dimming the lights for the final chapter..."
  },

  // --------------------------------------------------------------------------
  // 5. HOME PAGE CONTENT
  // --------------------------------------------------------------------------
  home: {
    datePillPrefix: "Celebrating",
    headlinePrefix: "Happy Birthday, ",
    headlineAccent: "[FRIEND_NAME].",
    subHeadline: "A little corner of the internet, thoughtfully created just for [FULL_NAME].",
    greeting:
      "Before 26th December fills your day with countless notifications and birthday wishes, I wanted to create something a little different for you—a place where you can pause, take your time, and feel just how much you are valued and appreciated. Because some people deserve more than a passing birthday greeting, and you are certainly one of them.",
    ctaPrimary: "Begin Your Celebration",
    ctaSecondary: "Explore Memories",
    musicHint: "Tip: Pressing “Begin” also starts your birthday song softly in the background.",
    heroPhoto: "assets/images/friend-hero.jpg",
    heroPhotoAlt: "Bristy standing by the sea in soft evening light",
    heroCaption: "[FULL_NAME]",
    heroTag: "26th December",

    introEyebrow: "A Little Note Behind This Gift",
    introTitle: "Because Some Friendships Deserve More Than a Birthday Message",
    introParagraphs: [
      "A birthday message takes only a moment to send, and before long, it becomes just another notification buried in a conversation. But when someone holds a meaningful place in your life, a few ordinary words can hardly express all the appreciation and warmth you feel for them.",
      "That is why I wanted to create something you could return to, not just read once and forget. A little collection of memories, thoughtful words, heartfelt wishes, and a surprise waiting at the end. Every chapter has its own purpose, and every detail has been put together with care. I hope that as you explore this little world, you find a few moments that make you smile and remind you how much your friendship means to me."
    ],

    journeyEyebrow: "Inside Your Gift",
    journeyTitle: "Four Chapters Waiting to Be Opened",
    journeySubtitle:
      "Walk through them in order for the full experience, or jump straight into whichever chapter calls to you first.",
    journeyCards: [
      {
        num: "01",
        icon: "camera",
        title: "Memories",
        description:
          "A personal scrapbook for the photographs, little stories, and moments you choose to keep close.",
        route: "memories",
        cta: "Open Gallery"
      },
      {
        num: "02",
        icon: "sparkle",
        title: "Reasons",
        description:
          "Twelve interactive appreciation cards reflecting on the qualities that make your friendship so genuinely rare.",
        route: "reasons",
        cta: "Explore Reasons"
      },
      {
        num: "03",
        icon: "letter",
        title: "Wishes",
        description:
          "A personal birthday letter unfolding line by line, carrying sincere gratitude and warm wishes for the year ahead.",
        route: "wishes",
        cta: "Read the Letter"
      },
      {
        num: "04",
        icon: "cake",
        title: "Surprise",
        description:
          "Save this for the finale—an interactive countdown, celebration, and a birthday cake waiting for your wish.",
        route: "surprise",
        cta: "Open Surprise"
      }
    ],
    closingSentence:
      "You are someone whose presence makes a difference, whose friendship is genuinely valued, and whose place in my life is something I will always be grateful for."
  },

  // --------------------------------------------------------------------------
  // 6. MEMORIES PAGE CONTENT
  //
  // HOW TO ADD A NEW MEMORY:
  // Copy any `{ ... }` block inside `items`, paste it at the end, give it a
  // unique `id` (e.g. "mem-11"), update the text and image path, and save.
  //
  // FIELDS
  //   date          -> shown on the card (leave "" to hide it)
  //   personalNote  -> optional real detail shown in italics in the lightbox
  //
  // SUPPORTED `layout` VALUES:
  //   "feature"   -> Full-width showcase card (great for your favorite photo)
  //   "editorial" -> Classic magazine-style landscape card
  //   "polaroid"  -> Warm framed scrapbook polaroid card
  //   "tall"      -> Portrait-oriented vertical card
  // --------------------------------------------------------------------------
  memories: {
    eyebrow: "Memory Journal",
    title: "Moments Worth Keeping Forever",
    lead:
      "Some days pass without leaving a trace, while others quietly become the stories we return to with a smile. Select any photograph below to open the full memory.",
    closingSentence:
      "The best memories are rarely the grandest occasions—they are the ordinary moments that became unforgettable simply because you were part of them.",

    items: [
      {
    id: "mem-01",
    title: "Where It All Began",
    category: "Beginnings",
    date: "",
    image: "assets/images/memory-01.jpg",
    alt: "A group photograph from a university campus, representing the beginning of our shared university memories.",
    layout: "feature",
    shortDescription:
      "From a shy first meeting to a friendship I never expected to become this meaningful.",
    fullDescription:
      "It all began on 10 May 2026, during our very first orientation class at the University of Rajshahi. I still remember how shy I was. I barely spoke to you, and for quite a while, we hardly talked at all.\n\nThen, towards the end of June, you sent me your first message asking for the Math homework. Little did I know that such a simple message would become the beginning of a beautiful friendship.\n\nAnd look at us now! From attending classes together to sharing stories, having endless conversations, and spending time together, we have created so many little moments worth remembering.\n\nSometimes, the best friendships begin in the simplest ways. Ours will always be one of my favorite beginnings.",
    caption:
      "Who knew one little message could begin such a beautiful friendship?",
    personalNote:
      "Thank you for taking that first step. I am genuinely glad our paths crossed."
  },
  {
    id: "mem-02",
    title: "The Little Things We Share",
    category: "Little Moments",
    date: "",
    image: "assets/images/memory-02.jpg",
    alt: "Bristy standing in a leafy garden in a red outfit.",
    layout: "tall",
    shortDescription:
      "Random messages, shared reels, endless discussions, and little adventures that make our friendship special.",
    fullDescription:
      "Not every beautiful memory needs a special occasion. Sometimes, it is just a random message, a funny reel, an interesting topic, or a conversation that starts for absolutely no reason.\n\nFrom sharing information and discussing different things to having random adda sessions and going out together, these little moments have quietly become a big part of our friendship.\n\nNothing extraordinary happens every day, but somehow, talking to you makes ordinary days feel a little more special.",
    caption:
      "No special occasion needed. Talking to you is enough.",
    personalNote:
      "I hope we never run out of random things to talk about, share, and laugh over."
  },
  {
    id: "mem-03",
    title: "Conversations That Brought Us Closer",
    category: "Conversations",
    date: "",
    image: "assets/images/memory-03.jpg",
    alt: "Bristy on campus wearing her university identification lanyard.",
    layout: "tall",
    shortDescription:
      "From admission struggles to semester exams, we have shared more than just conversations.",
    fullDescription:
      "One thing I truly value about our friendship is how we have shared our journeys with each other.\n\nYou told me about your admission journey and how difficult those days were. I shared my own experiences too. Those conversations helped us understand each other a little better.\n\nAnd then came the semester exam nights! Sending you notes, explaining topics over phone calls, discussing studies, and helping each other whenever possible.\n\nThese might seem like ordinary student-life moments, but they mean a lot to me. Because friendship is not only about having fun; it is also about standing beside each other when things get challenging.",
    caption:
      "Different journeys, shared struggles, and a friendship that grew stronger.",
    personalNote:
      "I hope we keep supporting and encouraging each other, in studies and in every chapter of life."
  },
  {
    id: "mem-04",
    title: "The Paksey Trip We Laughed Through",
    category: "Adventures",
    date: "",
    image: "assets/images/memory-04.jpg",
    alt: "Bristy standing beside railway tracks during a journey.",
    layout: "tall",
    shortDescription:
      "An early morning journey, beautiful scenery, countless photographs, and your smile making the whole trip brighter.",
    fullDescription:
      "Our Paksey trip is definitely one of those days I will remember with a smile.\n\nA few of us went together, leaving early in the morning, even before the sun had properly risen. I came to pick you up from your mess, and then our little adventure began.\n\nWe travelled by train, and I still remember you sitting by the train door for quite a while, enjoying the fresh air and the beauty of nature.\n\nI also took so many pictures of you that day! Your cheerful personality and beautiful smile made the entire trip even more enjoyable.\n\nWe explored, laughed, took pictures, and spent such a wonderful day together.",
    caption:
      "A beautiful journey made even better by your endless smile.",
    personalNote:
      "I hope we have many more trips like this, with even more pictures and stories to remember."
  },
  {
    id: "mem-05",
    title: "An Ordinary Day Worth Remembering",
    category: "Everyday Moments",
    date: "",
    image: "assets/images/memory-05.jpg",
    alt: "Bristy photographed near a university building on campus.",
    layout: "tall",
    shortDescription:
      "A football final, a little shopping, a rickshaw ride, and a day that turned out better than expected.",
    fullDescription:
      "It started with the much-awaited RU vs CU final football match on campus. The match ended without a clear winner, so the excitement was not quite what we had hoped for.\n\nBut the day was far from over!\n\nWe went out together, had some tea (although you skipped yours!), did a little shopping around campus, and eventually headed towards Saheb Bazar by rickshaw.\n\nThe entire ride was filled with conversations and stories. You also bought a dress for our upcoming Paksey trip that day, and I remember how happy you were about it.\n\nNothing particularly extraordinary happened, yet the day felt so beautiful.",
    caption:
      "Sometimes, the simplest days become the sweetest memories.",
    personalNote:
      "I wish we could collect countless more ordinary days like this."
  },
  {
    id: "mem-06",
    title: "Your Smile and a Little Handmade Surprise",
    category: "Little Moments",
    date: "",
    image: "assets/images/memory-06.jpg",
    alt: "Bristy smiling outdoors in a pink outfit.",
    layout: "editorial",
    shortDescription:
      "Your contagious smile and a handmade flower gift created with a little extra love and effort.",
    fullDescription:
      "Bristy, one thing I genuinely love about you is your smile.\n\nYou are such a cheerful person. The way you laugh and talk makes people feel comfortable around you. Your happiness has a way of spreading to the people around you, and honestly, your smile is beautiful.\n\nI also remember making that little flower gift for you. Instead of simply buying a bouquet, I collected individual flowers from around the campus, choosing one from each of around 12–14 different varieties.\n\nThen I carefully arranged them on a piece of hard paper and turned them into something handmade.\n\nSeeing how happy you were when you received it made all that effort worthwhile.\n\nBecause sometimes, the value of a gift is not in how much it costs, but in how much thought goes into making it.",
    caption:
      "A handful of flowers, a little creativity, and a smile worth everything.",
    personalNote:
      "I hope you still remember that little handmade gift. Making it for you was just as special as seeing you receive it."
  },
  {
    id: "mem-07",
    title: "The Friend Who Helps Me Grow",
    category: "Gratitude",
    date: "",
    image: "assets/images/memory-07.jpg",
    alt: "Bristy walking along a leafy campus pathway.",
    layout: "tall",
    shortDescription:
      "Your honest guidance, encouragement, and little gestures have helped me become a better version of myself.",
    fullDescription:
      "You are one of those people who appreciate my good efforts but never hesitate to point out my mistakes either.\n\nYou guide me, encourage me to try new things, and motivate me whenever I need a little push.\n\nYou know how introverted I can be. You often remind me to interact with people more, build connections, and step outside my comfort zone. I may not always manage it perfectly, but your words genuinely encourage me to try.\n\nAnd there is something else I appreciate. Sometimes, when I feel bored or low, a random message from you or a reel you send unexpectedly makes my mood better.\n\nYou might not even realize how much these little gestures mean to me.",
    caption:
      "Some friends make life better. A few also help us grow.",
    personalNote:
      "Thank you for guiding me, correcting me, and encouraging me to become more confident. I truly appreciate it."
  },
  {
    id: "mem-08",
    title: "The Sugarcane Adventure",
    category: "Adventures",
    date: "",
    image: "assets/images/memory-08.jpg",
    alt: "Bristy sitting on a green campus lawn.",
    layout: "tall",
    shortDescription:
      "A long-awaited sugarcane plan that finally happened because you decided it was time!",
    fullDescription:
      "Remember how we kept saying, \"Let's go to campus and have some sugarcane together\"?\n\nWe talked about it so many times, but somehow, the plan never worked out. Eventually, I almost gave up on the idea.\n\nThen one day, while we were all sitting together on campus, you suddenly said, \"Come on, let's go have some sugarcane!\"\n\nAnd just like that, our long-awaited plan finally happened!\n\nWe all went together, walked around, shared stories, laughed, and enjoyed the little outing.\n\nIt was such a simple adventure, but what made it special was that something we had been talking about for so long finally became a real memory.",
    caption:
      "A little sugarcane, a lot of laughter, and one wish finally fulfilled.",
    personalNote:
      "I had almost stopped hoping that this plan would ever happen. Thanks for making it happen!"
  },
  {
    id: "mem-09",
    title: "A Birthday Surprise Before the Birthday",
    category: "Celebrations",
    date: "",
    image: "assets/images/memory-09.jpg",
    alt: "Bristy holding a bouquet during her early birthday celebration.",
    layout: "tall",
    shortDescription:
      "Twenty-three roses, a beautiful saree, photographs, delicious food, and one unforgettable day.",
    fullDescription:
      "After spending the entire day in classes, I returned to my room feeling completely exhausted. Then suddenly, your call came: \"Emroj, let's go out for a while!\"\n\nI cannot explain how happy I was to receive that call.\n\nYou arrived wearing such a beautiful saree, and honestly, you looked absolutely gorgeous.\n\nLater, I found out that you had gone out for an early birthday celebration. I already had so many plans for your birthday, but I was not going to miss the chance to make that day special.\n\nManaged to arrange 23 roses in three different varieties for you. Seeing those beautiful flowers in your hands made me genuinely happy.\n\nThen came our little photoshoot at Bati Ghor, secretly taking pictures, followed by lots of laughter outside. After that, you took me to Aurora-2 for a treat. The food was delicious, Dost!\n\nWe took pictures, recorded videos, shared stories, and enjoyed every little moment.\n\nThank you so much for inviting me. Without that unexpected call, I might never have experienced such a beautiful day.\n\nI do not know how perfectly I managed everything with so little preparation, but I genuinely tried to give you my best. I even wrote four handwritten letters for you in a hurry because I wanted to give you something personal.\n\nHandmade letters have always meant something special to me. Sometimes, they express feelings that ordinary conversations cannot.\n\nThat day will always hold a special place in my collection of memories.",
    caption:
      "Twenty-three roses, countless smiles, and a day I wish I could relive.",
    personalNote:
      "Thank you for that unexpected invitation, Bristy. You gave me a beautiful memory without even realizing how much it would mean to me."
  },
  {
    id: "mem-10",
    title: "A Friendship I Hope Lasts Forever",
    category: "Friendship",
    date: "",
    image: "assets/images/memory-10.jpg",
    alt: "Two friends sharing a photograph together indoors.",
    layout: "feature",
    shortDescription:
      "From being too shy to start a conversation to becoming one of the friends I talk to the most.",
    fullDescription:
      "In such a short time, you have become one of the very few friends I genuinely feel lucky to have.\n\nYou made me feel so comfortable that the person I once felt too shy to talk to has now become someone I probably talk to more than almost anyone else!\n\nMy university life has become filled with so many memories because of you. The endless adda, random conversations, little adventures, shared experiences, and everything in between have made this friendship truly special.\n\nOf course, we have had a few misunderstandings along the way. But perhaps those moments will teach us how to understand each other better and avoid making the same mistakes in the future.\n\nNo matter where life takes us or how busy our lives become, I sincerely hope this beautiful friendship remains.\n\nI want us to create many more memories together, so that when your next birthday comes around, we have even more stories to add to this little collection.\n\nAnd please, never lose that beautiful smile of yours.\n\nThank you so much for making me your friend. I have learned many things from you that I know will help me throughout life.\n\nThe memories we have created together are truly precious to me, and I hope there will always be more waiting ahead.",
    caption:
      "Different days, countless memories, one friendship I hope to keep forever.",
    personalNote:
      "Wherever life takes us, I hope we never become strangers. Here is to many more birthdays, adventures, conversations, and memories together."
  }
    ]
  },

  // --------------------------------------------------------------------------
  // 7. REASONS PAGE CONTENT (12 interactive appreciation cards)
  // Supported `icon` names:
  //   "heart", "sun", "smile", "feather", "sparkles", "shield",
  //   "users", "home", "star", "gift", "diamond", "flower"
  // `personalNote` is optional: a real example shown under the explanation.
  // --------------------------------------------------------------------------
  reasons: {
    eyebrow: "A Few Things Worth Celebrating",
    title: "Twelve Reasons You Are Special",
    lead: "Twelve personal notes about the little things I genuinely appreciate about you.",
    bannerPhoto: "assets/images/reasons-photo.jpg",
    bannerPhotoAlt: "A golden sunset over the sea, with a person standing in silhouette",
    bannerHeading: "It's the Little Things That Make You Special.",
    bannerText:
      "Each card holds a thought I wanted you to know. Select any card to read it, and take your time with each one.",
    closingSentence:
      "You never need to try to be extraordinary—simply being who you already are is more than enough.",

    items: [
      {
        id: "reason-01",
        icon: "heart",
        title: "Your Beautiful Existence",
        explanation: "Sometimes, I don't need a reason to appreciate you. Just having you as a part of my life makes things a little better. Your existence itself is something I'm genuinely grateful for."
      },
      {
        id: "reason-02",
        icon: "diamond",
        title: "The Way You Say My Name",
        explanation: "It's such a little thing, but I genuinely love hearing you call me \"Emroj.\" You may not realize how special that simple gesture feels to me. Some little things are meaningful simply because they come from you."
      },
      {
        id: "reason-03",
        icon: "smile",
        title: "Your Understanding Heart",
        explanation: "I know I make mistakes, but you try to understand my intentions instead of judging me. The way you make things feel normal again takes away my nervousness and makes me feel accepted. That understanding means more than you know."
      },
      {
        id: "reason-04",
        icon: "sun",
        title: "Your Beautiful Smile",
        explanation: "Your cheerful nature and the smile that stays on your face are among my favourite things about you. You have a beautiful way of talking that makes even ordinary conversations feel special. Never lose that happiness."
      },
      {
        id: "reason-05",
        icon: "gift",
        title: "Your Little Messages",
        explanation: "A random message or reel from you can turn my most boring day into a better one. Spending so much time alone can sometimes feel dull, but hearing from you brings a little happiness into those quiet moments. You make ordinary notifications feel special."
      },
      {
        id: "reason-06",
        icon: "shield",
        title: "Your Thoughtful Care",
        explanation: "Whether I'm sick or having a difficult day, you somehow find a way to make me feel better. Your little check-ins and comforting words may seem ordinary to you, but they mean so much to me. I truly appreciate having someone who cares."
      },
      {
        id: "reason-07",
        icon: "users",
        title: "Our Beautiful Understanding",
        explanation: "From our shared Science days to our journey in Commerce, we have so many little similarities. But what I value most is your understanding and caring nature. It's beautiful to have a friendship where we can understand each other so naturally."
      },
      {
        id: "reason-08",
        icon: "home",
        title: "Your Effortless Company",
        explanation: "I don't need a special occasion to enjoy your company. Even the simplest conversations become enjoyable because of your cheerful nature and beautiful way of talking. With you, ordinary moments rarely feel ordinary."
      },
      {
        id: "reason-09",
        icon: "star",
        title: "Your Self-Respect",
        explanation: "I genuinely admire how much you value yourself. You know your worth, protect your self-respect, and never forget to love yourself. It's a beautiful strength that makes you even more admirable."
      },
      {
        id: "reason-10",
        icon: "feather",
        title: "Your Honest Nature",
        explanation: "I love how directly and honestly you express yourself. You don't unnecessarily twist your words; you simply say what you mean. Along with your warm smile, that honesty makes talking to you feel so comfortable."
      },
      {
        id: "reason-11",
        icon: "sparkles",
        title: "Our Little Moments",
        explanation: "The random jokes, shared laughter, meaningful conversations, and the way you support me during difficult moments—these are the little things I cherish. It's all these moments together that make our friendship so meaningful."
      },
      {
        id: "reason-12",
        icon: "flower",
        title: "The Comfort of Being Myself",
        explanation: "I've always been shy and introverted, but with you, I no longer feel the need to hide behind my nervousness. I can simply be myself and speak freely. I sincerely hope we never lose this friendship, because some connections are too precious to take for granted."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 8. WISHES PAGE CONTENT (Heartfelt personal birthday letter)
  // Each string in `paragraphs` becomes one paragraph.
  // `personalNote` is optional: when filled, it appears as its own paragraph
  // just before the final line of the letter.
  // --------------------------------------------------------------------------
  wishes: {
    eyebrow: "A Personal Birthday Letter",
    title: "Words Written Just for Your Day",
    lead:
      "Take a quiet moment and let this unfold line by line—or switch the reading style or press Skip whenever you'd like to read it all at once.",
    keepsakePhoto: "assets/images/wishes-photo.jpg",
    keepsakePhotoAlt: "A square portrait of Bristy outdoors",
    letterMetaLabel: "Birthday Note for [FULL_NAME]",
    letterDateLabel: "[BIRTHDAY_DATE]",
    salutation: "Dear [FRIEND_NAME],",
    typingSpeedMs: 12, // Lower = faster, Higher = slower
    defaultHandwrittenMode: true, // Starts in the handwritten style (switchable to Classic Serif)
    personalNote: "", // Optional private line; leave "" to skip it

    // The full letter, written by Emroj. Each string is one paragraph.
    paragraphs: [
      "Happy Birthday! ❤️",
      "I hope today brings you the kind of happiness that stays with you long after the day is over. I hope you smile a little more, worry a little less, and feel just how special you are to the people around you.",
      "You know, I could have simply wished you a happy birthday like everyone else. But somehow, that did not feel enough. Because when I think about our friendship, I realise that some of the best parts are not necessarily the big occasions. They are the little moments that slowly became familiar and meaningful.",
      "Sometimes, I think about how naturally our friendship grew. From those ordinary university days and little conversations in class to the countless moments of adda, laughter, and sharing everyday stories. Even your familiar way of saying, \"Emroj, tor khata ta dis to,\" has become one of those little things that makes our university days feel more memorable. Perhaps these moments seem ordinary to you, but they have a special place in my collection of memories.",
      "I also remember our Paksey Tour, your excitement, your smile, the way you enjoyed exploring everything around you, and all those pictures we took. I remember how happy you were when I gave you that little handmade flower gift. And I remember that morning before our semester final when you called me because you were feeling tense and wanted me to come to campus. Maybe it was just a small moment for you, but it meant something to me. It made me realise that our friendship had become a place where we could naturally look for each other.",
      "There are many things I genuinely appreciate about you. Your kindness, your friendly nature, your ability to make people feel comfortable, and the way you try to stand by people when they need support. I also appreciate that you can be honest, share your thoughts, and sometimes point things out when I need to understand something better. You may not always realise it, but these little qualities make you a wonderful person to have in my life.",
      "As you step into another year, I wish you so much more than just success. I hope you find the courage to chase the dreams you sometimes keep to yourself, the confidence to believe in your own abilities, and the patience to keep going when things become difficult. May you meet people who understand you, opportunities that help you grow, and experiences that make you proud of the person you are becoming.",
      "And please, never be too hard on yourself. You do not have to figure everything out at once. There will be challenging days, unexpected changes, and moments when things do not go according to plan. I hope you always remember your own strength and find reasons to smile even during those times.",
      "One thing I want you to know is that I genuinely value having you as one of my closest friends. I am thankful for the memories we have already made, the trust we have built, and all the little moments that have made this friendship ours. I hope we continue creating more beautiful memories, sharing countless stories, supporting each other, and making even the most ordinary university days worth remembering.",
      "So, Bristy, keep smiling, keep being your wonderful self, and never stop becoming the person you want to be. You deserve happiness, peace, meaningful achievements, and countless beautiful surprises in the years ahead.",
      "Have the loveliest birthday and an even lovelier year. May this new chapter bring you more reasons to laugh, more dreams to fulfil, and more moments that you will look back on with a smile.",
      "Happy Birthday once again, Bristy. You truly deserve all the good things life has to offer. ❤️"
],

    closingParagraph: "",

    closingLine: "With genuine gratitude, warm wishes, and a friendship I truly value,",
    signatureName: "Emroj",
    sealInitial: "B",
    closingSentence:
      "No matter how many birthdays pass, I hope you always feel remembered, valued, and genuinely celebrated."
  },

  // --------------------------------------------------------------------------
  // 9. SURPRISE PAGE CONTENT (Grand finale celebration & interactive cake)
  // --------------------------------------------------------------------------
  surprise: {
    eyebrow: "The Grand Finale",
    title: "A Little Celebration Saved Just for You",
    lead: "No rush at all—follow each step below whenever you're ready to begin.",
    introPhoto: "assets/images/surprise-photo.jpg",
    introPhotoAlt: "Bristy holding a bouquet in a warmly lit indoor setting",

    // Stage 1: Anticipation
    stage1Title: "Are You Ready for Your Birthday Surprise?",
    stage1Text:
      "I saved one last moment for the end of your visit. Keep your sound on if you'd like, take a smile with you, and press the button below when you're ready.",
    stage1Button: "Begin the Surprise",

    // Stage 4: Celebration reveal
    stage4Eyebrow: "26th December Celebration",
    stage4Title: "Happy Birthday, [FRIEND_NAME]!",
    stage4Text:
      "Every birthday deserves a real moment to pause, make a sincere wish, and celebrate properly—even across a screen. Your birthday cake is waiting right behind this button.",
    stage4Button: "Bring Out the Cake",

    // Stage 5: Interactive cake & wish sequence
    stage5Eyebrow: "Make a Birthday Wish",
    stage5Title: "Close Your Eyes & Make a Wish, [FRIEND_NAME]",
    stage5WishPrompt: "Take a quiet second to wish for something wonderful this year...",
    cakeTopperName: "Bristy",
    cutButtonLabel: "Cut the Cake",
    cutDoneLabel: "Wish Made & Cake Cut",
    replayButtonLabel: "Replay Celebration",

    // Final emotional message (revealed after cutting the cake)
    finalHeading: "May Every Good Wish You Made Come True",
    finalMessage:
      "This entire little website was put together with time, thought, and genuine appreciation for you, [FULL_NAME]. Thank you for walking through every page of it—I hope it brought a real smile to your face today. Whenever you want to revisit it, this space will always be here to remind you how much your friendship means.",
    finalSign: "Happy Birthday once again — [SENDER_NAME]",
    closingSentence:
      "May the year ahead bring you as much warmth, kindness, and light as your friendship brings into the world."
  }
};
