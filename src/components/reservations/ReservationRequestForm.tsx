"use client";

import { useActionState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { CheckCircle2, Loader2, Phone, Send } from "lucide-react";
import confetti from "canvas-confetti";
import { submitReservation } from "@/app/reservations/actions";
import type { ReservationActionState, ReservationRequest } from "@/lib/reservations/request";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

interface ReservationRequestFormProps {
  bookingType: "table" | "party";
  eventType?: string;
  guests: number;
  date: string;
  dateLabel: string;
  session: string;
  startedAt: number;
}

const initialState: ReservationActionState = { status: "idle" };

const inputClass =
  "w-full rounded-2xl border-0 bg-white px-4 py-3 text-charcoal shadow-sm ring-1 ring-cream-dark placeholder:text-charcoal-muted/60 focus:outline-none focus:ring-2 focus:ring-saffron aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-rose";

export function ReservationRequestForm({
  bookingType,
  eventType,
  guests,
  date,
  dateLabel,
  session,
  startedAt,
}: ReservationRequestFormProps) {
  const [state, formAction, isPending] = useActionState(submitReservation, initialState);
  const shouldReduceMotion = useReducedMotion();
  const statusRef = useRef<HTMLDivElement>(null);
  const fieldErrors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const values = state.status === "error" ? state.values ?? {} : {};
  const tel = siteConfig.phone ? `tel:${siteConfig.phone.replace(/\s+/g, "")}` : null;

  useEffect(() => {
    if (state.status === "idle") return;
    statusRef.current?.focus();
    if (state.status === "success" && !shouldReduceMotion) {
      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.7 },
        colors: ["#F2B705", "#B8520B", "#C2364F", "#136F63", "#7B3F98"],
        disableForReducedMotion: true,
      });
    }
  }, [state, shouldReduceMotion]);

  if (state.status === "success") {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl bg-gradient-to-br from-teal via-forest to-plum p-8 text-center text-cream shadow-xl focus:outline-none sm:p-12"
      >
        <CheckCircle2 className="mx-auto h-14 w-14 text-marigold" aria-hidden="true" />
        <h3 className="mt-4 font-serif text-3xl">Request sent — thank you!</h3>
        {state.summary && <p className="mt-2 text-lg text-marigold">{state.summary}</p>}
        <p className="mx-auto mt-4 max-w-md text-cream/85">
          Your table isn&apos;t confirmed yet. Our team will get back to you by phone or email to confirm.
          {siteConfig.phone && <> For anything urgent, call {siteConfig.phone}.</>}
        </p>
      </motion.div>
    );
  }

  const field = (name: keyof ReservationRequest) => ({
    name,
    id: `res-${name}`,
    "aria-invalid": fieldErrors[name] ? true : undefined,
    "aria-describedby": fieldErrors[name] ? `res-${name}-error` : undefined,
  });

  const errorText = (name: keyof ReservationRequest) =>
    fieldErrors[name] && (
      <p id={`res-${name}-error`} className="mt-1.5 text-sm text-rose">
        {fieldErrors[name]}
      </p>
    );

  return (
    <form action={formAction} noValidate className="relative overflow-hidden rounded-3xl bg-cream-light p-6 shadow-xl ring-1 ring-cream-dark sm:p-10">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-saffron via-rose to-plum" />
      <p className="font-display text-sm uppercase tracking-[0.25em] text-rose">Your details</p>
      <h3 className="mt-1 font-serif text-2xl text-forest sm:text-3xl">
        {guests} {guests === 1 ? "guest" : "guests"} · {dateLabel} · {session}
      </h3>

      <input type="hidden" name="bookingType" value={bookingType} />
      <input type="hidden" name="eventType" value={eventType ?? ""} />
      <input type="hidden" name="guests" value={guests} />
      <input type="hidden" name="date" value={date} />
      <input type="hidden" name="session" value={session} />
      <input type="hidden" name="startedAt" value={startedAt} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="res-company">Company</label>
        <input id="res-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="res-name" className="mb-1.5 block text-sm font-medium text-forest">
            Name
          </label>
          <input {...field("name")} defaultValue={values.name} type="text" required maxLength={80} autoComplete="name" className={inputClass} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="res-phone" className="mb-1.5 block text-sm font-medium text-forest">
            Phone
          </label>
          <input {...field("phone")} defaultValue={values.phone} type="tel" required maxLength={20} autoComplete="tel" inputMode="tel" className={inputClass} />
          {errorText("phone")}
        </div>
        <div>
          <label htmlFor="res-email" className="mb-1.5 block text-sm font-medium text-forest">
            Email
          </label>
          <input {...field("email")} defaultValue={values.email} type="email" required maxLength={120} autoComplete="email" className={inputClass} />
          {errorText("email")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="res-notes" className="mb-1.5 block text-sm font-medium text-forest">
            Anything we should know? <span className="font-normal text-charcoal-muted">(optional)</span>
          </label>
          <textarea
            {...field("notes")}
            defaultValue={values.notes}
            rows={3}
            maxLength={500}
            placeholder="High chair, birthday, preferred time, dietary needs…"
            className={inputClass}
          />
          {errorText("notes")}
        </div>
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-charcoal-muted">
            <input
              {...field("consent")}
              type="checkbox"
              required
              className="mt-0.5 h-5 w-5 shrink-0 rounded accent-teal"
            />
            <span>
              I agree that {siteConfig.name} may use these details to respond to my booking request, as described in the{" "}
              <Link href="/privacy" className="text-forest underline">
                privacy policy
              </Link>
              .
            </span>
          </label>
          {errorText("consent")}
        </div>
      </div>

      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="focus:outline-none">
        {state.status === "error" && (
          <p className="mt-5 rounded-2xl bg-rose/10 p-4 text-sm text-rose">{state.message}</p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isPending}
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-saffron to-rose px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 disabled:translate-y-0 disabled:opacity-70"
          )}
        >
          {isPending ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4" aria-hidden="true" />}
          {isPending ? "Sending…" : "Send booking request"}
        </button>
        {tel && (
          <a href={tel} className="inline-flex items-center justify-center gap-2 text-sm text-forest hover:text-rose">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Or call {siteConfig.phone}
          </a>
        )}
      </div>
    </form>
  );
}
