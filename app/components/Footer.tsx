"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/app/context/LanguageContext";
import { useCatalog } from "../context/CatalogContext";
import { Logo } from "./Logo";
import { SITE_ADDRESS, SITE_EMAIL, SITE_PHONE, SITE_PHONE_TEL } from "../lib/site";

export const Footer = () => {
  const { t = (en: string) => en } = useLanguage() || {};
  const { info } = useCatalog();
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    queueMicrotask(() => setYear(new Date().getFullYear()));
  }, []);

  return (
    <footer className="mt-8 border-t border-[#f4d4bc] bg-white text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-3">
          <Logo size="lg" />
          <p className="text-sm text-muted leading-relaxed">
            {t(
              "Special menus, chicken curries, biryani, vegetarian dishes, and starters, prepared fresh and delivered to your door.",
              "Formules spéciales, currys de poulet, biryani, plats végétariens et entrées, préparés frais et livrés chez vous."
            )}
          </p>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-3 text-ink">{t("Visit", "Visiter")}</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/" className="hover:text-terra">{t("Home", "Accueil")}</Link></li>
            <li><Link href="/menu" className="hover:text-terra">{t("Full menu", "Menu complet")}</Link></li>
            <li><Link href="/about" className="hover:text-terra">{t("About", "À propos")}</Link></li>
            <li><Link href="/track-order" className="hover:text-terra">{t("Track order", "Suivre une commande")}</Link></li>
            <li><Link href="/orders" className="hover:text-terra">{t("Order history", "Historique")}</Link></li>
            <li><Link href="/checkout" className="hover:text-terra">{t("Checkout", "Commander")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-3 text-ink">{t("The menu", "La carte")}</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li><Link href="/menu/formules" className="hover:text-terra">Formules spéciales</Link></li>
            <li><Link href="/menu/entrees" className="hover:text-terra">Entrées</Link></li>
            <li><Link href="/menu/naans" className="hover:text-terra">Naans</Link></li>
            <li><Link href="/menu/poulet" className="hover:text-terra">Plats poulet</Link></li>
            <li><Link href="/menu/biryanis" className="hover:text-terra">Biryani</Link></li>
            <li><Link href="/menu/vegetariens" className="hover:text-terra">Plats végétariens</Link></li>
            <li><Link href="/menu/boissons" className="hover:text-terra">Boissons</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl mb-3 text-ink">{t("Kitchen", "Cuisine")}</h4>
          <ul className="space-y-3 text-sm text-muted">
            <li className="flex gap-2"><MapPin className="w-4 h-4 text-terra shrink-0 mt-0.5" /> {SITE_ADDRESS}</li>
            <li className="flex gap-2"><Phone className="w-4 h-4 text-terra shrink-0" /> <a href={`tel:${SITE_PHONE_TEL}`} className="hover:text-terra">{SITE_PHONE}</a></li>
            <li className="flex gap-2"><Mail className="w-4 h-4 text-terra shrink-0" /> <a href={`mailto:${SITE_EMAIL}`} className="break-all hover:text-terra">{SITE_EMAIL}</a></li>
            <li className="flex gap-2"><Clock className="w-4 h-4 text-terra shrink-0" /> {info?.hoursShort ? `${info.openNow ? t("Open", "Ouvert") : t("Closed", "Fermé")} · ${info.hoursShort}` : t("Kitchen hours", "Horaires")}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#f4d4bc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-muted">
          <p>© {year ?? "2026"} Taste of Lahore Masala. {t("All rights reserved.", "Tous droits réservés.")}</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-terra">{t("Privacy", "Confidentialité")}</Link>
            <Link href="/terms" className="hover:text-terra">{t("Terms", "Conditions")}</Link>
            <Link href="/hygiene" className="hover:text-terra">{t("Hygiene", "Hygiène")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
