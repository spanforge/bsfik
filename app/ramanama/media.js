import recordings from "./rama-recordings.json";

const divine = "https://divinechants.org/wp/";
const sai = "https://sairhythms.sathyasai.org/";
const soundsTrue = "https://www.soundstrue.com/pages/flowofgracechants";

const divineChant = (title, file, details = {}) => ({
  ...details,
  title, credit: "Wayne Weber · Divine Chants", page: divine + "ram/",
  mp3: divine + "wp-content/uploads/mp3/" + file + ".mp3",
});
const saiBhajan = (title, slug, details = {}) => ({
  ...details,
  title, credit: "Sai Rhythms · Sri Sathya Sai International Organization", page: sai + "song/" + slug,
  mp3: sai + "sites/default/files/pages/songs/audio/" + slug + ".mp3",
});
const graceChant = (title, file) => ({
  title, credit: "Krishna Das · Sounds True", page: soundsTrue,
  mp3: "https://d1qsxla1p9s5sy.cloudfront.net/flowofgracechants/" + file + ".mp3",
});

const coreAudioGroups = [
  {
    title: "Archival guru recordings",
    recordings: [
      {
        id: "swami-ramdas-ram-nam", mantra: "om-sri-ram", title: "Ram Mantra Chant",
        credit: "Swami Ramdas · Wahiduddin archive attribution", format: "Archival chant",
        page: "https://wahiduddin.net/music/", mp3: "https://wahiduddin.net/ramdas/audio/ramnam.mp3",
      },
      {
        id: "yogi-ramsuratkumar-ram-mantra", mantra: "om-sri-ram", title: "Ram Mantra",
        credit: "Yogi Ramsuratkumar · Wahiduddin archive attribution", format: "Archival chant",
        page: "https://wahiduddin.net/music/", mp3: "https://wahiduddin.net/ramdas/audio/ram_mantra_swami_ramsuratkumar.mp3",
      },
    ],
  },
  {
    title: "Rama Nama chants",
    recordings: [
      { id: "shriram-jai-ram", mantra: "sri-rama-jaya-rama", words: "Shriram Jai Ram Jai Jai Ram", format: "Chant", duration: "2:00", variant: "This recording uses Shriram for Sri Rama and Jai for Jaya.", starter: true, title: "Shriram Jai Ram Jai Jai Ram", credit: "Sanatan Sanstha", page: "https://www.sanatan.org/en/a/187.html", mp3: "https://www.sanatan.org/audio/chanting/Ram_T.mp3" },
      divineChant("Ram Ram", "R-01-Ram-Ram1", { id: "ram-ram", mantra: "rama-rama", words: "Ram Ram", format: "Sung chant", variant: "A short Ram spelling and pronunciation variant." }),
      divineChant("Rama Rama Rama", "R-03-Rama-Rama-Rama"),
      divineChant("Shri Ram Jay Ram", "R-04-Shri-Ram-Jay-Ram"),
      divineChant("Sita Rama", "R-06-Sita-Rama", { id: "sita-rama", mantra: "sita-rama", words: "Sita Rama", format: "Sung chant", duration: "4:14", starter: true }),
      divineChant("Sita Ram Sita Ram", "R-16-Sita-Ram-Sita-Ram"),
      divineChant("Shri Ram Jay Ram Jay Jay Ram", "R-31-Shri-Ram-Jay-Ram-Jay-Jay-Ram"),
      divineChant("Shri Ram Jay Ram Jay Jay Ram, alternate melody", "R-32-Shri-Ram-Jay-Ram-Jay-Jay-Ram"),
      divineChant("Om Shri Rama", "R-45-Om-Shri-Rama", { id: "om-shri-rama", mantra: "sri-rama", words: "Om Shri Rama", format: "Sung chant", variant: "This version adds Om before Shri Rama." }),
    ],
  },
  {
    title: "Bhajans and kirtan",
    recordings: [
      saiBhajan("Om Sri Ram Jai Ram", "om-sri-ram-jai-ram", { id: "om-sri-ram-bhajan", mantra: "om-sri-ram", words: "Om Sri Ram Jai Ram Jai Jai Ram", format: "Sung bhajan", duration: "2:53", variant: "The song also invokes Sita Ram and Radhey Shyam.", starter: true }),
      saiBhajan("Rama Rama Rama Rama", "rama-rama-rama-rama"),
      saiBhajan("Jai Jai Ram Sita Ram", "jai-jai-ram-sita-ram"),
      graceChant("Ring Song – Siya Ram", "07-KrishnaDas-RingSongSiyaRam"),
    ],
  },
  {
    title: "Hanuman Chalisa",
    recordings: [
      graceChant("Hanuman Chalisa, slow", "01-KrishnaDas-HanumanChalisaSlow"),
      graceChant("Hanuman Chalisa, phrase by phrase", "02-KrishnaDas-HanumanChalisaPhrasebyPhrase"),
      graceChant("Sri Ram Chalisa", "01-KrishnaDas-SriRamChalisa"),
    ],
  },
];


const existingAudio = coreAudioGroups.flatMap((group) => group.recordings);
const existingStreams = new Set(existingAudio.map(({ mp3 }) => mp3));
const existingPages = new Set(existingAudio.filter(({ page }) => page.startsWith(sai)).map(({ page }) => page));
const divineKirtans = recordings.divine.map(([code, title, singer, file]) => ({
  id: "divine-" + code.toLowerCase().replace(".", "-"),
  title,
  credit: (singer === "Wayne" ? "Wayne Weber" : singer) + " · Divine Chants",
  format: "Kirtan sample " + code,
  page: divine + "ram/",
  mp3: divine + "wp-content/uploads/mp3/" + file,
})).filter(({ mp3 }) => !existingStreams.has(mp3));
const saiBhajans = recordings.sai.map(([title, slug, file]) => ({
  id: "sai-" + slug,
  title, credit: "Sai Rhythms · Sri Sathya Sai International Organization",
  format: "Bhajan",
  page: sai + "song/" + slug,
  mp3: new URL(file, sai).href,
})).filter(({ page, mp3 }) => !existingPages.has(page) && !existingStreams.has(mp3));

export const audioGroups = [
  ...coreAudioGroups,
  { title: "Rama kirtans with harmonium", source: divine + "ram/", recordings: divineKirtans },
  { title: "Sai Rhythms Rama bhajans", source: sai + "song/glossary/rama?field_song_deity_tid=2932", recordings: saiBhajans },
];
const guides = {
  FVHhab4x1G0: {
    duration: "5:41",
    summary: "Chinmayananda reads the epic as a pilgrimage toward understanding the Self. The publisher highlights his discussion of the example set by Rama and the inner meaning of the story.",
    prompt: "As you watch, notice where the speaker moves from describing the characters to asking what they represent in a person's own life.",
    reading: ["learn/living-the-dharma", "Dharma in daily life"],
  },
  LGTw73oqxTM: {
    duration: "1:04:14",
    summary: "Sarvadevananda follows the story of Shabari through her longing for Rama and her encounter with him. The talk then turns to nine forms of devotion.",
    prompt: "Notice how the speaker connects Shabari's long anticipation with her response when Rama arrives.",
    reading: ["learn/daily-remembrance", "Daily remembrance"],
    moments: [["12:33", 753, "The story of Shabari"], ["28:12", 1692, "The encounter with Rama"], ["44:00", 2640, "The ninefold path of bhakti"]],
  },
};

const video = (id, title, credit, description) => ({ id, title, credit, description, guide: guides[id] });
const chinmaya = " · Chinmaya Mission";
const geetavaliDurations = ["47:30", "58:05", "1:03:45", "56:40", "56:00", "1:09:35", "47:40"];
const geetavali = [
  ["bPnoq0hQeks", "An introduction to Goswami Tulsidas’s poetic telling of Rama’s story."],
  ["fLShs3c-YRA", "Rama sets out to confront the asuras for the welfare of others."],
  ["IB0CJuVhCeE", "The story continues after Rama sets out to confront the asuras."],
  ["mkPjwH2TQN8", "A reflection on Rama and Sita in the early part of the story."],
  ["ZfhLqaRe5Qc", "Rama leaves for the forest with Sita and Lakshmana."],
  ["OGaT555BBBo", "Bharata’s remembrance of Rama during the years of exile."],
  ["lMsUC_2UMEk", "Hanuman finds Sita in Lanka and returns to Rama."],
];

export const videoGroups = [
  {
    id: "mantra-renditions",
    title: "Shri Ram Jai Ram renditions",
    videos: [
      video("m-RIwslgrus", "Shri Ram Jai Ram Jai Jai Ram", "Pujya Bhaishri Rameshbhai Oza · Bhaishri Bhajan Sankirtan", "A rendition of the mantra by the Indian spiritual teacher."),
      video("UpzZ1xK7oFI", "Shri Ram Jai Ram Jai Jai Ram", "Anup Jalota · Tips Industries", "A sung rendition from the devotional singer."),
      video("QM_6OHKNgn8", "Shri Ram Jai Ram Jai Jai Ram (Ram Dhun)", "Suresh Wadkar and Seema Mishra · Veena Music", "A sung rendition from the album Tulsi Ke Ram."),
    ],
  },
  {
    title: "Songs and chants",
    videos: [
      video("a8-EK1lzYjQ", "Sri Ram Jai Ram Jai Jai Ram Chanting", "Tarak Music", "A repeated invocation of Sri Rama."),
      video("eKwiEhdpgfw", "Tharaka Mantramu", "Dr. M. Balamuralikrishna · Saregama Carnatic Classical", "A Carnatic devotional composition by Bhadrachala Ramadasu."),
      video("FAHkjc39mu4", "Nama Ramayanam", "M. S. Subbulakshmi · Saregama Carnatic Classical", "The story of the Ramayana sung through Rama’s names and epithets."),
      video("ahvdw5PE1KU", "Om Sri Ram Jai Ram", "Sai Rhythms", "A bhajan invoking Rama, Sita, and Radha and Krishna."),
      video("D19q_GdgDlw", "Rama Rama Rama Rama", "Sai Rhythms", "A bhajan built around the refrain Rama Nama Tarakam."),
      video("w79EK2VtFMU", "Jai Jai Ram Sita Ram", "Sai Rhythms", "A devotional song in praise of Rama, the consort of Sita."),
      video("05yyDTrx1S8", "Shri Rama Sahasranama Archana", "Chinmaya Mission", "A worship recording from Sidhbari centred on Rama’s thousand names."),
    ],
  },
  {
    title: "Classic Rama bhajans",
    videos: [
      video("QDA1wBAlxwc", "Raghupati Raghav Raja Ram", "Anuradha Paudwal · T-Series Bhakti Sagar", "A rendition of the traditional Ram dhun from Ram Ratan Dhan Payo."),
      video("7d9TrcTyWJ4", "Hey Ram Hey Ram", "Jagjit Singh · Saregama Bhakti", "A Hindi bhajan centred on Rama’s name."),
      video("e_DKj89SwRI", "Ram Japo Ram Japo", "Suresh Wadkar · Tips Bhakti Prem", "A Hindi bhajan with on-screen words."),
      video("Z29gDMOjXFw", "Rama bhajans by Hari Om Sharan", "Hari Om Sharan · Saregama Bhakti", "A collection including Daata Ek Ram and Raghupati Raghav Raja Ram."),
      video("CfamlaRnyOY", "Ayodhya Wale Shri Ram Ke Bhajan", "Various artists · Saregama Bhakti", "A collection with performances by Jagjit Singh and Mohammed Rafi."),
    ],
  },
  {
    title: "Carnatic compositions",
    videos: [
      video("sUIKOW2YYdM", "Rama Nannu Brovara", "M. S. Subbulakshmi and Radha Viswanathan · Saregama Carnatic Classical", "Tyagaraja’s composition addressed to Rama."),
      video("cAvJhPXy-4A", "Jagadananda Karaka", "M. S. Subbulakshmi and Radha Viswanathan · Saregama Carnatic Classical", "A Tyagaraja composition praising Rama."),
      video("XvPUrh9NewM", "Shri Ram Bhajans by Bhadrachala Ramadasu", "Dr. M. Balamuralikrishna · Saregama Carnatic Classical", "A collection of Carnatic devotional songs including Paluke Bangaramayenaa and Tharaka Mantramu."),
    ],
  },
  {
    title: "Discourses",
    videos: [
      video("FVHhab4x1G0", "The significance of the Ramayana", "Swami Chinmayananda" + chinmaya, "English · A reading of the epic as a journey of spiritual understanding."),
      video("LGTw73oqxTM", "Shabari’s deep yearning for Sri Rama", "Swami Sarvadevananda · Vedanta Society of Southern California", "English · A talk on Shabari’s devotion to Rama."),
      video("HIfdUvui6sw", "The Inner Ramayana, Talk 1", "Swami Swaroopananda" + chinmaya, "Hindi · A Vedantic interpretation of the Ramayana."),
      video("sMMTTITn17s", "Shri Hanuman Charitra, Talk 6", "Swami Swaroopananda" + chinmaya, "English · Hanuman’s devotion and the singing of Rama’s name."),
      video("qdXMCL1VIII", "Shri Hanuman Charitra, Talk 7", "Swami Swaroopananda" + chinmaya, "English · The concluding talk on Hanuman’s service to Rama."),
    ],
  },
  {
    title: "Geetavali Ramayan series",
    videos: geetavali.map(([id, description], index) => ({ ...video(
      id, "Geetavali Ramayan, Talk " + (index + 1), "Swami Tejomayananda" + chinmaya,
      description ? "English · " + description : "English discourse on Tulsidas’s Geetavali Ramayan.",
    ), duration: geetavaliDurations[index] })),
  },
];







