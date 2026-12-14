"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

/**
 * Mission card (Figma component sets "Circular Economy Card", "Inclusion Card", "Sustainable Living"): the front
 * shows the icon, title and "Learn More"; clicking the card turns it over to the back (green, small icon, title
 * and the mission statement), as the homepage service cards do. "Learn More" turns light blue on hover so the
 * card reads as clickable (Ntukwasi, 10 Dec).
 */
export function MissionCard({ title, icon, body }: { title: string; icon: string; body: string }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      aria-label={`${title}: ${flipped ? "hide" : "show"} the mission`}
      aria-pressed={flipped}
      className={`about-mission-card about-mission-flip${flipped ? " is-flipped" : ""}`}
      onClick={() => setFlipped((value) => !value)}
      type="button"
    >
      <span aria-hidden={flipped} className="about-mission-face about-mission-front">
        <img alt="" src={icon} />
        <span>
          <strong>{title}</strong>
          <small>Learn More</small>
        </span>
      </span>
      <span aria-hidden={!flipped} className="about-mission-face about-mission-back">
        <span className="about-mission-back-title">
          <i aria-hidden="true" style={{ "--mission-icon": `url(${icon})` } as CSSProperties} />
          {title}
        </span>
        <span className="about-mission-back-body">{body}</span>
      </span>
    </button>
  );
}
