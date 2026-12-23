"use client";

import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { DishImage } from "./DishImage";
import { LinedHeading } from "./LinedHeading";
import { dishName, dishPath, type Dish } from "../data/menuData";
import { useCatalog } from "../context/CatalogContext";
import { useLanguage } from "../context/LanguageContext";
import { formatPrice } from "../lib/pricing";

const DEAL_IDS = ["deal-solo", "deal-duo", "deal-veg"];
const SEEN_KEY = "lahore-deal-offer";

const NOTES: Record<string, { guests: [string, string]; line: [string, string] }> = {
  "deal-solo": {
    guests: ["For 1", "Pour 1"],
    line: ["Butter Chicken, basmati rice, 1 samosa and 1 drink 33 cl.", "Butter Chicken, riz basmati, 1 samosa et 1 boisson 33 cl."],
  },
  "deal-duo": {
    guests: ["For 1", "Pour 1"],
    line: ["Chicken Tikka Masala or Chicken Masala, basmati rice, 4 pakoras and 1 drink 33 cl.", "Chicken Tikka Masala ou Chicken Masala, riz basmati, 4 pakoras et 1 boisson 33 cl."],
  },
  "deal-veg": {
    guests: ["For 1", "Pour 1"],
    line: ["Vegetarian dish of your choice, basmati rice, Aloo Tikki and 1 drink 33 cl.", "Plat végétarien au choix, riz basmati, Aloo Tikki et 1 boisson 33 cl."],
  },
};

function useDeals() {
  const { dishes } = useCatalog();
  return DEAL_IDS.map((id) => dishes.find((dish) => dish.id === id)).filter((dish): dish is Dish => Boolean(dish));
}

function DealCard({
  dish,
  lang,
  t,
  delay = 0,
  onChoose,
}: {
  dish: Dish;
  lang: "en" | "fr";
  t: (en: string, fr: string) => string;
  delay?: number;
  onChoose?: () => void;
}) {
  const note = NOTES[dish.id];
  return (
    <Link
      href={dishPath(dish)}
      onClick={onChoose}
      className="offer-card group flex flex-col overflow-hidden rounded-[1.4rem] border border-[#f3d5dc] bg-white text-left shadow-[0_10px_28px_rgba(26,26,26,0.06)] transition hover:-translate-y-0.5 hover:border-terra"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="relative block h-36 overflow-hidden bg-[#fff3e8] sm:h-40">
        <DishImage src={dish.image} alt="" className="object-cover transition duration-500 group-hover:scale-105" sizes="320px" />
        {note && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-ink">
            {t(note.guests[0], note.guests[1])}
          </span>
        )}
      </span>
      <span className="flex flex-1 flex-col p-4">
        <span className="font-serif text-2xl font-semibold italic leading-none text-ink">{dishName(dish.name, lang)}</span>
        {note && <span className="mt-2 text-sm leading-snug text-muted">{t(note.line[0], note.line[1])}</span>}
        <span className="mt-4 flex items-center justify-between gap-3">
          <span className="text-lg font-extrabold text-ink">{formatPrice(dish.price)}</span>
          <span className="rounded-full bg-terra px-3 py-1.5 text-xs font-bold text-ink group-hover:bg-terra-deep">
            {t("Choose", "Choisir")}
          </span>
        </span>
      </span>
    </Link>
  );
}

export function HomeDeals() {
  const { t, lang } = useLanguage();
  const deals = useDeals();
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private browsing can block storage */
    }
    setOpen(false);
  }, []);

  useEffect(() => {
    if (deals.length === 0) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setTimeout(() => setOpen(true), motion.matches ? 0 : 700);
    return () => window.clearTimeout(timer);
  }, [deals.length]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, dismiss]);

  if (deals.length === 0) return null;

  return (
    <>
      <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <LinedHeading className="mb-3 font-serif text-4xl font-semibold italic leading-none text-ink sm:text-5xl">
          {t("Build your", "Composez votre")}{" "}
          <span className="font-script text-[1.2em] font-normal not-italic text-terra">{t("formule", "formule")}</span>
        </LinedHeading>
        <p className="mb-6 text-center text-sm text-muted sm:text-base">
          {t("A complete menu with rice and a drink. Tap one to order.", "Un menu complet avec riz et boisson. Touchez une formule pour commander.")}
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((dish, index) => (
            <DealCard key={dish.id} dish={dish} lang={lang} t={t} delay={120 + index * 90} />
          ))}
        </div>
      </section>

      {open && (
        <div className="offer-backdrop fixed inset-0 z-[90] flex items-end justify-center bg-ink/55 sm:items-center sm:p-6" onClick={dismiss}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="offer-sheet relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[1.8rem] bg-white p-5 shadow-[0_24px_70px_rgba(26,26,26,0.28)] sm:rounded-[1.8rem] sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={dismiss}
              aria-label={t("Close", "Fermer")}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#f6f4f5] text-ink hover:bg-[#eee]"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-terra">{t("Today's menus", "Formules du jour")}</p>
            <h2 id={titleId} className="mt-2 max-w-lg pr-12 font-serif text-4xl font-semibold italic leading-none text-ink">
              {t("Choose your formule", "Choisissez votre formule")}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              {t(
                "A complete menu with rice and a drink. Tap one to order.",
                "Un menu complet avec riz et boisson. Touchez une formule pour commander.",
              )}
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {deals.map((dish) => {
                const note = NOTES[dish.id];
                return (
                  <Link
                    key={dish.id}
                    href={dishPath(dish)}
                    onClick={() => {
                      try {
                        sessionStorage.setItem(SEEN_KEY, "1");
                      } catch {
                        /* private browsing can block storage */
                      }
                    }}
                    className="overflow-hidden rounded-[1.3rem] border border-[#f3d5dc] bg-[#fffaf7] text-left transition hover:border-terra"
                  >
                    <span className="relative block h-24 overflow-hidden">
                      <DishImage src={dish.image} alt="" sizes="240px" />
                    </span>
                    <span className="block p-3">
                      <span className="block font-serif text-xl font-semibold italic leading-none text-ink">{dishName(dish.name, lang)}</span>
                      {note && <span className="mt-1 block text-xs font-bold uppercase tracking-wide text-terra">{t(note.guests[0], note.guests[1])}</span>}
                      <span className="mt-2 block text-base font-extrabold text-ink">{formatPrice(dish.price)}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
            <button type="button" onClick={dismiss} className="mt-5 w-full rounded-full px-4 py-2 text-sm font-bold text-muted hover:text-ink">
              {t("Maybe later", "Plus tard")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
