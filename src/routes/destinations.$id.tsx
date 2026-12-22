import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { DestinationCard, EnquireButton } from "@/components/site/cards";
import { PageHero } from "@/components/site/PageHero";
import { Photo, Reveal, SectionHead } from "@/components/site/motion";
import { DESTINATIONS, TERRAIN_IMG, TERRAIN_LABEL, findDestination, type Destination } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/destinations/$id")({
  loader: ({ params }): Destination => {
    const d = findDestination(params.id);
    if (!d) throw notFound();
    return d;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? seo(
          `${loaderData.name}, ${loaderData.state}`,
          `Plan a trip to ${loaderData.name}, ${loaderData.state} with Friends Hollidayz Tours & Travels. Enquire for packages, dates and prices.`,
        )
      : [...seo("Destination", "Destination not found."), { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => <Missing />,
  errorComponent: () => <Missing />,
  component: DestinationPage,
});

function Missing() {
  return (
    <section className="wrap grid min-h-[70vh] place-items-center pt-32 pb-20 text-center">
      <div>
        <h1 className="text-6xl">Destination not found</h1>
        <p className="mt-4 text-muted-foreground">We could not find that place in our directory.</p>
        <Link to="/destinations" className="btn btn-solid mt-8">
          All destinations
        </Link>
      </div>
    </section>
  );
}

const DETAILS = [
  { t: "Best places to visit", c: "Shared with you when you enquire, planned around your interests." },
  { t: "Packages & duration", c: "Enquire for price. Trip length is shaped to your dates." },
  { t: "Pickup & drop", c: "Confirmed with you on enquiry." },
  { t: "Inclusions & exclusions", c: "Listed clearly in your itinerary." },
  { t: "Dates & seats", c: "Not yet published. Ask us for current availability." },
  { t: "Guest reviews", c: "None published yet for this destination." },
];

function DestinationPage() {
  const d = Route.useLoaderData();
  const related = DESTINATIONS.filter((x) => x.state === d.state && x.id !== d.id)
    .sort((a, b) => Number(b.terrain === d.terrain) - Number(a.terrain === d.terrain))
    .slice(0, 3);
  return (
    <>
      <PageHero
        eyebrow={`${d.state} · ${TERRAIN_LABEL[d.terrain]}`}
        title={d.name}
        copy={`${d.name} is one of the ${d.state} destinations we plan journeys to. Tell us your dates and group size and we will shape the trip around you.`}
        img={d.photo ?? TERRAIN_IMG[d.terrain]}
        alt={`${d.name}, ${d.state}`}
        {...(d.photo ? {} : { wiki: d.wiki })}
      >
        <Link to="/book" search={{ destination: d.name }} className="btn btn-solid">
          Book this trip <ArrowRight className="size-4" />
        </Link>
        <EnquireButton topic={`a ${d.name} tour`} />
      </PageHero>

      <section className="bg-sage py-24 lg:py-32">
        <div className="wrap">
          <SectionHead num="01" label="Trip details" title="Everything you need," italic="in one conversation." className="max-w-3xl" />
          <div className="mt-14 grid gap-px overflow-hidden rounded-md bg-olive/15 sm:grid-cols-2 lg:grid-cols-3">
            {DETAILS.map((x, i) => (
              <Reveal key={x.t} delay={(i % 3) * 0.08} className="bg-ivory p-9 transition-colors duration-700 hover:bg-paper">
                <span className="eyebrow text-[0.6rem] text-terracotta">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-3xl">{x.t}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{x.c}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <Photo src={TERRAIN_IMG[d.terrain]} alt={`${TERRAIN_LABEL[d.terrain]} landscape`} className="aspect-[3/2] rounded-md" />
          <div>
            <h2 className="text-[clamp(2.2rem,4.4vw,3.8rem)]">
              Ready for <span className="text-terracotta italic">{d.name}?</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Send us your travel dates, group size and pickup point. We will come back with a plan and a price.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/book" search={{ destination: d.name }} className="btn btn-accent">
                Start your enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-24 lg:py-32">
        <div className="wrap">
          <SectionHead num="02" label={`More in ${d.state}`} title="Keep" italic="exploring." />
          <div className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((x, i) => (
              <DestinationCard key={x.id} d={x} i={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
