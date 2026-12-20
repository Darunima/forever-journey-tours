import { createFileRoute } from "@tanstack/react-router";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { Photo, Reveal, SectionHead } from "@/components/site/motion";
import { COLLEGE_TRIPS, IMG, SCHOOL_TRIPS } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/education")({
  head: () => ({
    meta: seo(
      "School & College Tours",
      "Educational tours, industrial visits, picnics and final-year trips for schools and colleges, planned by Friends Hollidayz.",
    ),
  }),
  component: Education,
});

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="text-5xl italic">{title}</h3>
      <div className="mt-8 border-t border-border">
        {items.map((x, i) => (
          <Reveal key={x} delay={i * 0.04} y={14}>
            <div className="group flex items-baseline gap-5 border-b border-border py-4 transition-all duration-500 hover:pl-3">
              <span className="eyebrow text-[0.58rem] text-terracotta">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-lg text-charcoal">{x}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function Education() {
  return (
    <>
      <PageHero
        eyebrow="School & college tours"
        title="Learning,"
        italic="on the road."
        copy="Educational tours, industrial visits and class trips that are safe, well organised and remembered long after."
        img={IMG.students}
        alt="Students walking towards a heritage monument"
      />
      <section className="bg-paper py-24 lg:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-24">
          <List title="School trips" items={SCHOOL_TRIPS} />
          <List title="College trips" items={COLLEGE_TRIPS} />
        </div>
      </section>
      <section className="bg-sage py-24 lg:py-32">
        <div className="wrap grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHead num="02" label="For institutions" title="Tell us about" italic="your class." />
            <Reveal delay={0.2} className="mt-8 max-w-md text-lg leading-relaxed text-charcoal/80">
              Share your institution, the kind of trip and the number of students. We will reply with a plan.
            </Reveal>
            <Photo src={IMG.road} alt="A tour coach on a hill road" className="mt-12 hidden aspect-[3/2] rounded-md lg:block" />
          </div>
          <Reveal delay={0.15}>
            <EnquiryForm
              heading="Institution enquiry"
              messageLabel="Institution & trip type"
              placeholder="School or college name, trip type, number of students"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
