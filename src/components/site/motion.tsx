import { animate, motion, useInView, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Reveals text word by word, each rising from behind a mask. */
export function Words({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.span
      className={className}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ staggerChildren: 0.075, delayChildren: delay }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hide: { y: "115%" }, show: { y: 0 } }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

/** A photograph that wipes into view, drifts gently on scroll and zooms on hover. */
export function Photo({
  src,
  alt,
  className,
  priority = false,
  parallax = true,
  children,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  parallax?: boolean;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ["-7%", "7%"] : ["0%", "0%"]);
  return (
    <motion.div
      ref={ref}
      className={cn("group relative overflow-hidden bg-sage", className)}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.4, ease: EASE }}
    >
      <motion.div className="absolute inset-0" style={{ y, scale: parallax ? 1.16 : 1 }}>
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="size-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.06]"
        />
      </motion.div>
      {children}
    </motion.div>
  );
}

export function Counter({ to, className }: { to: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: EASE, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className={className}>
      {n}
    </span>
  );
}

export function SectionHead({
  num,
  label,
  title,
  italic,
  className,
}: {
  num?: string;
  label: string;
  title: string;
  italic?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Reveal className="flex items-center gap-4 text-terracotta">
        {num ? <span className="font-display text-xl italic">{num}</span> : null}
        <span className="h-px w-10 bg-terracotta/60" />
        <span className="eyebrow">{label}</span>
      </Reveal>
      <h2 className="mt-6 text-[clamp(2.4rem,5.2vw,4.6rem)]">
        <Words text={title} />
        {italic ? <Words text={italic} className="italic text-terracotta" delay={0.25} /> : null}
      </h2>
    </div>
  );
}
