import { z } from "zod";

export const reservationSessions = ["Lunch", "Afternoon", "Evening"] as const;
export const MAX_GUESTS = 20;

export const reservationRequestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80, "Name is too long"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{7,20}$/, "Please enter a valid phone number"),
  email: z.email("Please enter a valid email address").trim().max(120),
  guests: z.coerce.number().int().min(1).max(MAX_GUESTS),
  date: z.iso.date("Please choose a date"),
  session: z.enum(reservationSessions, "Please choose a time"),
  notes: z.string().trim().max(500, "Please keep notes under 500 characters").optional().default(""),
  consent: z.literal("on", "Please agree so we can contact you about your booking"),
});

export type ReservationRequest = z.infer<typeof reservationRequestSchema>;

export type ReservationActionState =
  | { status: "idle" }
  | { status: "success"; summary: string }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<keyof ReservationRequest, string>>;
      values?: Partial<Record<"name" | "phone" | "email" | "notes", string>>;
    };
