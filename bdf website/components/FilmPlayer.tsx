"use client";

import { useState } from "react";
import { Pill } from "./Pill";
import { PlayIcon } from "./Icons";
import { films } from "@/lib/content";

export function FilmPlayer() {
  const [active, setActive] = useState<string>(films[0].id);
  const film = films.find((f) => f.id === active) ?? films[0];

  return (
    <div className="filmrow">
      <div className="subrail">
        {films.map((f) => (
          <Pill
            key={f.id}
            label={f.label}
            icon={<PlayIcon />}
            active={f.id === active}
            onClick={() => setActive(f.id)}
          />
        ))}
      </div>

      <div className="filmrow__body">
        <div className="player">
          {/* key forces a remount so the new source actually loads */}
          <video key={film.id} controls preload="metadata" poster={film.poster}>
            <source src={film.src} type="video/mp4" />
          </video>
        </div>
        <p className="filmnote">{film.note}</p>
      </div>
    </div>
  );
}
