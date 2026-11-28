const source = (title, location, url, reading = null) => ({ title, location, url, translator: null, reading });
export const references = {
  valmiki: source("Valmiki Ramayana", "Ayodhya Kanda, chapter 18, English prose edition", "https://sanskritdocuments.org/sites/valmikiramayan/ayodhya/sarga18/ayodhya_18_prose.htm"),
  valmiki19: source("Valmiki Ramayana", "Ayodhya Kanda, chapter 19, English prose edition", "https://sanskritdocuments.org/sites/valmikiramayan/ayodhya/sarga19/ayodhya_19_prose.htm"),
  manas: source("Ramcharitmanas", "Bala Kanda, praise of the Name around dohas 19–28", "https://sanskritdocuments.org/doc_z_otherlang_hindi/manas1_i.html"),
  sahasranama: source("Vishnu Sahasranama", "Concluding verses, Shiva’s reply to Parvati", "https://sanskritdocuments.org/languagescripts/vishnusahasranama/vsahasranew_IAST.html"),
  adhyatma: source("Adhyatma Ramayana", "Bala Kanda, Rama Hridayam, opening verses", "https://sanskritdocuments.org/doc_raama/adhyaatmaRamBal.html"),
  dasbodh: source("Dasbodh", "Dashak 4, Samas 3, especially verses 1–5 and 25", "https://brahmabhakti.com/granth/dasbodh/dasbodh-dashak-4/"),
  upadesa: source("Upadesa Saram", "Verses 4, 6, and 7", "https://sriramanamaharishi.com/upadesa-saram/upadesa-saram/"),
  quest: source("In Quest of God", "Swami Ramdas, chapter 1, Struggle and Initiation, pp. 11–12", "https://www.spiritual-teaching.org/ewExternalFiles/In_Quest_of_God-1.pdf#page=11", [
    "Ramdas describes taking up remembrance during a period of personal and financial strain. He began repeating the name in short intervals between responsibilities and even while walking in the street.",
    "His father later initiated him with the invocation “Sri Ram, Jai Ram, Jai Jai Ram.” Ramdas also recalls reading the Bhagavad Gita, the New Testament, and works about the Buddha and Gandhi. He describes these readings and the repetition of the Name as part of the same turn toward devotion.",
  ]),
  tyagaraja: source("Tyagaraja compositions", "Bhaja Ramam Satatam Manasa, opening refrain", "https://sanskritdocuments.org/doc_deities_misc/tyAgarAjakRRitayaH.html"),
  maharaji: source("Miracle of Love", "Ram Dass’s account of selfless loving service", "https://www.ramdass.org/neem-karoli-baba-maharaji-stories-lessons-wisdom/"),
  instructions: source("Twenty Important Spiritual Instructions", "Swami Sivananda, instruction 3, Japa, p. 38", "https://dlshq.org/download2/sivananda_dls.pdf#page=41", [
    "Sivananda describes japa as a daily practice and leaves the choice of mantra to the practitioner. His examples include Sri Ram, Sita Ram, and Sri Ram Jaya Ram Jaya Jaya Ram.",
    "He gives a range of daily repetition counts for his own practice instructions. He also offers examples from other religious traditions, encouraging readers to draw on a name or mantra meaningful within their faith.",
  ]),
  ajapa: source("Spiritual Lessons", "Swami Sivananda, chapter 24, Ajapa Japa", "https://www.dlshq.org/books/spiritual-lessons/"),
  guide: source("Rama Nama app guide", "Japa, timer and continuous practice", null),
};

const entry = (category, id, title, description, paragraphs, sources, subject = null) => ({
  id, title, category, description, paragraphs, sources, subject,
  author: "Rama Nama editorial",
  contentType: category === "learn" ? "Original guidance" : "Original reading note",
  rightsStatus: "Original English prose. Source editions are linked.",
  reviewStatus: "published",
  reviewDate: "2026-11-28",
  version: 1,
});

const learn = (id, title, description, paragraphs, sources = [references.guide]) => entry("learn", id, title, description, paragraphs, sources);

const lessons = [
  learn("what-is-rama-nama", "What is Rama Nama?", "The name of Rama as a practice of remembrance.", [
    "Rama Nama means the name of Rama. In devotional practice it can refer to an invocation as short as Sri Rama or a longer phrase repeated in japa. Repeating the words gives you a way to return your attention to Rama.",
    "Chanting is one way to remember. The Ramcharitmanas praises the Name in the opening book, while the Dasbodh places remembrance among its forms of devotion. Start with whichever invocation feels natural to repeat, then spend a moment with its meaning.",
  ], [references.manas, references.dasbodh]),
  learn("first-chant", "Your first chant", "A guide to your first session in Rama Nama.", [
    "Choose a mantra you can say comfortably. Let the words set the pace and breathe normally. You can repeat the mantra aloud or silently.",
    "In Counted practice, select Begin Japa and touch the mala after each complete repetition. The default is one round of 108. Change practice lets you choose a shorter round or hide the tally. Timed and Continuous practice are also available.",
    "When you finish, take a quiet moment before moving on. You can end a session whenever you wish.",
  ]),
  learn("meaning-of-the-primary-mantra", "Meaning of the primary mantra", "Read the words of Sri Rama Jaya Rama Jaya Jaya Rama.", [
    "Sri is an honorific placed before Rama’s name. Jaya expresses victory or praise. The whole invocation returns to Rama’s name several times, with repeated praise. Try saying the whole line once before finding a natural rhythm.",
    "This app uses a plain Roman spelling for readability. The Vishnu Sahasranama’s closing exchange is a related witness to praise of Rama’s name. It contains a different formula from the app’s primary chant.",
  ], [references.instructions, references.sahasranama]),
  learn("ways-to-practise-japa", "Audible, whispered, and mental japa", "Three ways to repeat the same mantra.", [
    "Audible japa lets you hear the words as you speak them. Whispered or soft japa lowers the voice. In mental japa, you repeat the phrase inwardly. A quiet room may suit any of the three. When others are nearby, inward repetition can be practical.",
    "In Upadesa Saram, Ramana Maharshi places mental repetition within a movement toward meditation. That is the emphasis of this text. Choose a mode that suits the setting and any guidance you already follow.",
  ], [references.upadesa]),
  learn("using-a-mala", "Using a mala", "Count one bead or tap per complete repetition.", [
    "If you use physical beads, move to the next bead after finishing the mantra. If you follow a tradition with a particular way of handling the beads, use the method you were taught.",
    "The digital mala works in the same counting rhythm. Complete the phrase, then tap once. Use Undo for a mistaken tap. Count-free practice keeps the tally out of sight if you prefer to attend to the words without seeing a number.",
  ]),
  learn("attention-and-devotion", "Attention and devotion", "Give the words time and room.", [
    "Try a few repetitions at a pace that allows you to hear or notice each word. Let the meaning of the invocation accompany the sound. A brief pause before beginning can help you remember why you chose to chant.",
    "A count records repetitions. If the number occupies more attention than the words, try a shorter round or switch to count-free practice. The count can serve as a place marker while your attention returns to Rama.",
  ]),
  learn("when-the-mind-wanders", "When the mind wanders", "Return gently to the next repetition.", [
    "You may notice that you have been planning, remembering a conversation, or thinking about the count. Begin the next repetition at a pace you can follow. There is no need to reconstruct the thoughts that took you away.",
    "If you lose your place within a phrase, return to its beginning. If you accidentally counted a tap, use Undo and continue. A session can end wherever you need to stop.",
  ]),
  learn("daily-remembrance", "Daily remembrance", "Make a place for chanting in an ordinary day.", [
    "Choose something you already do, such as opening the curtains or putting away the evening meal, as a reminder to repeat the name. A short practice can travel with a changing schedule more easily than an elaborate routine.",
    "The Dasbodh describes remembrance across different times and circumstances. In the app, Daily Practice offers optional prompts you can adapt. If a day passes without chanting, pick up the practice wherever it fits next.",
  ], [references.dasbodh]),
  learn("ajapa-japa", "Ajapa japa", "A term for remembrance that has become spontaneous.", [
    "Ajapa japa can refer to repetition experienced as continuing without deliberate effort. The term is used differently across traditions. Some accounts apply it to spontaneous remembrance after extended practice.",
    "A beginner can simply repeat the chosen name, notice when attention wanders, and return. If you want to explore a tradition’s specific use of ajapa, begin with its own teacher or text.",
  ], [references.ajapa]),
  learn("living-the-dharma", "Dharma in daily life", "Carry a question from the story into a decision.", [
    "In the Ayodhya Kanda, Rama hears that the expected coronation has become an exile. The episode places a family promise, public responsibility, and personal loss in the same scene. Read the exchange in its setting and consider what each person is being asked to bear.",
    "After chanting, choose a concrete action to consider. It might be keeping a promise, listening before judging, or doing a task that helps someone else. A journal entry can record the decision and what you learned from it.",
  ], [references.valmiki, references.valmiki19]),
  learn("introducing-children", "Introducing children to chanting", "Keep the invitation brief and voluntary.", [
    "Try one line together, or say the name in turn. A child who would rather listen can simply listen. If they ask about the name, tell a short story about Rama and leave room for questions.",
    "Let interest set the length. A family can choose a familiar moment for singing or remembrance and let children decide how they want to take part.",
  ]),
  learn("lifelong-practice", "Lifelong practice", "Adapt the form as your circumstances change.", [
    "Work, care, travel, and age can change when and how you practise. A shorter round or a few minutes of mental repetition may fit a season when a longer session is difficult.",
    "Return from time to time to the meaning of the words. Consider reading one passage connected with the Name or reflecting on a moment when remembrance helped you choose how to act. Keep any notes you want to revisit in your private journal.",
  ], [references.dasbodh, references.manas]),
];

const notes = [
  ["samarth-ramdas", "Samarth Ramdas", "Remembering the Name through changing circumstances.", references.dasbodh, "The Dasbodh places remembrance of the divine name among its forms of devotion. The section moves through daily times and opposing circumstances, including joy and distress.", "Read the section as an invitation to notice the times when remembrance comes easily and the times when it would require a deliberate return."],
  ["sant-tulsidas", "Sant Tulsidas", "Praise of the Name before the story unfolds.", references.manas, "Tulsidas pauses in the opening book to praise Rama’s name before proceeding with the narrative. The placement makes the praise part of how the reader enters the story.", "Read a few verses around the praise of the Name together. Notice how the poet connects remembering, speaking, and devotion."],
  ["sri-tyagaraja", "Sri Tyagaraja", "A refrain that addresses the mind.", references.tyagaraja, "In Bhaja Ramam Satatam Manasa, the refrain addresses the mind and calls it to worship Rama continually. The recurring words make the invitation part of the musical form.", "Begin with the refrain. Then notice how each stanza returns to the same address to the mind."],
  ["swami-ramdas", "Swami Ramdas", "A spiritual memoir about taking up the Name.", references.quest, "In the opening chapter of his spiritual memoir, Ramdas recounts turning toward Rama’s name while ordinary responsibilities continued. The account gives the events as he understood and experienced them.", "Read the chapter as a personal narrative. Notice when remembrance enters an otherwise ordinary day."],
  ["neem-karoli-baba", "Neem Karoli Baba", "Remembrance expressed through service.", references.maharaji, "In his recollection as a disciple, Ram Dass describes how Maharaji connected remembrance with service for householders. The disciple describes service as work done with love and an awareness of God.", "The source is a disciple’s recollection. Read it alongside the question of what attentive service might look like in a responsibility you already have."],
  ["ramana-maharshi", "Sri Ramana Maharshi", "From spoken repetition toward inward attention.", references.upadesa, "Verse 6 of Upadesa Saram distinguishes forms of recitation and gives particular weight to mental japa. The following verse turns to continuity of attention.", "Read verses 4–7 as a sequence. See how the text moves between worship, speech, and the activity of the mind."],
];

const readings = [
  ["valmiki-ramayana", "Valmiki Ramayana", "Rama learns what Kaikeyi has asked of Dasharatha.", references.valmiki, "Read the exchange across chapters 18 and 19 in the linked edition. Kaikeyi explains the promises she has claimed, and Rama responds to the demand that he go to the forest.", "Follow the shift from the anticipated coronation to the obligations raised by the promises. What gives the conversation its urgency?"],
  ["ramcharitmanas", "Ramcharitmanas", "The praise of Rama’s name in the Bala Kanda.", references.manas, "The opening book includes a sustained passage on the Name in the midst of its invocations. Read the verses around dohas 19–28 in sequence, allowing for differences in numbering across editions.", "Follow the poet’s images across several verses and ask what each image adds to the idea of remembrance."],
  ["vishnu-sahasranama", "Vishnu Sahasranama", "Rama’s name in the concluding exchange.", references.sahasranama, "After the main list of names, a closing exchange between Parvati and Shiva singles out Rama’s name and associates its recitation with the thousand names.", "Read the question and reply together. This closing formula provides context for short Rama invocations and is distinct from the app’s primary mantra."],
  ["adhyatma-ramayana", "Adhyatma Ramayana", "Rama Hridayam and the identity of Rama.", references.adhyatma, "The verses opening Rama Hridayam invoke Rama through the deeds of his earthly life and in language that places him beyond it. The passage offers a theological frame for the narrative.", "Read the opening two verses together and notice how they move from action and story to contemplation."],
  ["dasbodh", "Dasbodh", "Remembrance among the forms of devotion.", references.dasbodh, "The third section of the fourth Dashak turns to remembrance of the divine name. It names times of day, and then describes a practice that extends through changing circumstances.", "Read from the opening through the examples of changing circumstances. What changes when remembrance is associated with both ordinary and demanding moments?"],
  ["upadesa-saram", "Upadesa Saram", "Worship, recitation, and continuity of attention.", references.upadesa, "Verses 4, 6, and 7 give a short sequence for reading about japa. They link body, speech, and mind, and then consider inward repetition and sustained attention.", "Read the surrounding verses before applying the sequence to a specific practice. The source offers its own account of how devotional activity relates to meditation."],
  ["in-quest-of-god", "In Quest of God", "A spiritual memoir begins with remembrance amid daily concerns.", references.quest, "Chapter 1 describes the beginning of Ramdas’s practice and recounts the role of his father in his initiation. It is a memoir presented in the third person.", "Read the chapter for its details about where practice entered the author’s day and how he understood its place in his life."],
  ["tyagaraja-compositions", "Tyagaraja compositions", "Rama devotion in the form of a song.", references.tyagaraja, "Bhaja Ramam Satatam Manasa is a short entry point into Tyagaraja’s devotional compositions. Its opening refrain calls on the mind to worship Rama continually.", "Read the refrain alongside one stanza. Notice how the repeated refrain shapes the meaning of the stanza when sung."],
];

const headlines = {
  "samarth-ramdas": "Remembering the Name through joy and difficulty",
  "sant-tulsidas": "Praise of the Name before the story begins",
  "sri-tyagaraja": "A refrain that calls the mind back to Rama",
  "swami-ramdas": "Taking up the Name in ordinary life",
  "neem-karoli-baba": "Remembrance expressed through service",
  "ramana-maharshi": "From spoken repetition to inward attention",
  "valmiki-ramayana": "Rama hears Kaikeyi’s demand",
  "ramcharitmanas": "The praise of Rama’s name in the Bala Kanda",
  "vishnu-sahasranama": "Rama’s name in the concluding exchange",
  "adhyatma-ramayana": "The identity of Rama in Rama Hridayam",
  "dasbodh": "Remembrance among the forms of devotion",
  "upadesa-saram": "Worship, recitation, and sustained attention",
  "in-quest-of-god": "How Ramdas began his practice",
  "tyagaraja-compositions": "Rama devotion in the form of a song",
};

function collection(category, records) {
  return records.map(([id, title, description, reference, passage, reflection]) =>
    ({ ...entry(category, id, title, description, [passage, reflection], id === "valmiki-ramayana" ? [reference, references.valmiki19] : [reference], category === "wisdom" ? title : null), headline: headlines[id] }));
}

export const content = [...lessons, ...collection("wisdom", notes), ...collection("scriptures", readings)]
  .filter(({ reviewStatus }) => reviewStatus === "published");




