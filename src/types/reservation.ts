export type ReservationMode = "embed" | "link" | "unavailable";

export interface ReservationProvider {
  readonly id: "opentable" | "resdiary" | "sevenrooms" | "none";
  readonly displayName: string;
  mode(): ReservationMode;
  bookingUrl(): string | null;
  embedUrl(): string | null;
}
