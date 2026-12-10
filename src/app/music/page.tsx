"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { ArrowUpRight, Music2, Pause, Play } from "lucide-react";
import { resumeConfig } from "../../config/resumeConfig";
import { PageShell, PageHeader, PageFooter } from "../../components/ui";

// react-player touches window at import — client-only, no SSR.
const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

type Track = {
  name: string;
  artist: string;
  genre: string;
  audioUrl: string;
};

export default function MusicPage() {
  const { musicPage } = resumeConfig;
  const [current, setCurrent] = useState<Track | null>(null);
  const [playing, setPlaying] = useState(false);

  if (!musicPage) return null;

  const genres = [...new Set(musicPage.tracks.map((t: Track) => t.genre))];

  function selectTrack(track: Track) {
    setCurrent(track);
    setPlaying(true);
  }

  function toggleCurrent() {
    setPlaying((p) => !p);
  }

  const isActive = (track: Track) =>
    current !== null &&
    track.name === current.name &&
    track.artist === current.artist;

  return (
    <PageShell>
      <PageHeader
        eyebrow={`Listening — ${musicPage.title}`}
        icon={<Music2 size={14} aria-hidden="true" />}
        title={musicPage.title}
        subtitle={musicPage.subtitle}
      />

      <p data-reveal className="mt-6 text-sm text-[var(--muted)]">
        {musicPage.tracks.length} tracks · {genres.join(", ")}
      </p>

      {/* Player — mounted only after a track is picked, autoplays that pick */}
      {current ? (
        <section data-reveal aria-label="Now playing" className="mt-8 border border-[var(--border)] p-4 md:p-5">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                Now playing
              </p>
              <p className="mt-1 truncate font-medium">{current.name}</p>
              <p className="text-sm text-[var(--muted)]">
                {current.artist} · {current.genre}
              </p>
            </div>
            <button
              type="button"
              onClick={toggleCurrent}
              aria-label={playing ? `Pause ${current.name}` : `Play ${current.name}`}
              aria-pressed={playing}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-[#7c3aed] px-4 text-sm font-medium text-[#7c3aed] transition-colors hover:bg-[#7c3aed] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
            >
              {playing ? (
                <>
                  <Pause size={15} aria-hidden="true" /> Pause
                </>
              ) : (
                <>
                  <Play size={15} aria-hidden="true" /> Play
                </>
              )}
            </button>
          </div>

          <div className="aspect-video w-full bg-black">
            <ReactPlayer
              src={current.audioUrl}
              playing={playing}
              controls
              width="100%"
              height="100%"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
            />
          </div>

          <p className="mt-3 text-sm">
            <a
              href={current.audioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--muted)] underline underline-offset-4 transition-colors hover:text-[#7c3aed] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
            >
              Open on YouTube <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </p>
        </section>
      ) : null}

      {/* Track list — click to play inline, no new tab */}
      <ul className="mt-8 divide-y divide-[var(--border)]">
        {musicPage.tracks.map((track: Track, i: number) => {
          const active = isActive(track);
          return (
            <li key={`${track.name}-${track.artist}`} data-reveal className="animate-rise" style={{ animationDelay: `${i * 60}ms` }}>
              <button
                type="button"
                onClick={() => selectTrack(track)}
                aria-current={active ? "true" : undefined}
                aria-label={`${active && playing ? "Pause" : "Play"} ${track.name} by ${track.artist}`}
                aria-pressed={active ? playing : undefined}
                className="group flex min-h-11 w-full items-center justify-between gap-4 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c3aed]"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border ${active ? "border-[#7c3aed] text-[#7c3aed]" : "border-[var(--border)] text-[var(--muted)]"} transition-colors group-hover:border-[#7c3aed] group-hover:text-[#7c3aed]`}
                  >
                    {active && playing ? <Pause size={15} /> : <Play size={15} />}
                  </span>
                  <span className="min-w-0">
                    <span className={`block truncate font-medium transition-colors group-hover:text-[#7c3aed] ${active ? "text-[#7c3aed]" : ""}`}>
                      {track.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-[var(--muted)]">
                      {track.artist} · {track.genre}
                    </span>
                  </span>
                </span>
                <span className="hidden shrink-0 text-sm text-[var(--muted)] group-hover:text-[#7c3aed] sm:block">
                  {active ? (playing ? "Playing" : "Paused") : "Play"}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <PageFooter name={resumeConfig.profile.name} />
    </PageShell>
  );
}
