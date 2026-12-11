"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/siteConfig";

export function MobileNavigation() {
  const { navigation } = siteConfig;
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    const outside = (e: PointerEvent) => {
      if (e.target instanceof Node && !root.current?.contains(e.target)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 52rem)");
    const closeOnWide = () => { if (wide.matches) setOpen(false); };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    wide.addEventListener("change", closeOnWide);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      wide.removeEventListener("change", closeOnWide);
    };
  }, [open]);

  return (
    <div className="mobile-navigation" ref={root}>
      <button ref={trigger} type="button" className="icon-button" aria-expanded={open} aria-controls="mobile-links"
        aria-label={open ? navigation.close : navigation.toggle} onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>
      <nav id="mobile-links" className="mobile-links" aria-label={navigation.label} hidden={!open}>
        {navigation.links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
      </nav>
    </div>
  );
}
