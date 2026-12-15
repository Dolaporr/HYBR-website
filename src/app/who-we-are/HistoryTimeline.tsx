"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

export type HistoryItem = {
  year: string;
  text: string;
  icon: string;
  iconBox: [number, number, number, number];
  /** Mobile (390 frame): space above the card and the pin centre measured from the card top. */
  mobileGap: number;
  mobilePin: number;
  mobileHeight: number;
};

/**
 * "Our History" band. Tablet and desktop frames show one long horizontal track (cards alternate above and below
 * the line) that runs past the screen edge and scrolls sideways (mouse wheel, drag, touchpad, touch, keyboard). The
 * mobile frame stacks the same items on a vertical line.
 */
export function HistoryTimeline({ items }: { items: HistoryItem[] }) {
  const scroller = useRef<HTMLDivElement>(null);

  // Ntukwasi, 10 Dec: the "See The Whole Journey" pill is gone and the track can be moved with an ordinary
  // mouse: the wheel scrolls it sideways while it can still move (then the page scrolls on as usual), and it
  // can be dragged. Touchpads and touch screens keep their own sideways scrolling.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const step = event.deltaMode === 1 ? event.deltaY * 40 : event.deltaY;
      const next = Math.min(max, Math.max(0, el.scrollLeft + step));
      if (next === el.scrollLeft) return;
      event.preventDefault();
      el.scrollLeft = next;
    };

    let drag: { id: number; x: number; left: number; moved: boolean } | null = null;
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, left: el.scrollLeft, moved: false };
    };
    const onMove = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 4) return;
      if (!drag.moved) {
        drag.moved = true;
        el.setPointerCapture(event.pointerId);
        el.classList.add("is-dragging");
      }
      el.scrollLeft = drag.left - dx;
    };
    const onUp = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      el.classList.remove("is-dragging");
      drag = null;
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("pointercancel", onUp);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <section className="wwa-history" id="history" aria-labelledby="wwa-history-title">
      <h2 className="wwa-label wwa-history-label" id="wwa-history-title">
        Our History
      </h2>

      <div
        aria-label="HYBR timeline, 2016 to 2025"
        className="wwa-history-scroller"
        id="wwa-history-track"
        ref={scroller}
        role="region"
        tabIndex={0}
      >
        <ol className="wwa-track">
          <li aria-hidden="true" className="wwa-track-year wwa-track-year--start">
            2016
          </li>
          {items.map((item, index) => (
            <li
              className={`wwa-event ${index % 2 === 0 ? "is-top" : "is-bottom"}${index === 0 ? " is-featured" : ""}`}
              key={`${item.year}-${index}`}
              style={
                {
                  "--i": index,
                  "--m-gap": `${item.mobileGap}px`,
                  "--m-pin": `${item.mobilePin}px`,
                  "--m-h": `${item.mobileHeight}px`,
                } as CSSProperties
              }
            >
              <span aria-hidden="true" className="wwa-event-pin">
                <span className="wwa-event-icon">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt=""
                    loading="lazy"
                    src={item.icon}
                    style={{
                      height: item.iconBox[3],
                      left: item.iconBox[0],
                      top: item.iconBox[1],
                      width: item.iconBox[2],
                    }}
                  />
                </span>
              </span>
              <span aria-hidden="true" className="wwa-event-link" />
              <div className="wwa-event-card">
                <p>{item.text}</p>
                <strong>{item.year}</strong>
              </div>
            </li>
          ))}
          <li aria-hidden="true" className="wwa-track-year wwa-track-year--end">
            2025
          </li>
        </ol>
      </div>
    </section>
  );
}
