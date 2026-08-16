import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata = {
  title: "What Remains? | BSFIK Books",
  description: "Career wisdom from Adi Shankaracharya’s Bhaja Govindam, published one chapter a day for 31 days.",
};

const teaching = [
  "Adi Shankaracharya composed this verse in a single breath of compassion. He saw an elderly Brahmin scholar — a man of obvious intelligence — spending his remaining days memorising the intricate rules of Sanskrit grammar. Every conjugation, every declension, every exception committed to memory with the dedication of a lifetime.",
  "And Shankara was moved. Not because knowledge is wrong. Because the man had confused the map for the territory. He had mistaken the container for what it was meant to hold.",
  "The word moodha — fool — is not contempt. It is tenderness. Shankara is addressing himself as much as the scholar. The fool is not unintelligent. He is someone who has organised his entire existence around the wrong thing, and done it so thoroughly that he has forgotten there was ever another option.",
  "The grammar will not save you at the moment of death.",
  "This is the first teaching. And it is not about death. It is about the impermanence of every role we build our identity around. The Sanskrit scholar’s grammar is the eighth-century equivalent of today’s job title, today’s credentials, today’s performance rating. The question Shankara presses upon us is not abstract. It is immediate and personal:",
];

const career = [
  "This is not a hypothetical. Across every profession, the tools, structures, and systems around a role keep changing — reorganisations, mergers, new processes, shifting mandates — and each change quietly replaces the grammar people built their identity around.",
  "The routine documentation. The scheduled reports. The coordination tasks that once justified the role. The outputs that were, until recently, proof of your contribution. Each of these keeps getting redefined, outsourced, or absorbed into someone else’s job description.",
  "And most professionals do not notice until the question arrives in an unexpected form — a restructuring, a changed job description, a role that quietly narrows — and suddenly there is nothing obvious left to point to.",
  "But here is what that moment of stripping away actually reveals: it was never the grammar that made you valuable.",
  "It was the judgment underneath it. The ability to read a room and know what is actually being asked. The instinct to identify the real problem before anyone has named it. The capacity to make a decision when the data runs out and the situation still demands an answer.",
  "The market is beginning to understand this distinction. It is increasingly rewarding professionals who are known for their judgment. It is quietly capping those known only for their deliverables.",
  "Shankara’s suggestion is not that you abandon your role. It is that you stop mistaking it for yourself. The grammar is a tool. The judgment is you. When the grammar is reorganised, outsourced, or handed to someone else, the judgment does not go with it. It stays. But only if you have been cultivating it — and only if you know it is there.",
];

function SectionTitle({ number, children }) {
  return <div className="chapter-section-title"><span>{number}</span><h2>{children}</h2></div>;
}

export default function BooksPage() {
  return <main className="books-page">
    <header className="books-header">
      <Link className="wordmark" href="/"><strong className="brand-name">BSFIK</strong></Link>
      <Link className="back-home" href="/"><ArrowLeft size={15} /> Back to the foundation</Link>
    </header>

    <section className="book-hero"><div className="book-hero-inner">
      <p className="eyebrow gold">Books · A chapter a day for 31 days</p>
      <h1>What<br /><em>Remains?</em></h1>
      <p className="book-deck">What Adi Shankaracharya’s <i>Bhaja Govindam</i> teaches us about career, identity, and the work beneath the work.</p>
      <div className="release-note"><span>Now reading</span><strong>Chapter 01 of 31</strong></div>
    </div></section>

    <nav className="chapter-rail" aria-label="Book chapters"><div className="chapter-rail-inner">
      <div><span className="eyebrow">The reading journey</span><strong>New chapter every day</strong></div>
      <ol>{Array.from({ length: 31 }, (_, i) => <li key={i} className={i === 0 ? "available" : "locked"}><span>{String(i + 1).padStart(2, "0")}</span>{i === 0 ? "Read" : "Soon"}</li>)}</ol>
    </div></nav>

    <article className="chapter-article">
      <header className="chapter-heading"><p className="eyebrow">Chapter One · From Verse 1</p><h1>What would you be if your profession disappeared tomorrow?</h1><p className="chapter-intro">A reflection on the difference between the grammar of a role and the judgment of the person beneath it.</p></header>

      <section className="chapter-block verse-block"><SectionTitle number="01">The Verse</SectionTitle>
        <blockquote className="sanskrit-verse">Bhaja Govindam, Bhaja Govindam,<br />Govindam Bhaja Moodhamate<br />Sampraapte Sannihite Kaale,<br />Na Hi Na Hi Rakshati Dukrinkarane</blockquote>
        <p className="translation">“Seek Govinda, seek Govinda, seek Govinda, O fool! When the appointed time — death — comes, grammar rules will not save you.”</p>
      </section>

      <section className="chapter-block prose-block"><SectionTitle number="02">The Teaching</SectionTitle>
        {teaching.map((text) => <p key={text}>{text}</p>)}
        <blockquote className="pull-quote">If the role disappeared tomorrow — what would remain?</blockquote>
      </section>

      <figure className="chapter-figure"><Image src="/images/what-remains-chapter-01.png" alt="A profession dissolves, revealing the judgment that remains within the person" width={698} height={420} sizes="(max-width: 760px) 100vw, 698px" /><figcaption>The grammarian was never grammar. · <i>Bhaja Govindam</i>, Verse 1</figcaption></figure>

      <section className="chapter-block prose-block"><SectionTitle number="03">The Career Lens</SectionTitle>
        <div className="work-list"><span>The status update you sent this morning.</span><span>The inbox you cleared last night.</span><span>The meeting you prepared for all week.</span></div>
        <blockquote className="pull-quote">What would you be if all of that disappeared tomorrow?</blockquote>
        {career.slice(0, 5).map((text) => <p key={text}>{text}</p>)}
        <p className="cadence">That is not in the output.<br />That is not in the process.<br /><strong>That is the person underneath the role.</strong></p>
        {career.slice(5).map((text) => <p key={text}>{text}</p>)}
      </section>

      <section className="reflection-grid">
        <div className="reflection-card mirror"><span>04</span><h2>The Mirror</h2><p>Sit quietly for five minutes. Then answer this honestly: if your job title were removed and replaced only with a description of the actual judgment you exercised over the last year — what would it say? What would people seek you out for, if the role no longer explained it?</p></div>
        <div className="reflection-card move"><span>05</span><h2>The Move</h2><p>This week, identify one decision you made that required genuine judgment — not process-following, not output-production, not coordination. Write it down in two sentences. That is the beginning of knowing what you actually bring. Add one entry every week.</p></div>
      </section>

      <footer className="chapter-close"><p>The title belongs to the company.<br />The calendar belongs to the role.<br /><strong>The judgment belongs to you.</strong></p><div><span>Tomorrow · Chapter 02</span><span className="next-disabled">The next reflection is on its way <ArrowRight size={15} /></span></div></footer>
    </article>
  </main>;
}
