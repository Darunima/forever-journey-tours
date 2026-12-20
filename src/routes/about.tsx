import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Counter, Photo, Reveal, SectionHead } from "@/components/site/motion";
import { DESTINATIONS, DEVOTIONAL, IMG, PARKS, SERVICES, STATES } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: seo(
      "About Us",
      "Friends Hollidayz Tours & Travels creates memorable journeys for families, friends, couples, schools, colleges and corporate groups.",
    ),
  }),
  component: About,
});

function About() {
  const stats = [
    { n: DESTINATIONS.length, l: "Destinations" },
    { n: STATES.length, l: "States" },
    { n: DEVOTIONAL.length, l: "Sacred journeys" },
    { n: PARKS.length, l: "Theme parks" },
  ];
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Where every trip becomes a story"
        italic="worth telling."
        copy="Welcome to Friends Hollidayz Tours & Travels. We specialise in creating unforgettable travel experiences for families, friends, couples, schools, colleges and corporate groups."
        img={IMG.group}
        alt="Friends watching the sunrise from a hilltop viewpoint"
      />

      <section className="bg-paper py-20">
        <div className="wrap grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 0.1} className="border-l border-border pl-6">
              <Counter to={s.n} className="font-display text-6xl text-olive" />
              <p className="eyebrow mt-3 text-[0.62rem] text-muted-foreground">{s.l}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-sage py-24 lg:py-36">
        <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <SectionHead num="01" label="What we do" title="Journeys planned" italic="around you." />
            <Reveal delay={0.2} className="mt-8 text-lg leading-relaxed text-charcoal/80">
              From beautiful hill stations and peaceful beaches to devotional destinations, educational tours and
              exciting adventure trips, we make every journey memorable.
            </Reveal>
            <Photo src={IMG.road} alt="A tour coach on a hill road" className="mt-12 aspect-[3/2] rounded-md" />
          </div>
          <div className="border-t border-olive/20">
            {SERVICES.map((s, i) => (
              <Reveal key={s} delay={i * 0.05} y={16}>
                <div className="group flex items-baseline gap-6 border-b border-olive/20 py-6 transition-all duration-500 hover:pl-4">
                  <span className="eyebrow text-[0.6rem] text-terracotta">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-3xl text-olive transition-all duration-500 group-hover:italic">
                    {s}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-36">
        <div className="wrap grid items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Photo src={IMG.food} alt="A South Indian meal on a banana leaf" className="shape-leaf aspect-square" />
          <div>
            <SectionHead num="02" label="Our promise" title="Good food. Safe travel." italic="Happy memories." />
            <Reveal delay={0.2} className="mt-8 font-display text-3xl text-olive italic">
              Your Journey, Our Responsibility!
            </Reveal>
            <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
              <Link to="/book" className="btn btn-solid">
                Plan your trip <ArrowRight className="size-4" />
              </Link>
              <Link to="/contact" className="btn">
                Contact us
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
