import { wa } from "./data";

export type Booking = {
  destination: string;
  category: string;
  date: string;
  travellers: string;
  pickup: string;
  name: string;
  phone: string;
  notes: string;
};

export const EMPTY_BOOKING: Booking = {
  destination: "",
  category: "",
  date: "",
  travellers: "",
  pickup: "",
  name: "",
  phone: "",
  notes: "",
};

export const BOOKING_STEPS = [
  "Destination",
  "Trip type",
  "Travel date",
  "Travellers",
  "Pickup location",
  "Your contact",
  "Special requests",
  "Review & send",
] as const;

export const digits = (s: string) => s.replace(/\D/g, "");

/** A phone number is accepted with at least 10 digits. */
export const validPhone = (s: string) => digits(s).length >= 10;

/** Returns the message to show when a step cannot be left yet, or null when it is complete. */
export function validateStep(step: number, b: Booking): string | null {
  switch (step) {
    case 0:
      return b.destination ? null : "Please choose a destination.";
    case 1:
      return b.category ? null : "Please choose a trip type.";
    case 3:
      return Number(b.travellers) >= 1 && Number.isInteger(Number(b.travellers))
        ? null
        : "Please enter the number of travellers.";
    case 4:
      return b.pickup.trim() ? null : "Please add a pickup location.";
    case 5:
      if (!b.name.trim()) return "Please add your name.";
      return validPhone(b.phone) ? null : "Please add a 10-digit phone number.";
    default:
      return null;
  }
}

export function bookingMessage(b: Booking): string {
  return [
    "Trip enquiry — Friends Hollidayz",
    `Destination: ${b.destination}`,
    `Trip type: ${b.category}`,
    `Date: ${b.date || "-"}`,
    `Travellers: ${b.travellers}`,
    `Pickup: ${b.pickup}`,
    `Name: ${b.name.trim()}`,
    `Phone: ${digits(b.phone)}`,
    `Notes: ${b.notes.trim() || "-"}`,
  ].join("\n");
}

export const bookingLink = (b: Booking) => wa(bookingMessage(b));
