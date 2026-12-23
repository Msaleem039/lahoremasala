"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

interface OrderPanelContextType {
  open: boolean;
  openPanel: () => void;
  closePanel: () => void;
  togglePanel: () => void;
}

const OrderPanelContext = createContext<OrderPanelContextType | undefined>(undefined);

export function OrderPanelProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openPanel = useCallback(() => setOpen(true), []);
  const closePanel = useCallback(() => setOpen(false), []);
  const togglePanel = useCallback(() => setOpen((current) => !current), []);
  const value = useMemo(() => ({ open, openPanel, closePanel, togglePanel }), [open, openPanel, closePanel, togglePanel]);
  return <OrderPanelContext.Provider value={value}>{children}</OrderPanelContext.Provider>;
}

export function useOrderPanel() {
  const context = useContext(OrderPanelContext);
  if (!context) throw new Error("useOrderPanel must be used within OrderPanelProvider");
  return context;
}
