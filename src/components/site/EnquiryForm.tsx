import { useState, type FormEvent } from "react";
import { digits, validPhone } from "@/lib/booking";
import { wa } from "@/lib/data";
import { WhatsAppIcon } from "./cards";

export function EnquiryForm({
  heading,
  messageLabel = "Message",
  placeholder = "Tell us what you have in mind",
}: {
  heading: string;
  messageLabel?: string;
  placeholder?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !validPhone(phone)) {
      setError("Please add your name and a 10-digit phone number.");
      return;
    }
    setError("");
    window.open(
      wa(`${heading}\nName: ${name.trim()}\nPhone: ${digits(phone)}\n${message.trim()}`),
      "_blank",
      "noopener",
    );
    setSent(true);
  }

  if (sent) {
    return (
      <div className="rounded-md bg-paper p-10 shadow-[var(--shadow-soft)]">
        <p className="eyebrow text-terracotta">Thank you</p>
        <h3 className="mt-4 text-4xl">Your message is ready in WhatsApp.</h3>
        <p className="mt-4 text-muted-foreground">Press send there and our team will reply to you directly.</p>
        <button type="button" className="btn mt-8" onClick={() => setSent(false)}>
          Write another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-md bg-paper p-8 shadow-[var(--shadow-soft)] sm:p-10">
      <h3 className="text-4xl">{heading}</h3>
      <div className="mt-8 space-y-6">
        <label className="block">
          <span className="eyebrow text-[0.62rem] text-muted-foreground">Name</span>
          <input className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </label>
        <label className="block">
          <span className="eyebrow text-[0.62rem] text-muted-foreground">Phone</span>
          <input
            className="field"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
          />
        </label>
        <label className="block">
          <span className="eyebrow text-[0.62rem] text-muted-foreground">{messageLabel}</span>
          <textarea
            className="field resize-none"
            rows={3}
            placeholder={placeholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
      </div>
      <p role="alert" className="mt-4 min-h-5 text-sm text-destructive">
        {error}
      </p>
      <button type="submit" className="btn btn-solid mt-4 w-full sm:w-auto">
        <WhatsAppIcon className="size-4" />
        Send via WhatsApp
      </button>
    </form>
  );
}
