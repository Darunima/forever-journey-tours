import { useQuery } from "@tanstack/react-query";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

const UNSUITABLE = /\.svg|map|locat|logo|seal|emblem|flag|district|montage|collage/i;

async function wikiPhoto(title: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}`,
    );
    if (!res.ok) return null;
    const j = (await res.json()) as {
      type?: string;
      thumbnail?: { source?: string };
      originalimage?: { width?: number };
    };
    const thumb = j.thumbnail?.source;
    if (!thumb || j.type === "disambiguation" || UNSUITABLE.test(decodeURIComponent(thumb))) return null;
    return (j.originalimage?.width ?? 0) >= 960 ? thumb.replace(/\/\d+px-/, "/960px-") : thumb;
  } catch {
    return null;
  }
}

/** Shows our own landscape photo, then fades in a photo of the actual place when one is found. */
export function DestPhoto({
  wiki,
  fallback,
  alt,
  className,
  priority = false,
}: {
  /** Wikipedia article to look a photo up in; leave out to show only the built-in picture. */
  wiki?: string | undefined;
  fallback: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "300px" });
  const [ready, setReady] = useState(false);
  const { data } = useQuery({
    queryKey: ["wiki-photo", wiki],
    queryFn: () => (wiki ? wikiPhoto(wiki) : null),
    enabled: inView && Boolean(wiki),
    staleTime: Infinity,
    retry: false,
  });
  return (
    <div ref={ref} className={cn("absolute inset-0", className)}>
      <img
        src={fallback}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className="absolute inset-0 size-full object-cover"
      />
      {data ? (
        <img
          src={data}
          alt=""
          title="Photo via Wikipedia / Wikimedia Commons"
          onLoad={() => setReady(true)}
          onError={() => setReady(false)}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-1000",
            ready ? "opacity-100" : "opacity-0",
          )}
        />
      ) : null}
    </div>
  );
}
