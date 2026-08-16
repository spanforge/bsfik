"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Mail, Menu, MessageCircle, X } from "lucide-react";

const nav = [
  ["About", "#about"],
  ["Our work", "#work"],
  ["Books", "#books"],
  ["Traditions", "#traditions"],
  ["Contribute", "#support"],
  ["Contact", "#contact"],
];

const pillars = [
  { image: "/images/work-publish-v2.webp", title: "Publish", text: "Books and long-form guides that carry Indic thought into contemporary language — without flattening it into slogans." },
  { image: "/images/work-preserve-v2.webp", title: "Translate & Preserve", text: "Supporting careful translation and preservation of texts, commentaries and oral traditions at risk of being read by no one at all." },
  { image: "/images/work-teach-v2.webp", title: "Teach", text: "Study initiatives, guided reading and learning experiences designed to take engagement with Indic knowledge beyond passive consumption." },
  { image: "/images/work-gather-v2.webp", title: "Gather", text: "Small, unhurried public conversations — talks, reading circles and seminars held in rooms, not just on screens." },
];

const traditions = [
  ["१", "Vedānta", "The inquiry into what is real, and what merely appears to be."],
  ["२", "Nyāya", "Classical logic and the discipline of testing a claim before believing it."],
  ["३", "Sangam Tamil poetics", "Akam and puram — the inner life and the outer world, held in verse."],
  ["४", "Bhakti traditions", "Devotion as a method of knowing, not a substitute for it."],
  ["५", "Āyurveda", "A classical Indian knowledge tradition that understands health through an integrated view of body, mind, environment and way of living."],
  ["६", "Temple arts", "Architecture, sculpture and music as recorded, load-bearing philosophy."],
];

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "visible" : ""} ${className}`} style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}>{children}</div>;
}

function Danda({ light = false, large = false }) {
  return <span className={`danda ${light ? "danda-light" : ""} ${large ? "danda-large" : ""}`} aria-hidden="true">।</span>;
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef(null);
  const mobileNavRef = useRef(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    mobileNavRef.current?.querySelector("a")?.focus();
    document.body.classList.add("menu-open");
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-wrap">
          <a className="wordmark" href="#top" aria-label="BSFIK home">
            <svg className="brand-seal" viewBox="0 0 48 48" aria-hidden="true">
              <path className="seal-flame" d="M39 17c-3-4 0-8 3-12 4 6 3 10-3 12Z" />
              <path className="seal-wick" d="M33 22c3-1 5-3 7-6" />
              <path className="seal-rim" d="M6 23c9 4 20 4 29 0l8-2-6 6c-8 4-20 5-29 0l-2-4Z" />
              <path className="seal-bowl" d="M8 27c8 4 20 4 29 0-3 6-8 9-15 9S11 33 8 27Z" />
              <path className="seal-stem" d="M22 35v6" />
              <path className="seal-base" d="M15 43h14" />
            </svg>
            <strong className="brand-name">BSFIK</strong>
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <button ref={menuButtonRef} className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav ref={mobileNavRef} id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{nav.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>}
      </header>

      <main id="main-content">
      <section id="top" className="hero texture">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Bala Srinivasan Foundation for Indic Knowledge</p>
            <h1>Knowledge that was<br />built to be <em>lived</em>,<br />not shelved.</h1>
            <div className="hero-intro"><Danda large /><p>We publish, translate and teach the Indic intellectual traditions — from Vedānta to Sangam poetics — so they remain usable, not just remembered.</p></div>
            <div className="actions"><a className="button primary" href="/books">Read today’s chapter <ArrowRight size={16} /></a><a className="button ghost" href="#about">About the Foundation</a></div>
          </div>
          <figure className="diya-photo">
            <Image
              src="/images/bsfik-brass-diya.webp"
              alt="A lit traditional brass oil lamp"
              width={900}
              height={900}
              priority
              sizes="(max-width: 900px) 46vw, 300px"
            />
          </figure>
        </div>
      </section>

      <section id="about" className="section ruled">
        <Reveal className="narrow personal-note">
          <p className="eyebrow">About the Foundation</p>
          <h2 className="statement">A Personal Note</h2>
          <Danda />
          <div className="personal-note-copy">
            <p>Long before I understood the meaning of a Guru, I had already found my first gurus in my parents.</p>
            <p>Through their love, example, and quiet guidance, <strong>A. Srinivasan and Bala Srinivasan</strong> gave me the values that continue to shape my life.</p>
            <p>The <strong>Bala Srinivasan Foundation for Indic Knowledge</strong> is my humble offering of love and gratitude to them — and an attempt to carry forward the wisdom they taught me by the way they lived.</p>
            <p className="personal-note-close"><strong>My parents. My first teachers. My first gurus.</strong></p>
          </div>
        </Reveal>
      </section>

      <section id="work" className="section dim">
        <div className="container">
          <Reveal><p className="eyebrow">Our work</p><h2>Four ways we keep<br />a tradition alive</h2></Reveal>
          <div className="pillar-grid">{pillars.map(({ image, title, text }, i) => <Reveal key={title} delay={i * 80}><article className="card"><Image className="work-image" src={image} alt="" width={480} height={480} sizes="120px" /><h3>{title}</h3><p>{text}</p></article></Reveal>)}</div>
        </div>
      </section>

      <section id="books" className="section book-section">
        <div className="container book-grid">
          <Reveal className="book-stage"><div className="book-cover what-remains-cover"><small>A 31-day reading journey</small><span>WHAT<br />REMAINS?</span><em>Career wisdom from<br />Bhaja Govindam</em><small>Bala Srinivasan Foundation<br />for Indic Knowledge</small></div></Reveal>
          <Reveal>
            <p className="eyebrow gold">Now publishing · one chapter each day</p><h2>What Remains?</h2>
            <p className="book-copy">What can an eighth-century hymn teach us about a twenty-first-century career? Across 31 daily chapters, <em>Bhaja Govindam</em> becomes a clear-eyed guide to work, ambition, identity and the judgment that remains when a role changes.</p>
            <div className="actions"><a className="button book-button" href="/books">Begin with Chapter One <ArrowRight size={16} /></a></div>
          </Reveal>
        </div>
      </section>

      <section id="traditions" className="section">
        <div className="narrow wide"><Reveal><p className="eyebrow">What we draw on</p><h2>Streams of Indic Knowledge</h2></Reveal>
          <div className="tradition-list">{traditions.map(([num, name, note], i) => <Reveal key={name} delay={i * 45}><article><span>{num}</span><div><h3>{name}</h3><p>{note}</p></div></article></Reveal>)}</div>
        </div>
      </section>

      <section id="support" className="section dim">
        <div className="container support"><Reveal><p className="eyebrow">Contribute</p><h2>Keep the lamp lit</h2><p className="muted">Help us discover and preserve valuable sources of Indic knowledge. You can contribute by sharing rare books in digital form, articles, essays, translations, recorded speeches, lectures, interviews, archival material, or references that deserve wider attention.</p><p className="muted contribution-note">Please share only material that is in the public domain, that you own, or that you have permission to distribute. A link and a short note about why the resource matters are always helpful.</p><div className="actions"><a className="button primary" href="mailto:sriram@sriramadvisory.com?subject=Sharing%20a%20resource%20with%20BSFIK">Share by email <ArrowRight size={16} /></a><a className="button ghost" href="https://wa.me/919342229420?text=Hello%20Sriram%2C%20I%20would%20like%20to%20share%20a%20resource%20with%20BSFIK." target="_blank" rel="noreferrer"><MessageCircle size={16} /> Share on WhatsApp</a></div></Reveal></div>
      </section>

      <footer id="contact">
        <div className="container footer-grid"><div><p className="sanskrit">सा विद्या या विमुक्तये</p><p className="footer-muted">That which liberates — that alone is knowledge.</p><div className="contact-actions"><a className="button light email-link" href="mailto:sriram@sriramadvisory.com"><Mail size={15} /> sriram@sriramadvisory.com</a><a className="button light email-link" href="https://wa.me/919342229420?text=Hello%20Sriram%2C%20I%20am%20contacting%20you%20through%20the%20BSFIK%20website." target="_blank" rel="noreferrer" aria-label="Contact BSFIK on WhatsApp at +91 93422 29420"><MessageCircle size={15} /> +91 93422 29420</a></div></div><div><p className="eyebrow gold">Explore</p>{nav.slice(0, 5).map(([label, href]) => <a className="footer-link" key={href} href={href}>{label}</a>)}</div></div>
        <div className="container copyright"><span>© {new Date().getFullYear()} Bala Srinivasan Foundation for Indic Knowledge</span><span><Danda light /> Chennai, India</span></div>
      </footer>
      </main>
    </>
  );
}
