"use client";

import React, { useEffect, useState } from "react";
import { DishImage } from "../DishImage";
import { useLanguage } from "../../context/LanguageContext";
import { apiFetch } from "../../lib/clientApi";
import { readImageFile } from "../../lib/catalog";
import { errorText } from "../../lib/errors";
import { formatPrice } from "../../lib/pricing";

type WeekDeal = {
  name: string;
  description: string;
  price: number;
  previousPrice: number | null;
  offerType: "price" | "bogo";
  image: string;
  active: boolean;
};

const emptyDeal = (): WeekDeal => ({
  name: "",
  description: "",
  price: 0,
  previousPrice: null,
  offerType: "price",
  image: "",
  active: true,
});

export function WeekDealPanel() {
  const { t, lang } = useLanguage();
  const [deal, setDeal] = useState<WeekDeal>(emptyDeal());
  const [price, setPrice] = useState("");
  const [previousPrice, setPreviousPrice] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch("/api/food/week-deal/admin")
      .then((response) => response.json())
      .then((data) => {
        if (!data.deal) return;
        setDeal({ ...data.deal, offerType: data.deal.offerType === "bogo" ? "bogo" : "price" });
        setPrice(String(data.deal.price ?? ""));
        setPreviousPrice(data.deal.previousPrice ? String(data.deal.previousPrice) : "");
      })
      .catch(() => setError(t("Could not load the week deal.", "Impossible de charger l'offre de la semaine.")))
      .finally(() => setLoading(false));
  }, [t]);

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const image = await readImageFile(file);
      setDeal((current) => ({ ...current, image }));
      setError("");
    } catch {
      setError(t("Could not read that image.", "Impossible de lire cette image."));
    }
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaved(false);
    const nextPrice = Number(price.replace(",", "."));
    const nextPrevious = previousPrice.trim() === "" ? null : Number(previousPrice.replace(",", "."));
    if (!deal.name.trim() || !deal.description.trim() || !deal.image || !Number.isFinite(nextPrice) || nextPrice <= 0) {
      setError(t("Name, description, photo, and a price above 0 are required.", "Le nom, la description, la photo et un prix supérieur à 0 sont requis."));
      return;
    }
    try {
      const response = await apiFetch("/api/food/week-deal", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: deal.name.trim(),
          description: deal.description.trim(),
          price: nextPrice,
          previousPrice: nextPrevious,
          offerType: deal.offerType,
          image: deal.image,
          active: deal.active,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "generic");
      setDeal({ ...data.deal, offerType: data.deal.offerType === "bogo" ? "bogo" : "price" });
      setPrice(String(data.deal.price));
      setPreviousPrice(data.deal.previousPrice ? String(data.deal.previousPrice) : "");
      setError("");
      setSaved(true);
    } catch (saveError) {
      setError(errorText(saveError instanceof Error ? saveError.message : "generic", lang));
    }
  };

  if (loading) return <p className="text-sm text-muted">{t("Loading the week deal.", "Chargement de l'offre de la semaine.")}</p>;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <form onSubmit={save} className="space-y-4 rounded-3xl border border-[#e4d8c4] bg-card p-5 sm:p-6">
        <div>
          <h1 className="font-serif text-4xl">{t("Deal of the week", "Offre de la semaine")}</h1>
          <p className="mt-2 text-sm text-muted">{t("Customers order this deal from the homepage. The bill shows the week-deal discount.", "Les clients commandent cette offre depuis l'accueil. Le ticket affiche la réduction de l'offre.")}</p>
        </div>
        <label className="block text-sm font-bold">{t("Offer type", "Type d'offre")}
          <select className="field mt-1" value={deal.offerType} onChange={(event) => setDeal({ ...deal, offerType: event.target.value === "bogo" ? "bogo" : "price" })}>
            <option value="price">{t("Deal price", "Prix de l'offre")}</option>
            <option value="bogo">{t("Buy 1 get 1 free", "1 acheté, 1 offert")}</option>
          </select>
        </label>
        <label className="block text-sm font-bold">{t("Name", "Nom")}
          <input className="field mt-1" value={deal.name} onChange={(event) => setDeal({ ...deal, name: event.target.value })} />
        </label>
        <label className="block text-sm font-bold">{t("Description", "Description")}
          <textarea className="field mt-1" rows={4} value={deal.description} onChange={(event) => setDeal({ ...deal, description: event.target.value })} />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-bold">{deal.offerType === "bogo" ? t("Price of one item (€)", "Prix d'un article (€)") : t("Deal price (€)", "Prix de l'offre (€)")}
            <input className="field mt-1" inputMode="decimal" value={price} onChange={(event) => setPrice(event.target.value)} />
          </label>
          <label className="block text-sm font-bold">{t("Previous price, optional", "Ancien prix, facultatif")}
            <input className="field mt-1" inputMode="decimal" value={previousPrice} onChange={(event) => setPreviousPrice(event.target.value)} disabled={deal.offerType === "bogo"} />
          </label>
        </div>
        <label className="block text-sm font-bold">{t("Photo", "Photo")}
          <input className="mt-1 block w-full text-sm" type="file" accept="image/*" onChange={(event) => onFile(event.target.files?.[0])} />
        </label>
        <label className="flex items-center gap-2 text-sm font-bold">
          <input type="checkbox" checked={deal.active} onChange={(event) => setDeal({ ...deal, active: event.target.checked })} />
          {t("Show this deal on the homepage", "Afficher cette offre sur l'accueil")}
        </label>
        {error && <p className="text-sm font-semibold text-terra-deep">{error}</p>}
        {saved && <p className="text-sm font-semibold text-sage">{t("Week deal saved.", "Offre de la semaine enregistrée.")}</p>}
        <button type="submit" className="rounded-full bg-terra px-5 py-3 text-sm font-bold text-ink hover:bg-terra-deep">
          {deal.name ? t("Save week deal", "Enregistrer l'offre") : t("Create week deal", "Créer l'offre de la semaine")}
        </button>
      </form>

      <aside className="rounded-3xl border border-[#f4d4bc] bg-[#fff8f2] p-4">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-terra">{t("Preview", "Aperçu")}</p>
        <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-2xl bg-white">
          {deal.image ? <DishImage src={deal.image} alt={deal.name || t("Week deal", "Offre de la semaine")} /> : null}
        </div>
        <p className="mt-3 font-serif text-2xl">{deal.name || t("Deal name", "Nom de l'offre")}</p>
        <p className="mt-1 text-sm text-muted">{deal.description || t("The description appears here.", "La description apparaît ici.")}</p>
        <p className="mt-3 text-lg font-extrabold">
          {price ? formatPrice(Number(price.replace(",", ".")) || 0) : "—"}
          {deal.offerType === "bogo" && price ? (
            <span className="ml-2 text-sm font-semibold text-muted line-through">{formatPrice((Number(price.replace(",", ".")) || 0) * 2)}</span>
          ) : previousPrice ? (
            <span className="ml-2 text-sm font-semibold text-muted line-through">{formatPrice(Number(previousPrice.replace(",", ".")) || 0)}</span>
          ) : null}
        </p>
        {deal.offerType === "bogo" ? <p className="mt-1 text-sm font-bold text-terra">{t("Bill: 2 items, one free.", "Ticket : 2 articles, dont 1 offert.")}</p> : null}
      </aside>
    </div>
  );
}
