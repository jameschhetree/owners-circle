"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  SHOW_SEASON,
  YOUTUBE_CHANNEL_URL,
  publishedEpisodes,
  youtubePosterUrl,
  youtubeWatchUrl,
  type PublishedEpisode,
} from "@/data/published-episodes";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function hasFinePointer(): boolean {
  return window.matchMedia(FINE_POINTER).matches;
}

function EpisodeRow({
  episode,
  open,
  onOpen,
}: {
  episode: PublishedEpisode;
  open: boolean;
  onOpen: (id: string) => void;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // React's delegated touch listeners are passive, so they cannot cancel
    // the link. A native listener can, which lets the first tap preview.
    const onTouchEnd = (event: TouchEvent) => {
      // Any touch previews first, including touchscreens whose primary
      // pointer is still a mouse. A second tap finds the row already open
      // and follows the link. Mouse clicks never fire touchend.
      if (node.dataset.open === "true") return;
      event.preventDefault();
      onOpen(episode.youtubeId);
    };
    node.addEventListener("touchend", onTouchEnd, { passive: false });
    return () => node.removeEventListener("touchend", onTouchEnd);
  }, [episode.youtubeId, onOpen]);

  return (
    <a
      ref={ref}
      data-open={open ? "true" : "false"}
      className={open ? "ocx-row is-open" : "ocx-row"}
      href={youtubeWatchUrl(episode.youtubeId)}
      onClick={(event) => {
        if (hasFinePointer()) return;
        // Coarse pointers preview on the first activation, including the
        // click a tap produces. A second activation follows the link.
        if (!open) {
          event.preventDefault();
          onOpen(episode.youtubeId);
        }
      }}
    >
      <span className="ocx-num" aria-hidden="true">
        {episode.number}
      </span>
      <span className="ocx-who">
        {episode.label}
        <b>{episode.guest}</b>
      </span>
      <span className="ocx-copy">
        <span className="ocx-ti">{episode.title}</span>
        <span className="ocx-d">{episode.description}</span>
      </span>
      <span className="ocx-spacer" aria-hidden="true">
        <Image
          className="ocx-peek"
          src={youtubePosterUrl(episode.youtubeId)}
          alt=""
          width={232}
          height={131}
        />
      </span>
      <span className="ocx-rt">{episode.runtime}</span>
      <span className="ocx-go">
        Watch <i aria-hidden="true">→</i>
      </span>
    </a>
  );
}

export function ConversationIndex() {
  const [openId, setOpenId] = useState<string | null>(null);
  const onOpen = useCallback((id: string) => setOpenId(id), []);

  useEffect(() => {
    const media = window.matchMedia(FINE_POINTER);
    const onChange = () => {
      if (media.matches) setOpenId(null);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const countLabel = publishedEpisodes.length === 1 ? "episode" : "episodes";

  return (
    <div className="ocx">
      <div className="ocx-top">
        <div>
          <p className="ocx-k">
            Season {SHOW_SEASON} · {publishedEpisodes.length} {countLabel}
          </p>
          <h2 className="ocx-title">
            The <em>conversations.</em>
          </h2>
        </div>
        <div className="ocx-side">
          <p>
            Full conversations, start to finish. New episodes drop on YouTube
            first.
          </p>
          <a className="btn solid" href={YOUTUBE_CHANNEL_URL}>
            See the channel
          </a>
        </div>
      </div>

      <div className="ocx-list">
        {publishedEpisodes.map((episode) => (
          <EpisodeRow
            key={episode.youtubeId}
            episode={episode}
            open={openId === episode.youtubeId}
            onOpen={onOpen}
          />
        ))}
      </div>

      <div className="ocx-foot">
        <span>Hover a row to preview the episode.</span>
        <span>ownerscircle.club</span>
      </div>
    </div>
  );
}
