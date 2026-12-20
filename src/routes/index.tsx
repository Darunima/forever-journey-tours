import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Heart, MapPin, Pause, Play, ShieldCheck, Utensils } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/site/cards";
import { Counter, EASE, Photo, Reveal, SectionHead, Words } from "@/components/site/motion";
import { CATEGORIES, DESTINATIONS, DEVOTIONAL, IMG, PACKAGES, PARKS, STATES, travelSrcSet, wa } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Friends Hollidayz Tours & Travels — Some journeys stay with you forever" },
      {
        name: "description",
        content:
          "Discover beautiful destinations, meaningful experiences and unforgettable journeys across Kerala, Karnataka and Tamil Nadu with Friends Hollidayz.",
      },
      { property: "og:title", content: "Friends Hollidayz Tours & Travels" },
      {
        property: "og:description",
        content: "Family, friends, school, college, corporate and devotional tours across South India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const SLIDES = [
  { img: IMG.heroMunnar, place: "Munnar", state: "Kerala", note: "Rolling hills of tea", id: "munnar" },
  { img: IMG.heroBackwaters, place: "Alleppey", state: "Kerala", note: "Houseboats on the backwaters", id: "alleppey" },
  { img: IMG.heroCoast, place: "Varkala", state: "Kerala", note: "Coastal cliffs at dusk", id: "varkala" },
] as const;
const HERO_IMAGE_SIZES = "(min-width: 1024px) 45vw, (min-width: 640px) 576px, 92vw";

function Hero() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  useEffect(() => {
    if (!playing || reduced) return;
    const nextIndex = (i + 1) % SLIDES.length;
    const nextSlide = SLIDES[nextIndex];
    if (!nextSlide) return;
    let canceled = false;
    const timer = window.setInterval(() => {
      const image = new Image();
      image.sizes = HERO_IMAGE_SIZES;
      image.srcset = travelSrcSet(nextSlide.img);
      image.src = nextSlide.img;
      void image.decode().then(() => {
        if (!canceled) setI(nextIndex);
      }, () => undefined);
    }, 6500);
    return () => {
      canceled = true;
      window.clearInterval(timer);
    };
  }, [i, playing, reduced]);

  const slide = SLIDES[i] ?? SLIDES[0];
  const next = SLIDES[(i + 1) % SLIDES.length] ?? SLIDES[0];

  return (
    <section ref={ref} className="relative overflow-hidden bg-ivory pt-28 pb-16 lg:min-h-svh lg:pt-32 lg:pb-20">
      <div className="animate-morph absolute -top-40 -left-40 size-[38rem] bg-sand/70" aria-hidden="true" />
      <div className="animate-morph absolute right-[-12rem] bottom-[-10rem] size-[40rem] bg-sage" aria-hidden="true" />

      <div className="wrap relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <motion.div style={{ y: textY }} className="relative z-10">
          <Reveal className="flex items-center gap-4 text-terracotta">
            <span className="h-px w-12 bg-terracotta/60" />
            <span className="eyebrow">Friends Hollidayz Tours & Travels</span>
          </Reveal>
          <h1 className="mt-8 text-[clamp(3.4rem,8vw,7.6rem)] leading-[0.95]">
            <Words text="Some journeys stay with you" delay={0.2} />
            <Words text="forever." className="italic text-terracotta" delay={0.6} />
          </h1>
          <Reveal delay={0.8} className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
            Discover beautiful destinations, meaningful experiences and unforgettable journeys with Friends
            Hollidayz.
          </Reveal>
          <Reveal delay={0.95} className="mt-10 flex flex-wrap gap-4">
            <Link to="/destinations" className="btn btn-solid">
              Explore destinations <ArrowRight className="size-4" />
            </Link>
            <Link to="/book" className="btn">
              Plan your trip
            </Link>
          </Reveal>
          <Reveal delay={1.1} className="mt-14 flex gap-10 border-t border-border pt-8 sm:gap-14">
            {[
              { n: DESTINATIONS.length, l: "Destinations" },
              { n: STATES.length, l: "States" },
              { n: DEVOTIONAL.length, l: "Sacred journeys" },
            ].map((s) => (
              <div key={s.l}>
                <Counter to={s.n} className="font-display text-5xl text-olive" />
                <p className="eyebrow mt-2 text-[0.6rem] text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </Reveal>
        </motion.div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="shape-arch relative aspect-[4/5] overflow-hidden bg-sage shadow-[var(--shadow-soft)] lg:ml-10">
            <motion.div className="absolute inset-0" style={{ y: imgY }}>
              <AnimatePresence initial={false}>
                <motion.div
                  key={slide.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.6, ease: "easeInOut" }}
                >
                  <img
                    src={slide.img}
                    srcSet={travelSrcSet(slide.img)}
                    sizes={HERO_IMAGE_SIZES}
                    alt={`${slide.place}, ${slide.state}`}
                    fetchPriority={i === 0 ? "high" : "auto"}
                    className="animate-kenburns size-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.div
            className="animate-drift absolute bottom-10 -left-2 z-10 w-60 rounded-md bg-paper/95 p-5 shadow-[var(--shadow-float)] backdrop-blur-sm sm:left-0 lg:-left-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.2 }}
          >
            <p className="eyebrow flex items-center gap-2 text-[0.58rem] text-terracotta">
              <MapPin className="size-3.5" /> {slide.state}
            </p>
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
              >
                <p className="mt-2 font-display text-3xl text-olive">{slide.place}</p>
                <p className="mt-1 text-sm text-muted-foreground">{slide.note}</p>
              </motion.div>
            </AnimatePresence>
            <Link
              to="/destinations/$id"
              params={{ id: slide.id }}
              className="ulink eyebrow mt-4 inline-flex items-center gap-2 text-[0.6rem] text-olive"
            >
              Explore <ArrowUpRight className="size-3.5" />
            </Link>
          </motion.div>

          <motion.div
            className="shape-leaf animate-morph absolute -top-6 right-0 hidden size-36 overflow-hidden border-[6px] border-ivory shadow-[var(--shadow-float)] sm:block lg:-right-4"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 1.4 }}
          >
            <img src={next.img.replace(/\.webp$/, "-480.webp")} alt="" loading="lazy" className="size-full object-cover" />
          </motion.div>

          <div className="absolute right-2 bottom-4 z-10 flex items-center gap-3 lg:-right-2">
            <div className="flex gap-2" aria-hidden="true">
              {SLIDES.map((s, n) => (
                <span
                  key={s.id}
                  className={cn("h-px transition-all duration-700", n === i ? "w-10 bg-ivory" : "w-4 bg-ivory/50")}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause photo slideshow" : "Play photo slideshow"}
              className="grid size-10 place-items-center rounded-full bg-paper/90 text-olive shadow-[var(--shadow-float)] transition-colors duration-500 hover:bg-olive hover:text-ivory"
            >
              {playing && !reduced ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const names = DESTINATIONS.filter((_, n) => n % 3 === 0).map((d) => d.name);
  return (
    <div className="overflow-hidden border-y border-border bg-paper py-6" aria-hidden="true">
      <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
        {[...names, ...names].map((n, k) => (
          <span key={k} className="flex items-center font-display text-3xl whitespace-nowrap text-olive/80 italic">
            <span className="px-8">{n}</span>
            <span className="size-1.5 rounded-full bg-terracotta" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Tile({ img, label, title, n }: { img: string; label: string; title: string; n: number }) {
  return (
    <div className="group w-[78vw] shrink-0 snap-start sm:w-[23rem]">
      <div
        className={cn(
          "relative overflow-hidden bg-sage",
          n % 2 === 0 ? "aspect-[3/4] rounded-t-[12rem] rounded-b-md" : "mt-12 aspect-[3/4] rounded-md",
        )}
      >
        <img
          src={img}
          srcSet={travelSrcSet(img)}
          sizes="(min-width: 640px) 368px, 78vw"
          alt={title}
          loading="lazy"
          className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.08]"
        />
        <span className="eyebrow absolute top-5 left-5 rounded-full bg-paper/90 px-3 py-1.5 text-[0.58rem] text-olive">
          {label}
        </span>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <h3 className="text-4xl transition-colors duration-500 group-hover:text-terracotta">{title}</h3>
        <span className="grid size-11 place-items-center rounded-full border border-olive/30 text-olive transition-all duration-500 group-hover:border-olive group-hover:bg-olive group-hover:text-ivory">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </div>
  );
}

function Discover() {
  const track = useRef<HTMLDivElement>(null);
  const move = (dir: number) => track.current?.scrollBy({ left: dir * 400, behavior: "smooth" });
  return (
    <section className="bg-ivory py-24 lg:py-36">
      <div className="wrap flex flex-wrap items-end justify-between gap-8">
        <SectionHead num="01" label="Discover" title="Where will your next story" italic="take you?" className="max-w-3xl" />
        <div className="flex gap-3">
          <button type="button" aria-label="Previous destinations" onClick={() => move(-1)} className="btn size-13 rounded-full p-0">
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" aria-label="Next destinations" onClick={() => move(1)} className="btn size-13 rounded-full p-0">
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
      <Reveal delay={0.2}>
        <div
          ref={track}
          className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-7 overflow-x-auto px-[max(1.25rem,calc((100vw-82rem)/2+3.5rem))] pb-4"
        >
          <Link to="/destinations" search={{ state: "Kerala" }}>
            <Tile img={IMG.heroBackwaters} label="23 places" title="Kerala" n={0} />
          </Link>
          <Link to="/destinations" search={{ state: "Karnataka" }}>
            <Tile img={IMG.forest} label="17 places" title="Karnataka" n={1} />
          </Link>
          <Link to="/destinations" search={{ state: "Tamil Nadu" }}>
            <Tile img={IMG.mountain} label="26 places" title="Tamil Nadu" n={2} />
          </Link>
          <Link to="/devotional">
            <Tile img={IMG.temple} label="Devotional" title="Spiritual Journeys" n={3} />
          </Link>
          <Link to="/packages" search={{ filter: "Adventure" }}>
            <Tile img={IMG.water} label="Adventure" title="Adventure Escapes" n={4} />
          </Link>
          <Link to="/theme-parks">
            <Tile img={IMG.park} label={`${PARKS.length} parks`} title="Theme Parks" n={5} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function Story() {
  return (
    <section className="bg-sage py-24 lg:py-36">
      <div className="wrap grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="relative pr-10 pb-16 sm:pr-24">
          <Photo src={IMG.road} alt="A tour coach on a hill road through tea estates" className="aspect-[4/5] rounded-md" />
          <Photo
            src={IMG.food}
            alt="A South Indian meal served on a banana leaf"
            className="shape-leaf !absolute right-0 bottom-0 aspect-square w-[46%] border-8 border-sage shadow-[var(--shadow-float)]"
            parallax={false}
          />
          <svg viewBox="0 0 120 120" className="animate-spin-slow absolute -top-10 right-2 size-28 text-olive sm:right-10" aria-hidden="true">
            <defs>
              <path id="ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
            </defs>
            <text className="eyebrow fill-current text-[9.5px]">
              <textPath href="#ring">Your journey · Our responsibility · </textPath>
            </text>
          </svg>
        </div>
        <div>
          <SectionHead num="02" label="Our story" title="Where every trip becomes a story" italic="worth telling." />
          <Reveal delay={0.2} className="mt-8 space-y-5 text-lg leading-relaxed text-charcoal/80">
            <p>
              We create unforgettable travel experiences for families, friends, couples, schools, colleges and
              corporate groups.
            </p>
            <p>
              From beautiful hill stations and peaceful beaches to devotional destinations, educational tours and
              exciting adventure trips, we make every journey memorable.
            </p>
          </Reveal>
          <Reveal delay={0.35} className="mt-10">
            <Link to="/about" className="btn">
              About Friends Hollidayz <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Journeys() {
  return (
    <section className="bg-paper py-24 lg:py-36">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHead num="03" label="Signature journeys" title="Curated routes," italic="gently planned." />
          <Reveal>
            <Link to="/packages" className="ulink eyebrow inline-flex items-center gap-2 text-[0.66rem] text-olive">
              All tour packages <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
        <svg viewBox="0 0 1200 70" className="mt-10 w-full text-botanical" fill="none" aria-hidden="true">
          <motion.path
            d="M0 46 C220 0 380 70 600 34 S980 4 1200 40"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />
        </svg>
        <div className="mt-6 grid gap-10 md:grid-cols-3">
          {PACKAGES.slice(0, 3).map((p, n) => (
            <div key={p.name} className={cn(n === 1 && "md:mt-16", n === 2 && "md:mt-8")}>
              <Link to="/packages" className="group block">
                <Photo src={p.img} alt={p.name} sizes="(min-width: 768px) 30vw, 92vw" className="aspect-[4/5] rounded-md" />
                <p className="eyebrow mt-6 text-[0.6rem] text-terracotta">
                  {p.region} · {p.kind}
                </p>
                <h3 className="mt-3 text-4xl transition-colors duration-500 group-hover:text-terracotta">{p.name}</h3>
                <p className="mt-2 text-muted-foreground">{p.route}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const PROMISE: { icon: ReactNode; title: string; copy: string }[] = [
  { icon: <Utensils className="size-6" />, title: "Good Food", copy: "Meals you look forward to, planned into every day of the journey." },
  { icon: <ShieldCheck className="size-6" />, title: "Safe Travel", copy: "Comfortable travel arrangements and carefully planned group journeys." },
  { icon: <Heart className="size-6" />, title: "Happy Memories", copy: "Family-friendly experiences and itineraries shaped around your group." },
];

function PromiseSection() {
  return (
    <section className="bg-sand py-24 lg:py-36">
      <div className="wrap">
        <SectionHead num="04" label="Our promise" title="More than a journey." italic="A promise." className="mx-auto max-w-3xl text-center [&>div]:justify-center" />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {PROMISE.map((p, n) => (
            <Reveal key={p.title} delay={n * 0.12}>
              <div className="group h-full rounded-md bg-ivory p-10 transition-all duration-700 hover:-translate-y-2 hover:shadow-[var(--shadow-soft)]">
                <span className="grid size-14 place-items-center rounded-full bg-sage text-olive transition-colors duration-700 group-hover:bg-olive group-hover:text-ivory">
                  {p.icon}
                </span>
                <h3 className="mt-8 text-4xl">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{p.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 text-center font-display text-[clamp(1.8rem,3.6vw,3rem)] text-olive italic">
          Your Journey, Our Responsibility.
        </Reveal>
      </div>
    </section>
  );
}

function Categories() {
  const [active, setActive] = useState(0);
  const current = CATEGORIES[active] ?? CATEGORIES[0];
  return (
    <section className="bg-ivory py-24 lg:py-36">
      <div className="wrap grid gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <SectionHead num="05" label="Ways to travel" title="A journey for" italic="every kind of traveller." />
          <div className="mt-12 border-t border-border">
            {CATEGORIES.map((c, n) => (
              <Reveal key={c.name} delay={n * 0.04} y={16}>
                <Link
                  to="/book"
                  search={{ category: c.name }}
                  onMouseEnter={() => setActive(n)}
                  onFocus={() => setActive(n)}
                  className="group flex items-center justify-between gap-6 border-b border-border py-5 transition-all duration-500 hover:pl-4"
                >
                  <span className="flex min-w-0 items-baseline gap-5">
                    <span className="eyebrow text-[0.58rem] text-muted-foreground">{String(n + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[clamp(1.7rem,3.2vw,2.7rem)] leading-tight text-olive transition-colors duration-500 group-hover:text-terracotta group-hover:italic">
                      {c.name}
                    </span>
                  </span>
                  <span className="eyebrow flex shrink-0 items-center gap-2 text-[0.58rem] text-olive opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    Plan <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-t-[14rem] rounded-b-md bg-sage shadow-[var(--shadow-soft)]">
            <AnimatePresence initial={false}>
              <motion.img
                key={current?.name}
                src={current?.img}
                srcSet={current && travelSrcSet(current.img)}
                sizes="40vw"
                loading="lazy"
                alt={current?.name ?? ""}
                className="absolute inset-0 size-full object-cover"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.9, ease: EASE }}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function Band() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  return (
    <section ref={ref} className="relative flex min-h-[85vh] items-end overflow-hidden">
      <motion.img
        src={IMG.dhanushkodi}
        alt="The lighthouse at Dhanushkodi"
        loading="lazy"
        style={{ y, scale: 1.25 }}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-charcoal/70 via-charcoal/10 to-transparent" />
      <div className="wrap relative pt-40 pb-16 text-ivory lg:pb-24">
        <Reveal>
          <p className="eyebrow text-[0.66rem]">Tamil Nadu · Dhanushkodi</p>
        </Reveal>
        <h2 className="mt-5 max-w-4xl text-[clamp(2.6rem,6vw,5.6rem)] text-ivory">
          <Words text="Where the road ends," />
          <Words text="the sea begins." className="italic" delay={0.3} />
        </h2>
        <Reveal delay={0.4} className="mt-9">
          <Link to="/destinations/$id" params={{ id: "dhanushkodi" }} className="btn btn-light">
            Explore Dhanushkodi <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="bg-ivory py-24 lg:py-36">
      <div className="wrap grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <Reveal className="rounded-md border border-border bg-paper p-10">
          <p className="eyebrow text-[0.62rem] text-terracotta">Guest stories</p>
          <p className="mt-5 font-display text-3xl leading-snug text-olive italic">
            Travelled with us? We would love to share your story here.
          </p>
          <Link to="/reviews" className="ulink eyebrow mt-8 inline-flex items-center gap-2 text-[0.62rem] text-olive">
            Guest reviews <ArrowRight className="size-3.5" />
          </Link>
        </Reveal>
        <div>
          <h2 className="text-[clamp(2.6rem,5.6vw,5rem)]">
            <Words text="Your next great memory is just" />
            <Words text="one journey away." className="italic text-terracotta" delay={0.3} />
          </h2>
          <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-4">
            <Link to="/book" className="btn btn-accent">
              Plan your trip <ArrowRight className="size-4" />
            </Link>
            <a
              className="btn"
              target="_blank"
              rel="noopener noreferrer"
              href={wa("Hi Friends Hollidayz, I would like to plan a trip.")}
            >
              <WhatsAppIcon className="size-4" /> Chat on WhatsApp
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Discover />
      <Story />
      <Journeys />
      <PromiseSection />
      <Categories />
      <Band />
      <Closing />
    </>
  );
}
