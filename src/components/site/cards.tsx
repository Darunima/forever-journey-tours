import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { TERRAIN_IMG, TERRAIN_LABEL, wa, type Destination } from "@/lib/data";
import { cn } from "@/lib/utils";
import { DestPhoto } from "./DestPhoto";
import { EASE } from "./motion";

export function DestinationCard({ d, i = 0, className }: { d: Destination; i?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, ease: EASE, delay: (i % 3) * 0.08 }}
    >
      <Link to="/destinations/$id" params={{ id: d.id }} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem] rounded-b-md bg-sage">
          <DestPhoto
            wiki={d.photo ? undefined : d.wiki}
            fallback={d.photo ?? TERRAIN_IMG[d.terrain]}
            alt={`${d.name}, ${d.state}`}
            className="transition-transform duration-[1600ms] ease-out group-hover:scale-[1.07]"
          />
          <span className="eyebrow absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1.5 text-[0.6rem] text-olive backdrop-blur-sm">
            {TERRAIN_LABEL[d.terrain]}
          </span>
          <span className="absolute right-4 bottom-4 grid size-10 translate-y-3 place-items-center rounded-full bg-olive text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="size-4" />
          </span>
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h3 className="min-w-0 truncate text-3xl transition-colors duration-500 group-hover:text-terracotta">
            {d.name}
          </h3>
          <span className="eyebrow shrink-0 text-[0.62rem] text-muted-foreground">{d.state}</span>
        </div>
      </Link>
    </motion.div>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export function EnquireButton({
  topic,
  label = "Enquire on WhatsApp",
  className,
}: {
  topic: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      className={cn("btn", className)}
      target="_blank"
      rel="noopener noreferrer"
      href={wa(`Hi Friends Hollidayz, I would like to enquire about ${topic}.`)}
    >
      <WhatsAppIcon className="size-4" />
      {label}
    </a>
  );
}

export function Chips<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={o === value}
          onClick={() => onChange(o)}
          className={cn(
            "eyebrow rounded-full border px-4 py-2.5 text-[0.62rem] transition-all duration-500",
            o === value
              ? "border-olive bg-olive text-ivory"
              : "border-olive/25 text-olive hover:border-olive hover:bg-sage",
          )}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
