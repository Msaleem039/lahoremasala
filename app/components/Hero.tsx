"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChefHat, Clock, Heart, Leaf, Sparkles, Star } from "lucide-react";
import { DishImage } from "./DishImage";
import { dishDescription, dishName, dishPath, type Dish } from "../data/menuData";
import { formatPrice } from "../lib/pricing";
import { apiFetch } from "../lib/clientApi";
import { useCart } from "../context/CartContext";
import { useCatalog } from "../context/CatalogContext";
import { useLanguage } from "../context/LanguageContext";
import { WEEK_DEAL_ID } from "../lib/weekDeal";

const HERO_IDS = ["sp-1", "by-1", "pk-2", "en-1", "vg-3"];

type WeekDeal = {
  name: string;
  description: string;
  price: number;
  previousPrice: number | null;
  offerType?: "price" | "bogo";
  image: string;
  active: boolean;
};

function Stars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5 text-amber-400" aria-hidden>
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className={`h-3 w-3 ${index < value ? "fill-current" : "text-[#e4e4e4]"}`} />
      ))}
    </span>
  );
}

export const Hero: React.FC = () => {
  const { t, lang } = useLanguage();
  const { dishes, info } = useCatalog();
  const { addToCart } = useCart();
  const router = useRouter();
  const heroDishes = HERO_IDS.map((id) => dishes.find((dish) => dish.id === id)).filter((dish): dish is Dish => Boolean(dish));
  const slides = heroDishes.length > 0 ? heroDishes : dishes.slice(0, 5);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [deal, setDeal] = useState<WeekDeal | null>(null);
  const count = slides.length;
  const dish = slides[active];
  const featuredImage = deal?.image || dish?.image || "";
  const featuredName = deal?.name || (dish ? dishName(dish.name, lang) : "");
  const featuredDescription = deal?.description || (dish ? dishDescription(dish.description, lang) : "");
  const dealIsBogo = deal?.offerType === "bogo";
  const featuredPrice = deal?.price ?? dish?.price;
  const featuredOriginal = deal
    ? dealIsBogo
      ? deal.price * 2
      : deal.previousPrice
    : null;

  useEffect(() => {
    let cancelled = false;
    apiFetch("/api/food/week-deal")
      .then((response) => response.json())
      .then((data) => {
        if (!cancelled && data.deal?.active) setDeal(data.deal);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (deal || paused || count < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % count);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [deal, paused, count]);

  useEffect(() => {
    if (count > 0 && active >= count) queueMicrotask(() => setActive(0));
  }, [active, count]);

  const begin = () => {
    if (!deal) {
      router.push("/menu");
      return;
    }
    addToCart({
      id: WEEK_DEAL_ID,
      productId: WEEK_DEAL_ID,
      name: deal.name,
      price: deal.price,
      image: deal.image,
      category: "week-deal",
      description: deal.description,
      optionsLabel: dealIsBogo ? "Week deal · Buy 1 get 1 free · prepare 2" : "Week deal",
    });
    router.push("/cart");
  };

  const hours = info?.hoursShort
    ? t(`Open ${info.hoursShort.replace(" — ", " to ")}`, `Ouvert ${info.hoursShort.replace(" — ", " à ")}`)
    : t("Open daily", "Ouvert tous les jours");

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,#fff7ef_0%,#ffffff_42%,#fff4ea_100%)]">
      <div className="pointer-events-none absolute -left-16 top-10 h-40 w-40 rounded-full bg-[#ffe0c2]/70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-52 w-52 rounded-full bg-[#ffd7b0]/50 blur-3xl" />

      <div className="relative mx-auto grid items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-10 lg:py-16">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#f4d4bc] bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-terra shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            {deal ? t("Deal of the week", "Offre de la semaine") : t("Fresh from the kitchen", "Tout juste sorti de cuisine")}
          </p>
          <h1 className="font-serif text-[2.45rem] font-semibold italic leading-[0.95] text-ink sm:text-6xl lg:text-[4.15rem]">
            {t("Taste the", "Savourez le")}{" "}
            <span className="font-script text-[1.15em] font-normal not-italic text-ink">{t("Happiness", "bonheur")}</span>
            <br />
            {t("in Every", "à chaque")}{" "}
            <span className="font-script text-[1.15em] font-normal not-italic text-ink">{t("Bite", "bouchée")}</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {deal
              ? deal.description
              : t(
                  "Delicious meals made with love and fresh ingredients.",
                  "Des plats délicieux préparés avec amour et des ingrédients frais.",
                )}
          </p>

          {deal && (
            <div className="mt-6 max-w-md rounded-[1.6rem] border border-[#f4d4bc] bg-white/90 p-4 shadow-[0_16px_36px_rgba(239,125,36,0.12)]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-terra">{t("This week", "Cette semaine")}</p>
              <p className="mt-1 font-serif text-2xl text-ink">{deal.name}</p>
              <p className="mt-2 flex items-end gap-2">
                <span className="text-2xl font-extrabold text-ink">{formatPrice(deal.price)}</span>
                {featuredOriginal ? <span className="pb-0.5 text-sm font-semibold text-muted line-through">{formatPrice(featuredOriginal)}</span> : null}
              </p>
              {dealIsBogo ? <p className="mt-1 text-sm font-bold text-terra">{t("Buy 1 get 1 free", "1 acheté, 1 offert")}</p> : null}
              {featuredOriginal && featuredOriginal > deal.price ? (
                <p className="mt-1 text-sm font-semibold text-sage">{t(`You save ${formatPrice(featuredOriginal - deal.price)}`, `Vous économisez ${formatPrice(featuredOriginal - deal.price)}`)}</p>
              ) : null}
            </div>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={begin}
              className="rounded-full bg-terra px-6 py-3 text-sm font-bold text-ink shadow-sm hover:bg-terra-deep"
            >
              {deal ? t("Order the deal", "Commander l'offre") : t("Order Online", "Commander en ligne")}
            </button>
            <Link href="/menu" className="rounded-full border border-[#f4d4bc] bg-white px-6 py-3 text-sm font-bold text-ink hover:bg-[#fff3e8]">
              {t("See the menu", "Voir la carte")}
            </Link>
          </div>
          <p className="mt-5 flex items-center gap-2 text-sm text-muted">
            <Clock className="h-4 w-4" />
            {hours}
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
            {[
              { icon: Leaf, en: "Fresh Ingredients", fr: "Ingrédients frais" },
              { icon: ChefHat, en: "Expert Chefs", fr: "Chefs experts" },
              { icon: Heart, en: "Made with Love", fr: "Fait avec amour" },
            ].map((point) => (
              <li key={point.en} className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#f4d4bc] bg-[#fff3e8] text-[#c4510a]">
                  <point.icon className="h-5 w-5" />
                </span>
                <span className="max-w-[5.5rem] text-sm font-semibold leading-tight text-ink">{t(point.en, point.fr)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[32rem]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r="48" fill="none" stroke="#1a1a1a" strokeWidth="1.15" strokeDasharray="3.2 2.4" />
          </svg>

          <svg className="pointer-events-none absolute left-[2%] top-[2%] h-12 w-12 drop-shadow-sm sm:h-16 sm:w-16" viewBox="0 0 64 64" aria-hidden>
            <path d="M30 18c1-7 9-10 14-6-5 1-8 5-8 8 3-1 7-1 9 2-6 0-10 2-12 5-2-4-3-7-3-9z" fill="#2f9e4f" />
            <ellipse cx="32" cy="38" rx="16" ry="15" fill="#ef7d24" />
            <ellipse cx="26" cy="33" rx="4" ry="2.4" fill="#ffe4c8" opacity="0.9" />
          </svg>

          <svg className="pointer-events-none absolute bottom-[8%] right-0 h-10 w-12 sm:h-14 sm:w-16" viewBox="0 0 72 56" aria-hidden>
            <path d="M8 34c10-18 28-22 40-8 6 8 4 18-4 22-12 6-28 2-36-14z" fill="#3aaa55" />
            <path d="M28 30c8-2 18 2 24 12" fill="none" stroke="#1f7a38" strokeWidth="1.4" />
            <path d="M36 18c8 6 10 16 6 24 8-8 8-20 0-26-2-2-4-2-6 2z" fill="#67c57a" />
          </svg>

          <div className="absolute inset-[9%] overflow-hidden rounded-full border-[8px] border-white bg-white shadow-[0_18px_40px_rgba(26,26,26,0.12)] sm:border-[10px]">
            {featuredImage && (
              <DishImage
                src={featuredImage}
                alt={featuredName}
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 80vw, 460px"
              />
            )}
          </div>

          {deal && (
            <span className="absolute right-[8%] top-[12%] z-20 rounded-full bg-terra px-3 py-1 text-xs font-extrabold uppercase tracking-[0.12em] text-ink shadow-md">
              {t("Week deal", "Offre")}
            </span>
          )}

          {deal ? (
            <button
              type="button"
              onClick={begin}
              className="absolute bottom-[7%] left-0 z-20 flex w-[14.5rem] gap-3 rounded-2xl bg-white p-3 text-left shadow-[0_14px_34px_rgba(26,26,26,0.12)] sm:w-[16rem]"
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                <DishImage src={featuredImage} alt="" sizes="56px" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-ink">{featuredName}</span>
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-terra">{t("Limited offer", "Offre limitée")}</span>
                <span className="mt-0.5 line-clamp-2 block text-[11px] leading-snug text-muted">{featuredDescription}</span>
                {featuredPrice !== undefined && <span className="mt-1 block text-sm font-extrabold text-ink">{formatPrice(featuredPrice)}</span>}
              </span>
            </button>
          ) : dish ? (
            <Link
              href={dishPath(dish)}
              className="absolute bottom-[7%] left-0 z-20 flex w-[14.5rem] gap-3 rounded-2xl bg-white p-3 shadow-[0_14px_34px_rgba(26,26,26,0.12)] sm:w-[16rem]"
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                <DishImage src={featuredImage} alt="" sizes="56px" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-bold text-ink">{featuredName}</span>
                <Stars value={Math.round(dish.reviewAverage ?? dish.rating ?? 5)} />
                <span className="mt-0.5 line-clamp-2 block text-[11px] leading-snug text-muted">{featuredDescription}</span>
                {featuredPrice !== undefined && <span className="mt-1 block text-sm font-extrabold text-ink">{formatPrice(featuredPrice)}</span>}
              </span>
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
};
