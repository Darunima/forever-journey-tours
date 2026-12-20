import { describe, expect, it } from "vitest";
import { EMPTY_BOOKING, bookingMessage, validateStep } from "@/lib/booking";

const full = {
  ...EMPTY_BOOKING,
  destination: "Munnar",
  category: "Family Holidays",
  travellers: "4",
  pickup: "Chennai",
  name: "Asha",
  phone: "98765 43210",
};

describe("booking enquiry", () => {
  it("needs a destination and trip type", () => {
    expect(validateStep(0, EMPTY_BOOKING)).not.toBeNull();
    expect(validateStep(1, EMPTY_BOOKING)).not.toBeNull();
    expect(validateStep(0, full)).toBeNull();
  });

  it("needs at least one traveller", () => {
    expect(validateStep(3, { ...full, travellers: "0" })).not.toBeNull();
    expect(validateStep(3, { ...full, travellers: "" })).not.toBeNull();
    expect(validateStep(3, full)).toBeNull();
  });

  it("needs a pickup location", () => {
    expect(validateStep(4, { ...full, pickup: "  " })).not.toBeNull();
  });

  it("needs a name and a 10-digit phone number", () => {
    expect(validateStep(5, { ...full, phone: "987654321" })).not.toBeNull();
    expect(validateStep(5, { ...full, name: "" })).not.toBeNull();
    expect(validateStep(5, full)).toBeNull();
  });

  it("travel date and special requests are optional", () => {
    expect(validateStep(2, full)).toBeNull();
    expect(validateStep(6, full)).toBeNull();
  });

  it("puts every answer in the WhatsApp message", () => {
    const m = bookingMessage(full);
    expect(m).toContain("Destination: Munnar");
    expect(m).toContain("Travellers: 4");
    expect(m).toContain("Phone: 9876543210");
    expect(m).toContain("Date: -");
  });
});
