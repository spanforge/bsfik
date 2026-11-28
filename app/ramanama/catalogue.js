import { enhancementRoutes } from "./enhancements.js";
﻿import { content, references } from "./content.js";

export const base = "/ramanama";
export const primary = "sri-rama-jaya-rama";
export const mantras = [
  { id: "m01", slug: "rama-rama", name: "Rama Rama", sources: [references.sahasranama], context: "The concluding verses contain a longer invocation that repeats the name of Rama.", meaning: "A repeated invocation of Rama by name." },
  { id: "m02", slug: "sri-rama", name: "Sri Rama", sources: [references.instructions], context: "Swami Sivananda lists Sri Ram as an example of a mantra for japa.", meaning: "An invocation of Rama with the honorific Sri." },
  { id: "m03", slug: primary, name: "Sri Rama Jaya Rama Jaya Jaya Rama", sources: [references.instructions], context: "Swami Sivananda lists a Roman-spelling variant of this invocation among examples for japa.", meaning: "An invocation of Sri Rama with jaya, an expression of praise or victory." },
  { id: "m04", slug: "sita-rama", name: "Sita Rama", sources: [references.instructions, references.manas], context: "Swami Sivananda lists Sita Ram for japa. The Bala Kanda of the Ramcharitmanas invokes the two names together.", meaning: "An invocation of Sita and Rama together." },
  { id: "m05", slug: "om-sri-ram", name: "Om Sri Ram Jai Ram Jai Jai Ram", sources: [references.quest], context: "Swami Ramdas records his initiation into a closely related form in the opening chapter of In Quest of God.", meaning: "An invocation beginning with Om, followed by praise of Sri Ram." },
];

// Count-based playback requires verified repetition boundaries. These recordings are for listening.
export const tracks = [
  {
    id: "tharaka-mantramu",
    title: "Tharaka Mantramu",
    kind: "Carnatic devotional song",
    voice: "Dr. M. Balamuralikrishna",
    description: "A Telugu composition of Sri Bhadrachala Ramadasu celebrating the mantra of Rama. Listen for the refrain as it returns between verses.",
    url: "/ramanama/audio/tharaka-mantramu-v1.mp3",
    bytes: 2870828,
    repetitionEndMs: [],
    credit: "Performed by Dr. M. Balamuralikrishna. Recording published by Saregama Carnatic Classical.",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Popular_Shri_Ram_Bhajans_-_Dr._M._Balamuralikrishna_-_Sri_Bhadrachala_Ramadasu_-_Carnatic_Music.webm",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    changes: "Audio excerpt from 07:00 to 10:25 of the licensed compilation, converted to MP3.",
  },
  {
    id: "rama-coronation-recitation",
    title: "Rama’s Coronation",
    kind: "Sanskrit verse recitation",
    voice: "Sriram Ghanapaati and Harisitarama Murti Ghanapaati",
    description: "A recitation of Yuddha Kanda, chapter 128, from the Valmiki Ramayana. The chapter recounts Rama’s return to Ayodhya and his coronation.",
    url: "/ramanama/audio/rama-coronation-recitation-v1.mp3",
    bytes: 10218936,
    repetitionEndMs: [],
    credit: "Recited by Sriram Ghanapaati and Harisitarama Murti Ghanapaati.",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kanda_6_YK-128-Sri_Rama_pattabhishekam_0.ogg",
    license: "CC BY-SA 2.5 India",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/in/",
    changes: "Converted to a smaller mono MP3. This audio file is available under the same license.",
    textUrl: "https://sa.wikisource.org/wiki/" + encodeURIComponent("रामायणम्/युद्धकाण्डम्/सर्गः_१२८"),
  },
];

export const routes = [...enhancementRoutes, "", "chant", "chant/timer", "chant/continuous", "mantras", "listen", "watch", "watch/geetavali-ramayan", "learn", "more", "wisdom", "scriptures", "practice", "sadhana", "journal", "journal/entry", "settings", "settings/backup", "offline", "install", "about", "privacy", ...content.map(({ category, id }) => category + "/" + id), ...mantras.map(({ slug }) => "mantras/" + slug), ...tracks.map(({ id }) => "listen/" + id)];





