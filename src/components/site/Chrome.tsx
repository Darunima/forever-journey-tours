import { Link, useLocation } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { EMAIL, INSTAGRAM, PHONE, PHONE_DISPLAY, REGISTRATION, STATES, wa } from "@/lib/data";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.webp";
import { WhatsAppIcon } from "./cards";
import { EASE } from "./motion";

const PAGES = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/destinations", label: "Destinations" },
  { to: "/packages", label: "Tour Packages" },
  { to: "/devotional", label: "Devotional Tours" },
  { to: "/education", label: "School & College Tours" },
  { to: "/corporate", label: "Corporate Tours" },
  { to: "/theme-parks", label: "Theme Parks" },
  { to: "/gallery", label: "Gallery" },
  { to: "/reviews", label: "Guest Reviews" },
  { to: "/contact", label: "Contact Us" },
  { to: "/book", label: "Book Your Trip" },
] as const;

const PRIMARY = [
  { to: "/destinations", label: "Destinations" },
  { to: "/packages", label: "Packages" },
  { to: "/devotional", label: "Devotional" },
  { to: "/theme-parks", label: "Theme Parks" },
  { to: "/about", label: "About" },
] as const;

export function Logo({ className, large = false }: { className?: string; large?: boolean }) {
  return (
    <Link
      to="/"
      className={cn("flex items-center gap-3 font-display text-2xl leading-none tracking-tight", className)}
    >
      <img
        src={logo}
        alt="Friends Hollidayz logo"
        width={512}
        height={512}
        className={cn(
          "shrink-0 rounded-full bg-white object-cover shadow-[var(--shadow-float)] ring-2 ring-sun",
          large ? "size-28" : "size-12",
        )}
      />
      <span>
        Friends <span className="italic">Hollidayz</span>
      </span>
    </Link>
  );
}

export function Nav() {
  const pathname = useLocation({ select: (l) => l.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-700",
          scrolled && !open ? "bg-ivory/85 py-3 shadow-[0_1px_0_var(--border)] backdrop-blur-md" : "py-5",
        )}
      >
        <div className="brand-bar absolute inset-x-0 top-0" aria-hidden="true" />
        <div className="wrap flex items-center justify-between gap-6 text-olive">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-9 xl:flex">
            {PRIMARY.map((p) => (
              <Link key={p.to} to={p.to} className="ulink eyebrow text-[0.66rem]">
                {p.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/book" className="btn btn-solid hidden px-5 py-3 sm:inline-flex">
              Plan your trip
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((o) => !o)}
              className="eyebrow flex items-center gap-3 py-3 text-[0.66rem]"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span className="relative block h-3 w-7" aria-hidden="true">
                <span
                  className={cn(
                    "absolute left-0 h-px w-full bg-current transition-all duration-500",
                    open ? "top-1.5 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-px w-full bg-current transition-all duration-500",
                    open ? "top-1.5 -rotate-45" : "top-3",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-sage"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div className="wrap grid min-h-full gap-12 pt-28 pb-12 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
              <nav aria-label="All pages" className="grid gap-x-12 sm:grid-cols-2">
                {PAGES.map((p, i) => (
                  <div key={p.to} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.045 }}
                    >
                      <Link
                        to={p.to}
                        onClick={() => setOpen(false)}
                        activeOptions={{ exact: true }}
                        className="group flex items-baseline gap-4 py-2 font-display text-[clamp(1.9rem,4vw,3.2rem)] leading-tight text-olive transition-all duration-500 hover:pl-3 hover:text-terracotta hover:italic data-[status=active]:italic data-[status=active]:text-terracotta"
                      >
                        <span className="eyebrow w-6 text-[0.6rem] text-olive/50">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {p.label}
                      </Link>
                    </motion.div>
                  </div>
                ))}
              </nav>
              <motion.div
                className="space-y-3 text-sm text-olive"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
              >
                <img src={logo} alt="" width={512} height={512} className="mb-6 size-36 rounded-full bg-white object-cover shadow-[var(--shadow-float)] ring-4 ring-sun" />
                <p className="eyebrow text-[0.62rem] text-terracotta">Talk to us</p>
                <a className="ulink block w-fit" href={`tel:+${PHONE}`}>
                  Dhanush · {PHONE_DISPLAY}
                </a>
                <a className="ulink block w-fit break-all" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
                <a
                  className="ulink block w-fit"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://instagram.com/${INSTAGRAM}`}
                >
                  @{INSTAGRAM}
                </a>
                <p className="pt-6 font-display text-2xl italic">Good food. Safe travel. Happy memories.</p>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="bg-olive text-ivory">
      <div className="brand-bar" aria-hidden="true" />
      <div className="wrap py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo large className="flex-col items-start gap-5 text-4xl text-ivory" />
            <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-ivory/85 italic">
              Where every trip becomes a story worth telling.
            </p>
            <p className="eyebrow mt-8 text-[0.6rem] text-botanical">Good Food · Safe Travel · Happy Memories</p>
          </div>
          <div className="space-y-3 text-sm">
            <p className="eyebrow mb-5 text-[0.62rem] text-botanical">Explore</p>
            {PAGES.slice(1, 7).map((p) => (
              <Link key={p.to} to={p.to} className="ulink block w-fit text-ivory/85">
                {p.label}
              </Link>
            ))}
          </div>
          <div className="space-y-3 text-sm">
            <p className="eyebrow mb-5 text-[0.62rem] text-botanical">Destinations</p>
            {STATES.map((s) => (
              <Link key={s} to="/destinations" search={{ state: s }} className="ulink block w-fit text-ivory/85">
                {s}
              </Link>
            ))}
            <Link to="/theme-parks" className="ulink block w-fit text-ivory/85">
              Theme Parks
            </Link>
            <Link to="/gallery" className="ulink block w-fit text-ivory/85">
              Gallery
            </Link>
            <Link to="/reviews" className="ulink block w-fit text-ivory/85">
              Guest Reviews
            </Link>
          </div>
          <div className="space-y-3 text-sm">
            <p className="eyebrow mb-5 text-[0.62rem] text-botanical">Contact</p>
            <a className="ulink block w-fit text-ivory/85" href={`tel:+${PHONE}`}>
              Dhanush · {PHONE_DISPLAY}
            </a>
            <a className="ulink block w-fit break-all text-ivory/85" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <a
              className="ulink block w-fit text-ivory/85"
              target="_blank"
              rel="noopener noreferrer"
              href={`https://instagram.com/${INSTAGRAM}`}
            >
              @{INSTAGRAM}
            </a>
            <p className="text-ivory/60">Reg. {REGISTRATION}</p>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/15 pt-8 text-xs text-ivory/55 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Friends Hollidayz Tours & Travels. Your Journey, Our Responsibility.</p>
          <p>Some destination photos via Wikipedia / Wikimedia Commons.</p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <motion.a
      href={wa("Hi Friends Hollidayz, I would like to plan a trip.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-30 grid size-14 place-items-center rounded-full bg-botanical text-charcoal shadow-[var(--shadow-float)] transition-colors duration-500 hover:bg-sun"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.6, duration: 0.8, ease: EASE }}
      whileHover={{ scale: 1.08 }}
    >
      <WhatsAppIcon className="size-6" />
    </motion.a>
  );
}
