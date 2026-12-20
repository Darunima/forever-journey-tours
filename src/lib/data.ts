export const IMG = {
  heroMunnar: "/images/travel/hero-munnar.webp",
  heroBackwaters: "/images/travel/hero-backwaters.webp",
  heroCoast: "/images/travel/hero-coast.webp",
  mountain: "/images/travel/mountain.webp",
  water: "/images/travel/water.webp",
  temple: "/images/travel/temple.webp",
  forest: "/images/travel/forest.webp",
  city: "/images/travel/city.webp",
  park: "/images/travel/park.webp",
  students: "/images/travel/students.webp",
  group: "/images/travel/group.webp",
  dhanushkodi: "/images/travel/dhanushkodi.webp",
  food: "/images/travel/food.webp",
  road: "/images/travel/road.webp",
} as const;

export function travelSrcSet(src: string) {
  const small = src.replace(/\.webp$/, "-480.webp");
  if (src.startsWith("/images/travel/hero-")) {
    const medium = src.replace(/\.webp$/, "-800.webp");
    return `${small} 480w, ${medium} 800w, ${src} 1600w`;
  }
  return `${small} 480w, ${src} ${src === IMG.dhanushkodi ? 695 : 1120}w`;
}

export const PHONE = "916380211868";
export const PHONE_DISPLAY = "63802 11868";
export const EMAIL = "friendstourstravels868@gmail.com";
export const INSTAGRAM = "friends_hollidayz";
export const REGISTRATION = "TN-27-0121196";

export const wa = (text: string) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export type StateName = "Kerala" | "Karnataka" | "Tamil Nadu";
export type Terrain = "mountain" | "beach" | "water" | "temple" | "forest" | "city";

const DIRECTORY: Record<StateName, string> = {
  Kerala:
    "Vagamon,Kumarakom,Thekkady,Kovalam,Varkala,Poovar,Gavi,Marayoor,Munnar,Kanthalloor,Aanakulam,Idukki,Kolukkumalai,Ramakkalmedu,Mankulam,Ponmudi,Kochi,Suryanelli,Alleppey,Kuttikkanam,Wayanad,Meesapulimala,Athirappilly Waterfalls",
  Karnataka:
    "Mysuru,Jog Falls,Coorg,Sakleshpur,Belur,Dandeli,Murudeshwar,Kabini,Chikmagalur,Kukke Subramanya,Bengaluru,Sringeri,Hampi,Dharmasthala,Udupi,Hassan,Gokarna",
  "Tamil Nadu":
    "Kodaikanal,Kotagiri,Ooty,Masinagudi,Kolli Hills,Yelagiri,Yercaud,Hogenakkal,Trichy,Rameswaram,Madurai,Dhanushkodi,Chennai,Pichavaram,Coimbatore,Mahabalipuram,Thanjavur,Kumbakonam,Kanniyakumari,Courtallam,Valparai,Topslip,Meghamalai,Pollachi,Theni,Mettupalayam,Coonoor,Javadi Hills",
};

export const STATES = Object.keys(DIRECTORY) as StateName[];

export function terrainOf(name: string): Terrain {
  const x = name.toLowerCase();
  if (/kovalam|varkala|poovar|gokarna|murudeshwar|dhanushkodi|kanniyakumari|mahabalipuram|udupi/.test(x))
    return "beach";
  if (/kumarakom|alleppey|jog|athirappilly|hogenakkal|courtallam|kabini|pichavaram|dandeli/.test(x))
    return "water";
  if (/kukke|sringeri|dharmasthala|belur|hampi|rameswaram|madurai|thanjavur|kumbakonam|trichy/.test(x))
    return "temple";
  if (/chennai|bengaluru|kochi|coimbatore|mysuru/.test(x)) return "city";
  if (
    /munnar|vagamon|ooty|kodai|kotagiri|coorg|yelagiri|yercaud|kolli|javadi|coonoor|valparai|chikmagalur|meghamalai|idukki|marayoor|kanthalloor|kolukk|ramakkal|mankulam|ponmudi|suryanelli|kuttikkanam|meesapuli|wayanad|sakleshpur|topslip/.test(
      x,
    )
  )
    return "mountain";
  return "forest";
}

export const TERRAIN_LABEL: Record<Terrain, string> = {
  mountain: "Hills & mist",
  beach: "Coast",
  water: "Water & falls",
  temple: "Heritage",
  forest: "Forest & wild",
  city: "City",
};

export const TERRAIN_IMG: Record<Terrain, string> = {
  mountain: IMG.mountain,
  beach: IMG.heroCoast,
  water: IMG.water,
  temple: IMG.temple,
  forest: IMG.forest,
  city: IMG.city,
};

const DESTINATION_PHOTO: Record<string, { src: string; alt: string } | undefined> = {
  munnar: { src: IMG.heroMunnar, alt: "Tea gardens in Munnar" },
  alleppey: { src: IMG.heroBackwaters, alt: "Houseboat on the Alappuzha backwaters" },
  varkala: { src: IMG.heroCoast, alt: "Varkala cliffs at dusk" },
  "athirappilly-waterfalls": { src: IMG.water, alt: "Athirappilly Falls" },
  coorg: { src: IMG.forest, alt: "Coffee plantation in Coorg" },
  mysuru: { src: IMG.city, alt: "Mysore Palace" },
  madurai: { src: IMG.temple, alt: "Meenakshi Temple in Madurai" },
  dhanushkodi: { src: IMG.dhanushkodi, alt: "Dhanushkodi lighthouse" },
  valparai: { src: IMG.road, alt: "Hairpin bends on the road to Valparai" },
};

export type Destination = {
  id: string;
  name: string;
  state: StateName;
  terrain: Terrain;
  index: number;
};

export function destinationPhoto({ id, terrain }: Destination) {
  return DESTINATION_PHOTO[id] ?? { src: TERRAIN_IMG[terrain], alt: `${TERRAIN_LABEL[terrain]} in South India` };
}

export const DESTINATIONS: Destination[] = STATES.flatMap((state) =>
  DIRECTORY[state].split(",").map((name) => ({ name, state })),
).map((d, i) => {
  const id = slug(d.name);
  return { ...d, id, terrain: terrainOf(d.name), index: i + 1 };
});

export const findDestination = (id: string) => DESTINATIONS.find((d) => d.id === id);

export const DEVOTIONAL =
  "Tirupati,Tiruttani,Tiruvannamalai,Srikalahasti,Tiruchendur,Melmaruvathur,Palani,Samayapuram,Swamimalai,Vaitheeswaran Koil,Thiruparankundram,Chidambaram,Pazhamudircholai,Thirunallar,Sabarimala,Guruvayur,Rameswaram,Madurai Meenakshi Amman Temple,Kanchipuram".split(
    ",",
  );

export const PARKS: { name: string; place: string }[] = [
  { name: "Wonderla", place: "Kochi / Bengaluru / Hyderabad" },
  { name: "Queensland", place: "Chennai" },
  { name: "Black Thunder", place: "Coimbatore" },
  { name: "VGP Universal Kingdom", place: "Chennai" },
  { name: "Foggy Mountain", place: "" },
  { name: "Snow Kingdom", place: "Chennai" },
  { name: "Athisayam", place: "Madurai" },
  { name: "Kishkinta", place: "Chennai" },
  { name: "MGM Dizzee World", place: "Chennai" },
];

export const SCHOOL_TRIPS = [
  "School Educational Tours",
  "Science Educational Tours",
  "School Annual Tours",
  "Historical Places Tours",
  "School Picnic",
  "One-Day School Trips",
  "Nature & Adventure Trips",
];

export const COLLEGE_TRIPS = [
  "College Industrial Visits (IV)",
  "Departmental Tours",
  "Department Educational Tours",
  "College Cultural Trips",
  "College Outings",
  "Adventure & Trekking Trips",
  "Final-Year Tours",
  "Placement / Corporate Visits",
  "Industrial Training Trips",
];

export const CORPORATE = [
  "IT Company Outings",
  "Corporate Team Outings",
  "Office Annual Trips",
  "Family Tours",
  "Friends Group Trips",
  "Honeymoon Packages",
  "Couple Packages",
  "Birthday Celebration Trips",
  "Bachelor Trips",
  "Adventure Trips",
  "Weekend Getaways",
  "International Tour Packages",
];

export const SERVICES = [
  "Domestic Tour Packages",
  "Devotional Packages",
  "School & College Educational Tours",
  "Adventure & Weekend Trips",
  "Corporate & Office Outings",
  "Customized Group Tours",
  "Family & Friends Tours",
  "Theme Park Trips",
];

export const CATEGORIES: { name: string; img: string }[] = [
  { name: "Family Holidays", img: IMG.heroBackwaters },
  { name: "Friends Group Trips", img: IMG.group },
  { name: "Honeymoon Packages", img: IMG.heroCoast },
  { name: "College Industrial Visits", img: IMG.road },
  { name: "School Educational Tours", img: IMG.students },
  { name: "Corporate Outings", img: IMG.forest },
  { name: "Devotional Tours", img: IMG.temple },
  { name: "Adventure Trips", img: IMG.water },
  { name: "Weekend Getaways", img: IMG.mountain },
];

export type Package = { name: string; region: string; route: string; kind: string; img: string };

export const PACKAGES: Package[] = [
  { name: "Kerala Highlands", region: "Kerala", route: "Munnar · Vagamon · Thekkady", kind: "Friends Group", img: IMG.heroMunnar },
  { name: "Backwater & Beach", region: "Kerala", route: "Alleppey · Kumarakom · Varkala", kind: "Honeymoon", img: IMG.heroBackwaters },
  { name: "Coffee Country", region: "Karnataka", route: "Coorg · Chikmagalur · Sakleshpur", kind: "Family", img: IMG.forest },
  { name: "Heritage Trail", region: "Karnataka", route: "Mysuru · Hampi · Belur", kind: "Family", img: IMG.city },
  { name: "Nilgiri Mist", region: "Tamil Nadu", route: "Ooty · Coonoor · Kotagiri", kind: "Weekend", img: IMG.mountain },
  { name: "Land's End", region: "Tamil Nadu", route: "Rameswaram · Dhanushkodi · Kanniyakumari", kind: "Adventure", img: IMG.dhanushkodi },
  { name: "Western Ghats Trek", region: "Kerala", route: "Meesapulimala · Kolukkumalai", kind: "Adventure", img: IMG.group },
  { name: "Kodai Weekend", region: "Tamil Nadu", route: "Kodaikanal · Valparai", kind: "Weekend", img: IMG.road },
  { name: "International Journeys", region: "International", route: "Destinations on request", kind: "International", img: IMG.heroCoast },
];

export const PACKAGE_FILTERS = [
  "All",
  "Kerala",
  "Karnataka",
  "Tamil Nadu",
  "Family",
  "Friends Group",
  "Weekend",
  "Honeymoon",
  "Adventure",
  "International",
];

export const GALLERY: { src: string; title: string; tag: string }[] = [
  { src: IMG.heroMunnar, title: "Tea hills of Munnar", tag: "Mountains" },
  { src: IMG.heroCoast, title: "Varkala cliffs at dusk", tag: "Beaches" },
  { src: IMG.water, title: "Forest waterfall", tag: "Waterfalls" },
  { src: IMG.temple, title: "Temple by the tank", tag: "Temples" },
  { src: IMG.group, title: "Munnar’s Top Station", tag: "Group Trips" },
  { src: IMG.mountain, title: "Nilgiri morning", tag: "Mountains" },
  { src: IMG.heroBackwaters, title: "Backwater morning", tag: "Nature" },
  { src: IMG.park, title: "A day of rides", tag: "Theme Parks" },
  { src: IMG.dhanushkodi, title: "Dhanushkodi lighthouse", tag: "Beaches" },
  { src: IMG.forest, title: "Coffee country in Coorg", tag: "Adventure" },
  { src: IMG.students, title: "Munnar Tea Museum", tag: "Group Trips" },
  { src: IMG.city, title: "Mysore Palace", tag: "Temples" },
  { src: IMG.road, title: "The road up", tag: "Nature" },
  { src: IMG.food, title: "Lunch on a banana leaf", tag: "Group Trips" },
];

export const GALLERY_FILTERS = ["All", "Mountains", "Beaches", "Waterfalls", "Temples", "Adventure", "Group Trips", "Theme Parks", "Nature"];
