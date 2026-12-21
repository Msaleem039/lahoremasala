export const WEEK_DEAL_ID = "week-deal";

export function isWeekDeal(productId?: string | null) {
  return productId === WEEK_DEAL_ID;
}

export function weekDealNote(optionsLabel: string | undefined, lang: "en" | "fr") {
  const label = optionsLabel || "";
  if (!label) return "";
  const prepared = /prepare (\d+)/.exec(label);
  if (label.includes("Buy 1 get 1 free") || label.includes("1 acheté")) {
    const count = prepared?.[1] ?? "2";
    return lang === "fr"
      ? `Offre de la semaine · 1 acheté, 1 offert · préparer ${count}`
      : `Week deal · Buy 1 get 1 free · prepare ${count}`;
  }
  if (label === "Week deal" || label.includes("Week deal") || label.includes("Offre de la semaine")) {
    return lang === "fr" ? "Offre de la semaine" : "Week deal";
  }
  return label;
}

export function billLineAmount(item: { price: number; quantity: number; originalPrice?: number }) {
  const unit = item.originalPrice && item.originalPrice > item.price ? item.originalPrice : item.price;
  return unit * item.quantity;
}

export function quoteLineAmount(line: { lineTotal: number; originalTotal?: number; dealDiscount?: number }) {
  if ((line.dealDiscount ?? 0) > 0 && line.originalTotal != null) return line.originalTotal;
  return line.lineTotal;
}
