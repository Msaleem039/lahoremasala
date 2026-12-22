"use client";

import React, { useMemo, useState } from "react";
import { UtensilsCrossed } from "lucide-react";
import { LinedHeading } from "../components/LinedHeading";
import { SiteShell } from "../components/SiteShell";
import { DishCard } from "../components/DishCard";
import { CATEGORIES, categoryLabel, type MenuCategory } from "../data/menuData";
import { useCatalog } from "../context/CatalogContext";
import { useLanguage } from "../context/LanguageContext";

export default function MenuPage() {
  return <MenuContent />;
}

function MenuContent() {
  const { t, lang } = useLanguage();
  const { dishes: products } = useCatalog();
  const [selectedCat, setSelectedCat] = useState<string>("all");

  const visibleCategories = useMemo(
    () => CATEGORIES.filter((category) => category.slug === "all" || products.some((dish) => dish.category === category.slug)),
    [products],
  );
  const filtered = useMemo(
    () => products.filter((dish) => selectedCat === "all" || dish.category === selectedCat),
    [products, selectedCat],
  );

  const grouped = selectedCat === "all";

  return (
    <SiteShell>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {visibleCategories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => setSelectedCat(category.slug)}
              className={`rounded-full px-4 py-2 text-sm font-bold ${
                selectedCat === category.slug ? "bg-terra text-ink" : "border border-[#f4d4bc] bg-white text-ink"
              }`}
            >
              {categoryLabel(category.slug, lang)}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#f4d4bc] bg-[#fff3e8] py-16 text-center">
            <UtensilsCrossed className="w-10 h-10 mx-auto text-sage mb-3" />
            <p className="font-semibold">{t("No dishes in this section.", "Aucun plat dans cette section.")}</p>
          </div>
        ) : grouped ? (
          <div className="space-y-12">
            {visibleCategories.filter((category) => category.slug !== "all").map((category) => {
              const dishes = products.filter((dish) => dish.category === category.slug);
              if (dishes.length === 0) return null;
              return (
                <section key={category.slug}>
                  <LinedHeading className="script-title mb-5 text-4xl sm:text-5xl">{categoryLabel(category.slug, lang)}</LinedHeading>
                  <div className="flex flex-wrap justify-center gap-4">
                    {dishes.map((dish) => (
                      <div key={dish.id} className="w-[260px] sm:w-[280px]">
                        <DishCard dish={dish} />
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div>
            {selectedCat !== "all" && (
              <LinedHeading className="script-title mb-5 text-4xl sm:text-5xl">{categoryLabel(selectedCat as MenuCategory, lang)}</LinedHeading>
            )}
            <div className="flex flex-wrap justify-center gap-4">
              {filtered.map((dish) => (
                <div key={dish.id} className="w-[260px] sm:w-[280px]">
                  <DishCard dish={dish} />
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </SiteShell>
  );
}
