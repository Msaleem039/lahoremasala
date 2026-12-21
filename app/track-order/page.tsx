"use client";

import React, { useEffect, useState } from "react";
import { Bike, CheckCircle, CookingPot, Home, Store } from "lucide-react";
import { SiteShell } from "../components/SiteShell";
import { useLanguage } from "../context/LanguageContext";
import { errorText } from "../lib/errors";
import { dishName } from "../data/menuData";
import { formatPrice } from "../lib/pricing";
import { billLineAmount, isWeekDeal, weekDealNote } from "../lib/weekDeal";
import { PAYMENT_STATUS_LABEL, STATUS_LABEL } from "../lib/orders";
import { apiFetch } from "../lib/clientApi";
import type { PublicOrder } from "../lib/types";

export default function TrackOrderPage() {
  const { t, lang } = useLanguage();
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<PublicOrder | null>(null);
  const [error, setError] = useState("");
  const [justPlaced, setJustPlaced] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [paying, setPaying] = useState(false);

  const lookup = async (id: string, nextPhone: string, token = "") => {
    setError("");
    const response = await apiFetch(`/api/order/track/${encodeURIComponent(id)}?phone=${encodeURIComponent(nextPhone)}`, {
      headers: token ? { "x-order-token": token } : {},
    });
    const data = await response.json();
    if (!response.ok) {
      setOrder(null);
      setError(errorText(data.error || "not_found", lang));
      return;
    }
    setOrder(data.order);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const sessionId = params.get("session_id");
    if (params.get("placed") === "1") queueMicrotask(() => setJustPlaced(true));
    if (params.get("cancelled") === "1") queueMicrotask(() => setCancelled(true));
    if (!id) return;
    const token = sessionStorage.getItem(`mh_order_${id}`) ?? "";
    queueMicrotask(() => setOrderId(id));
    if (!token) return;
    const headers = { "x-order-token": token, "content-type": "application/json" };
    const load = sessionId
      ? apiFetch("/api/order/verify", {
          method: "POST",
          headers,
          body: JSON.stringify({ orderId: id, sessionId }),
        }).then(async (response) => {
          if (response.ok) return response;
          return apiFetch(`/api/order/track/${encodeURIComponent(id)}`, { headers: { "x-order-token": token } });
        })
      : apiFetch(`/api/order/track/${encodeURIComponent(id)}`, { headers: { "x-order-token": token } });
    load
      .then((response) => response.json().then((data) => ({ ok: response.ok, data })))
      .then(({ ok, data }) => {
        if (!ok) {
          setOrder(null);
          setError(errorText(data.error || "not_found", lang));
          return;
        }
        setOrder(data.order);
      })
      .catch(() => setError(errorText("generic", lang)));
  }, [lang]);

  const status = order?.status;
  const steps = order?.service === "pickup"
    ? [
        { key: "confirmed", icon: CheckCircle, label: t("Confirmed", "Confirmée") },
        { key: "preparing", icon: CookingPot, label: t("Preparing", "En préparation") },
        { key: "ready", icon: Store, label: t("Ready for pickup", "Prête au retrait") },
        { key: "completed", icon: Home, label: t("Completed", "Terminée") },
      ]
    : [
        { key: "confirmed", icon: CheckCircle, label: t("Confirmed", "Confirmée") },
        { key: "preparing", icon: CookingPot, label: t("Preparing", "En préparation") },
        { key: "on_the_way", icon: Bike, label: t("Out for delivery", "En livraison") },
        { key: "completed", icon: Home, label: t("Completed", "Terminée") },
      ];
  const rank = steps.findIndex((step) => step.key === status);

  return (
    <SiteShell>
      <main className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="script-title mb-6 text-center text-4xl sm:text-6xl">{justPlaced ? t("Order placed", "Commande passée") : t("Track an order", "Suivre une commande")}</h1>
        {justPlaced && <p className="mb-4 text-center text-sm text-muted">{t("The kitchen has the order. This page follows its status. Opening it does not mark the order as paid.", "La cuisine a la commande. Cette page suit son statut. L'ouvrir ne la marque pas comme payée.")}</p>}
        {cancelled && <p className="mb-4 text-center text-sm font-semibold text-terra-deep">{t("Online payment was cancelled. You can pay now or follow the order.", "Le paiement en ligne a été annulé. Vous pouvez payer maintenant ou suivre la commande.")}</p>}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const token = sessionStorage.getItem(`mh_order_${orderId.trim()}`) ?? "";
            lookup(orderId.trim(), phone, token);
          }}
          className="bg-card rounded-3xl border border-[#e5dcc8] p-4 grid gap-3"
        >
          <input value={orderId} onChange={(event) => setOrderId(event.target.value)} placeholder={t("Order reference, for example OM-482193", "Référence, par exemple OM-482193")} className="field" />
          <input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder={t("Phone on the order", "Téléphone de la commande")} className="field" />
          <button type="submit" className="bg-terra text-ink font-bold px-5 py-3 rounded-full">{t("Search", "Rechercher")}</button>
        </form>
        <p className="mt-3 text-xs text-muted">{t("There is no live driver map. Status comes from the kitchen.", "Il n'y a pas de suivi GPS du livreur. Le statut vient de la cuisine.")}</p>
        {error && <p className="mt-4 text-sm text-terra-deep">{error}</p>}
        {order && (
          <section className="mt-6 bg-card rounded-3xl border border-[#e5dcc8] p-6">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <p className="text-xs font-bold tracking-wide text-sage uppercase">{order.id}</p>
                <h2 className="font-serif text-3xl">{t(STATUS_LABEL[order.status].en, STATUS_LABEL[order.status].fr)}</h2>
                <p className="text-sm text-muted">{t(PAYMENT_STATUS_LABEL[order.paymentStatus].en, PAYMENT_STATUS_LABEL[order.paymentStatus].fr)}</p>
              </div>
              <p className="font-bold">{formatPrice(order.total)}</p>
            </div>
            {order.paymentMethod === "online" && order.paymentStatus !== "paid" && (
              <button
                type="button"
                disabled={paying}
                onClick={async () => {
                  setPaying(true);
                  setError("");
                  try {
                    const token = sessionStorage.getItem(`mh_order_${order.id}`) ?? "";
                    const response = await apiFetch("/api/order/pay", {
                      method: "POST",
                      headers: { "content-type": "application/json", ...(token ? { "x-order-token": token } : {}) },
                      body: JSON.stringify({ orderId: order.id, phone }),
                    });
                    const data = await response.json();
                    if (!response.ok || !data.checkoutUrl) {
                      setError(errorText(data.error || "stripe_unavailable", lang));
                      return;
                    }
                    window.location.assign(data.checkoutUrl);
                  } catch {
                    setError(errorText("generic", lang));
                  } finally {
                    setPaying(false);
                  }
                }}
                className="mb-6 rounded-full bg-terra px-5 py-3 text-sm font-bold text-ink disabled:opacity-50"
              >
                {t("Pay now", "Payer maintenant")}
              </button>
            )}
            {order.status === "cancelled" ? (
              <p className="mb-6 font-bold text-terra-deep">{t("This order was cancelled.", "Cette commande a été annulée.")}</p>
            ) : order.status === "pending" ? (
              <p className="mb-6 font-bold">{t("Waiting for the kitchen to confirm.", "En attente de confirmation de la cuisine.")}</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center mb-6">
                {steps.map((step, index) => {
                  const active = rank >= index;
                  return (
                    <div key={step.key} className={active ? "" : "opacity-40"}>
                      <div className={`mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full ${active ? "bg-sage text-cream" : "bg-cream-deep text-ink"}`}>
                        <step.icon className="h-5 w-5" />
                      </div>
                      <p className="text-xs font-bold">{step.label}</p>
                    </div>
                  );
                })}
              </div>
            )}
            <ul className="space-y-2 text-sm">
              {order.items.map((item) => (
                <li key={item.id} className="money-row">
                  <span>
                    {item.quantity} × {dishName(item.name, lang)}
                    {item.weekDeal || isWeekDeal(item.productId) ? ` · ${t("Week deal", "Offre de la semaine")}` : ""}
                    {item.optionsLabel ? ` (${weekDealNote(item.optionsLabel, lang) || dishName(item.optionsLabel, lang)})` : ""}
                  </span>
                  <span>{formatPrice(billLineAmount(item))}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1 border-t border-[#e5dcc8] pt-3 text-sm">
              <p className="money-row"><span>{t("Subtotal", "Sous-total")}</span><span>{formatPrice(order.subtotal)}</span></p>
              {order.discount > 0 && <p className="money-row"><span>{t("Discount", "Réduction")}</span><span>-{formatPrice(order.discount)}</span></p>}
              <p className="money-row"><span>{order.service === "pickup" ? t("Takeaway", "À emporter") : t("Delivery", "Livraison")}</span><span>{formatPrice(order.deliveryFee)}</span></p>
              <p className="money-row font-bold"><span>Total</span><span>{formatPrice(order.total)}</span></p>
            </div>
          </section>
        )}
      </main>
    </SiteShell>
  );
}
