# Rama Nama Granthalaya — integration specification V1.0
28 November 2026 | BSFIK | Research and implementation draft

## Scope
Extend existing Rama Nama Next.js/Vercel PWA, retaining English navigation, existing devotional tokens, free access and no login. Existing repository not inspected. Do not replace chanting, audio, service worker or routes. 108 is a research target, not a verified book count. The inventory includes prayers and sections, which must be counted separately from books. Supporting spiritual practice must not dominate the core Rama/Hanuman collection.

## Integration
Add Library tile on Home and Learn and a link under More; keep existing primary navigation. Add /library, /library/[category], /library/book/[slug] (ensure no route collisions), /library/editorial-policy. Use static generation and existing layout/components. At 320px use one column, tablet two, desktop three. Show title, author, translator, language, resource type, source, last checked and access action. No cover scraping; use existing rights-cleared artwork or typographic placeholders. Search title, author and alternate spellings; filters for category, language and kind. Sort by relevance or title. Provide empty state and clear filters. Do not claim English translations for original-script prayers. Use existing comfort mode, keyboard focus, 48px targets and WCAG AA contrast. No external embeds or analytics.

## Catalogue and publication
Import companion JSON into content/library/research.json. All records start publish=false. Generate public catalogue exclusively from approved records; do not ship draft metadata in public bundles. Add unique stable slug, author/translator/edition, description, format, access type, rights evidence URL, reviewer, checked date, page count and checksum when permitted. Validate with Zod. Keep IDs stable. Category/format counts generated from approved records only. Distinguish books, independent booklets, prayers, sections and multi-volume sets; never count a translation and its individual sections as distinct books without disclosure.

Verification levels: catalogue = official source lists a PDF; third-party-pdf-catalogue = third party lists files, rights review needed; text-catalogue = text repository entry, language/format review needed; pdf-indexed = search returned actual PDF text, not full-file audit; print-catalogue-only = publication exists but free digital access not established; unverified = research lead. None means fully verified. For promotion require exact edition/title-page check, complete readable file, no registration or paywall, source authorization for access, language check, relevance review and duplicate check. Record evidence and reviewer. For source-only approved links label View at source; Download PDF only after direct file check. Do not label print-only records free.

## Rights and access
External source links default; use HTTPS and noreferrer/noopener on new tabs. No proxy, rehosting, bulk scraping or redistribution without explicit edition-level permission. Sanskrit Documents restricts reposting; link to source. Contact Anandashram for official ebook links and permissions. Third-party Ramdas files remain unpublished until legitimacy confirmed. Public-domain status differs by jurisdiction and edition; modern translations/layouts may have separate rights. Provide correction contact using existing verified BSFIK contact; no invented address. No guarantee external links remain available.

## PWA and performance
Precache library UI and approved metadata only; external books require connectivity. Never pre-cache external PDFs or add them to audio cache. Offline view shows catalogue and truthful connectivity message; optionally save local bookmarks only. No PDF viewer required. Preserve existing service-worker policy and active chanting state. Lazy-load optional local artwork; static pages and no backend. Avoid external prefetch of PDF URLs. Add canonical metadata and sitemap for approved pages only.

## Maintenance and acceptance
Monthly link audit via CI with bounded request rate, redirects and timeout; HEAD then limited GET if permitted; verify PDF MIME/magic bytes, manual title and completeness review. Treat 403/429 as manual-review, not broken; never bypass restrictions. Flag failures and hide confirmed invalid resources after review. No automatic rights approval. Tests: draft exclusion; duplicate IDs/slugs; missing metadata; link labels; filters and search; 320px and 200% zoom; keyboard and screen reader; offline behaviour; no PDF auto-download; no regression in Japa/audio; Vercel preview and production build. Release only approved records, show actual count, add 108 Sacred Readings branding only when 108 qualifying readings exist, and never claim 108 books unless 108 distinct approved books exist.

## Source register and current limits
Companion JSON and CSV contain the same research inventory. Source URLs are evidence pages, not necessarily downloadable files. PDF-indexed records were returned as PDF text by web search, not downloaded or checked page-by-page. No redistribution rights cleared. No source code or live website inspected. No implementation deployed.

## Inventory
| ID | Title | Type | Evidence | Source |
|---|---|---|---|---|
| RN001 | Spotlights on the Ramayana | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN002 | Ramayana of Valmiki — Griffith translation | book | catalogue | [Ars Vajrae](https://arsvajrae.com/en/sources/books/ramayana-griffith/) |
| RN003 | Ramayana, The Epic of Rama, Prince of India | book | pdf-indexed | [Ancient Buddhist Texts](https://ancient-buddhist-texts.net/English-Texts/Ramayana/Ramayana.pdf) |
| RN004 | Thus Speaks Ramdas | book | third-party-pdf-catalogue | [RamRamRam](https://www.ramramram.net/ramdas) |
| RN005 | Hints to Aspirants | book | third-party-pdf-catalogue | [RamRamRam](https://www.ramramram.net/ramdas) |
| RN006 | In Search of Papa | book | third-party-pdf-catalogue | [RamRamRam](https://www.ramramram.net/ramdas) |
| RN007 | In Quest of God | book | third-party-pdf-catalogue | [RamRamRam](https://www.ramramram.net/ramdas) |
| RN008 | At the Feet of God | book | third-party-pdf-catalogue | [RamRamRam](https://www.ramramram.net/ramdas) |
| RN009 | In the Vision of God | book | third-party-pdf-catalogue | [RamRamRam](https://www.ramramram.net/ramdas) |
| RN010 | Tulasi Ramayana — Bala Kanda | section | catalogue | [Chinmaya Mission DFW](https://cmdfw.org/resources/downloads/) |
| RN011 | Tulasi Ramayana — Ayodhya Kanda | section | catalogue | [Chinmaya Mission DFW](https://cmdfw.org/resources/downloads/) |
| RN012 | Tulasi Ramayana — Aranya Kanda | section | catalogue | [Chinmaya Mission DFW](https://cmdfw.org/resources/downloads/) |
| RN013 | Tulasi Ramayana — Kishkindha Kanda | section | catalogue | [Chinmaya Mission DFW](https://cmdfw.org/resources/downloads/) |
| RN014 | Tulasi Ramayana — Sundara Kanda | section | catalogue | [Chinmaya Mission DFW](https://cmdfw.org/resources/downloads/) |
| RN015 | Tulasi Ramayana — Yuddha Kanda | section | catalogue | [Chinmaya Mission DFW](https://cmdfw.org/resources/downloads/) |
| RN016 | Tulasi Ramayana — Uttara Kanda | section | catalogue | [Chinmaya Mission DFW](https://cmdfw.org/resources/downloads/) |
| RN017 | Sri Hanuman Chalisa with Meaning | booklet | catalogue | [Chinmaya Mission DFW](https://cmdfw.org/resources/downloads/) |
| RN018 | All About Hinduism | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN019 | Amrita Gita | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN020 | Autobiography of Swami Sivananda | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN021 | Bhagavad Gita | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN022 | Essence of Yoga | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN023 | God Exists | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN024 | Guru-Bhakti Yoga | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN025 | Guru Tattva | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN026 | Light, Power and Wisdom | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN027 | Parables of Sivananda | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN028 | The Philosophy and Significance of Idol Worship | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN029 | Practice of Karma Yoga | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN030 | Self-Knowledge | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN031 | Thus Awakens Swami Sivananda | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN032 | Thus Spake Sivananda | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN033 | Vedanta for Beginners | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN034 | Yoga in Daily Life | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN035 | A Call to Liberation | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN036 | A Guide to Noble Living | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN037 | A Message to New Initiates | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN038 | A New Beginning | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN039 | Advices on Spiritual Living | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN040 | Bliss is Within | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN041 | Ponder These Truths | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN042 | Realization Through Devotion | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN043 | Sure Ways to Guru Kripa | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN044 | Thus Speaks Chidananda | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN045 | Twenty Important Spiritual Instructions | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN046 | Meditation and its Utility in Daily Life | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN047 | The Quintessence of Spiritual Practice | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN048 | Inspiring Talks of Gurudev Sivananda | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN049 | Sivananda Yoga | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN050 | Sivananda’s Integral Yoga | book | catalogue | [Divine Life Society](https://www.dlshq.org/download/) |
| RN051 | Rama Pratah-smarana | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN052 | Rama Bhujanga Stotra | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN053 | Rama Mangalashasanam | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN054 | Rama Mahimna Stotra | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN055 | Jatayu’s Rama Stotra | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN056 | Rama Stotra by Ahalya | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN057 | Rama Stotra by Indra | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN058 | Rama Stotra by Mahadeva | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN059 | Rama Stotra by Hanuman (Bhagavata Purana) | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN060 | Rama Raksha Stotra | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN061 | Rama Raghava Stotra | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN062 | Rama Shatpadi | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN063 | Rama Sahasranama (Ananda Ramayana) | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN064 | Sri Ramachandra Kripalu Bhaj Mana | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/) |
| RN065 | Anjaneya Bhujangaprayata Stotram | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN066 | Hanumat Stava (Pushpa Srivatsa) | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN067 | Yantroddharaka Hanumat Stotram | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN068 | Hanumat Stotram by Vibhishana | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN069 | Hanumat Stotram by Sridhara Swami | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN070 | Hanumad Ashtakam (Achyuta Yati) | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN071 | Hanumad Ashtavimshati Nama Stotram | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN072 | Hanumad Ashtottara Shatanama (Padma Purana) | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN073 | Hanumad Ashtottara Shatanama (Pancharatra) | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN074 | Hanumad Ashtottara Shatanama (Brahmavaivarta Purana) | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN075 | Hanumat Stavaraja | prayer | text-catalogue | [Sanskrit Documents](https://sanskritdocuments.org/hanumaana/) |
| RN076 | Hanumatkritam Shri Rama Stotram (Skanda Purana) | prayer | pdf-indexed | [Sanskrit Documents](https://sanskritdocuments.org/doc_raama/hanumatkRRitaM1rAmastotram12.pdf) |
| RN077 | Call of the Devotee | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN078 | Dive Deep and Soar High | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN079 | Glimpses of Divine Vision | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN080 | God Experience (set) | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN081 | Gospel of Swami Ramdas (set) | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN082 | Guru’s Grace | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN083 | Krishnabai | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN084 | Lectures of Swami Ramdas (set) | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN085 | Letters of Swami Ramdas (set) | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN086 | Mundane to Spiritual | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN087 | Passage to Divinity | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN088 | Pathless Path | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN089 | Points to Ponder | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN090 | Sadhaka and Sadhana | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN091 | Sayings of Swami Ramdas | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN092 | Stories as Told by Swami Ramdas | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN093 | Swami Ramdas on Himself | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN094 | Talks of Swami Ramdas | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN095 | The Divine Life (set) | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN096 | The Mother of All | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN097 | Viswamata Krishnabai | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN098 | With My Master | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN099 | With the Divine Mother (set) | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN100 | World Is God | book | print-catalogue-only | [Anandashram publication list](https://anandashram.org/wp-content/uploads/2023/02/05-Feb-2023.pdf) |
| RN101 | Ramayana in prose | book | unverified | Pending |
| RN102 | Ramayana of Tulsi Das | book | unverified | Pending |
| RN103 | Ramayana translated from Valmiki | book | unverified | Pending |
| RN104 | Rama Tapaniya Upanishad | book | unverified | Pending |
| RN105 | Adhyatma Ramayana | book | unverified | Pending |
| RN106 | Rama Rahasya Upanishad | book | unverified | Pending |
| RN107 | Muktika Upanishad | book | unverified | Pending |
| RN108 | Japa Yoga | book | unverified | Pending |
