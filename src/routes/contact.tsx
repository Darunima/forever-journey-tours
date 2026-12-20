import { createFileRoute } from "@tanstack/react-router";
import { AtSign, Mail, Phone, ScrollText } from "lucide-react";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/motion";
import { EnquireButton } from "@/components/site/cards";
import { EMAIL, IMG, INSTAGRAM, PHONE, PHONE_DISPLAY, REGISTRATION } from "@/lib/data";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: seo("Contact Us", "Call, WhatsApp or email Friends Hollidayz Tours & Travels to plan your next trip."),
  }),
  component: Contact,
});

function Contact() {
  const rows = [
    { icon: <Phone className="size-5" />, label: "Booking contact", value: `Dhanush · ${PHONE_DISPLAY}`, href: `tel:+${PHONE}` },
    { icon: <Mail className="size-5" />, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: <AtSign className="size-5" />, label: "Instagram", value: `@${INSTAGRAM}`, href: `https://instagram.com/${INSTAGRAM}` },
    { icon: <ScrollText className="size-5" />, label: "Registration", value: REGISTRATION },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let us plan it"
        italic="together."
        copy="Tell us where you would like to go. We reply fastest on WhatsApp."
        img={IMG.heroMunnar}
        alt="Tea plantations at sunrise"
      >
        <EnquireButton topic="planning a trip" className="btn-solid" />
      </PageHero>
      <section className="bg-sand py-24 lg:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-5xl">Friends Hollidayz Tours & Travels</h2>
            <div className="mt-10 border-t border-olive/20">
              {rows.map((r, i) => (
                <Reveal key={r.label} delay={i * 0.08} y={16}>
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5 border-b border-olive/20 py-6">
                    <span className="grid size-12 place-items-center rounded-full bg-ivory text-olive">{r.icon}</span>
                    <div className="min-w-0">
                      <p className="eyebrow text-[0.58rem] text-terracotta">{r.label}</p>
                      {r.href ? (
                        <a
                          href={r.href}
                          {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="ulink mt-1 inline-block max-w-full font-display text-2xl break-all text-olive"
                        >
                          {r.value}
                        </a>
                      ) : (
                        <p className="mt-1 font-display text-2xl text-olive">{r.value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal delay={0.15}>
            <EnquiryForm heading="Contact enquiry" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
