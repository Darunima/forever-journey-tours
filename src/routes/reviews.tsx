import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/motion";
import { EnquireButton } from "@/components/site/cards";
import { IMG } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: seo("Guest Reviews", "Stories and feedback from guests who travelled with Friends Hollidayz Tours & Travels."),
  }),
  component: Reviews,
});

function Reviews() {
  return (
    <>
      <PageHero
        eyebrow="Guest reviews"
        title="Voices from"
        italic="the road."
        copy="Only genuine guest feedback is shown on this page."
        img={IMG.group}
        alt="Friends at a hilltop viewpoint"
      />
      <section className="bg-sage py-24 lg:py-32">
        <Reveal className="wrap max-w-3xl text-center">
          <span className="font-display text-9xl leading-none text-terracotta/50">“</span>
          <p className="-mt-8 font-display text-[clamp(2rem,4vw,3.4rem)] leading-tight text-olive italic">
            Guest stories will appear here soon.
          </p>
          <p className="mx-auto mt-6 max-w-lg text-lg text-charcoal/75">
            Travelled with us? Send us a few words about your trip and we will share them here.
          </p>
          <EnquireButton topic="sharing my trip review" label="Share your story" className="btn-solid mt-10" />
        </Reveal>
      </section>
    </>
  );
}
