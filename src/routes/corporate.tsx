import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SectionHead } from "@/components/site/motion";
import { EnquireButton } from "@/components/site/cards";
import { CORPORATE, IMG, wa } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/corporate")({
  head: () => ({
    meta: seo(
      "Corporate & Special Tours",
      "IT company outings, corporate team outings, office annual trips, honeymoon packages and special group tours.",
    ),
  }),
  component: Corporate,
});

function Corporate() {
  return (
    <>
      <PageHero
        eyebrow="Corporate & special tours"
        title="Teams and celebrations,"
        italic="on the move."
        copy="Office outings, annual trips, couple packages and celebrations, arranged end to end so your group only has to show up."
        img={IMG.forest}
        alt="A sunlit trail through a coffee estate"
      >
        <EnquireButton topic="a corporate outing" className="btn-solid" />
        <Link to="/book" className="btn">
          Plan your trip <ArrowRight className="size-4" />
        </Link>
      </PageHero>
      <section className="bg-sage py-24 lg:py-32">
        <div className="wrap">
          <SectionHead num="12" label="Ways to travel together" title="Pick the trip" italic="that fits." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORPORATE.map((c, i) => (
              <Reveal key={c} delay={(i % 3) * 0.08}>
                <a
                  href={wa(`Hi Friends Hollidayz, I would like to enquire about ${c}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full min-h-44 flex-col justify-between rounded-md bg-ivory p-8 transition-all duration-700 hover:-translate-y-2 hover:bg-olive hover:shadow-[var(--shadow-soft)]"
                >
                  <span className="flex items-center justify-between">
                    <span className="eyebrow text-[0.6rem] text-terracotta transition-colors duration-700 group-hover:text-botanical">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <ArrowUpRight className="size-5 text-olive transition-all duration-700 group-hover:rotate-45 group-hover:text-ivory" />
                  </span>
                  <span className="font-display text-3xl leading-tight text-olive transition-colors duration-700 group-hover:text-ivory">
                    {c}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
