"use client";

import { useCallback, useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";

/**
 * Working search for the Insights pages (10 Dec review: the search pills did nothing).
 * It filters the cards already on the page: a card stays visible when its text contains every word
 * typed. All search fields on a page stay in step, and a short line says when nothing matches.
 * `items` is the CSS selector of the cards to search.
 */
const SYNC_EVENT = "hybr-insight-search";

export function InsightSearch({
  className = "",
  items,
  placeholder = "Search",
  icon,
  label = "Search insights",
}: {
  className?: string;
  items: string;
  placeholder?: string;
  icon?: ReactNode;
  label?: string;
}) {
  const [query, setQuery] = useState("");
  const [empty, setEmpty] = useState(false);
  const source = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  /* show the cards whose text holds every typed word, hide the rest */
  const apply = useCallback(
    (value: string) => {
      setQuery(value);
      const words = value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      for (const card of Array.from(document.querySelectorAll<HTMLElement>(items))) {
        const match = words.every((word) => (card.textContent ?? "").toLowerCase().includes(word));
        card.style.display = match ? "" : "none";
        if (match) shown += 1;
      }
      setEmpty(words.length > 0 && shown === 0);
    },
    [items],
  );

  useEffect(() => {
    const onSync = (event: Event) => {
      const detail = (event as CustomEvent<{ value: string; source: string }>).detail;
      if (detail.source !== source) apply(detail.value);
    };
    window.addEventListener(SYNC_EVENT, onSync);
    return () => window.removeEventListener(SYNC_EVENT, onSync);
  }, [apply, source]);

  const update = (value: string) => {
    apply(value);
    window.dispatchEvent(new CustomEvent(SYNC_EVENT, { detail: { value, source } }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const first = Array.from(document.querySelectorAll<HTMLElement>(items)).find(
      (card) => card.style.display !== "none",
    );
    first?.scrollIntoView({ behavior: "smooth", block: "center" });
    inputRef.current?.blur();
  };

  return (
    <form
      className={`insight-search ${className}`}
      onClick={() => inputRef.current?.focus()}
      onSubmit={submit}
      role="search"
    >
      {icon}
      <input
        aria-label={label}
        className="insight-search-input"
        onChange={(event) => update(event.target.value)}
        placeholder={placeholder}
        ref={inputRef}
        type="search"
        value={query}
      />
      <span aria-live="polite" className="insight-search-status">
        {empty ? `No insights match “${query.trim()}”.` : ""}
      </span>
    </form>
  );
}
