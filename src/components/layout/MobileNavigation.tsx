"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, CalendarHeart } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { mainNav, reservationCta } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Wordmark } from "./Wordmark";
import { Bunting } from "@/components/decor/Bunting";
import { cn } from "@/lib/cn";

const linkColors = ["hover:text-saffron", "hover:text-rose", "hover:text-teal", "hover:text-plum", "hover:text-saffron"];
const subscribe = () => () => {};

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const trigger = triggerRef.current;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusables = drawerRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      trigger?.focus();
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        className="grid h-11 w-11 place-items-center rounded-full bg-forest text-cream shadow-md transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <>
                <motion.div
                  key="backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                  onClick={close}
                  className="fixed inset-0 z-[60] bg-charcoal/60 backdrop-blur-xs"
                  aria-hidden="true"
                />
                <motion.div
                  key="drawer"
                  ref={drawerRef}
                  id="mobile-nav-drawer"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Site navigation"
                  initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col overflow-y-auto bg-forest text-cream shadow-2xl"
                >
                  <div className="relative px-6 pt-16 pb-6">
                    <Bunting count={8} />
                    <div className="flex items-center justify-between">
                      <Wordmark theme="dark" />
                      <button
                        ref={closeRef}
                        type="button"
                        onClick={close}
                        aria-label="Close navigation menu"
                        className="grid h-11 w-11 place-items-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-marigold"
                      >
                        <X className="h-5 w-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <nav aria-label="Mobile navigation links" className="flex-1 px-6">
                    <ul className="space-y-1">
                      {mainNav.map((item, i) => {
                        const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                        return (
                          <motion.li
                            key={item.href}
                            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.05, duration: 0.3 }}
                          >
                            <Link
                              href={item.href}
                              onClick={close}
                              aria-current={isActive ? "page" : undefined}
                              className={cn(
                                "flex items-center justify-between border-b border-cream/10 py-4 font-serif text-2xl transition-colors",
                                isActive ? "text-marigold" : cn("text-cream", linkColors[i % linkColors.length])
                              )}
                            >
                              {item.label}
                              {isActive && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-marigold" />}
                            </Link>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </nav>

                  <div className="space-y-3 p-6">
                    <Link
                      href={reservationCta.href}
                      onClick={close}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-saffron to-rose px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white shadow-lg"
                    >
                      <CalendarHeart className="h-4 w-4" aria-hidden="true" />
                      {reservationCta.label}
                    </Link>
                    {siteConfig.phone && (
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                        className="flex items-center justify-center gap-2 py-2 text-sm text-cream/80 hover:text-marigold"
                      >
                        <Phone className="h-4 w-4" aria-hidden="true" />
                        {siteConfig.phone}
                      </a>
                    )}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
