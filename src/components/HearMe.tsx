"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { VOICE } from "@/content/site";

const { title, src, seconds, wave } = VOICE.sample;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function Bars() {
  return (
    <svg viewBox={`0 0 ${wave.length} 100`} preserveAspectRatio="none" aria-hidden="true">
      {wave.map((h, i) => <rect key={i} x={i + 0.18} y={50 - h / 2} width={0.64} height={h} />)}
    </svg>
  );
}

/** One big button: the clip's own waveform fills with light as it plays. Nothing plays until it is pressed. */
export default function HearMe() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [at, setAt] = useState(0);
  const [failed, setFailed] = useState(false);

  const toggle = async () => {
    const a = audio.current;
    if (!a) return;
    if (!a.paused) return a.pause();
    setFailed(false);
    try {
      await a.play();
    } catch (e) {
      // Pausing while the clip is still loading also lands here, and that is not a failure.
      if (!(e instanceof DOMException && e.name === "AbortError")) setFailed(true);
    }
  };

  return (
    <section className="hear" aria-labelledby="hear-title">
      <h2 id="hear-title" className="sr-only">My voice work</h2>
      <button type="button" className="hear-btn" onClick={toggle} data-playing={playing}>
        <span className="hear-word">{playing ? "Pause" : at > 0 ? "Keep listening" : "Press to hear me"}</span>
        <span className="hear-wave" style={{ "--at": `${Math.min(100, (at / seconds) * 100)}%` } as React.CSSProperties}>
          <Bars />
          <span className="hear-done"><Bars /></span>
        </span>
      </button>
      <div className="hear-foot">
        <p>{title}, <span className="hear-time">{at > 0 ? `${clock(at)} of ${clock(seconds)}` : clock(seconds)}</span></p>
        <Link href="/voice">See my voice work</Link>
      </div>
      <p role="status" className="hear-err">
        {failed && <>The clip didn&apos;t play. <a href={src}>Open the audio file</a> instead.</>}
      </p>
      <audio
        ref={audio}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
        onEnded={() => { setPlaying(false); setAt(0); }}
      />
    </section>
  );
}
