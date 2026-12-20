import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SectionHead } from "@/components/site/motion";
import { EnquireButton } from "@/components/site/cards";
import { DEVOTIONAL, IMG, wa } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/devotional")({
  head: () => ({
    meta: seo(
      "Devotional Tours",
      "Devotional and spiritual tour packages to Tirupati, Palani, Sabarimala, Rameswaram, Madurai, Guruvayur and more.",
    ),
  }),
  component: Devotional,
});

function Devotional() {
  return (
    <>
      <PageHero
        eyebrow="Devotional · Spiritual tours"
        title="Sacred journeys,"
        italic="peacefully planned."
        copy="Temple towns and pilgrim routes across South India, with travel, food and darshan timings thought through for your group."
        img={IMG.temple}
        alt="A temple gopuram beside a calm temple tank"
      >
        <EnquireButton topic="a devotional tour" className="btn-solid" />
      </PageHero>
      <section className="bg-sand py-24 lg:py-32">
        <div className="wrap">
          <SectionHead num={String(DEVOTIONAL.length)} label="Sacred destinations" title="Choose your" italic="pilgrimage." />
          <div className="mt-14 grid gap-x-14 md:grid-cols-2">
            {DEVOTIONAL.map((d, i) => (
              <Reveal key={d} delay={(i % 2) * 0.08} y={18}>
                <a
                  href={wa(`Hi Friends Hollidayz, I would like to enquire about a ${d} devotional tour.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-6 border-b border-olive/20 py-6 transition-all duration-500 hover:pl-4"
                >
                  <span className="flex min-w-0 items-baseline gap-5">
                    <span className="eyebrow text-[0.6rem] text-terracotta">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] leading-tight text-olive transition-all duration-500 group-hover:italic">
                      {d}
                    </span>
                  </span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-olive/30 text-olive transition-all duration-500 group-hover:bg-olive group-hover:text-ivory">
                    <ArrowUpRight className="size-4" />
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted-foreground">Tap a destination to enquire on WhatsApp. Prices shared on enquiry.</p>
        </div>
      </section>
    </>
  );
}
