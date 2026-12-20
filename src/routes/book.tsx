import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/site/cards";
import { EASE, Reveal, Words } from "@/components/site/motion";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BOOKING_STEPS, EMPTY_BOOKING, bookingLink, digits, validateStep, type Booking } from "@/lib/booking";
import { CATEGORIES, DESTINATIONS, IMG, STATES } from "@/lib/data";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/book")({
  validateSearch: (s: Record<string, unknown>): { destination?: string; category?: string } => ({
    ...(typeof s["destination"] === "string" ? { destination: s["destination"] } : {}),
    ...(typeof s["category"] === "string" ? { category: s["category"] } : {}),
  }),
  head: () => ({
    meta: seo("Book Your Trip", "Send a trip enquiry to Friends Hollidayz in eight quick steps and continue the conversation on WhatsApp."),
  }),
  component: Book,
});

const LAST = BOOKING_STEPS.length - 1;

const QUESTIONS = [
  "Where would you like to go?",
  "What kind of trip is it?",
  "When would you like to travel?",
  "How many travellers?",
  "Where should we pick you up?",
  "How can we reach you?",
  "Anything we should know?",
  "Does everything look right?",
];

function Book() {
  const search = Route.useSearch();
  const [b, setB] = useState<Booking>(() => ({
    ...EMPTY_BOOKING,
    destination: DESTINATIONS.some((d) => d.name === search.destination) ? (search.destination ?? "") : "",
    category: CATEGORIES.some((c) => c.name === search.category) ? (search.category ?? "") : "",
  }));
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [today, setToday] = useState("");
  useEffect(() => setToday(new Date().toLocaleDateString("en-CA")), []);

  const set = (patch: Partial<Booking>) => {
    setB((prev) => ({ ...prev, ...patch }));
    setError("");
  };

  function next(e?: FormEvent) {
    e?.preventDefault();
    const problem = validateStep(step, b);
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    if (step === LAST) {
      window.open(bookingLink(b), "_blank", "noopener");
      setSent(true);
      return;
    }
    setDir(1);
    setStep((s) => s + 1);
  }

  function back() {
    setError("");
    setDir(-1);
    setStep((s) => Math.max(0, s - 1));
  }

  function restart() {
    setB(EMPTY_BOOKING);
    setStep(0);
    setSent(false);
  }

  const travellers = Number(b.travellers) || 0;
  const review: [string, string][] = [
    ["Destination", b.destination],
    ["Trip type", b.category],
    ["Travel date", b.date || "Flexible"],
    ["Travellers", b.travellers],
    ["Pickup", b.pickup],
    ["Name", b.name],
    ["Phone", digits(b.phone)],
    ["Special requests", b.notes || "None"],
  ];

  return (
    <section className="relative overflow-hidden bg-ivory pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="animate-morph absolute -top-32 -right-40 size-[36rem] bg-sage/70" aria-hidden="true" />
      <div className="animate-morph absolute bottom-[-14rem] -left-40 size-[32rem] bg-sand/70" aria-hidden="true" />
      <div className="wrap relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <Reveal className="flex items-center gap-4 text-terracotta">
            <span className="h-px w-10 bg-terracotta/60" />
            <span className="eyebrow">Book your trip</span>
          </Reveal>
          <h1 className="mt-7 text-[clamp(3rem,6vw,5.4rem)]">
            <Words text="Tell us about" />
            <Words text="your journey." className="italic text-terracotta" delay={0.2} />
          </h1>
          <Reveal delay={0.3} className="mt-6 max-w-sm text-lg leading-relaxed text-muted-foreground">
            Eight short steps. At the end your enquiry opens in WhatsApp, ready to send to our team.
          </Reveal>
          <ol className="mt-12 hidden space-y-1 lg:block">
            {BOOKING_STEPS.map((s, i) => (
              <li
                key={s}
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "flex items-center gap-4 py-2 transition-all duration-500",
                  i === step ? "pl-3 text-olive" : i < step ? "text-olive/70" : "text-olive/35",
                )}
              >
                <span
                  className={cn(
                    "grid size-7 place-items-center rounded-full border text-[0.62rem] font-semibold transition-colors duration-500",
                    i < step || sent ? "border-olive bg-olive text-ivory" : i === step ? "border-olive" : "border-olive/30",
                  )}
                >
                  {i < step || sent ? <Check className="size-3.5" /> : i + 1}
                </span>
                <span className={cn("font-display text-2xl", i === step && "italic")}>{s}</span>
              </li>
            ))}
          </ol>
          <img
            src={IMG.heroBackwaters.replace(/\.webp$/, "-480.webp")}
            alt=""
            loading="lazy"
            className="shape-leaf animate-morph mt-10 hidden aspect-square w-48 object-cover shadow-[var(--shadow-float)] lg:block"
          />
        </div>

        <Reveal delay={0.2}>
          <div className="rounded-md bg-paper p-7 shadow-[var(--shadow-soft)] sm:p-12">
            {sent ? (
              <div className="py-10 text-center">
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-sage text-olive">
                  <Check className="size-7" />
                </span>
                <h2 className="mt-8 text-5xl">Thank you, {b.name.trim().split(" ")[0]}.</h2>
                <p className="mx-auto mt-5 max-w-md text-lg text-muted-foreground">
                  Your enquiry is ready in WhatsApp. Press send there and our team will reply with a plan.
                </p>
                <div className="mt-10 flex flex-wrap justify-center gap-4">
                  <a className="btn btn-solid" href={bookingLink(b)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon className="size-4" /> Open WhatsApp again
                  </a>
                  <button type="button" className="btn" onClick={restart}>
                    New enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={next} noValidate>
                <div className="flex items-center justify-between">
                  <p className="eyebrow text-[0.62rem] text-terracotta">
                    Step {step + 1} of {BOOKING_STEPS.length}
                  </p>
                  <p className="eyebrow text-[0.62rem] text-muted-foreground">{BOOKING_STEPS[step]}</p>
                </div>
                <div
                  className="mt-4 h-px bg-border"
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={BOOKING_STEPS.length}
                  aria-valuenow={step + 1}
                  aria-label="Enquiry progress"
                >
                  <motion.div
                    className="h-0.5 -translate-y-px bg-olive"
                    animate={{ width: `${((step + 1) / BOOKING_STEPS.length) * 100}%` }}
                    transition={{ duration: 0.8, ease: EASE }}
                  />
                </div>

                <div className="mt-10 min-h-[21rem]">
                  <AnimatePresence mode="wait" custom={dir}>
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: dir * 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: dir * -40 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <h2 className="text-[clamp(2rem,3.6vw,3rem)]">{QUESTIONS[step]}</h2>
                      <div className="mt-8">
                        {step === 0 ? (
                          <Select value={b.destination} onValueChange={(v) => set({ destination: v })}>
                            <SelectTrigger aria-label="Destination" className="h-14 w-full rounded-sm border-input bg-ivory px-4 text-base">
                              <SelectValue placeholder="Choose a destination" />
                            </SelectTrigger>
                            <SelectContent className="max-h-80">
                              {STATES.map((s) => (
                                <SelectGroup key={s}>
                                  <SelectLabel className="eyebrow text-[0.6rem] text-terracotta">{s}</SelectLabel>
                                  {DESTINATIONS.filter((d) => d.state === s).map((d) => (
                                    <SelectItem key={d.id} value={d.name}>
                                      {d.name}
                                    </SelectItem>
                                  ))}
                                </SelectGroup>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : null}
                        {step === 1 ? (
                          <div role="radiogroup" aria-label="Trip type" className="grid gap-3 sm:grid-cols-2">
                            {CATEGORIES.map((c) => (
                              <button
                                key={c.name}
                                type="button"
                                role="radio"
                                aria-checked={b.category === c.name}
                                onClick={() => set({ category: c.name })}
                                className={cn(
                                  "rounded-sm border px-4 py-3.5 text-left text-sm transition-all duration-500",
                                  b.category === c.name
                                    ? "border-olive bg-olive text-ivory"
                                    : "border-input text-charcoal hover:border-olive hover:bg-sage",
                                )}
                              >
                                {c.name}
                              </button>
                            ))}
                          </div>
                        ) : null}
                        {step === 2 ? (
                          <label className="block">
                            <span className="eyebrow text-[0.62rem] text-muted-foreground">Travel date (optional)</span>
                            <input
                              type="date"
                              className="field"
                              min={today || undefined}
                              value={b.date}
                              onChange={(e) => set({ date: e.target.value })}
                            />
                          </label>
                        ) : null}
                        {step === 3 ? (
                          <div className="flex items-center gap-6">
                            <button
                              type="button"
                              aria-label="Fewer travellers"
                              className="btn size-14 rounded-full p-0"
                              onClick={() => set({ travellers: String(Math.max(1, travellers - 1)) })}
                            >
                              <Minus className="size-4" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              inputMode="numeric"
                              aria-label="Number of travellers"
                              className="field w-28 text-center font-display text-5xl text-olive"
                              placeholder="0"
                              value={b.travellers}
                              onChange={(e) => set({ travellers: e.target.value })}
                            />
                            <button
                              type="button"
                              aria-label="More travellers"
                              className="btn size-14 rounded-full p-0"
                              onClick={() => set({ travellers: String(travellers + 1) })}
                            >
                              <Plus className="size-4" />
                            </button>
                          </div>
                        ) : null}
                        {step === 4 ? (
                          <label className="block">
                            <span className="eyebrow text-[0.62rem] text-muted-foreground">Pickup location</span>
                            <input
                              className="field"
                              placeholder="City or area"
                              value={b.pickup}
                              onChange={(e) => set({ pickup: e.target.value })}
                            />
                          </label>
                        ) : null}
                        {step === 5 ? (
                          <div className="space-y-6">
                            <label className="block">
                              <span className="eyebrow text-[0.62rem] text-muted-foreground">Name</span>
                              <input
                                className="field"
                                autoComplete="name"
                                value={b.name}
                                onChange={(e) => set({ name: e.target.value })}
                              />
                            </label>
                            <label className="block">
                              <span className="eyebrow text-[0.62rem] text-muted-foreground">Phone</span>
                              <input
                                className="field"
                                type="tel"
                                inputMode="tel"
                                autoComplete="tel"
                                value={b.phone}
                                onChange={(e) => set({ phone: e.target.value })}
                              />
                            </label>
                          </div>
                        ) : null}
                        {step === 6 ? (
                          <label className="block">
                            <span className="eyebrow text-[0.62rem] text-muted-foreground">Special requests (optional)</span>
                            <textarea
                              className="field resize-none"
                              rows={4}
                              placeholder="Food preferences, places you want included, budget"
                              value={b.notes}
                              onChange={(e) => set({ notes: e.target.value })}
                            />
                          </label>
                        ) : null}
                        {step === LAST ? (
                          <dl className="grid gap-x-8 sm:grid-cols-2">
                            {review.map(([k, v]) => (
                              <div key={k} className="border-b border-border py-3">
                                <dt className="eyebrow text-[0.58rem] text-muted-foreground">{k}</dt>
                                <dd className="mt-1 font-display text-xl break-words text-olive">{v}</dd>
                              </div>
                            ))}
                          </dl>
                        ) : null}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <p role="alert" className="mt-4 min-h-5 text-sm text-destructive">
                  {error}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <button type="button" className={cn("btn", step === 0 && "invisible")} onClick={back}>
                    <ArrowLeft className="size-4" /> Back
                  </button>
                  {step === LAST ? (
                    <button type="submit" className="btn btn-accent">
                      <WhatsAppIcon className="size-4" /> Send on WhatsApp
                    </button>
                  ) : (
                    <button type="submit" className="btn btn-solid">
                      Next <ArrowRight className="size-4" />
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Prefer to talk?{" "}
            <Link to="/contact" className="ulink text-olive">
              See our contact details
            </Link>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
