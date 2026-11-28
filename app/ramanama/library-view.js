"use client";

import { useEffect, useMemo, useState } from "react";

const base = "/ramanama/library";
const kinds = { book: "Book", booklet: "Booklet", prayer: "Prayer", section: "Section", set: "Multi-volume set" };
const label = { source: "View at source", print: "View print listing", download: "Download PDF", pending: "Source pending" };
const normalize = (text) => text.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

function Access({ book }) {
  const href = book.downloadUrl ?? book.sourceUrl;
  return href ? <a className="rn-btn" href={href} target="_blank" rel="noopener noreferrer" aria-label={label[book.access] + " for " + book.title + " (opens in a new tab)"}>{label[book.access]}</a> : <span className="rn-library-status">{label.pending}</span>;
}

function LibraryCard({ book }) {
  return <article className="rn-library-card">
    <small>{kinds[book.kind]}{book.language && " · " + book.language}</small>
    <h3><a href={base + "/book/" + book.slug}>{book.title}</a></h3>
    {book.author && <p>{book.author}</p>}
    {book.translator && <p>Translated by {book.translator}</p>}
    {book.source && <small>{book.source}</small>}
    <small>Register date {book.checkedOn}</small>
    <div className="rn-library-access"><Access book={book} /></div>
  </article>;
}

function LibraryPolicy() {
  return <article className="rn-editorial rn-guide rn-reading">
    <a href={base} className="rn-back">Back to Library</a>
    <header className="rn-heading"><h1>Library editorial policy</h1><p>How the catalogue describes its readings and their sources.</p></header>
    <h2>What the catalogue includes</h2>
    <p>Books, booklets, prayers, sections and multi-volume sets are listed separately by type. Sections of a single work are readings in their own right. Their inclusion counts toward the catalogue total.</p>
    <h2>What the access labels mean</h2>
    <p><strong>View at source</strong> opens the publisher, archive, or its listing. <strong>View print listing</strong> shows a printed edition. <strong>Source pending</strong> means the register has no link. A direct <strong>Download PDF</strong> label requires a recorded file check.</p>
    <h2>Reading and sharing</h2>
    <p>Books and prayers are served by their source sites and require internet access. The catalogue is available offline once the app is ready. Editions, translations and layouts can have different reuse terms. Consult the source before sharing a copy.</p>
    <p><a className="rn-media-link" href="mailto:sriram@sriramadvisory.com?subject=Rama%20Nama%20library%20correction">Report a broken link or suggest a correction</a></p>
  </article>;
}

export default function Library({ route, books, categories }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [language, setLanguage] = useState("");
  const [kind, setKind] = useState("");
  const [sort, setSort] = useState("relevance");
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => { window.removeEventListener("online", sync); window.removeEventListener("offline", sync); };
  }, []);

  const scope = route.startsWith("library/book/") ? "" : route.split("/")[1] ?? "";
  const selected = route.startsWith("library/book/") ? books.find(({ slug }) => route.endsWith("/" + slug)) : null;
  const scopeLabel = categories.find(([id]) => id === scope)?.[1];
  const visible = useMemo(() => {
    const words = normalize(query).split(" ").filter(Boolean);
    return books.map((book) => {
      const title = normalize([book.title, ...book.alternateTitles].join(" "));
      const searchable = normalize([book.title, book.author, book.translator, ...book.alternateTitles].filter(Boolean).join(" "));
      const variants = searchable.replace(/\b(?:rama|ram)\b/g, "ram rama").replace(/\b(?:jay|jai|jaya)\b/g, "jay jai jaya").replace(/\b(?:shri|shree|sri)\b/g, "shri shree sri");
      return { book, score: words.filter((word) => title.includes(word)).length, matches: words.every((word) => variants.includes(word)) };
    }).filter(({ book, matches }) => matches && (!(scope || category) || book.category === (scope || category)) && (!language || book.language === language) && (!kind || book.kind === kind))
      .sort((a, b) => sort === "title" ? a.book.title.localeCompare(b.book.title) : words.length ? b.score - a.score || a.book.title.localeCompare(b.book.title) : 0)
      .map(({ book }) => book);
  }, [books, query, category, language, kind, sort, scope]);
  const context = books.filter((book) => !(scope || category) || book.category === (scope || category));
  const languages = [...new Set(context.map(({ language }) => language).filter(Boolean))].sort();
  const reset = () => { setQuery(""); setCategory(""); setLanguage(""); setKind(""); setSort("relevance"); };

  if (route === "library/editorial-policy") return <LibraryPolicy />;
  if (selected) return <article className="rn-editorial rn-guide rn-reading">
    <a className="rn-back" href={base + "/" + selected.category}>Back to {categories.find(([id]) => id === selected.category)?.[1]}</a>
    <header className="rn-heading"><h1>{selected.title}</h1><p>{kinds[selected.kind]}{selected.language && " · " + selected.language}</p></header>
    {selected.description && <p>{selected.description}</p>}
    <dl className="rn-library-meta">
      {[["Author or attribution", selected.author], ["Translator", selected.translator], ["Edition", selected.edition], ["Source", selected.source], ["Format", selected.format], ["Pages", selected.pageCount], ["Source register date", selected.checkedOn], ["Reviewer", selected.reviewer]].filter(([, value]) => value).map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
    </dl>
    <Access book={selected} />
    {selected.rightsEvidenceUrl && <p><a className="rn-media-link" href={selected.rightsEvidenceUrl} target="_blank" rel="noopener noreferrer">Source permission information</a></p>}
    {selected.access === "pending" ? <p>A reading link has yet to be identified for this entry.</p> : selected.access === "print" ? <p>The register identifies a print edition.</p> : <p>{online ? "The source opens in a new tab." : "You’re offline. Reconnect to open the source."}</p>}
  </article>;

  return <div className="rn-library">
    {scope && <a className="rn-back" href={base}>All Library readings</a>}
    <header className="rn-heading"><h1>{scopeLabel ?? "Rama Nama Library"}</h1><p>Ramayana editions, writings on Rama Nama, and prayers to Rama and Hanuman.</p></header>
    {!online && <p className="rn-feedback" role="status">You’re offline. The catalogue is available here. Reconnect to open readings at their source.</p>}
    {!scope && <ul className="rn-library-counts" aria-label="Catalogue totals">{Object.entries(kinds).map(([type, name]) => {
      const n = books.filter((book) => book.kind === type).length;
      return n > 0 && <li key={type}>{n} {name.toLowerCase()}{n === 1 ? "" : "s"}</li>;
    })}</ul>}
    <div className="rn-library-filter rn-form">
      <label>Search<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Title, author or alternate spelling" /></label>
      {!scope && <label>Category<select value={category} onChange={(e) => { setCategory(e.target.value); setLanguage(""); setKind(""); }}><option value="">All categories</option>{categories.map(([id, name]) => <option value={id} key={id}>{name}</option>)}</select></label>}
      <label>Language<select value={language} onChange={(e) => setLanguage(e.target.value)}><option value="">All languages</option>{languages.map((value) => <option key={value}>{value}</option>)}</select></label>
      <label>Resource type<select value={kind} onChange={(e) => setKind(e.target.value)}><option value="">All types</option>{Object.entries(kinds).filter(([id]) => context.some((book) => book.kind === id)).map(([id,name]) => <option value={id} key={id}>{name}</option>)}</select></label>
      <label>Sort<select value={sort} onChange={(e) => setSort(e.target.value)}><option value="relevance">Relevance</option><option value="title">Title A–Z</option></select></label>
    </div>
    <div className="rn-library-summary"><p role="status">{visible.length} {visible.length === 1 ? "reading" : "readings"}</p><button className="rn-btn" onClick={reset}>Clear filters</button></div>
    {!visible.length && <p>Try another title or author, or clear the filters.</p>}
    {!scope && sort === "title" ? <div className="rn-library-grid">{visible.map((book) => <LibraryCard book={book} key={book.id} />)}</div> : categories.map(([id, name]) => {
      const entries = visible.filter((book) => book.category === id);
      if (!entries.length) return null;
      return <section className="rn-library-group" key={id}>
        {!scope && <h2><a href={base + "/" + id}>{name}</a></h2>}
        <div className="rn-library-grid">{entries.map((book) => <LibraryCard book={book} key={book.id} />)}</div>
      </section>;
    })}
    <a href={base + "/editorial-policy"} className="rn-media-link">Library editorial policy</a>
  </div>;
}


