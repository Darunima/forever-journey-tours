import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Chips, DestinationCard } from "@/components/site/cards";
import { PageHero } from "@/components/site/PageHero";
import { DESTINATIONS, IMG, STATES } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/destinations/")({
  validateSearch: (s: Record<string, unknown>): { state?: string; q?: string } => ({
    ...(typeof s["state"] === "string" ? { state: s["state"] } : {}),
    ...(typeof s["q"] === "string" && s["q"] ? { q: s["q"] } : {}),
  }),
  head: () => ({
    meta: seo(
      "Destinations",
      "Explore 66 destinations across Kerala, Karnataka and Tamil Nadu — hill stations, beaches, backwaters, waterfalls and heritage towns.",
    ),
  }),
  component: Destinations,
});

const FILTERS = ["All", ...STATES] as const;

function Destinations() {
  const { state, q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = FILTERS.find((f) => f === state) ?? "All";
  const list = DESTINATIONS.filter(
    (d) => (active === "All" || d.state === active) && d.name.toLowerCase().includes(q.trim().toLowerCase()),
  );
  const update = (nextState: string, nextQ: string) =>
    navigate({
      to: ".",
      search: { ...(nextState !== "All" ? { state: nextState } : {}), ...(nextQ ? { q: nextQ } : {}) },
      replace: true,
      resetScroll: false,
    });

  return (
    <>
      <PageHero
        eyebrow="Kerala · Karnataka · Tamil Nadu"
        title="Places that stay"
        italic="with you."
        copy="Misty hill stations, quiet backwaters, warm coasts and old temple towns. Choose a place and we will shape the journey around you."
        img={IMG.mountain}
        alt="Misty Nilgiri hills"
      />
      <section className="bg-paper py-16 lg:py-24">
        <div className="wrap">
          <div className="flex flex-col gap-6 border-b border-border pb-8 lg:flex-row lg:items-end lg:justify-between">
            <Chips label="Filter by state" options={FILTERS} value={active} onChange={(v) => update(v, q)} />
            <label className="relative block w-full lg:w-80">
              <span className="sr-only">Search destinations</span>
              <Search className="absolute top-1/2 left-0 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                className="field pl-7"
                placeholder="Search destinations"
                value={q}
                onChange={(e) => update(active, e.target.value)}
              />
            </label>
          </div>
          <p className="eyebrow mt-6 text-[0.62rem] text-muted-foreground" aria-live="polite">
            {list.length} {list.length === 1 ? "destination" : "destinations"}
          </p>
          {list.length ? (
            <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((d, i) => (
                <DestinationCard key={d.id} d={d} i={i} />
              ))}
            </div>
          ) : (
            <p className="py-24 text-center font-display text-3xl text-olive italic">
              No destinations match. Try another name.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
