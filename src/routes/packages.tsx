import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { Chips, EnquireButton } from "@/components/site/cards";
import { PageHero } from "@/components/site/PageHero";
import { EASE } from "@/components/site/motion";
import { IMG, PACKAGES, PACKAGE_FILTERS, travelSrcSet } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/packages")({
  validateSearch: (s: Record<string, unknown>): { filter?: string } =>
    typeof s["filter"] === "string" ? { filter: s["filter"] } : {},
  head: () => ({
    meta: seo(
      "Tour Packages",
      "Curated tour routes across Kerala, Karnataka and Tamil Nadu for families, friends, honeymooners and weekend travellers.",
    ),
  }),
  component: Packages,
});

function Packages() {
  const { filter } = Route.useSearch();
  const navigate = Route.useNavigate();
  const active = PACKAGE_FILTERS.find((f) => f === filter) ?? "All";
  const list = PACKAGES.filter((p) => active === "All" || p.region === active || p.kind === active);
  return (
    <>
      <PageHero
        eyebrow="Tour packages"
        title="Curated routes,"
        italic="gently planned."
        copy="Signature journeys through hills, backwaters, coffee country and coast. Every route can be customised for your group."
        img={IMG.heroBackwaters}
        alt="A houseboat on the Kerala backwaters"
      />
      <section className="bg-sand py-16 lg:py-24">
        <div className="wrap">
          <Chips
            label="Filter packages"
            options={PACKAGE_FILTERS}
            value={active}
            onChange={(v) =>
              navigate({ to: ".", search: v === "All" ? {} : { filter: v }, replace: true, resetScroll: false })
            }
          />
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((p) => (
                <motion.article
                  key={p.name}
                  layout
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="group flex flex-col overflow-hidden rounded-md bg-ivory transition-shadow duration-700 hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <img
                      src={p.img}
                      srcSet={travelSrcSet(p.img)}
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"
                      alt={p.name}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.07]"
                    />
                    <span className="eyebrow absolute top-4 left-4 rounded-full bg-paper/90 px-3 py-1.5 text-[0.58rem] text-olive">
                      {p.kind}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <p className="eyebrow text-[0.6rem] text-terracotta">{p.region}</p>
                    <h2 className="mt-3 text-4xl">{p.name}</h2>
                    <p className="mt-3 text-muted-foreground">{p.route}</p>
                    <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
                      Duration and price shared on enquiry
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <EnquireButton topic={`the ${p.name} package`} label="Enquire" className="btn-solid px-5 py-3" />
                      <Link to="/book" className="btn px-5 py-3">
                        Book
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
          {list.length === 0 ? (
            <p className="py-20 text-center font-display text-3xl text-olive italic">
              No packages in this category yet. Enquire for a custom plan.
            </p>
          ) : null}
          <p className="mt-12 text-sm text-muted-foreground">
            Prices, dates and seat availability are shared once confirmed for your group.
          </p>
        </div>
      </section>
    </>
  );
}
