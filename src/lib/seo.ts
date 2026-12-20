export const seo = (title: string, description: string) => [
  { title: `${title} · Friends Hollidayz` },
  { name: "description", content: description },
  { property: "og:title", content: `${title} · Friends Hollidayz` },
  { property: "og:description", content: description },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
];
