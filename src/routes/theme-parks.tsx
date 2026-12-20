import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SectionHead } from "@/components/site/motion";
import { EnquireButton } from "@/components/site/cards";
import { IMG, PARKS } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/theme-parks")({
  head: () => ({
    meta: seo(
      "Theme Parks & Entertainment",
      "Group trips to Wonderla, Queensland, Black Thunder, VGP Universal Kingdom, Kishkinta, MGM Dizzee World and more.",
    ),
  }),
  component: ThemeParks,
});

function ThemeParks() {
  return (
    <>
      <PageHero
        eyebrow="Theme parks & entertainment"
        title="A full day of"
        italic="thrills and fun."
        copy="Rides, water slides and snow worlds for school groups, families and friends, with travel and tickets arranged together."
        img={IMG.park}
        alt="A ferris wheel and roller coaster above palm trees"
      >
        <Link to="/book" className="btn btn-solid">
          Plan a park day <ArrowRight className="size-4" />
        </Link>
      </PageHero>
      <section className="bg-paper py-24 lg:py-32">
        <div className="wrap">
          <SectionHead num={String(PARKS.length).padStart(2, "0")} label="Parks we travel to" title="Choose your" italic="adventure." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARKS.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 0.08}>
                <div
                  className={
                    "group flex h-full min-h-64 flex-col justify-between rounded-md p-8 transition-all duration-700 hover:-translate-y-2 hover:shadow-[var(--shadow-soft)] " +
                    (i % 3 === 0 ? "bg-sage" : i % 3 === 1 ? "bg-sand" : "bg-ivory")
                  }
                >
                  <span className="font-display text-7xl text-olive/25 italic transition-colors duration-700 group-hover:text-terracotta">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-4xl">{p.name}</h3>
                    <p className="eyebrow mt-3 min-h-4 text-[0.6rem] text-muted-foreground">{p.place}</p>
                    <EnquireButton topic={`a trip to ${p.name}`} label="Enquire" className="mt-6 px-5 py-3" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
