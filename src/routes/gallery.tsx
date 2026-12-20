import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Chips } from "@/components/site/cards";
import { PageHero } from "@/components/site/PageHero";
import { EASE } from "@/components/site/motion";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { GALLERY, GALLERY_FILTERS, IMG, travelSrcSet } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/gallery")({
  validateSearch: (s: Record<string, unknown>): { filter?: string } =>
    typeof s["filter"] === "string" ? { filter: s["filter"] } : {},
  head: () => ({
    meta: seo("Gallery", "Landscapes, coastlines, temples and group moments from the places Friends Hollidayz travels to."),
  }),
  component: Gallery,
});

function Gallery() {
  const { filter } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [open, setOpen] = useState<(typeof GALLERY)[number] | null>(null);
  const active = GALLERY_FILTERS.find((f) => f === filter) ?? "All";
  const list = GALLERY.filter((g) => active === "All" || g.tag === active);
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A glimpse of"
        italic="the road ahead."
        copy="The kinds of landscapes we travel to. Photos from our own guest trips will be added here."
        img={IMG.heroCoast}
        alt="Varkala cliffs above the sea at dusk"
      />
      <section className="bg-paper py-16 lg:py-24">
        <div className="wrap">
          <Chips
            label="Filter gallery"
            options={GALLERY_FILTERS}
            value={active}
            onChange={(v) =>
              navigate({ to: ".", search: v === "All" ? {} : { filter: v }, replace: true, resetScroll: false })
            }
          />
          <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {list.map((g) => (
                <motion.button
                  key={g.src}
                  type="button"
                  layout
                  onClick={() => setOpen(g)}
                  initial={false}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className="group relative mb-6 block w-full overflow-hidden rounded-md bg-sage text-left"
                  aria-label={`Open photo: ${g.title}`}
                >
                  <img
                    src={g.src}
                    srcSet={travelSrcSet(g.src)}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                    alt={g.title}
                    loading="lazy"
                    className="w-full transition-transform duration-[1600ms] ease-out group-hover:scale-[1.06]"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-end justify-between bg-linear-to-t from-charcoal/70 to-transparent p-5 pt-16 text-ivory transition-transform duration-700 group-hover:translate-y-0">
                    <span className="font-display text-2xl italic">{g.title}</span>
                    <span className="eyebrow text-[0.58rem]">{g.tag}</span>
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
          {list.length === 0 ? (
            <p className="py-20 text-center font-display text-3xl text-olive italic">Photos for this category are coming soon.</p>
          ) : null}
          <a href="/images/travel/credits.txt" className="mt-6 inline-block text-sm text-olive underline underline-offset-4">
            Photo credits
          </a>
        </div>
      </section>
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-[min(92vw,70rem)] border-0 bg-paper p-3 sm:max-w-[min(92vw,70rem)]">
          <DialogTitle className="sr-only">{open?.title}</DialogTitle>
          <DialogDescription className="sr-only">{open?.tag}</DialogDescription>
          {open ? (
            <img
              src={open.src}
              srcSet={travelSrcSet(open.src)}
              sizes="(min-width: 1220px) 1120px, 92vw"
              alt={open.title}
              className="max-h-[82vh] w-full rounded-sm object-contain"
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
