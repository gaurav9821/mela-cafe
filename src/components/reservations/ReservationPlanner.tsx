"use client";

import { useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CalendarDays, Clock, Minus, PartyPopper, Phone, Plus, Users, Utensils } from "lucide-react";
import confetti from "canvas-confetti";
import { siteConfig } from "@/config/site";
import {
  MAX_PARTY_GUESTS,
  MAX_TABLE_GUESTS,
  partyEventTypes,
  reservationSessions as sessions,
} from "@/lib/reservations/request";
import { ReservationRequestForm } from "./ReservationRequestForm";
import { cn } from "@/lib/cn";

type Session = (typeof sessions)[number];
type BookingType = "table" | "party";

const subscribe = () => () => {};

function upcomingDays(count: number) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d;
  }).filter((d) => !siteConfig.closedWeekdays.includes(d.getDay()));
}

const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(siteConfig.locale, opts).format(d);

const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function ReservationPlanner({ emailEnabled }: { emailEnabled: boolean }) {
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  const shouldReduceMotion = useReducedMotion();
  const [bookingType, setBookingType] = useState<BookingType>("table");
  const [eventType, setEventType] = useState<string>(partyEventTypes[0]);
  const [guests, setGuests] = useState(2);
  const [dayIndex, setDayIndex] = useState(0);
  const [session, setSession] = useState<Session | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);

  const maxGuests = bookingType === "party" ? MAX_PARTY_GUESTS : MAX_TABLE_GUESTS;
  const step = bookingType === "party" ? 5 : 1;

  const switchBookingType = (type: BookingType) => {
    setBookingType(type);
    setGuests((g) => (type === "party" ? Math.max(10, g) : Math.min(MAX_TABLE_GUESTS, g)));
  };

  const chooseSession = (s: Session) => {
    setSession(s);
    setStartedAt((t) => t ?? Date.now());
  };

  const days = isClient ? upcomingDays(14) : [];
  const day = days[dayIndex];
  const tel = siteConfig.phone ? `tel:${siteConfig.phone.replace(/\s+/g, "")}` : null;

  const celebrate = () => {
    if (shouldReduceMotion) return;
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.75 },
      colors: ["#F2B705", "#B8520B", "#C2364F", "#136F63", "#7B3F98"],
      disableForReducedMotion: true,
    });
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Booking Type Toggle */}
      <div role="group" aria-label="Booking type" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          aria-pressed={bookingType === "table"}
          onClick={() => switchBookingType("table")}
          className={cn(
            "flex items-center gap-4 rounded-3xl p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
            bookingType === "table"
              ? "bg-forest text-cream shadow-lg ring-2 ring-marigold"
              : "bg-white text-charcoal ring-1 ring-cream-dark hover:ring-forest"
          )}
        >
          <span
            className={cn(
              "grid h-12 w-12 shrink-0 place-items-center rounded-2xl",
              bookingType === "table" ? "bg-marigold text-charcoal" : "bg-cream text-forest"
            )}
          >
            <Utensils className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-serif text-xl">Table Reservation</p>
            <p className={cn("text-xs", bookingType === "table" ? "text-cream/80" : "text-charcoal-muted")}>
              For 1–{MAX_TABLE_GUESTS} guests · chai, snacks or dining
            </p>
          </div>
        </button>

        <button
          type="button"
          aria-pressed={bookingType === "party"}
          onClick={() => switchBookingType("party")}
          className={cn(
            "flex items-center gap-4 rounded-3xl p-5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
            bookingType === "party"
              ? "bg-plum text-cream shadow-lg ring-2 ring-marigold"
              : "bg-white text-charcoal ring-1 ring-cream-dark hover:ring-plum"
          )}
        >
          <span
            className={cn(
              "grid h-12 w-12 shrink-0 place-items-center rounded-2xl",
              bookingType === "party" ? "bg-marigold text-charcoal" : "bg-cream text-plum"
            )}
          >
            <PartyPopper className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-serif text-xl">Parties &amp; Bulk Orders</p>
            <p className={cn("text-xs", bookingType === "party" ? "text-cream/80" : "text-charcoal-muted")}>
              Group celebrations, mithāī trays &amp; samosa/chaat orders
            </p>
          </div>
        </button>
      </div>

      {/* Occasion Selector for Parties & Bulk Orders */}
      {bookingType === "party" && (
        <fieldset>
          <legend className="mb-3 font-serif text-xl text-forest">What are you planning?</legend>
          <div className="flex flex-wrap gap-2.5">
            {partyEventTypes.map((type) => {
              const isSelected = eventType === type;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setEventType(type)}
                  className={cn(
                    "rounded-full px-5 py-2.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-plum",
                    isSelected
                      ? "bg-plum text-white shadow-md"
                      : "bg-white text-charcoal ring-1 ring-cream-dark hover:ring-plum"
                  )}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Summary Bar */}
      <div className="grid grid-cols-1 divide-y divide-cream-dark overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-cream-dark sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="flex items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="flex items-center gap-1.5 text-xs text-charcoal-muted">
              <Users className="h-3.5 w-3.5" aria-hidden="true" /> {bookingType === "party" ? "Approx. Guests" : "Guests"}
            </p>
            <p className="font-medium text-charcoal" aria-live="polite">
              {guests} {guests === 1 ? "Guest" : "Guests"}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setGuests((g) => Math.max(1, g - step))}
              disabled={guests <= 1}
              aria-label="Fewer guests"
              className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-cream-dark hover:bg-cream disabled:opacity-40"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setGuests((g) => Math.min(maxGuests, g + step))}
              disabled={guests >= maxGuests}
              aria-label="More guests"
              className="grid h-11 w-11 place-items-center rounded-full ring-1 ring-cream-dark hover:bg-cream disabled:opacity-40"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="px-6 py-4">
          <p className="flex items-center gap-1.5 text-xs text-charcoal-muted">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> Date
          </p>
          <p className="font-medium text-charcoal">{day ? fmt(day, { day: "numeric", month: "short" }) : "—"}</p>
        </div>
        <div className="px-6 py-4">
          <p className="flex items-center gap-1.5 text-xs text-charcoal-muted">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" /> Time
          </p>
          <p className="font-medium text-charcoal">{session ?? "Choose below"}</p>
        </div>
      </div>

      {/* Day Picker */}
      <fieldset className="min-w-0">
        <legend className="mb-3 font-serif text-xl text-forest">Pick a day</legend>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {isClient
            ? days.map((d, i) => {
                const isSelected = i === dayIndex;
                return (
                  <button
                    key={d.toISOString()}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setDayIndex(i)}
                    className={cn(
                      "flex w-16 shrink-0 flex-col items-center rounded-2xl py-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
                      isSelected
                        ? "-translate-y-1 bg-forest text-cream shadow-lg"
                        : "bg-white text-charcoal ring-1 ring-cream-dark hover:ring-forest"
                    )}
                  >
                    <span className="text-[11px] uppercase tracking-wider opacity-80">
                      {isoDate(d) === isoDate(new Date()) ? "Today" : fmt(d, { weekday: "short" })}
                    </span>
                    <span className="font-serif text-2xl">{fmt(d, { day: "numeric" })}</span>
                    <span className="text-[11px] opacity-80">{fmt(d, { month: "short" })}</span>
                  </button>
                );
              })
            : Array.from({ length: 7 }).map((_, i) => (
                <span key={i} className="h-[84px] w-16 shrink-0 animate-pulse rounded-2xl bg-cream-dark" />
              ))}
        </div>
      </fieldset>

      {/* Session Picker */}
      <fieldset>
        <legend className="mb-3 font-serif text-xl text-forest">When would you like to come?</legend>
        <div className="grid grid-cols-3 gap-3">
          {sessions.map((s) => {
            const isSelected = session === s;
            return (
              <button
                key={s}
                type="button"
                aria-pressed={isSelected}
                onClick={() => chooseSession(s)}
                className={cn(
                  "rounded-2xl py-4 text-base font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest focus-visible:ring-offset-2",
                  isSelected
                    ? "bg-forest text-cream shadow-lg ring-2 ring-marigold"
                    : "bg-marigold text-charcoal hover:-translate-y-0.5 hover:shadow-md"
                )}
              >
                {s}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-charcoal-muted">
          {emailEnabled
            ? "Send us your details below and our team will confirm the exact time and availability."
            : "Our team will confirm exact times and availability when you call."}
        </p>
      </fieldset>

      {emailEnabled && session && day && startedAt && (
        <ReservationRequestForm
          key={`${bookingType}-${eventType}-${guests}-${dayIndex}-${session}`}
          bookingType={bookingType}
          eventType={bookingType === "party" ? eventType : undefined}
          guests={guests}
          date={isoDate(day)}
          dateLabel={fmt(day, { weekday: "long", day: "numeric", month: "long" })}
          session={session}
          startedAt={startedAt}
        />
      )}

      <AnimatePresence>
        {!emailEnabled && session && day && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest via-teal to-plum p-8 text-cream shadow-xl sm:p-10"
          >
            <div aria-hidden="true" className="absolute inset-0 phulkari-lattice opacity-10" />
            <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="font-display text-sm uppercase tracking-[0.25em] text-marigold">
                  {bookingType === "party" ? `Party / Bulk Order · ${eventType}` : "Your table request"}
                </p>
                <p className="mt-2 font-serif text-2xl sm:text-3xl">
                  {guests} {guests === 1 ? "guest" : "guests"} ·{" "}
                  {fmt(day, { weekday: "long", day: "numeric", month: "long" })} · {session}
                </p>
                <p className="mt-2 max-w-md text-sm text-cream/80">
                  We take bookings by phone. Give us a call and mention these details — nothing is sent or stored from
                  this page.
                </p>
              </div>
              {tel && (
                <a
                  href={tel}
                  onClick={celebrate}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-marigold px-7 py-4 text-sm font-semibold uppercase tracking-wider text-charcoal shadow-lg transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {siteConfig.phone}
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
