// Facts for the homepage. Source of every value: content/projects.json (field `source`) and veon/client.json.
// Nothing here is invented: prices, days and includes are copied from the client's project cards.
import type { ImageMetadata } from "astro";

import imgNiche from "../assets/projects/concept-home-beige-kitchen-clean.webp";
import imgWhiteCorner from "../assets/projects/concept-projects-01.webp";
import imgCeiling from "../assets/projects/concept-projects-03.webp";
import imgFluted from "../assets/projects/concept-projects-04.webp";
import imgBathOak from "../assets/projects/concept-projects-05.webp";
import imgBedroom from "../assets/projects/concept-projects-08.webp";
import imgRelief from "../assets/projects/concept-projects-10.webp";
import imgHallMirror from "../assets/projects/concept-projects-13.webp";
import imgFullWall from "../assets/projects/concept-projects-14.webp";
import imgGreen from "../assets/projects/concept-green-kitchen.webp";
import imgGeometry from "../assets/projects/nova-real-wardrobe-geometric.webp";
import imgStorage from "../assets/projects/nova-real-wardrobe-open-storage.webp";
import imgHallStorage from "../assets/projects/nova-real-wardrobe-hall.webp";
import imgTv from "../assets/projects/nova-real-tv-wall.webp";

export const PHONE_DISPLAY = "+995 500 102 897";
export const TEL = "tel:+995500102897";
const WA_BASE = "https://wa.me/995500102897";
export const wa = (text: string): string => `${WA_BASE}?text=${encodeURIComponent(text)}`;
export const WA_GENERAL = wa("Добрий день! Хочу розрахувати меблі. Надсилаю фото й розміри.");

export const MAPS = {
  google: "https://maps.app.goo.gl/tBqN3eXy7otJCGVD7",
  yandex: "https://yandex.ru/maps/org/48881627998",
};
// Confirmed by the project lead on 2026-11-27 (not the dead @nova.mebel.batumi from the current site).
export const SOCIALS = {
  instagram: "https://www.instagram.com/nova.mebel.georgia/",
  facebook: "https://www.facebook.com/nova.mebel.tbilisi",
};

export const FUTURE_NOTE = "Розділ у розробці";

export type Category = "kitchens" | "wardrobes" | "walk-ins" | "hallways" | "other";
export const CATEGORIES: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "Усі" },
  { id: "kitchens", label: "Кухні" },
  { id: "wardrobes", label: "Шафи" },
  { id: "walk-ins", label: "Гардеробні" },
  { id: "hallways", label: "Передпокої" },
  { id: "other", label: "Інше" },
];
export const CATEGORY_LABEL: Record<Category, string> = {
  kitchens: "Кухня",
  wardrobes: "Шафа",
  "walk-ins": "Гардеробна",
  hallways: "Передпокій",
  other: "Інше",
};

export interface Project {
  slug: string;
  category: Category;
  title: string;
  price: number | null; // null = «Індивідуальний розрахунок»
  days?: number; // «Реалізовано за N днів» — only where the client's card shows it
  image: ImageMetadata;
  focus?: string; // object-position for the crop
  scaleLabel?: string; // short name under the price scale
}

const P = (p: Project): Project => p;

export const projects: Record<string, Project> = {
  niche: P({ slug: "beige-niche-kitchen", category: "kitchens", title: "Кухня в ніші з полицями та підсвіткою", price: 5950, days: 14, image: imgNiche, focus: "50% 55%", scaleLabel: "Кухня в ніші" }),
  hallMirror: P({ slug: "hall-mirror-2400", category: "hallways", title: "Передпокій із дзеркалом і підвісною тумбою", price: 2400, days: 14, image: imgHallMirror, scaleLabel: "Передпокій" }),
  relief: P({ slug: "blue-wardrobe-7000", category: "wardrobes", title: "Рельєфна шафа з відкритими полицями", price: 10200, days: 18, image: imgRelief, scaleLabel: "Рельєфна шафа" }),
  green: P({ slug: "graphite-corner-6000", category: "kitchens", title: "Зелена кухня з дерев’яною стільницею", price: 6200, days: 25, image: imgGreen }),
  bathOak: P({ slug: "bathroom-oak-9500", category: "other", title: "Меблі для ванної з деревними фасадами", price: 1600, image: imgBathOak, scaleLabel: "Ванна" }),
  ceiling: P({ slug: "ceiling-kitchen-17200", category: "kitchens", title: "Світла кухня до стелі", price: 17200, image: imgCeiling, scaleLabel: "Кухня до стелі" }),
  geometry: P({ slug: "wardrobe-geometry", category: "wardrobes", title: "Шафа з геометрією на фасадах", price: 8800, image: imgGeometry, scaleLabel: "Шафа з геометрією" }),
  tv: P({ slug: "tv-wall", category: "other", title: "ТВ-зона з підвісною тумбою", price: 3500, image: imgTv, scaleLabel: "ТВ-зона" }),
  whiteCorner: P({ slug: "white-corner-9000", category: "kitchens", title: "Біла кутова кухня", price: 9000, image: imgWhiteCorner }),
  storage: P({ slug: "storage-interior", category: "walk-ins", title: "Наповнення системи зберігання", price: null, image: imgStorage }),
  bedroom: P({ slug: "bedroom-wardrobe-5400", category: "wardrobes", title: "Шафа для спальні", price: 5900, image: imgBedroom, scaleLabel: "Шафа для спальні" }),
  fullWall: P({ slug: "full-wall-wardrobe-15800", category: "wardrobes", title: "Велика шафа вздовж стіни", price: 15800, image: imgFullWall, scaleLabel: "Шафа вздовж стіни" }),
  fluted: P({ slug: "fluted-kitchen-12900", category: "kitchens", title: "Кухня з рельєфною антресоллю", price: 13500, image: imgFluted, scaleLabel: "Кухня з антресоллю" }),
  hallStorage: P({ slug: "hall-storage", category: "hallways", title: "Передпокій із шафою та лавою", price: 15000, image: imgHallStorage }),
};

// Cards in #projects, in reading order: blocks of five (one large + four regular 2×2), mirrored every block; the 15th cell is «Усі 25».
export const projectOrder: Project[] = [
  projects.niche, projects.hallMirror, projects.relief, projects.green, projects.bathOak,
  projects.ceiling, projects.geometry, projects.tv, projects.whiteCorner, projects.storage,
  projects.fullWall, projects.bedroom, projects.fluted, projects.hallStorage,
];

// «Шкала цін»: 10 real projects, cheapest to most expensive. `mobile` — the 6 shown at 390 px.
export const scale: { p: Project; mobile: boolean }[] = [
  { p: projects.bathOak, mobile: true },
  { p: projects.hallMirror, mobile: true },
  { p: projects.tv, mobile: false },
  { p: projects.bedroom, mobile: false },
  { p: projects.niche, mobile: true },
  { p: projects.geometry, mobile: false },
  { p: projects.relief, mobile: true },
  { p: projects.fluted, mobile: true },
  { p: projects.fullWall, mobile: false },
  { p: projects.ceiling, mobile: true },
];
export const SCALE_MIN = 1600;
export const SCALE_MAX = 17200;

/** 5 950 ₾ with no-break spaces in thousands and before the sign. */
export const NBSP = " ";
export const formatPrice = (n: number): string =>
  `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NBSP)}${NBSP}₾`;

export const waForProject = (p: Project): string =>
  wa(`Добрий день! Цікавить схожий проєкт: ${p.title}${p.price ? `, ${formatPrice(p.price).split(NBSP).join(" ")}` : ""}. Надішлю фото й розміри.`);
