"use client";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { BookOpen, Circle, Flame, Headphones, House, Menu, Settings2, Timer, Infinity as InfinityIcon, RotateCcw, Minus, Maximize, NotebookPen, CalendarDays, Download, ChevronRight, Flower2, Tv } from "lucide-react";
import { base, mantras, tracks } from "./catalogue";
import { content } from "./content";
import { audioGroups, videoGroups } from "./media";
import { elapsed, finish, initial, localDate, preferences, routine, transact, validateBackup } from "./storage";
import Library from "./library-view";
import BrandSeal from "../../components/brand-seal";
import "./rama.css";

const nav = [["", "Home", House], ["chant", "Chant", Circle], ["listen", "Listen", Headphones], ["watch", "Watch", Tv], ["learn", "Learn", BookOpen], ["library", "Library", BookOpen], ["more", "More", Menu]];
const more = [
  ["Practice", [["mantras", "Mantras", Flower2], ["practice", "Daily Practice", CalendarDays], ["sadhana", "My Sadhana", Circle], ["journal", "Journal", NotebookPen]]],
  ["App settings", [["settings", "Settings", Settings2], ["offline", "Offline library", Download], ["settings/backup", "Backup and restore", Download], ["install", "Install Rama Nama", Download]]],
  ["About", [["about", "About BSFIK", Flame], ["privacy", "Privacy", BookOpen]]],
];
const practiceRoute = (mode) => mode === "count" ? "chant" : "chant/" + mode;
function sessionSummary(session) {
  if (session.mode === "timer") return duration(session.target * 60000 - elapsed(session)) + " remaining";
  if (session.hidden) return "Count-free practice";
  return session.mode === "count" ? session.count + " of " + session.target * session.rounds + " chants" : session.count + " chants";
}
const url = (path = "") => base + (path ? "/" + path : "");
const duration = (ms) => {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
};
const getMantra = (slug) => mantras.find((mantra) => mantra.slug === slug) ?? mantras[2];

function Link({ to, children, className = "" }) {
  return <a href={url(to)} className={className}>{children}</a>;
}

function Heading({ title, children }) {
  return <header className="rn-heading"><h1>{title}</h1>{children && <p>{children}</p>}</header>;
}

function Tile({ to, title, icon: Icon, children }) {
  return <Link to={to} className="rn-tile"><span className="rn-tile-icon"><Icon size={22} /></span><span><strong>{title}</strong>{children && <small>{children}</small>}</span><ChevronRight size={17} className="rn-chevron" /></Link>;
}

export default function PracticeApp({ route, library }) {
  const [state, setState] = useState(initial);
  const [prefs, setPrefs] = useState(preferences);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [focus, setFocus] = useState(false);
  const [offline, setOffline] = useState(false);
  const [online, setOnline] = useState(true);
  const channel = useRef(null);
  const revision = useRef(-1);
  const accept = (next) => {
    if (next.revision >= revision.current) {
      revision.current = next.revision;
      setState(next);
    }
  };
  useEffect(() => {
    const loadPreferences = () => {
      try { setPrefs({ ...preferences, ...JSON.parse(localStorage.getItem("rama-preferences")) }); } catch {}
    };
    const sync = () => transact().then(accept).then(() => setReady(true)).catch(() => setError("Practice storage is unavailable in this browser."));
    const connectivity = () => setOnline(navigator.onLine);
    const verify = () => navigator.serviceWorker?.controller?.postMessage("readiness");
    const message = (event) => { if (event.data?.type === "rama-readiness") setOffline(event.data.ready); };
    loadPreferences();
    sync();
    connectivity();
    if ("BroadcastChannel" in window) {
      channel.current = new BroadcastChannel("rama-practice");
      channel.current.onmessage = sync;
    }
    window.addEventListener("storage", sync);
    window.addEventListener("storage", loadPreferences);
    window.addEventListener("focus", sync);
    window.addEventListener("online", connectivity);
    window.addEventListener("offline", connectivity);
    navigator.serviceWorker?.addEventListener("message", message);
    navigator.serviceWorker?.addEventListener("controllerchange", verify);
    navigator.serviceWorker?.register(url("sw.js?v=" + process.env.NEXT_PUBLIC_RAMA_BUILD), { scope: base }).then(verify).catch(() => {});
    return () => {
      channel.current?.close();
      channel.current = null;
      window.removeEventListener("storage", sync);
      window.removeEventListener("storage", loadPreferences);
      window.removeEventListener("focus", sync);
      window.removeEventListener("online", connectivity);
      window.removeEventListener("offline", connectivity);
      navigator.serviceWorker?.removeEventListener("message", message);
      navigator.serviceWorker?.removeEventListener("controllerchange", verify);
    };
  }, []);

  async function change(update) {
    try {
      const before = revision.current;
      const next = await transact(update);
      accept(next);
      if (next.revision > before) {
        channel.current?.postMessage(next.revision);
        try { localStorage.setItem("rama-revision", String(next.revision)); } catch {}
      }
      return next;
    } catch {
      setError("The change could not be saved. Please try again.");
      return null;
    }
  }

  async function preference(key, value) {
    const next = { ...prefs, [key]: value };
    try {
      if (key === "history" && !value) {
        if (!confirm("Turn off history and delete saved practice sessions?")) return;
        if (!(await change((saved) => ({ ...saved, history: [] })))) return;
      }
      localStorage.setItem("rama-preferences", JSON.stringify(next));
      setPrefs(next);
    } catch { setError("Preferences could not be saved."); }
  }

  const section = route.split("/")[0];
  const article = content.find(({ category, id }) => route === category + "/" + id);
  let screen;
  if (!route) screen = <Home active={state.active} offline={offline} restart={async () => {
    const active = state.active;
    if (!active || !confirm("End this session and set up a new practice?")) return;
    const result = await change((saved) => saved.active?.id === active.id ? finish(saved, saved.active, prefs.history, false) : undefined);
    if (result && !result.active) location.href = url("chant");
  }} />;
  else if (library) screen = <Library route={route} {...library} />;
  else if (section === "chant") screen = <Chant {...{ route, state, prefs, ready, change, focus, setFocus, setNotice }} />;
  else if (article) screen = <ContentArticle article={article} />;
  else if (section === "mantras") {
    const selected = route.split("/")[1];
    const mantra = selected && getMantra(selected);
    screen = mantra ? <MantraPage mantra={mantra} /> : <><Heading title="Mantras">Choose a name or invocation for your practice.</Heading><div className="rn-list">{mantras.map(({ name, slug, meaning }) => <Tile key={slug} to={"mantras/" + slug} title={name} icon={Flower2}>{meaning}</Tile>)}</div></>;
  } else if (section === "listen") {
    const track = tracks.find(({ id }) => route === "listen/" + id);
    screen = track ? <Player track={track} /> : <Listen />;
  } else if (route === "watch") screen = <Watch progress={state.geetavali} />;
  else if (route === "watch/geetavali-ramayan") screen = <DiscourseSeries progress={state.geetavali} change={change} ready={ready} />;
  else if (route === "learn") screen = <Learn />;
  else if (route === "wisdom" || route === "scriptures") screen = <ReadingCollection category={route} />;
  else if (route === "more") screen = <div className="rn-directory"><Heading title="More" /><div className="rn-directory-groups">{more.map(([group, items]) => <section key={group} className="rn-directory-group"><h2>{group}</h2>{items.map(([to,title,icon]) => <Tile key={to} {...{to,title,icon}} />)}</section>)}</div></div>;
  else if (route === "practice") screen = <Routine {...{ state, change, ready }} />;
  else if (route === "sadhana") screen = <History {...{ state, prefs, change, preference, ready }} />;
  else if (section === "journal") screen = <Journal {...{ route, state, ready, change, setNotice }} />;
  else if (route === "settings") screen = <Settings {...{ prefs, preference }} />;
  else if (route === "settings/backup") screen = <Backup {...{ ready, change, setNotice }} />;
  else if (route === "offline") screen = <><Heading title="Offline library">{offline ? "Core practice is ready offline." : online ? "Core practice files are being checked." : "Connect to the internet to prepare offline practice."}</Heading><div className="rn-panel"><h2>Core practice</h2><p>Chanting, the mantra catalogue and personal records are available after the app files have been saved. Your browser can reclaim this storage.</p><div className="rn-actions"><button className="rn-btn" onClick={async () => { const registration = await navigator.serviceWorker?.getRegistration(base); if (registration?.active) registration.active.postMessage("prepare"); else setNotice("Reload when connected to prepare offline practice."); }}>Check or retry</button><button className="rn-btn" onClick={async () => { const saved = await navigator.storage?.persist?.(); setNotice(saved ? "Persistent storage granted." : "Persistent storage is unavailable."); }}>Request persistent storage</button><button className="rn-btn" onClick={async () => { const storage = await navigator.storage?.estimate?.(); setNotice(storage?.usage === undefined ? "Storage estimate unavailable." : "Storage used on this site: " + Math.round(storage.usage / 1024) + " KB."); }}>Check storage usage</button></div><h2>Recordings</h2>{tracks.length ? tracks.map((track) => <Tile key={track.id} to={"listen/" + track.id} title={track.title} icon={Headphones} />) : <p>Recordings are forthcoming.</p>}</div></>;
  else if (route === "install") screen = <><Heading title="Install Rama Nama" /><div className="rn-panel"><h2>Android</h2><p>Open this page in Chrome. Open the browser menu and choose Install app or Add to Home screen.</p><h2>iPhone and iPad</h2><p>Open this page in Safari. Choose Share, then Add to Home Screen. Confirm by choosing Add.</p></div></>;
  else if (route === "about") screen = <><Heading title="About Rama Nama">A digital spiritual offering from the Bala Srinivasan Foundation for Indic Knowledge.</Heading><div className="rn-panel"><h2>Chant. Remember. Live the Dharma.</h2><p>Rama Nama brings together Nama (chanting), Smarana (remembrance), Bhakti (devotion) and Dharma (living Rama’s values).</p><p>Rama Nama is free to use and requires no registration. Videos on Watch are provided by YouTube and may include ads.</p><p>The Lord Rama illustration was created for Rama Nama using ImageGen.</p><div className="rn-actions"><a className="rn-btn" href="/">Visit BSFIK</a><a className="rn-btn" href="mailto:sriram@sriramadvisory.com?subject=Rama%20Nama%20correction">Report a broken link or suggest a correction</a></div></div></>;
  else screen = <><Heading title="Privacy" /><div className="rn-panel"><h2>Practice stays on this device</h2><p>Sessions, journal entries, routines, discourse progress and preferences are stored by your browser. People with access to this browser profile may be able to read them. The browser may clear the data.</p><p>Rama Nama uses no behavioural analytics. The hosting provider may process ordinary request information. Backup files contain private records and should be kept securely.</p><p>Opening a publisher recording or YouTube player connects to that service. Its privacy terms apply, and YouTube may show ads.</p><Link to="settings/backup" className="rn-btn">Export or erase practice data</Link></div></>;

  const current = ["wisdom", "scriptures"].includes(section) ? "learn" : nav.some(([path]) => path === section) ? section : "more";
  return <div className={"rn-app" + (prefs.comfort ? " rn-comfort" : "")} data-theme={prefs.theme}>
    <a className="skip-link" href="#rama-main">Skip to content</a>
    {!focus && <header className="rn-header"><div className="rn-wrap rn-header-inner"><Link className="rn-brand"><BrandSeal /><span>Rama Nama<small>A BSFIK OFFERING</small></span></Link><nav className="rn-nav" aria-label="Main navigation">{nav.map(([to, label, Icon]) => <a key={to} href={url(to)} aria-current={current === to ? "page" : undefined}><Icon size={18} /><span>{label}</span></a>)}</nav><Link to="settings" className="rn-settings" ><Settings2 size={20} /><span className="rn-sr">Settings</span></Link></div></header>}
    <main id="rama-main" className={"rn-wrap rn-main" + (!route ? " rn-home" : "")} tabIndex={-1}>{error && <p className="rn-feedback" role="alert">{error}</p>}{notice && <p className="rn-feedback" role="status">{notice} <button className="rn-text" onClick={() => setNotice("")}>Dismiss</button></p>}{["chant", "learn", "mantras", "wisdom", "scriptures", "listen", "watch", "library"].includes(section) && <div className="rn-display-tools"><button className="rn-btn" aria-pressed={prefs.comfort} onClick={() => preference("comfort", !prefs.comfort)}>Larger text</button></div>}{screen}</main>
    {!focus && <footer className="rn-footer"><div className="rn-wrap"><span>Rama Nama · An offering from <a href="/">BSFIK</a></span><span><Link to="privacy">Privacy</Link><Link to="about">About</Link></span></div></footer>}
  </div>;
}

function Home({ active, offline, restart }) {
  return <>
    <section className="rn-hero">
      <picture className="rn-hero-art"><source media="(max-width: 639px)" srcSet="/ramanama/lord-rama-mobile.webp" /><img src="/ramanama/lord-rama.webp" alt="Devotional painting of Lord Rama with a golden halo and bow" width={1320} height={880} fetchPriority="high" /></picture>
      <div className="rn-hero-copy">
        <span className="rn-greeting"><Flower2 size={18} /> Jai Sri Rama</span>
        <h1>Rama Nama</h1>
        <p className="rn-tagline">Chant. Remember.<br /> Live the Dharma.</p>
        <p className="rn-hero-intro">Chant the name of Sri Rama, explore the mantras, and read at your own pace.</p>
        <div className="rn-actions">
          <Link to={active ? practiceRoute(active.mode) : "chant"} className="rn-btn rn-primary">{active ? "Resume practice" : "Begin Chanting"}</Link>
          {active ? <button className="rn-btn" onClick={restart}>Start anew</button> : <Link to="mantras" className="rn-btn">Explore mantras</Link>}
        </div>
        {active && <p className="rn-hero-session">{getMantra(active.mantra).name} · {sessionSummary(active)}</p>}
      </div>
    </section>
    <section className="rn-reflection rn-home-reflection" aria-label="Daily reflection">
      <span className="rn-ornament" aria-hidden="true"><Flower2 size={24} /></span>
      <p>May the remembrance of Sri Rama<br className="rn-reflection-break" /> remain with you throughout the day.</p>
    </section>
    <section className="rn-home-practice">
      <h2>Explore your practice</h2>
      <div className="rn-grid rn-home-grid">
        <Tile to="chant?target=11" icon={Circle} title="Try 11 chants">Begin with a short round of Rama Nama.</Tile>
        <Tile to="learn/first-chant" icon={BookOpen} title="Your first chant">A short guide to starting your practice.</Tile>
        <Tile to="mantras" icon={Flower2} title="Explore mantras">Read the words and their meanings.</Tile>
        <Tile to="library" icon={BookOpen} title="Library">Browse Rama and Hanuman readings by subject.</Tile>
        <Tile to="practice" icon={CalendarDays} title="Daily Practice">Shape a routine that fits your day.</Tile>
        <Tile to="sadhana" icon={Circle} title="My Sadhana">Keep an optional, private record.</Tile>
      </div>
    </section>
    {offline && <Link to="offline" className="rn-btn"><Download size={17} /> Ready for offline practice</Link>}
  </>;
}

function Chant({ route, state, prefs, ready, change, focus, setFocus, setNotice }) {
  const mode = route.endsWith("/timer") ? "timer" : route.endsWith("/continuous") ? "continuous" : "count";
  const active = state.active;
  const session = active?.mode === mode ? active : null;
  const [mantra, setMantra] = useState("");
  const [target, setTarget] = useState(mode === "timer" ? 5 : 108);
  const [rounds, setRounds] = useState(1);
  const [custom, setCustom] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [now, setNow] = useState(0);
  const [reflection, setReflection] = useState(false);
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const queuedTaps = useRef(0);
  const drainingTaps = useRef(false);
  const tapArea = useRef(null);
  const startControl = useRef(null);
  const reflectionTitle = useRef(null);
  const audio = useRef(null);
  const lock = useRef(null);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const choice = params.get("mantra");
    if (mode === "count" && params.get("target") === "11") setTarget(11);
    if (mantras.some(({ slug }) => slug === choice)) setMantra(choice);
  }, []);
  useEffect(() => {
    if (mode !== "timer" || !session) return;
    const tick = () => setNow(Date.now());
    tick();
    const timer = setInterval(tick, 250);
    return () => clearInterval(timer);
  }, [mode, session]);
  useEffect(() => {
    const acquire = async () => {
      if (!focus || !session?.running || document.visibilityState !== "visible") return;
      try { lock.current = await navigator.wakeLock?.request("screen"); } catch {}
    };
    acquire();
    document.addEventListener("visibilitychange", acquire);
    return () => { document.removeEventListener("visibilitychange", acquire); lock.current?.release().catch(() => {}); };
  }, [focus, Boolean(session?.running)]);

  useEffect(() => {
    tapArea.current?.focus({ preventScroll: true });
  }, [session?.id]);
  useEffect(() => {
    if (reflection) reflectionTitle.current?.focus();
  }, [reflection]);

  function cue() {
    if (prefs.vibration) navigator.vibrate?.(90);
    const context = audio.current;
    if (prefs.sound && context?.state === "running") {
      const bell = context.createOscillator();
      const volume = context.createGain();
      bell.frequency.value = 660;
      volume.gain.setValueAtTime(0.12, context.currentTime);
      volume.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.7);
      bell.connect(volume).connect(context.destination);
      bell.start();
      bell.stop(context.currentTime + 0.7);
    }
  }
  function prepareCue() {
    if (prefs.sound && window.AudioContext) {
      audio.current ??= new AudioContext();
      audio.current.resume().catch(() => {});
    }
  }
  async function perform(update, final = false, completed = false) {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    let accepted = false;
    try {
      await change((saved) => {
        if (saved.active?.id !== active?.id || saved.revision !== state.revision) return;
        accepted = true;
        return update(saved);
      }).then((result) => {
        if (result && accepted && final) {
          setReflection(true);
          if (completed) cue();
        }
        if (result && !accepted) setNotice("Practice was updated in another tab. Try again with the latest count.");
      });
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }
  const remaining = session && session.target * 60000 - elapsed(session, now);
  useEffect(() => {
    if (mode === "timer" && session && remaining <= 0 && !busy) perform((saved) => finish(saved, saved.active, prefs.history, true), true, true);
  }, [mode, remaining, session, busy]);

  const visibleMantra = session?.mantra ?? (mantra || prefs.mantra);
  const countFree = session?.hidden ?? hidden;
  const starts = (shortRound = false) => {
    prepareCue();
    setReflection(false);
    perform((saved) => {
      const time = Date.now();
      return { ...saved, active: { id: crypto.randomUUID(), mode, date: localDate(time), zone: Intl.DateTimeFormat().resolvedOptions().timeZone, started: time, running: time, ms: 0, count: 0, canUndo: false, mantra: visibleMantra, target: mode === "continuous" ? 0 : shortRound ? 11 : target, rounds: mode === "count" && !shortRound ? rounds : 1, hidden } };
    });
  };
  async function advance() {
    if (!session || (pending.current && !drainingTaps.current)) return;
    prepareCue();
    queuedTaps.current += 1;
    if (pending.current) return;
    pending.current = true;
    drainingTaps.current = true;
    setBusy(true);
    try {
      while (queuedTaps.current) {
        const count = queuedTaps.current;
        queuedTaps.current = 0;
        let completed = false;
        const result = await change((saved) => {
          if (saved.active?.id !== session.id) return;
          const limit = mode === "count" ? saved.active.target * saved.active.rounds : Infinity;
          const next = { ...saved.active, count: Math.min(limit, saved.active.count + count), canUndo: true };
          completed = next.count >= limit;
          return completed ? finish(saved, next, prefs.history, true) : { ...saved, active: next };
        });
        if (completed && result) {
          setReflection(true);
          cue();
        }
        if (!result || result.active?.id !== session.id) break;
      }
    } finally {
      queuedTaps.current = 0;
      drainingTaps.current = false;
      pending.current = false;
      setBusy(false);
    }
  }
  const stop = (save) => {
    if (pending.current || !confirm(save ? "End this practice session?" : "Reset this session and clear its progress?")) return;
    perform((saved) => save ? finish(saved, saved.active, prefs.history, false) : { ...saved, active: null }, save);
  };

  return <div className="rn-chant">
    <Heading title="Japa" />
    {!focus && !session && !reflection && <nav className="rn-tabs" aria-label="Practice mode">{[["chant","Counted",Circle],["chant/timer","Timed",Timer],["chant/continuous","Continuous",InfinityIcon]].map(([to, label, Icon]) => <a href={url(to)} key={to} aria-current={route === to ? "page" : undefined}><Icon size={17} />{label}</a>)}</nav>}
    <section className={"rn-panel rn-chant-panel" + (session ? " rn-active-practice" : "")}>
      {reflection && !active ? <div className="rn-reflection"><Flower2 size={32} /><h2 tabIndex={-1} ref={reflectionTitle}>Silent reflection</h2><p>May the remembrance of Sri Rama remain with you throughout the day.</p><button className="rn-btn" onClick={() => { setReflection(false); requestAnimationFrame(() => startControl.current?.focus()); }}>New practice</button></div> : <><h2 className="rn-mantra">{getMantra(visibleMantra).name}</h2>
      {!ready ? <p>Opening practice storage…</p> : active && !session ? <div><p>{getMantra(active.mantra).name} · {sessionSummary(active)}</p><div className="rn-actions"><Link to={practiceRoute(active.mode)} className="rn-btn rn-primary">Resume practice</Link><button className="rn-btn" onClick={() => { if (!busy && confirm("End this session and set up a new practice?")) perform((saved) => finish(saved, saved.active, prefs.history, false)); }}>Start anew</button></div></div> : !session ? <>
        <p className="rn-practice-summary">{mode === "timer" ? target + " minutes" : mode === "count" ? target + " chants · " + rounds + (rounds === 1 ? " round" : " rounds") : "Open-ended practice"}{hidden && mode !== "timer" ? " · Count-free" : ""}</p>
        <div className="rn-actions rn-japa-start"><button ref={startControl} className="rn-btn rn-primary rn-start" disabled={busy || !Number.isInteger(target) || target < 1 || target > 100000 || (mode === "count" && (!Number.isInteger(rounds) || rounds < 1 || rounds > 100))} onClick={() => starts()}>{mode === "count" ? "Begin Japa" : "Begin practice"}</button>{mode === "count" && (target !== 11 || rounds !== 1) && <button className="rn-btn" disabled={busy} onClick={() => starts(true)}>Try 11 chants</button>}</div>
        {mode === "count" && target === 11 && <div className="rn-actions"><Link to="listen#shriram-jai-ram" className="rn-media-link">Hear the recommended chant</Link><Link to="learn/first-chant" className="rn-media-link">Your first chant</Link></div>}
        <details className="rn-practice-options"><summary>Change practice</summary><div className="rn-form">
        <label>Mantra<select value={visibleMantra} onChange={(e) => setMantra(e.target.value)}>{mantras.map(({ slug, name }) => <option key={slug} value={slug}>{name}</option>)}</select></label>
        {mode !== "continuous" && <label>{mode === "timer" ? "Duration" : "Target"}<select value={custom ? "custom" : target} onChange={(e) => { setCustom(e.target.value === "custom"); if (e.target.value !== "custom") setTarget(Number(e.target.value)); }}>{(mode === "timer" ? [5,10,15,30,60] : [11,27,54,108]).map((number) => <option key={number} value={number}>{number} {mode === "timer" ? "minutes" : "chants"}</option>)}{mode === "count" && <option value="custom">Custom</option>}</select></label>}
        {custom && <label>Custom target<input type="number" min={1} max={100000} value={target || ""} onChange={(e) => setTarget(Number(e.target.value))} /></label>}
        {mode === "count" && <label>Rounds<input type="number" min={1} max={100} value={rounds || ""} onChange={(e) => setRounds(Number(e.target.value))} /></label>}
        {mode !== "timer" && <label className="rn-check"><input type="checkbox" checked={hidden} onChange={(e) => setHidden(e.target.checked)} />Count-free practice</label>}
        </div></details></> : <>
        {mode === "timer" ? <><p className="rn-count" aria-label="Time remaining">{duration(remaining)}</p><p className="rn-tap-instruction">Time remaining</p><button ref={tapArea} className="rn-btn rn-primary" disabled={busy} onClick={() => { prepareCue(); perform((saved) => ({ ...saved, active: { ...saved.active, ms: elapsed(saved.active), running: saved.active.running ? null : Date.now() } })); }}>{session.running ? "Pause" : "Resume"}</button></> : <>
          {mode === "count" && !countFree && <div className="rn-beads" aria-hidden="true">{Array.from({ length: 27 }, (_, index) => <span data-filled={index < Math.floor(27 * (session.count % session.target) / session.target)} key={index} />)}</div>}
          <button className="rn-tap" ref={tapArea} onClick={advance}>{countFree ? <Flower2 size={48} /> : <span className="rn-count">{session.count}</span>}<span>{mode === "count" && !countFree ? "of " + session.target * session.rounds : "Tap to chant"}</span></button>
          <p className="rn-tap-instruction">Tap once after each complete repetition.</p>
          {mode === "count" && !countFree && session.rounds > 1 && <p>Round {Math.floor(session.count / session.target) + 1} of {session.rounds} · {session.target} chants per round</p>}
        </>}
        <div className="rn-session-tools">
          {mode !== "timer" && <><button className="rn-btn" disabled={busy || !session.canUndo} onClick={() => perform((saved) => ({ ...saved, active: { ...saved.active, count: saved.active.count - 1, canUndo: false } }))}><Minus size={16} />Undo</button><button className="rn-btn" disabled={busy} aria-pressed={countFree} onClick={() => perform((saved) => ({ ...saved, active: { ...saved.active, hidden: !saved.active.hidden } }))}>{countFree ? "Show count" : "Hide count"}</button></>}
          <details className="rn-session-options"><summary>Session options</summary><button className="rn-btn" disabled={busy} onClick={() => stop(false)}><RotateCcw size={16} />Reset progress</button></details>
        </div>
        <div className="rn-session-end"><button className="rn-btn" disabled={busy} onClick={() => stop(true)}>End practice</button>
        </div>
      </>}</>}
    </section>
    <div className="rn-actions"><button className="rn-btn" onClick={() => setFocus(!focus)}><Maximize size={17} />{focus ? "Exit focus mode" : "Focus mode"}</button>{focus && <button className="rn-btn" onClick={() => { if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {}); else document.documentElement.requestFullscreen?.().catch(() => {}); }}>Toggle fullscreen</button>}</div>
  </div>;
}

function Routine({ state, change, ready }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState([]);
  const items = state.routine ?? routine;
  const day = localDate();
  const field = (id, key, value) => setDraft(draft.map((item) => item.id === id ? { ...item, [key]: value } : item));
  return <><Heading title="Daily Practice">An optional routine for making time for remembrance.</Heading><div className="rn-panel">
    {editing ? <form className="rn-form" onSubmit={async (event) => { event.preventDefault(); if (await change((saved) => ({ ...saved, routine: draft }))) setEditing(false); }}>
      {draft.map((item) => <fieldset key={item.id}><legend>{item.name || "Practice"}</legend><label>Name<input required maxLength={80} value={item.name} onChange={(e) => field(item.id, "name", e.target.value)} /></label><label>Time<input required type="time" value={item.time} onChange={(e) => field(item.id, "time", e.target.value)} /></label><label>Target chants<input required type="number" min="0" max="100000" value={item.target} onChange={(e) => field(item.id, "target", Number(e.target.value))} /></label><label className="rn-check"><input type="checkbox" checked={item.enabled} onChange={(e) => field(item.id, "enabled", e.target.checked)} />Show in routine</label></fieldset>)}
      <div className="rn-actions"><button type="button" className="rn-btn" onClick={() => setDraft([...draft, { id: crypto.randomUUID(), name: "", time: "08:00", target: 0, enabled: true }])}>Add practice</button><button className="rn-btn rn-primary">Save routine</button><button type="button" className="rn-btn" onClick={() => setEditing(false)}>Cancel</button></div>
    </form> : <><h2>Today’s practice</h2>{items.filter(({ enabled }) => enabled).map(({ id, name, time, target }) => {
      const key = day + "/" + id;
      return <label className="rn-routine-row" key={id}><input type="checkbox" checked={Boolean(state.checks[key])} disabled={!ready} onChange={(e) => { const checked = e.target.checked; change((saved) => ({ ...saved, checks: { ...saved.checks, [key]: checked } })); }} /><span><strong>{name}</strong><small>{time}{target ? " · " + target + " chants" : ""}</small></span></label>;
    })}<button className="rn-btn" disabled={!ready} onClick={() => { setDraft(items); setEditing(true); }}>Customise routine</button></>}
  </div></>;
}

function History({ state, prefs, change, preference, ready }) {
  const [range, setRange] = useState(7);
  const since = new Date();
  since.setDate(since.getDate() - range + 1);
  const rows = state.history.filter(({ date }) => date >= localDate(since.getTime()));
  return <><Heading title="My Sadhana">An optional, private record of your practice.</Heading><div className="rn-panel rn-form">
    {!prefs.history ? <><p>Turn on history to save the mantra, chant count, and duration of future sessions on this device.</p><button className="rn-btn rn-primary" disabled={!ready} onClick={() => preference("history", true)}>Enable practice history</button></> : <><label>Period<select value={range} onChange={(e) => setRange(Number(e.target.value))}><option value={1}>Today</option><option value={7}>Last 7 days</option><option value={30}>Last 30 days</option></select></label>{rows.length ? <><p>{rows.length} sessions · {rows.reduce((total, row) => total + row.count, 0)} manual chants · {duration(rows.reduce((total, row) => total + row.ms, 0))} elapsed (minutes:seconds)</p><ul className="rn-records">{rows.map((row) => <li key={row.id}><div><strong>{getMantra(row.mantra).name}</strong><small>{row.date} · {row.mode === "timer" ? "Timed practice" : row.count + (row.count === 1 ? " chant" : " chants")} · {row.completed ? "Completed" : "Ended early"}</small></div><button className="rn-btn" onClick={() => { if (confirm("Delete this practice record?")) change((saved) => ({ ...saved, history: saved.history.filter(({ id }) => id !== row.id) })); }}>Delete</button></li>)}</ul></> : <p>No saved sessions in this period.</p>}</>}
  </div></>;
}

function Journal({ route, state, ready, change, setNotice }) {
  const [selected, setSelected] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [date, setDate] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    if (!ready || loaded || route !== "journal/entry") return;
    const id = new URLSearchParams(location.hash.slice(1)).get("id");
    const entry = state.journal.find((item) => item.id === id);
    if (id && !entry) setMissing(true);
    setSelected(entry?.id ?? "");
    setTitle(entry?.title ?? "");
    setContent(entry?.content ?? "");
    setDate(entry?.date ?? localDate());
    setLoaded(true);
  }, [route, ready, loaded, state.journal]);
  if (route === "journal") return <><Heading title="Journal">A private place for reflections.</Heading><Link to="journal/entry" className="rn-btn rn-primary">New reflection</Link><div className="rn-list">{[...state.journal].sort((a,b) => b.date.localeCompare(a.date) || b.updated - a.updated).map((entry) => <Tile key={entry.id} to={"journal/entry#id=" + encodeURIComponent(entry.id)} icon={NotebookPen} title={entry.title || "Untitled reflection"}>{entry.date}</Tile>)}{ready && !state.journal.length && <p>No reflections saved yet.</p>}</div></>;
  return <><Link to="journal" className="rn-back">All reflections</Link><Heading title={selected ? "Edit reflection" : "New reflection"} />{missing ? <p>This reflection could not be found.</p> : loaded && <form className="rn-panel rn-form" onSubmit={async (event) => {
    event.preventDefault();
    if (!content.trim()) return;
    const entry = { id: selected || crypto.randomUUID(), title: title.trim(), content, date, updated: Date.now() };
    if (await change((saved) => ({ ...saved, journal: [entry, ...saved.journal.filter(({ id }) => id !== entry.id)] }))) {
      if (!selected) window.history.replaceState(null, "", url("journal/entry#id=" + entry.id));
      setSelected(entry.id);
      setNotice("Reflection saved on this device.");
    }
  }}><label>Date<input type="date" required value={date} onChange={(e) => setDate(e.target.value)} /></label><label>Title (optional)<input maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} /></label><label>Reflection<textarea rows={8} required maxLength={10000} value={content} onChange={(e) => setContent(e.target.value)} /></label><div className="rn-actions"><button className="rn-btn rn-primary" disabled={!content.trim()}>Save reflection</button>{selected && <button type="button" className="rn-btn" onClick={async () => { if (confirm("Delete this reflection?") && await change((saved) => ({ ...saved, journal: saved.journal.filter(({ id }) => id !== selected) }))) location.href = url("journal"); }}>Delete reflection</button>}</div></form>}</>;
}

function Backup({ ready, change, setNotice }) {
  async function download() {
    try {
      const { history, journal, routine, checks, geetavali } = await transact();
      const href = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, data: { history, journal, routine, checks, geetavali } }, null, 2)], { type: "application/json" }));
      const link = document.createElement("a");
      link.href = href;
      link.download = "rama-nama-" + localDate() + ".json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(href), 1000);
    } catch { setNotice("The backup could not be exported."); }
  }
  async function restore(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      if (file.size > 10 * 1024 * 1024) throw Error("Choose a backup smaller than 10 MB.");
      const data = validateBackup(JSON.parse(await file.text()), mantras);
      if (confirm("Replace the saved records with the records in this backup?") && await change((saved) => ({ ...saved, ...data }))) setNotice("Backup restored.");
    } catch (error) { setNotice(error instanceof SyntaxError ? "The selected file is not valid JSON." : error.message); }
  }
  return <><Heading title="Backup and restore" /><div className="rn-panel rn-form"><p>Backups contain private journal entries and practice records. Store the file somewhere you trust.</p><button className="rn-btn rn-primary" disabled={!ready} onClick={download}>Export private records</button><label>Restore a JSON backup<input type="file" accept=".json,application/json" disabled={!ready} onChange={restore} /></label><button className="rn-btn" disabled={!ready} onClick={async () => {
    if (confirm("Erase all Rama Nama records, preferences and downloaded recordings from this browser?")) {
      if (await change(() => initial)) {
        localStorage.removeItem("rama-preferences");
        await globalThis.caches?.delete("rama-audio");
        location.href = url();
      }
    }
  }}>Clear all personal data</button></div></>;
}

function Player({ track }) {
  const element = useRef(null);
  const previous = useRef(null);
  const repetitions = useRef(0);
  const clock = useRef({ start: 0, played: 0 });
  const [speed, setSpeed] = useState(1);
  const [repeat, setRepeat] = useState("once");
  const [target, setTarget] = useState(11);
  const [downloaded, setDownloaded] = useState(false);
  const [message, setMessage] = useState("");
  const [working, setWorking] = useState(false);
  useEffect(() => {
    caches.open("rama-audio").then((cache) => cache.match(track.url)).then((response) => setDownloaded(Boolean(response))).catch(() => {});
    const audio = element.current;
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({ title: track.title, artist: track.voice });
      navigator.mediaSession.setActionHandler("play", () => audio.play().catch(() => {}));
      navigator.mediaSession.setActionHandler("pause", () => audio.pause());
    }
    return () => {
      audio.pause();
      if ("mediaSession" in navigator) {
        navigator.mediaSession.setActionHandler("play", null);
        navigator.mediaSession.setActionHandler("pause", null);
      }
    };
  }, [track]);
  function update(event) {
    const audio = event.currentTarget;
    if (audio.seeking || audio.paused || document.hidden) { previous.current = null; return; }
    const time = Math.round(audio.currentTime * 1000);
    const start = previous.current;
    previous.current = time;
    if (start === null || time < start || time - start > 2000) return;
    for (const end of track.repetitionEndMs) {
      if (end <= start || end > time) continue;
      repetitions.current += 1;
      const played = clock.current.played + (clock.current.start ? performance.now() - clock.current.start : 0);
      if ((repeat === "count" && repetitions.current >= target) || (repeat === "time" && played >= target * 60000)) {
        audio.pause();
        audio.currentTime = end / 1000;
        setMessage("Repeat target reached.");
        return;
      }
    }
  }
  async function toggleDownload() {
    if (working || (!downloaded && !confirm("Save this recording for offline playback (" + Math.ceil(track.bytes / 1024) + " KB)?"))) return;
    setWorking(true);
    try {
      const cache = await caches.open("rama-audio");
      if (downloaded) { await cache.delete(track.url); setDownloaded(false); }
      else {
        const response = await fetch(track.url, { cache: "no-store" });
        const bytes = await response.arrayBuffer();
        if (response.status !== 200 || bytes.byteLength !== track.bytes) throw Error();
        await cache.put(track.url, new Response(bytes, { headers: { "Content-Type": "audio/mpeg", "Content-Length": String(bytes.byteLength) } }));
        setDownloaded(true);
      }
    } catch { setMessage("The recording could not be saved or removed. Please try again."); }
    finally { setWorking(false); }
  }
  return <><Heading title={track.title}>{track.voice}</Heading><div className="rn-panel rn-form">
    <img className="rn-player-art" src="/ramanama/lord-rama.webp" alt="Devotional painting of Lord Rama" width={360} height={240} />
    {track.description ? <p>{track.description}</p> : <p>{mantras.find(({id}) => id === track.mantraId)?.name}</p>}
    <audio ref={element} src={track.url} controls preload="none" loop={repeat !== "once"} onTimeUpdate={update} onSeeking={() => { previous.current = null; }} onPlay={() => { previous.current = Math.round(element.current.currentTime * 1000); clock.current.start = performance.now(); }} onPause={() => { if (clock.current.start) clock.current.played += performance.now() - clock.current.start; clock.current.start = 0; previous.current = null; }} onError={() => setMessage("This recording could not be played. Check connectivity or download it again.")} />
    <label>Playback speed<select value={speed} onChange={(e) => { const value = Number(e.target.value); setSpeed(value); element.current.playbackRate = value; }}><option value={0.75}>0.75×</option><option value={1}>1×</option><option value={1.25}>1.25×</option></select></label>
    <label>Repeat<select value={repeat} onChange={(e) => { setRepeat(e.target.value); repetitions.current = 0; clock.current = { start: element.current.paused ? 0 : performance.now(), played: 0 }; }}><option value="once">Play once</option><option value="continuous">Continuous</option>{track.repetitionEndMs.length > 0 && <><option value="count">By repetition count</option><option value="time">By duration</option></>}</select></label>
    {(repeat === "count" || repeat === "time") && <label>{repeat === "count" ? "Repetitions" : "Minutes"}<input type="number" min="1" max="10000" value={target} onChange={(e) => setTarget(Math.max(1, Number(e.target.value)))} /></label>}
    <button className="rn-btn" disabled={working} onClick={toggleDownload}>{downloaded ? "Remove offline recording" : "Save offline"}</button>
    <p role="status">{message}</p>
    {track.license && <div className="rn-reading-sources"><h2>Recording credit</h2><p>{track.credit} <a href={track.sourceUrl}>Original recording</a> · <a href={track.licenseUrl}>{track.license}</a>.</p><p>{track.changes}</p>{track.textUrl && <a href={track.textUrl}>Read the source text</a>}</div>}
  </div></>;
}






const learningPaths = [
  ["Start here", ["what-is-rama-nama", "first-chant", "meaning-of-the-primary-mantra"]],
  ["Deepen your practice", ["ways-to-practise-japa", "using-a-mala", "attention-and-devotion", "when-the-mind-wanders", "ajapa-japa"]],
  ["Bring remembrance into daily life", ["daily-remembrance", "living-the-dharma", "introducing-children", "lifelong-practice"]],
];

function Learn() {
  return <div className="rn-editorial">
    <Heading title="Learn and reflect">Explore the names of Rama, the practice of japa, and the texts that speak about them.</Heading>
    {learningPaths.map(([title, ids], index) => <section key={title} className={index === 0 ? "rn-editorial-feature rn-start-path" : "rn-editorial-mantras"}>
      <h2>{title}</h2>
      {ids.map((id) => {
        const item = content.find((record) => record.category === "learn" && record.id === id);
        return <ContentTile key={id} item={item} />;
      })}
    </section>)}
    <section className="rn-editorial-mantras">
      <h2>Read further</h2>
      <Tile to="mantras" title="Mantra catalogue" icon={Flower2}>Five invocations and their meanings.</Tile>
      <Tile to="wisdom" title="Wisdom" icon={BookOpen}>Reading notes on six teachers and poets.</Tile>
      <Tile to="library" title="Library" icon={BookOpen}>Find books, prayers and sections to read at their source.</Tile>
      <Tile to="scriptures" title="Scriptures" icon={BookOpen}>Passages on Rama, remembrance, and japa.</Tile>
      <Tile to="watch" title="Watch" icon={BookOpen}>Ramayana discourses and devotional songs.</Tile>
    </section>
  </div>;
}

function Settings({ prefs, preference }) {
  const toggles = [["comfort", "Comfort mode", "Larger text and more room around controls"], ["sound", "Completion sound", "Play a tone when practice completes"], ["vibration", "Vibration", "Vibrate at completion on supported devices"], ["history", "Keep practice history", "Save completed and ended sessions on this device"]];
  return <div className="rn-directory rn-preferences">
    <Heading title="Settings" />
    <section className="rn-directory-group">
      <h2>Appearance and practice</h2>
      <label className="rn-setting-row"><span>Theme</span><select value={prefs.theme} onChange={(e) => preference("theme", e.target.value)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
      <label className="rn-setting-row"><span>Default mantra</span><select value={prefs.mantra} onChange={(e) => preference("mantra", e.target.value)}>{mantras.map(({slug, name}) => <option key={slug} value={slug}>{name}</option>)}</select></label>
      {toggles.map(([key, label, description]) => <label className="rn-setting-row" key={key}><span>{label}<small>{description}</small></span><input type="checkbox" checked={prefs[key]} onChange={(e) => preference(key, e.target.checked)} /></label>)}
    </section>
    <section className="rn-directory-group"><h2>Privacy and data</h2><Tile to="privacy" title="Privacy" icon={BookOpen} /><Tile to="settings/backup" title="Backup and restore" icon={Download} /></section>
  </div>;
}




const collectionTitle = { learn: "Learn", wisdom: "Wisdom", scriptures: "Scriptures" };

function ContentTile({ item }) {
  return <Tile to={item.category + "/" + item.id} title={item.headline ?? item.title} icon={BookOpen}>{item.headline ? readingCredit(item) : item.description}</Tile>;
}

function ReadingCollection({ category }) {
  const description = category === "wisdom" ? "Reading notes on teachers and poets, with links to their sources." : "A reading library for passages on Rama, remembrance, and japa.";
  return <div className="rn-editorial">
    <Link to="learn" className="rn-back">Back to Learn</Link>
    <Heading title={collectionTitle[category]}>{description}</Heading>
    <div className="rn-editorial-mantras">{content.filter((item) => item.category === category).map((item) => <ContentTile key={item.id} item={item} />)}</div>
  </div>;
}

function Sources({ sources, showReading = true }) {
  return <ul className="rn-sources">{sources.map(({ title, location, url, translator, reading }) => <li key={title + location}>
    {reading && showReading ? <div className="rn-source-reading">
      <strong>{title}</strong>
      <small>Passage summary · {location}</small>
      {reading.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      <a href={url}>Open the original PDF</a>
    </div> : <>{url ? <a href={url}>{title}{reading && " (PDF)"}</a> : <strong>{title}</strong>} <span>· {location}{translator && " · Translated by " + translator}</span></>}
  </li>)}</ul>;
}


function readingCredit(article) {
  return article.subject ? article.subject + " · " + article.sources[0].title : article.title;
}

function ContentArticle({ article }) {
  const { id, title, headline, description, category, paragraphs, sources } = article;
  const path = learningPaths.find(([, ids]) => ids.includes(id))?.[1];
  const nextId = path?.[path.indexOf(id) + 1];
  const next = nextId && content.find((item) => item.category === "learn" && item.id === nextId);
  const reading = category !== "learn";
  const passage = reading && sources.find((source) => source.reading);
  return <article className="rn-editorial rn-guide rn-reading">
    <Link to={category} className="rn-back">Back to {collectionTitle[category]}</Link>
    <Heading title={headline ?? title}>{reading ? readingCredit(article) : description}</Heading>
    <div className="rn-reading-prose">
      {paragraphs.map((paragraph, index) => <div key={paragraph}>
        {index === 1 && passage && <section><h2>Passage summary</h2>{passage.reading.map((line) => <p key={line}>{line}</p>)}</section>}
        <p>{paragraph}</p>
      </div>)}
    </div>
    {category === "learn" && <div className="rn-reading-next">
      <Link to={next ? "learn/" + next.id : category === "learn" && id === "meaning-of-the-primary-mantra" ? "mantras/sri-rama-jaya-rama" : "chant"} className="rn-btn rn-primary">{next ? "Next: " + next.title : id === "meaning-of-the-primary-mantra" ? "Read the primary mantra" : "Begin Chanting"}</Link>
    </div>}
    {id === "first-chant" && <div className="rn-actions rn-first-chant-links"><Link to="chant?target=11" className="rn-btn">Try 11 chants</Link><Link to="listen#shriram-jai-ram" className="rn-media-link">Hear the recommended chant</Link></div>}
    <section className="rn-reading-sources"><h2>Sources</h2><Sources sources={sources} showReading={!passage} /></section>
  </article>;
}

function MantraPage({ mantra }) {
  const matching = audioGroups.flatMap(({ recordings }) => recordings).filter((item) => item.mantra === mantra.slug);
  const recommended = matching.find(({ starter }) => starter) ?? matching[0];
  const words = mantra.id === "m03" ? [
    ["Sri", "An honorific expressing reverence."],
    ["Rama", "The name invoked throughout the chant."],
    ["Jaya", "An expression of praise or victory."],
  ] : null;
  return <article className="rn-editorial rn-guide rn-reading rn-mantra-reading">
    <Link to="mantras" className="rn-back">All mantras</Link>
    <Heading title={mantra.name} />
    <section className="rn-reading-prose">
      <h2>Meaning</h2>
      <p>{mantra.meaning}</p>
      {words && <dl className="rn-word-meanings">{words.map(([word, meaning]) => <div key={word}><dt>{word}</dt><dd>{meaning}</dd></div>)}</dl>}
      <div className="rn-actions"><Link to={"chant?mantra=" + mantra.slug} className="rn-btn rn-primary">Chant this mantra</Link>{recommended && <Link to={"listen#" + recommended.id} className="rn-btn">Hear this chant</Link>}{mantra.id === "m03" && <Link to="watch#mantra-renditions" className="rn-btn">Watch other renditions</Link>}</div>
    </section>
    {matching.length > 1 && <section className="rn-reading-sources"><h2>Other recordings</h2><ul className="rn-sources">{matching.filter((item) => item !== recommended).map((item) => <li key={item.id}><Link to={"listen#" + item.id}>{item.title}</Link> · {item.credit}</li>)}</ul></section>}
    <section className="rn-reading-sources"><h2>Source context</h2><p>{mantra.context}</p><Sources sources={mantra.sources} /></section>
  </article>;
}




function MediaFilters({ groups, query, filter, setQuery, setFilter, resultCount, searchRef }) {
  return <div className="rn-media-filters rn-form">
    <label>Search<input ref={searchRef} type="search" placeholder="Title, performer, or publisher" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
    <label>Collection<select value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">All collections</option>{groups.map(({ title }) => <option key={title}>{title}</option>)}</select></label>
    <p role="status">{resultCount === 0 ? "No matches. Try another search or collection." : resultCount + (resultCount === 1 ? " result" : " results")}</p>
  </div>;
}

function matchingMedia(groups, key, filter, query) {
  const words = query.toLowerCase().trim().split(/\s+/);
  return groups.filter(({ title }) => !filter || title === filter).map(({ id, title, source, [key]: items }) => ({
    id, title, source,
    items: items.filter(({ title: name, credit, description }) => {
      const haystack = [name, credit, description, title].join(" ").toLowerCase();
      return words.every((word) => haystack.includes(word));
    }),
  })).filter(({ items }) => items.length);
}

function closeMedia(event, close) {
  const card = event.currentTarget.closest("article");
  close(null);
  requestAnimationFrame(() => card?.querySelector("button")?.focus());
}

function Listen() {
  const [recording, setRecording] = useState(null);
  const [visibleCounts, setVisibleCounts] = useState({});
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [failed, setFailed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const player = useRef(null);
  const playerPanel = useRef(null);
  const searchControl = useRef(null);
  const playControl = useRef(null);
  useEffect(() => {
    const reveal = () => {
      const item = audioGroups.flatMap(({ recordings }) => recordings).find((record) => record.id === location.hash.slice(1));
      if (!item) return;
      setQuery("");
      setFilter("");
      setFailed(false);
      if (player.current?.getAttribute("src") !== item.mp3) setPlaying(false);
      setRecording(item);
      requestAnimationFrame(() => playerPanel.current?.scrollIntoView({ block: "start" }));
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  useEffect(() => {
    if (recording) player.current?.focus({ preventScroll: true });
  }, [recording]);
  const groups = matchingMedia(audioGroups, "recordings", filter, query);
  const selectedVisible = recording && groups.some(({ title, items }) => items.slice(0, visibleCounts[title] ?? 8).includes(recording));
  function closeRecording() {
    player.current?.pause();
    setPlaying(false);
    setRecording(null);
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    requestAnimationFrame(() => {
      const control = playControl.current;
      (control?.isConnected ? control : searchControl.current)?.focus();
    });
  }

  return <div className="rn-editorial rn-media-library">
    <Heading title="Listen">Chants, bhajans, and recitation from the Rama tradition.</Heading>
    <p className="rn-media-note">Publisher recordings stream from their original sites and require an internet connection.</p>
    {recording && <section className="rn-media-card rn-stable-player" ref={playerPanel} aria-label="Selected recording">
      <h2>{recording.title}</h2>
      <audio
        key={recording.mp3}
        ref={player}
        controls
        preload="none"
        src={recording.mp3}
        aria-label={recording.title}
        onPlaying={(event) => {
          if (!event.currentTarget.paused && !event.currentTarget.ended) setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onEmptied={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true); }}
      />
      {failed && <p role="status">This stream could not load. Try the publisher page.</p>}
      <div className="rn-actions">
        <button className="rn-btn" onClick={closeRecording}>{playing ? "Stop" : "Close player"}</button>
        {!selectedVisible && <button className="rn-btn" onClick={() => {
          const collection = audioGroups.find(({ recordings }) => recordings.includes(recording));
          setQuery("");
          setFilter("");
          if (collection) {
            const count = collection.recordings.indexOf(recording) + 1;
            setVisibleCounts((counts) => ({ ...counts, [collection.title]: Math.max(count, counts[collection.title] ?? 8) }));
          }
          requestAnimationFrame(() => document.getElementById(recording.id)?.scrollIntoView({ block: "center" }));
        }}>Show in catalogue</button>}
      </div>
      <details className="rn-player-details"><summary>Recording details</summary>
        <small>{[recording.format, recording.duration, recording.credit].filter(Boolean).join(" · ")}</small>
        {recording.words && <p className="rn-recording-words">{recording.words}</p>}
        <a className="rn-media-link" href={recording.page}>Publisher page</a>
      </details>
    </section>}
    <ListeningStarters />
    <p><Link className="rn-media-link" to="watch#mantra-renditions">Watch renditions by Indian teachers and singers</Link></p>
    <MediaFilters groups={audioGroups} {...{ query, filter }} setQuery={(value) => { setQuery(value); setVisibleCounts({}); }} setFilter={(value) => { setFilter(value); setVisibleCounts({}); }} searchRef={searchControl} resultCount={groups.reduce((sum, group) => sum + group.items.length, 0)} />
    {groups.map(({ id, title, source, items }) => <section id={id} key={title} className="rn-editorial-mantras">
      <h2>{title}</h2>
      {source && <a href={source} className="rn-media-link">Browse the publisher catalogue</a>}
      <div className="rn-grid rn-media-grid">
        {items.slice(0, visibleCounts[title] ?? 8).map((item) => <article className="rn-media-card" id={item.id} key={item.mp3}>
          <h3>{item.title}</h3>
          <small>{[item.format, item.duration, item.credit].filter(Boolean).join(" · ")}</small>
          {item.words && <p className="rn-recording-words">{item.words}</p>}
          {item.variant && <p>{item.variant}</p>}
          <div className="rn-media-controls"><button className="rn-btn rn-primary" onClick={(event) => {
            playControl.current = event.currentTarget;
            flushSync(() => {
              setFailed(false);
              if (recording !== item) setPlaying(false);
              setRecording(item);
            });
            const audio = player.current;
            audio?.play().catch((error) => {
              if (audio !== player.current || error.name === "AbortError") return;
              setPlaying(false);
              if (error.name === "NotSupportedError") setFailed(true);
            });
            playerPanel.current?.scrollIntoView({ block: "start" });
          }}>{recording === item ? "Play selected recording" : "Play"}</button></div>
          <div className="rn-actions">{item.mantra && <Link to={"mantras/" + item.mantra} className="rn-media-link">Mantra meaning</Link>}<a className="rn-media-link" href={item.page}>Publisher page</a></div>
        </article>)}
      </div>
      {(visibleCounts[title] ?? 8) < items.length && <button className="rn-btn rn-more-recordings" onClick={() => setVisibleCounts((counts) => ({ ...counts, [title]: (counts[title] ?? 8) + 16 }))}>Show more in {title} ({items.length - (visibleCounts[title] ?? 8)} remaining)</button>}
    </section>)}
    {tracks.length > 0 && <section className="rn-editorial-mantras">
      <h2>Recordings you can save offline</h2>
      {tracks.map(({ id, title, voice, kind }) => <Tile key={id} to={"listen/" + id} title={title} icon={Headphones}>{kind} · {voice}</Tile>)}
    </section>}
    <section className="rn-editorial-mantras">
      <h2>Keep exploring</h2>
      <Tile to="watch" title="Watch songs and discourses" icon={Tv}>Videos from the original YouTube channels.</Tile>
      <Tile to="mantras" title="Explore mantra texts" icon={Flower2}>Read the words and their meanings.</Tile>
    </section>
  </div>;
}

function Watch({ progress }) {
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const frame = useRef(null);
  useEffect(() => {
    if (selected) frame.current?.focus();
  }, [selected]);
  const groups = matchingMedia(videoGroups, "videos", filter, query);

  return <div className="rn-editorial rn-media-library">
    <Heading title="Watch">Devotional songs and discourses on Rama and the Ramayana.</Heading>
    <p className="rn-media-note">Loading a video connects to YouTube. An internet connection is required, and YouTube may show ads.</p>
    <Link to="watch/geetavali-ramayan" className="rn-btn rn-primary">{progress?.finished?.length === 7 ? "Revisit Geetavali Ramayan" : progress?.last != null ? "Continue Geetavali Ramayan" : "Follow the Geetavali Ramayan series"}</Link>
    <MediaFilters groups={videoGroups} {...{ query, filter }} setQuery={(value) => { setQuery(value); setSelected(null); }} setFilter={(value) => { setFilter(value); setSelected(null); }} resultCount={groups.reduce((sum, group) => sum + group.items.length, 0)} />
    {groups.map(({ id, title, items }) => <section id={id} key={title} className="rn-editorial-mantras">
      <h2>{title}</h2>
      <div className="rn-grid rn-media-grid">
        {items.map((video) => <article key={video.id} className={selected === video.id ? "rn-media-card rn-media-open" : "rn-media-card"}>
          <h3>{video.title}</h3>
          <small>{video.credit}</small>
          <p>{video.description}{(video.duration || video.guide?.duration) && " · " + (video.duration ?? video.guide.duration)}</p>{video.guide && <ViewingGuide video={video} />}
          {selected === video.id && <VideoFrame video={video} frame={frame} />}
          <div className="rn-actions">
            {selected === video.id ? <button className="rn-btn" onClick={(event) => closeMedia(event, setSelected)}>Close video</button> : <button className="rn-btn rn-primary" onClick={() => setSelected(video.id)}>Watch</button>}
            <a className="rn-media-link" href={"https://www.youtube.com/watch?v=" + video.id}>Open on YouTube</a>
          </div>
        </article>)}
      </div>
    </section>)}
  </div>;
}


function ListeningStarters() {
  const starters = audioGroups.flatMap(({ recordings }) => recordings).filter(({ starter }) => starter);
  return <section className="rn-editorial-feature rn-start-path rn-listening-starters">
    <h2>Start listening</h2>
    {starters.map((item) => <Tile key={item.id} to={"listen#" + item.id} icon={Headphones} title={item.title}>{[item.format, item.duration, item.credit].filter(Boolean).join(" · ")}</Tile>)}
  </section>;
}

function VideoFrame({ video, frame }) {
  return <iframe ref={frame} className="rn-video" title={video.title} src={"https://www.youtube-nocookie.com/embed/" + video.id} referrerPolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen />;
}

function ViewingGuide({ video }) {
  return <details className="rn-viewing-guide">
    <summary>Viewing guide</summary>
    <p>{video.guide.summary}</p>
    <p>{video.guide.prompt}</p>
    {video.guide.moments?.length > 0 && <ul>{video.guide.moments.map(([stamp, seconds, name]) => <li key={seconds}><a className="rn-media-link" href={"https://www.youtube.com/watch?v=" + video.id + "&t=" + seconds}>{stamp} · {name}</a></li>)}</ul>}
    <Link to={video.guide.reading[0]} className="rn-media-link">Read: {video.guide.reading[1]}</Link>
  </details>;
}

function DiscourseSeries({ progress, change, ready }) {
  const series = videoGroups.find(({ title }) => title === "Geetavali Ramayan series");
  const [selected, setSelected] = useState(null);
  const frame = useRef(null);
  const start = useRef(null);
  useEffect(() => {
    if (selected !== null) frame.current?.focus();
  }, [selected]);
  const current = selected === null ? null : series.videos[selected];
  const next = current && series.videos[selected + 1];
  const last = progress?.last ?? null;
  const finished = progress?.finished ?? [];
  const complete = series.videos.every((_, index) => finished.includes(index));
  const resume = last === null ? 0 : (finished.includes(last) && series.videos[last + 1] ? last + 1 : last);

  function markLabel(index) {
    return (finished.includes(index) ? "Mark unfinished: Talk " : "Mark finished: Talk ") + (index + 1);
  }

  function openTalk(index) {
    setSelected(index);
    if (index === selected) frame.current?.focus();
    if (ready) change((saved) => ({ ...saved, geetavali: { last: index, finished: saved.geetavali?.finished ?? [] } }));
  }

  function markTalk(index) {
    change((saved) => {
      const completed = saved.geetavali?.finished ?? [];
      const finished = completed.includes(index) ? completed.filter((item) => item !== index) : [...completed, index];
      return { ...saved, geetavali: { last: saved.geetavali?.last ?? null, finished } };
    });
  }

  return <div className="rn-editorial rn-media-library">
    <Link to="watch" className="rn-back">Back to Watch</Link>
    <Heading title="Geetavali Ramayan">Seven talks in English by Swami Tejomayananda on Goswami Tulsidas’s poetic telling of Rama’s story.</Heading>
    {complete && <div className="rn-series-complete"><p role="status"><strong>Series complete</strong></p><a className="rn-btn" href="#geetavali-talks">Revisit talks</a></div>}
    {current ? <section className="rn-media-card">
      <h2>{current.title}</h2>
      <VideoFrame video={current} frame={frame} />
      <div className="rn-actions">
        {next && <button className="rn-btn rn-primary" onClick={() => openTalk(selected + 1)}>Next talk</button>}
        <button className="rn-btn" disabled={!ready} aria-label={markLabel(selected)} onClick={() => markTalk(selected)}>{finished.includes(selected) ? "Mark unfinished" : "Mark finished"}</button>
        <button className="rn-btn" onClick={() => { setSelected(null); requestAnimationFrame(() => (start.current ?? document.getElementById("geetavali-talks"))?.focus()); }}>Close video</button>
        <a className="rn-media-link" href={"https://www.youtube.com/watch?v=" + current.id}>Open on YouTube</a>
      </div>
    </section> : !complete && <button ref={start} className="rn-btn rn-primary" onClick={() => openTalk(resume)}>{last === null ? "Start with Talk 1" : "Continue with Talk " + (resume + 1)}</button>}
    <p className="rn-media-note">Loading a talk connects to YouTube. An internet connection is required, and YouTube may show ads.</p>
    {finished.length > 0 && !complete && <p role="status">{finished.length} of {series.videos.length} talks marked finished</p>}
    <ol id="geetavali-talks" className="rn-series-list" tabIndex={-1}>{series.videos.map((video, index) => <li key={video.id} className="rn-media-card">
      <h2>{video.title}</h2>
      <p>{video.description} · {video.duration}</p>
      <div className="rn-actions"><button className="rn-btn" aria-current={selected === index ? "step" : undefined} onClick={() => openTalk(index)}>Watch talk {index + 1}</button><button className="rn-btn" disabled={!ready} aria-label={markLabel(index)} onClick={() => markTalk(index)}>{finished.includes(index) ? "Mark unfinished" : "Mark finished"}</button>{finished.includes(index) && <small>Finished</small>}</div>
    </li>)}</ol>
  </div>;
}











