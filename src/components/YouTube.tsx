"use client";

import { useEffect, useRef, useState } from "react";

const HOST = "https://www.youtube-nocookie.com";
const PLAYING = 1;

/**
 * A YouTube player that starts by itself in every browser. Safari refuses to
 * start embedded video with sound, so if nothing is playing shortly after the
 * player is ready, it starts silently with a note about the sound. The note is
 * not a button: Safari pauses the video if the sound is turned on from outside.
 */
export function YouTube({ id, title, className }: { id: string; title: string; className?: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [silent, setSilent] = useState(false);

  const send = (func: string) =>
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), HOST);

  useEffect(() => {
    let started = false;
    let fallback: ReturnType<typeof setTimeout> | undefined;
    // YouTube reports its state only once it has been greeted.
    const greet = setInterval(
      () => frame.current?.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1 }), HOST),
      250,
    );
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== HOST || e.source !== frame.current?.contentWindow || typeof e.data !== "string") return;
      clearInterval(greet);
      const { event, info } = JSON.parse(e.data);
      const state = event === "onStateChange" ? info : info?.playerState;
      if (state === PLAYING) started = true;
      if (info?.muted === false) setSilent(false);
      fallback ??= setTimeout(() => {
        if (started) return;
        send("mute");
        send("playVideo");
        setSilent(true);
      }, 1800);
    };
    window.addEventListener("message", onMessage);
    return () => {
      clearInterval(greet);
      clearTimeout(fallback);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <div className={className}>
      <iframe
        ref={frame}
        src={`${HOST}/embed/${id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        referrerPolicy="strict-origin-when-cross-origin"
        className="size-full rounded-2xl"
      />
      {silent && (
        <p role="status" className="absolute top-3 left-4 flex min-h-11 items-center font-bold text-amber">
          For sound, tap the speaker on the video
        </p>
      )}
    </div>
  );
}
