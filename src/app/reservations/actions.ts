"use server";

import { headers } from "next/headers";
import { siteConfig } from "@/config/site";
import { isEmailConfigured, reservationRecipient, sendMail } from "@/lib/email";
import {
  reservationRequestSchema,
  type ReservationActionState,
  type ReservationRequest,
} from "@/lib/reservations/request";

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MIN_FILL_MS = 3000;
const MAX_DAYS_AHEAD = 90;
const recentByIp = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (recentByIp.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  recentByIp.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

function londonToday() {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(new Date());
  return new Date(`${parts}T00:00:00Z`);
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);

const singleLine = (s: string) => s.replace(/[\r\n\t]+/g, " ").trim();

function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat(siteConfig.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

function buildEmail(r: ReservationRequest) {
  const when = `${formatDate(r.date)} · ${r.session}`;
  const isParty = r.bookingType === "party";
  const rows: [string, string][] = [
    ["Type", isParty ? "Party / Bulk Order Enquiry" : "Table Reservation"],
    ...(isParty && r.eventType ? [["Occasion", r.eventType] as [string, string]] : []),
    ["Name", r.name],
    ["Phone", r.phone],
    ["Email", r.email],
    ["Guests", String(r.guests)],
    ["Date", formatDate(r.date)],
    ["Time", r.session],
    ["Notes", r.notes || "—"],
  ];
  const prefix = isParty ? "Party / Bulk Order" : "Table request";
  const subject = singleLine(`${prefix}: ${r.guests} ${r.guests === 1 ? "guest" : "guests"}, ${when} — ${r.name}`);
  const text = [
    "New table request from the website.",
    "This is a REQUEST — please contact the guest to confirm.",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
  ].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:560px;color:#242424">
      <h2 style="color:#18382E;margin:0 0 4px">New table request</h2>
      <p style="margin:0 0 16px;color:#B8520B"><strong>Not yet confirmed</strong> — please contact the guest to confirm.</p>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:8px 12px;border-bottom:1px solid #EAE2D2;color:#555;width:90px">${k}</td><td style="padding:8px 12px;border-bottom:1px solid #EAE2D2;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
          )
          .join("")}
      </table>
      <p style="margin-top:16px">
        <a href="tel:${escapeHtml(r.phone.replace(/[^\d+]/g, ""))}">Call guest</a> ·
        <a href="mailto:${escapeHtml(r.email)}">Email guest</a>
      </p>
    </div>`;
  return { subject, text, html, when };
}

export async function submitReservation(
  _prev: ReservationActionState,
  formData: FormData
): Promise<ReservationActionState> {
  const values = Object.fromEntries(
    (["name", "phone", "email", "notes"] as const).map((k) => [k, String(formData.get(k) ?? "").slice(0, 500)])
  );
  const callUs = siteConfig.phone ? ` Please call us on ${siteConfig.phone}.` : "";

  if (formData.get("company")) return { status: "success", summary: "" };
  const startedAt = Number(formData.get("startedAt"));
  if (!startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "error", message: `That was very quick — please try again.${callUs}`, values };
  }

  if (!isEmailConfigured()) {
    return { status: "error", message: `Online requests aren't available right now.${callUs}`, values };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return { status: "error", message: `Too many requests — please wait a few minutes.${callUs}`, values };
  }

  const parsed = reservationRequestSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ReservationRequest, string>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof ReservationRequest;
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  const request = parsed.data;
  const today = londonToday();
  const requested = new Date(`${request.date}T00:00:00Z`);
  const daysAhead = (requested.getTime() - today.getTime()) / 86_400_000;
  if (daysAhead < 0 || daysAhead > MAX_DAYS_AHEAD) {
    return { status: "error", message: "Please choose a date in the next few weeks.", fieldErrors: { date: "Invalid date" }, values };
  }

  if (siteConfig.closedWeekdays.includes(requested.getUTCDay())) {
    return { status: "error", message: "Sorry, we're closed on that day. Please choose another date.", fieldErrors: { date: "Closed" }, values };
  }

  const { subject, text, html, when } = buildEmail(request);
  try {
    await sendMail({ to: reservationRecipient(), replyTo: request.email, subject, text, html });
  } catch (error) {
    console.error("Reservation email failed", error instanceof Error ? error.message : error);
    return { status: "error", message: `Sorry, we couldn't send your request.${callUs}`, values };
  }

  return {
    status: "success",
    summary: `${request.guests} ${request.guests === 1 ? "guest" : "guests"} · ${when}`,
  };
}
