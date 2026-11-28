"use client";

import { useEffect, useState } from "react";
import { artwork, journeys, kandas, masters, offeringFor } from "./enhancements";
import { chalisa, chalisaSource } from "./chalisa";
import { content } from "./content";
import { localDate } from "./storage";

export function Artwork({ id, className = "", eager = false, decorative = false }) {
  const prefix = "/ramanama/artwork/" + id;
  const height = id === "japa-mala" || id === "scripture" ? 1200 : id === "dharma" || id.startsWith("kanda-") ? 900 : 675;
  const sizes = "(max-width: 639px) 100vw, (max-width: 1023px) 70vw, 680px";
  const tallPhone = "(min-width: 375px) and (max-width: 639px) and (min-height: 925px)";
  return <picture className={className}>
    {eager && id === "rama-hero" && <>
      <source type="image/avif" media={tallPhone} srcSet={prefix + "-portrait-720.avif 720w, " + prefix + "-portrait-1200.avif 1200w"} sizes="min(100vw, 330px)" width={720} height={900} />
      <source type="image/webp" media={tallPhone} srcSet={prefix + "-portrait-720.webp 720w, " + prefix + "-portrait-1200.webp 1200w"} sizes="min(100vw, 330px)" width={720} height={900} />
    </>}
    <source type="image/avif" srcSet={prefix + "-720.avif 720w, " + prefix + "-1200.avif 1200w"} sizes={sizes} />
    <img src={prefix + "-720.webp"} srcSet={prefix + "-720.webp 720w, " + prefix + "-1200.webp 1200w"} sizes={sizes} alt={decorative ? "" : artwork[id]} width={1200} height={height} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />
  </picture>;
}

function SectionLink({ to, children }) {
  return <a className="rn-btn" href={"/ramanama/" + to}>{children}</a>;
}

function StudyLinks({ links }) {
  return <div className="rn-study-links">{links.map(([path, title, note]) => <a href={"/ramanama/" + path} className="rn-tile" key={path}><span><strong>{title}</strong>{note && <small>{note}</small>}</span></a>)}</div>;
}

export function DailyOffering({ full = false }) {
  const [date, setDate] = useState("");
  useEffect(() => {
    const refresh = () => setDate(localDate());
    refresh();
    const interval = window.setInterval(refresh, 30000);
    window.addEventListener("focus", refresh);
    return () => { window.clearInterval(interval); window.removeEventListener("focus", refresh); };
  }, []);
  const item = offeringFor(date);
  const Heading = full ? "h1" : "h2";
  const Title = full ? "h2" : "h3";
  return <section className="rn-reflection rn-offering">
    <Heading>Today’s offering</Heading>
    {item ? <><Title>{item[1]}</Title><p>{item[2]}</p>{full && <><p><strong>{item[3]}</strong></p><small>Original reflection by BSFIK</small></>}</> : <p>Take an unhurried moment for remembrance.</p>}
    <div className="rn-actions">
      {full ? item && <SectionLink to={item[4]}>Related reading</SectionLink> : <SectionLink to="offering">Read and reflect</SectionLink>}
      <SectionLink to="chant">Begin chanting</SectionLink>
    </div>
  </section>;
}

const sourceRoot = "https://sanskritdocuments.org/sites/valmikiramayan/";


export const studyLinks = [
  ["journeys", "Learning journeys", "Follow a guided sequence of readings."],
  ["masters", "Masters", "Read about teachers, poets and composers."],
  ["hanuman", "Hanuman", "Prayer, devotion and service."],
  ["ramayana", "Ramayana study", "Explore the story through its seven Kandas."],
  ["library", "Library", "Find devotional readings and their sources."],
  ["watch", "Watch", "Explore discourses and devotional music."],
];

export function StudyDirectory() {
  return <StudyLinks links={studyLinks} />;
}

export function EnhancementScreen({ route, state, change, ready }) {
  const [verse, setVerse] = useState(0);
  const [section, slug] = route.split("/");
  if (section === "offering") return <DailyOffering full />;
  if (section === "hanuman") return <article className="rn-editorial rn-reading">
    {slug ? <>
      <SectionLink to="hanuman">Back to Hanuman</SectionLink>
      <h1>Hanuman Chalisa reading guide</h1>
      <p>The hymn traditionally attributed to Tulsidas opens with two dohas (couplets), continues with forty chaupais (verses), and ends with a closing doha.</p>
      <div className="rn-actions"><a className="rn-btn rn-primary" href={chalisaSource}>Read the source text</a><SectionLink to="listen">Explore Hanuman recordings</SectionLink></div>
      {process.env.NEXT_PUBLIC_RAMA_EDITORIAL_PREVIEW === "1" && <section className="rn-panel rn-form rn-chalisa-reader" aria-label="Chalisa reader">
        <label>Go to verse<select value={verse} onChange={(event) => setVerse(Number(event.target.value))}>
          {chalisa.map((_, index) => <option value={index} key={index}>{index < 2 ? "Opening doha " + (index + 1) : index === 42 ? "Closing doha" : "Chaupai " + (index - 1)}</option>)}
        </select></label>
        <div aria-live="polite">
          <p className="rn-mantra">{chalisa[verse][0].split(" | ").map((line) => <span key={line}>{line}</span>)}</p>
          <p>{chalisa[verse][1]}</p>
        </div>
        <div className="rn-actions"><button className="rn-btn" disabled={verse === 0} onClick={() => setVerse(verse - 1)}>Previous verse</button><button className="rn-btn" disabled={verse === 42} onClick={() => setVerse(verse + 1)}>Next verse</button></div>
        <small>Source text: Sanskrit Documents, Shri Hanumana Chalisa. Roman reading aid and original BSFIK English paraphrases are presented for editorial review.</small>
      </section>}
      <h2>Reading in sequence</h2>
      <p>Begin with the opening invocation. Read the forty verses at an unhurried pace, then pause at the closing couplet. The publisher’s text is available in several transliteration formats.</p>
      <h2>Sundara Kanda</h2>
      <p>Read Hanuman’s meeting with Sita alongside the hymn’s recollection of his service.</p>
      <SectionLink to="ramayana/sundara">Read the Sundara Kanda guide</SectionLink>
    </> : <>
      <h1>Hanuman</h1><p>Explore devotion through Hanuman’s prayer, courage and service.</p>
      <Artwork id="hanuman-hero" className="rn-study-art" eager />
      <StudyLinks links={[["hanuman/chalisa", "Hanuman Chalisa"], ["ramayana/sundara", "Sundara Kanda"], ["library/hanuman-prayers", "Stotras and prayers"], ["listen", "Listen"], ["chant", "Chant Rama Nama"]]} />
      <h2>Devotion and service</h2><Artwork id="rama-hanuman" className="rn-study-art" /><p>Read Hanuman’s meeting with Sita in the Sundara Kanda and consider how a messenger can earn trust through care.</p>
    </>}
  </article>;
  if (section === "ramayana") {
    const kanda = kandas.find(([id]) => id === slug);
    if (!kanda) return <article className="rn-editorial rn-reading">
      <h1>Ramayana study</h1><p>Begin with the seven Kandas of the Valmiki Ramayana. The Ramcharitmanas of Tulsidas and the Tamil Ramavataram of Kamban tell the story in their own languages and literary traditions. Read each passage in the context of its edition.</p>
      <StudyLinks links={kandas.map(([id, title, theme]) => ["ramayana/" + id, title, theme])} />
      <SectionLink to="scriptures/ramcharitmanas">Read about the Ramcharitmanas</SectionLink>
    </article>;
    const [, title, theme, note, chapter, sourcePath] = kanda;
    const chapterUrl = sourcePath && (sourcePath.startsWith("https:") ? sourcePath : sourceRoot + sourcePath);
    return <article className="rn-editorial rn-reading"><SectionLink to="ramayana">All seven Kandas</SectionLink>
      <h1>{title}</h1><p>{theme}</p><Artwork id={"kanda-" + slug} className="rn-study-art" eager /><h2>Episode for study</h2><p>{note}</p>
      <p>Reading reference: Valmiki Ramayana, {title}, chapter {chapter}. Chapter numbering can vary by edition.</p>
      <div className="rn-actions">{chapterUrl && <a className="rn-btn" href={chapterUrl}>Open chapter at source</a>}<SectionLink to="library/ramayana">Find editions</SectionLink><SectionLink to="watch/geetavali-ramayan">Explore the Geetavali viewing guide</SectionLink></div>
    </article>;
  }
  if (section === "masters") {
    const master = masters.find(([id]) => id === slug);
    return <article className="rn-editorial rn-reading">{master ? <>
      <SectionLink to="masters">All masters</SectionLink><h1>{master[1]}</h1><p>{master[2]}</p>
      <div className="rn-actions">{master[3] && <a className="rn-btn" href={master[3]}>Visit source</a>}{master[4] && <SectionLink to={"wisdom/" + master[4]}>Read the study note</SectionLink>}{master[5] && <SectionLink to={master[5]}>Listen to the composition</SectionLink>}</div>
    </> : <><h1>Masters</h1><p>Read about teachers, poets and composers connected with remembrance and devotion.</p><StudyLinks links={masters.map(([id, title, note]) => ["masters/" + id, title, note])} /></>}</article>;
  }
  const journey = journeys.find(([id]) => id === slug);
  if (!journey) return <article className="rn-editorial rn-reading"><h1>Learning journeys</h1><p>Work through the readings in order or choose a subject that fits today.</p><StudyLinks links={journeys.map(([id, title, days]) => ["journeys/" + id, title, days.length + " available readings"])} /></article>;
  const progress = state.journeys?.[slug] ?? [];
  return <article className="rn-editorial rn-reading"><SectionLink to="journeys">All journeys</SectionLink><h1>{journey[1]}</h1>
    <ol className="rn-journey-days">{journey[2].map(([category, id, question], index) => {
      const entry = content.find((item) => item.category === category && item.id === id);
      return <li className="rn-panel" key={id}><h2>{entry.title}</h2><p>{entry.description}</p><p>{question}</p>
        <div className="rn-actions"><SectionLink to={category + "/" + id}>Read {entry.title}</SectionLink>
          <label className="rn-check"><input type="checkbox" checked={progress.includes(index)} disabled={!ready} onChange={(event) => {
            const checked = event.target.checked;
            change((saved) => {
              const current = saved.journeys?.[slug] ?? [];
              return { ...saved, journeys: { ...saved.journeys, [slug]: checked ? [...new Set([...current, index])] : current.filter((item) => item !== index) } };
            });
          }} /> Mark as read</label>
        </div></li>;
    })}</ol>
    <button type="button" className="rn-btn" disabled={!ready || !progress.length} onClick={() => {
      if (confirm("Clear reading progress for this journey?")) change((saved) => ({ ...saved, journeys: { ...saved.journeys, [slug]: [] } }));
    }}>Restart journey</button>
  </article>;
}
