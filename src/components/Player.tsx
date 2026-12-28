"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { Track } from "@/content/music";
import { setPlaying as setPulse } from "@/lib/voices";

type Controller = {
  loadUri(uri: string): void;
  togglePlay(): void;
  destroy(): void;
  addListener(event: "ready", cb: () => void): void;
  addListener(event: "playback_update", cb: (e: { data: { isPaused: boolean; isBuffering: boolean } }) => void): void;
};
type SpotifyApi = {
  createController(
    el: HTMLElement,
    options: { uri: string; height: number; width: string },
    cb: (c: Controller) => void,
  ): void;
};
declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyApi) => void;
  }
}

/** Spotify's script is fetched on the first play, never on page load. */
let api: Promise<SpotifyApi> | null = null;
function loadApi() {
  api ??= new Promise<SpotifyApi>((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    script.onerror = () => {
      api = null;
      script.remove();
      reject(new Error("Spotify player unavailable"));
    };
    document.body.append(script);
  });
  return api;
}

type PlayerState = { track: Track | null; playing: boolean; toggle: (track: Track) => void };
const PlayerContext = createContext<PlayerState>({ track: null, playing: false, toggle: () => {} });
export const usePlayer = () => useContext(PlayerContext);

const uri = (track: Track) => `spotify:track:${track.id}`;

/** Lives in the root layout, so a song carries on from page to page. */
export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [track, setTrack] = useState<Track | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const controller = useRef<Controller | null>(null);
  const wanted = useRef<Track | null>(null);

  useEffect(() => setPulse(playing), [playing]);

  const toggle = useCallback(async (next: Track) => {
    const same = wanted.current?.id === next.id;
    wanted.current = next;
    setTrack(next);
    setFailed(false);
    if (controller.current) {
      if (same) controller.current.togglePlay();
      else controller.current.loadUri(uri(next)); // "ready" fires again and starts it
      return;
    }
    try {
      const spotify = await loadApi();
      if (!host.current || controller.current || wanted.current !== next) return;
      const mount = document.createElement("div");
      host.current.replaceChildren(mount);
      spotify.createController(mount, { uri: uri(next), height: 80, width: "100%" }, (c) => {
        controller.current = c;
        // play() is ignored on a fresh embed; togglePlay() starts it.
        c.addListener("ready", () => c.togglePlay());
        c.addListener("playback_update", (e) => setPlaying(!e.data.isPaused && !e.data.isBuffering));
      });
    } catch {
      setFailed(true);
    }
  }, []);

  const close = () => {
    controller.current?.destroy();
    controller.current = null;
    wanted.current = null;
    host.current?.replaceChildren();
    setTrack(null);
    setPlaying(false);
  };

  const value = useMemo(() => ({ track, playing, toggle }), [track, playing, toggle]);

  return (
    <PlayerContext value={value}>
      {children}
      <aside
        aria-label="Music player"
        hidden={!track}
        className="fixed inset-x-0 bottom-0 z-40 bg-ink p-2 text-cream sm:inset-x-auto sm:right-4 sm:bottom-4 sm:w-[26rem] sm:rounded-2xl"
      >
        <div className="flex items-center gap-1">
          <div ref={host} className="min-h-20 min-w-0 flex-1" />
          <button type="button" onClick={close} aria-label="Close player" className="grid size-11 shrink-0 place-items-center">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
        </div>
        {failed && track && (
          <p role="alert" className="type-note px-3 pb-2">
            The player couldn’t load.{" "}
            <a className="link" href={`https://open.spotify.com/track/${track.id}`} target="_blank" rel="noopener noreferrer">
              Open {track.title} on Spotify
            </a>
          </p>
        )}
      </aside>
    </PlayerContext>
  );
}

export function PlayIcon({ paused }: { paused?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-[1em] shrink-0" fill="currentColor" aria-hidden>
      {paused ? <path d="M5 3h5v18H5zM14 3h5v18h-5z" /> : <path d="M5 2.5v19L21.5 12z" />}
    </svg>
  );
}
