"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";
import { clubs, type Club } from "@/data/clubs";
import { ChevronLeft, ChevronRight, CloseIcon, ExternalIcon, SearchIcon } from "./icons";

/** "Máirtín" matches "mairtin", and curly apostrophes match straight ones. */
const plain = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f’']/g, "").toLowerCase();

export function ClubDirectory() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Club | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const term = plain(query.trim());
  const shown = clubs.filter((c) => plain(`${c.name} ${c.irishName ?? ""}`).includes(term));

  const move = (step: number) =>
    setOpen((c) => c && shown[(shown.indexOf(c) + step + shown.length) % shown.length]);

  return (
    <>
      <div className="relative">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-brand" />
        <input
          type="search"
          aria-label="Search clubs"
          placeholder="Type Club Name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-14 w-full border border-line bg-white pr-4 pl-12 text-lg shadow-card"
        />
      </div>
      <p role="status" className={shown.length ? "sr-only" : "mt-10 text-center"}>
        {shown.length ? `${shown.length} clubs` : `No club matches “${query.trim()}”.`}
      </p>
      <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
        {shown.map((c) => (
          <li key={c.slug}>
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => {
                setOpen(c);
                dialog.current?.showModal();
              }}
              className="group flex h-full w-full flex-col items-center gap-4 border-b-4 border-transparent bg-white px-3 py-6 shadow-card transition-colors hover:border-brand"
            >
              <Image
                src={c.crest}
                alt=""
                width={140}
                height={140}
                className="size-24 object-contain transition-transform group-hover:scale-105 lg:size-32"
              />
              <span className="flex flex-1 items-center text-center leading-tight font-bold group-hover:text-brand">
                {c.name}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-labelledby="club-name"
        onClose={() => setOpen(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        className="m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-4xl bg-white backdrop:bg-night/75"
      >
        {open && (
          <ClubDetails
            club={open}
            onClose={() => dialog.current?.close()}
            onMove={shown.length > 1 ? move : undefined}
          />
        )}
      </dialog>
    </>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-b border-line py-3 sm:flex sm:gap-6">
      <dt className="w-24 shrink-0 text-sm font-bold text-brand sm:pt-0.5">{label}</dt>
      <dd className="min-w-0 break-words">{children}</dd>
    </div>
  );
}

function Out({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 underline hover:text-brand"
    >
      {children}
      <ExternalIcon className="size-3.5" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function ClubDetails({
  club: c,
  onClose,
  onMove,
}: {
  club: Club;
  onClose: () => void;
  onMove?: (step: number) => void;
}) {
  const search = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    c.map ? c.map.join(",") : `${c.name} GAA, ${c.address}`,
  )}`;
  const [lat, lng] = c.map ?? [];

  return (
    <>
      <div className="on-dark flex items-center gap-4 bg-linear-to-r from-brand to-brand-dark p-5 text-white lg:p-6">
        <span className="grid size-20 shrink-0 place-items-center bg-white p-1.5 lg:size-28">
          <Image src={c.crest} alt="" width={140} height={140} className="size-full object-contain" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 id="club-name" className="heading text-2xl lg:text-4xl">
            {c.name}
          </h2>
          {c.irishName && <p lang="ga" className="mt-1">{c.irishName}</p>}
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="grid size-11 shrink-0 place-items-center self-start"
        >
          <CloseIcon />
        </button>
      </div>

      <div className={`grid gap-6 p-5 lg:p-6 ${lat && lng ? "md:grid-cols-2" : ""}`}>
        <dl>
          {c.website && (
            <Row label="Website">
              <Out href={c.website}>{new URL(c.website).hostname.replace("www.", "")}</Out>
            </Row>
          )}
          {c.email && (
            <Row label="Email">
              <a href={`mailto:${c.email}`} className="underline hover:text-brand">
                {c.email}
              </a>
            </Row>
          )}
          <Row label="Address">
            {c.ground && <span className="block font-semibold">{c.ground}</span>}
            {c.address}
          </Row>
          {c.x && (
            <Row label="Social">
              <Out href={`https://x.com/${c.x}`}>@{c.x} on X</Out>
            </Row>
          )}
          {c.founded && <Row label="Founded">{c.founded}</Row>}
          {c.colours && <Row label="Colours">{c.colours}</Row>}
          <Row label="Directions">
            <Out href={search}>Open in Google Maps</Out>
          </Row>
        </dl>
        {lat && lng && (
          <iframe
            key={c.slug}
            title={`Map of ${c.ground ?? c.name}`}
            src={`https://www.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
            referrerPolicy="no-referrer"
            className="h-64 w-full border border-line md:h-full md:min-h-72"
          />
        )}
      </div>

      {onMove && (
        <div className="flex justify-between border-t border-line p-3">
          <button
            type="button"
            onClick={() => onMove(-1)}
            className="flex min-h-11 items-center gap-2 px-3 font-bold hover:text-brand"
          >
            <ChevronLeft /> Previous<span className="sr-only"> club</span>
          </button>
          <button
            type="button"
            onClick={() => onMove(1)}
            className="flex min-h-11 items-center gap-2 px-3 font-bold hover:text-brand"
          >
            Next<span className="sr-only"> club</span> <ChevronRight />
          </button>
        </div>
      )}
    </>
  );
}
