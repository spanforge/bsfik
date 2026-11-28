"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Headphones } from "lucide-react";

const AudioContext = createContext(null);
export const useRecording = () => useContext(AudioContext);

export function RecordingProvider({ children }) {
  const router = useRouter();
  const audio = useRef(null);
  const [track, setTrack] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const openControl = useRef(null);

  const returning = useRef(null);

  useEffect(() => {
    if (!track) return;
    const follow = (event) => {
      const link = event.target.closest?.("a[href]");
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.download || !navigator.onLine) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || !/^\/ramanama(?:\/|$)/.test(url.pathname) || url.pathname === location.pathname || /\.[a-z]+$/i.test(url.pathname)) return;
      event.preventDefault();
      setExpanded(false);
      router.push(url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", follow);
    return () => document.removeEventListener("click", follow);
  }, [router, track]);

  useEffect(() => {
    if (!track || !navigator.mediaSession) return;
    const session = navigator.mediaSession;
    session.metadata = new MediaMetadata({ title: track.title, artist: track.voice });
    session.setActionHandler("play", () => audio.current.play().catch(() => setFailed(true)));
    session.setActionHandler("pause", () => audio.current.pause());
    return () => {
      session.metadata = null;
      session.setActionHandler("play", null);
      session.setActionHandler("pause", null);
    };
  }, [track]);

  function play(next, control) {
    const element = audio.current;
    returning.current = control ?? returning.current;
    if (track?.url !== next.url) {
      setTrack(next);
      setTime(0);
      setDuration(0);
      setPlaying(false);
      element.loop = false;
      element.src = next.url;
    }
    setFailed(false);
    element.play().catch((error) => { if (error.name !== "AbortError" && element.getAttribute("src") === next.url) setFailed(true); });
  }

  function close() {
    const element = audio.current;
    element.pause();
    element.removeAttribute("src");
    element.load();
    setTrack(null);
    setExpanded(false);
    setPlaying(false);
    const control = returning.current;
    requestAnimationFrame(() => (control?.isConnected ? control : document.getElementById("rama-main"))?.focus({ preventScroll: true }));
  }

  return <AudioContext.Provider value={{ track, playing, play, pause: () => audio.current.pause() }}>
    <div className={track ? "rn-recording-active" : undefined} data-rama-player={track ? "active" : undefined}>
      {children}
      <audio ref={audio} preload="none" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} onError={() => { setPlaying(false); setFailed(true); }} onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)} onDurationChange={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)} />
      {track && <aside className="rn-app rn-mini-player" data-theme={document.querySelector(".rn-app:not(.rn-mini-player)")?.dataset.theme ?? "system"} aria-label="Recording player" onKeyDown={(event) => {
        if (event.key === "Escape" && expanded) { setExpanded(false); openControl.current?.focus(); }
      }}>
        <div className="rn-mini-inner">
          <div className="rn-mini-info"><Headphones aria-hidden="true" size={20} /><div><strong>{track.title}</strong><small>{track.voice}</small></div></div>
          <button className="rn-btn rn-primary" onClick={() => playing ? audio.current.pause() : play(track)}>{playing ? "Pause" : "Play"}</button>
          <button ref={openControl} className="rn-btn" aria-expanded={expanded} aria-controls="rama-recording-details" onClick={() => setExpanded(!expanded)}>{expanded ? "Hide" : "Details"}</button>
          <button className="rn-btn" aria-label="Close recording" onClick={close}>Close</button>
        </div>
        {failed && <p className="rn-mini-status" role="status">Playback unavailable. <a href={track.sourceUrl}>Open the source</a>.</p>}
        <div className="rn-mini-details" id="rama-recording-details" hidden={!expanded}>
          <label>Seek <input type="range" min={0} max={duration || 1} step="0.1" value={Math.min(time, duration)} disabled={!duration} onChange={(event) => { audio.current.currentTime = Number(event.target.value); }} /></label>
          <small>{Math.floor(time / 60)}:{String(Math.floor(time % 60)).padStart(2, "0")} / {Math.floor(duration / 60)}:{String(Math.floor(duration % 60)).padStart(2, "0")}</small>
          <label>Speed <select defaultValue="1" onChange={(event) => { audio.current.playbackRate = Number(event.target.value); }}><option value="0.75">0.75&times;</option><option value="1">1&times;</option><option value="1.25">1.25&times;</option></select></label>
          {track.external ? <a href={track.sourceUrl}>Publisher page</a> : <>
            <label key={track.id}><input type="checkbox" onChange={(event) => { audio.current.loop = event.target.checked; }} />Repeat</label>
            <a href={"/ramanama/listen/" + track.id}>Credit and offline options</a>
          </>}
        </div>
        {duration > 0 && <progress className="rn-mini-progress" aria-label="Playback progress" max={duration} value={time} />}
      </aside>}
    </div>
  </AudioContext.Provider>;
}
