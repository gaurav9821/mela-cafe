import type { ReservationProvider, ReservationMode } from "@/types/reservation";

class UnconfiguredProvider implements ReservationProvider {
  readonly id = "none" as const;
  readonly displayName = "Telephone Reservations";

  mode(): ReservationMode {
    return "unavailable";
  }

  bookingUrl(): string | null {
    return null;
  }

  embedUrl(): string | null {
    return null;
  }
}

class ExternalProvider implements ReservationProvider {
  readonly id: "opentable" | "resdiary" | "sevenrooms";
  readonly displayName: string;
  private readonly url: string | null;
  private readonly embed: string | null;

  constructor(
    id: "opentable" | "resdiary" | "sevenrooms",
    displayName: string,
    url: string | null,
    embed: string | null
  ) {
    this.id = id;
    this.displayName = displayName;
    this.url = url;
    this.embed = embed;
  }

  mode(): ReservationMode {
    if (this.embed) return "embed";
    if (this.url) return "link";
    return "unavailable";
  }

  bookingUrl(): string | null {
    return this.url;
  }

  embedUrl(): string | null {
    return this.embed;
  }
}

export function resolveReservationProvider(): ReservationProvider {
  const provider = process.env.RESERVATION_PROVIDER;
  const bookingUrl = process.env.RESERVATION_BOOKING_URL ?? null;
  const embedUrl = process.env.RESERVATION_EMBED_URL ?? null;

  if (provider === "opentable" && (bookingUrl || embedUrl)) {
    return new ExternalProvider("opentable", "OpenTable", bookingUrl, embedUrl);
  }
  if (provider === "resdiary" && (bookingUrl || embedUrl)) {
    return new ExternalProvider("resdiary", "ResDiary", bookingUrl, embedUrl);
  }
  if (provider === "sevenrooms" && (bookingUrl || embedUrl)) {
    return new ExternalProvider("sevenrooms", "SevenRooms", bookingUrl, embedUrl);
  }

  return new UnconfiguredProvider();
}
