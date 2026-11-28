import { content } from "./content.js";

export const artwork = {
  "rama-hero": "Sri Rama holding a bow in a peaceful setting",
  "hanuman-hero": "Hanuman seated in prayer",
  "library-hero": "Rama, Sita, Lakshmana and Hanuman",
  "rama-hanuman": "Hanuman offering reverence to Sri Rama",
  "japa-mala": "Tulsi prayer beads on a cream cloth",
  scripture: "Traditional palm-leaf manuscript",
  dharma: "Rama meeting Bharata in the forest",
  "kanda-bala": "Vishvamitra speaking with Dasharatha in the royal court",
  "kanda-ayodhya": "Rama listening to Kaikeyi",
  "kanda-aranya": "Sita in a woodland clearing",
  "kanda-kishkindha": "Hanuman greeting Rama and Lakshmana",
  "kanda-sundara": "Hanuman presenting Rama’s ring to Sita",
  "kanda-yuddha": "Rama and Sita at the coronation in Ayodhya",
  "kanda-uttara": "Sita beside a forest hermitage",
};

export const kandas = [
  ["bala", "Bala Kanda", "Early life", "Vishvamitra asks Dasharatha to let Rama accompany him. Read the exchange to see how the sage’s request changes Rama’s life.", "19", "baala/sarga19/balaroman19.htm"],
  ["ayodhya", "Ayodhya Kanda", "Exile and duty", "Kaikeyi tells Rama about the promises she has claimed from Dasharatha. Consider how Rama responds as his expected coronation gives way to exile.", "18", "ayodhya/sarga18/ayodhya_18_prose.htm"],
  ["aranya", "Aranya Kanda", "Forest life and separation", "Ravana carries Sita away. Follow Sita’s words and actions, as well as the wider consequences of the abduction.", "49", "aranya/sarga49/aranyaroman49.htm"],
  ["kishkindha", "Kishkindha Kanda", "Friendship and search", "Hanuman approaches Rama and Lakshmana on Sugriva’s behalf. Notice the care with which strangers begin to speak to one another.", "3", "kish/sarga3/kishkindharoman3.htm"],
  ["sundara", "Sundara Kanda", "Hanuman’s journey", "Hanuman finds Sita and gives her Rama’s ring. Consider what she needs in order to trust the messenger.", "36", "sundara/sarga36/sundararoman36.htm"],
  ["yuddha", "Yuddha Kanda", "Conflict and return", "The coronation marks Rama’s return to Ayodhya. Read the passage alongside the opening of Ayodhya Kanda.", "128", "https://sa.wikisource.org/wiki/" + encodeURIComponent("रामायणम्/युद्धकाण्डम्/सर्गः_१२८")],
  ["uttara", "Uttara Kanda", "Later events and Dharma", "The later book includes the account of Sita’s second exile. Read it with attention to Sita’s situation and to differences in how editions and traditions transmit and interpret this book.", "45"],
];

export const masters = [
  ["papa-ramdas", "Papa Swami Ramdas", "Anandashram presents its founder’s practice through remembrance, meditation and service.", "https://anandashram.org/pujya-swami-ramdas/", "swami-ramdas"],
  ["mataji-krishnabai", "Mataji Krishnabai", "Anandashram preserves the account of Mataji’s life and service. Its listings include her teachings and recorded talks.", "https://anandashram.org/pujya-mataji-krishnabai/"],
  ["yogi-ramsuratkumar", "Yogi Ramsuratkumar", "Begin with the ashram’s account of the teacher associated with Tiruvannamalai.", "https://www.yogiramsuratkumarashram.org/"],
  ["samarth-ramdas", "Samarth Ramdas", "The Dasbodh describes remembrance amid ordinary duties and changing circumstances.", "https://brahmabhakti.com/granth/dasbodh/dasbodh-dashak-4/", "samarth-ramdas"],
  ["tulsidas", "Tulsidas", "Read the praise of Rama’s name in the opening book of the Ramcharitmanas.", "https://sanskritdocuments.org/doc_z_otherlang_hindi/manas1_i.html", "sant-tulsidas"],
  ["tyagaraja", "Tyagaraja", "Tyagaraja’s compositions include refrains that call the mind back to Rama.", "https://sanskritdocuments.org/doc_deities_misc/tyAgarAjakRRitayaH.html", "sri-tyagaraja"],
  ["neem-karoli-baba", "Neem Karoli Baba", "Read the disciple Ram Dass’s account of remembrance through service.", "https://www.ramdass.org/neem-karoli-baba-maharaji-stories-lessons-wisdom/", "neem-karoli-baba"],
  ["ramana-maharshi", "Ramana Maharshi", "Upadesa Saram considers different forms of recitation and the continuity of attention.", "https://www.sriramanamaharshi.org/", "ramana-maharshi"],
  ["bhadrachala-ramadasu", "Bhadrachala Ramadasu", "Listen to Tharaka Mantramu, a Telugu composition on Rama’s name, in a performance by M. Balamuralikrishna.", null, null, "listen/tharaka-mantramu"],
];

export const journeys = [
  ["beginning-rama-nama", "Beginning Rama Nama", [
    ["learn", "what-is-rama-nama", "What does remembrance mean to you?"],
    ["learn", "first-chant", "Where could you take a quiet moment for eleven repetitions?"],
    ["learn", "meaning-of-the-primary-mantra", "Which word invites you to slow down?"],
    ["learn", "ways-to-practise-japa", "Which form suits where you are today?"],
    ["learn", "using-a-mala", "What changes when you give each repetition its own bead?"],
    ["learn", "when-the-mind-wanders", "How does it feel to return gently?"],
    ["learn", "daily-remembrance", "What daily activity could remind you to pause?"],
  ]],
  ["life-and-dharma-of-sri-rama", "Life and Dharma of Sri Rama", [
    ["scriptures", "valmiki-ramayana", "How does Rama respond to a change he did not choose?"],
    ["scriptures", "adhyatma-ramayana", "How does this devotional frame change the way you read the story?"],
    ["scriptures", "ramcharitmanas", "How does praise of the Name prepare you to read the narrative?"],
  ]],
  ["hanuman-path-of-devotion", "Hanuman: Path of Devotion", [
    ["learn", "attention-and-devotion", "What does attentive service look like in an ordinary task?"],
    ["wisdom", "neem-karoli-baba", "What could you do for someone without seeking recognition?"],
    ["learn", "daily-remembrance", "Which part of your day could become a moment of remembrance?"],
  ]],
  ["living-ramas-dharma", "Living Rama’s Dharma", [
    ["learn", "living-the-dharma", "What duty needs your attention today?"],
    ["scriptures", "valmiki-ramayana", "What obligations shape Rama’s reply?"],
    ["wisdom", "neem-karoli-baba", "What ordinary duty could you approach as service?"],
  ]],
  ["walking-with-papa-ramdas", "Walking with Papa Ramdas", [
    ["wisdom", "swami-ramdas", "Where does remembrance enter the account?"],
    ["scriptures", "in-quest-of-god", "What part of ordinary life makes room for practice?"],
  ]],
];

export const offerings = [
  ["service", "Service in ordinary life", "In the story of Hanuman, devotion gives direction to his strength. Consider one small task you could do carefully for someone else today.", "What could you do for someone without expecting anything in return?", "hanuman"],
  ["return", "Return to the next repetition", "A moment of distraction can be followed by a simple return to the words of the mantra.", "When your attention moves, what helps you come back gently?", "learn/when-the-mind-wanders"],
  ["time", "An ordinary moment", "A pause between daily tasks can be a place for remembrance. Give the words enough time to be heard inwardly.", "Where is there room for a brief pause today?", "learn/daily-remembrance"],
  ["speech", "Care in speaking", "Hanuman’s first words to Rama and Lakshmana begin a friendship with careful attention to strangers.", "Whom could you listen to more carefully today?", "ramayana/kishkindha"],
  ["duty", "A duty at hand", "A promise or responsibility can ask something different of us than we expected. Take a moment to consider who is affected by your response.", "What commitment needs your care today?", "learn/living-the-dharma"],
  ["patience", "An unhurried repetition", "Allow one repetition to finish before beginning another. Notice the space between the words.", "What might change if you give a familiar task the same attention?", "learn/attention-and-devotion"],
  ["company", "Remembrance in company", "A short chant shared by willing participants can make space for listening as well as singing.", "How could you make an invitation feel welcoming?", "learn/introducing-children"],
];

export function offeringFor(date, inventory = offerings) {
  if (!inventory.length) return null;
  const days = Math.floor((Date.parse(date) - Date.UTC(2026, 10, 28)) / 86400000);
  return inventory[((days % inventory.length) + inventory.length) % inventory.length] ?? inventory[0];
}

const index = {
  "": ["Rama Nama: Free Rama Chanting and Devotional Library", "Chant the name of Sri Rama, listen to devotional recordings, and explore the Ramayana."],
  chant: ["Rama Nama Japa Counter", "Practise Rama Nama with a counted, timed or continuous japa session."],
  "chant/timer": ["Timed Rama Nama Japa", "Set a time for a Rama Nama chanting session."],
  "chant/continuous": ["Continuous Rama Nama Japa", "Practise Rama Nama in an open-ended session."],
  listen: ["Rama Nama Audio, Chants and Bhajans", "Discover devotional recordings, recitations and their publisher sources."],
  watch: ["Ramayana Discourses and Devotional Videos", "Explore Ramayana talks, devotional music and viewing guides."],
  "watch/geetavali-ramayan": ["Geetavali Ramayan Viewing Guide", "Follow the seven-part discourse series and its viewing notes."],
  learn: ["Learn Rama Nama, Japa and Bhakti", "Read foundational guides and follow optional learning journeys."],
  library: ["Rama and Hanuman Digital Library", "Find Ramayana editions, devotional readings and prayers with their source information."],
  hanuman: ["Hanuman Chalisa, Stotras and Devotional Resources", "Explore Hanuman’s devotion, the Chalisa source, Sundara Kanda and prayer resources."],
  "hanuman/chalisa": ["Hanuman Chalisa Reading Guide", "Find the source text and learn how the opening couplets, forty verses and closing couplet are arranged."],
  ramayana: ["Ramayana Study", "Explore seven Kandas with references to Valmiki’s text and notes on reading across traditions."],
  masters: ["Masters of Rama Bhakti", "Explore nine teachers, poets and musicians through readings and source institutions."],
  journeys: ["Rama Nama Learning Journeys", "Choose a guided sequence of readings and reflection questions."],
  offering: ["Today’s Offering", "Read a short Rama Nama reflection and consider a question for the day."],
};

const collect = (prefix, records) => Object.fromEntries(records.map(([slug, title, description]) => [prefix + "/" + slug, [title, typeof description === "string" && prefix === "masters" ? description : "Explore " + title + " in the Rama Nama study collection."]]));
export const enhancementMeta = { ...index, ...collect("masters", masters), ...collect("journeys", journeys), ...collect("ramayana", kandas) };
export const enhancementRoutes = Object.keys(enhancementMeta).filter((route) => /^(masters|hanuman|ramayana|journeys|offering)(\/|$)/.test(route));
export const privateRoute = (route) => /^(settings|sadhana|journal)(\/|$)/.test(route);

for (const [, , days] of journeys) {
  for (const [category, id] of days) {
    if (!content.some((entry) => entry.category === category && entry.id === id)) throw Error("Missing journey reading " + id);
  }
}
