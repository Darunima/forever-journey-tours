import type { ReactNode } from "react";
import { DestPhoto } from "./DestPhoto";
import { Photo, Reveal, Words } from "./motion";

export function PageHero({
  eyebrow,
  title,
  italic,
  copy,
  img,
  alt,
  wiki,
  children,
}: {
  eyebrow: string;
  title: string;
  italic?: string;
  copy?: string;
  img: string;
  alt: string;
  wiki?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ivory pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="animate-morph absolute -top-24 -right-32 size-[34rem] bg-sky-soft" aria-hidden="true" />
      <div className="animate-morph absolute -bottom-40 -left-32 size-[26rem] bg-sun/30" aria-hidden="true" />
      <div className="wrap relative grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <Reveal className="flex items-center gap-4 text-terracotta">
            <span className="h-px w-10 bg-terracotta/60" />
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
          <h1 className="mt-7 text-[clamp(3rem,7vw,6.6rem)]">
            <Words text={title} />
            {italic ? <Words text={italic} className="italic text-terracotta" delay={0.2} /> : null}
          </h1>
          {copy ? (
            <Reveal delay={0.35} className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {copy}
            </Reveal>
          ) : null}
          {children ? (
            <Reveal delay={0.5} className="mt-10 flex flex-wrap gap-4">
              {children}
            </Reveal>
          ) : null}
        </div>
        {wiki ? (
          <Reveal className="relative aspect-[5/4] overflow-hidden rounded-t-[14rem] rounded-b-md bg-sage shadow-[var(--shadow-soft)] lg:aspect-[4/5]">
            <DestPhoto wiki={wiki} fallback={img} alt={alt} priority />
          </Reveal>
        ) : (
          <Photo
            src={img}
            alt={alt}
            priority
            className="aspect-[5/4] rounded-t-[14rem] rounded-b-md shadow-[var(--shadow-soft)] lg:aspect-[4/5]"
          />
        )}
      </div>
    </section>
  );
}
