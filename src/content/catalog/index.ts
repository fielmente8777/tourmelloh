import type { Experience, Journey, Service, Status, Tier, ItemId } from "./types";
import { journeys as journeysA } from "./journeys/p01-p06";
import { journeys as journeysB } from "./journeys/p07-p13";
import { journeys as journeysC } from "./journeys/p14-p20";
import { journeys as journeysD } from "./journeys/p21";
import { services as allServices } from "./services";
import { experiences as allExperiences } from "./experiences";
import { collections } from "./collections";
import { departures } from "./departures";
import { guides as allGuides } from "./guides";
import { articles as journalArticles } from "./journal";
import { winterArticles } from "./journal-winter-2026";

/** Newest first: the winter 2026 posts lead the Journal. */
const allArticles = [...winterArticles, ...journalArticles];
import { pages } from "./pages";
import { reviews as allReviews } from "./reviews";
import { faqGroups } from "./faqs";
import { weddingVenues } from "./wedding";

const live = <T extends { status: Status }>(list: T[]) => list.filter((item) => item.status === "published");

/** Every record, drafts included (for validation and the team). */
export const catalogue = {
  journeys: [...journeysA, ...journeysB, ...journeysC, ...journeysD],
  services: allServices,
  experiences: allExperiences,
  guides: allGuides,
  articles: allArticles,
  reviews: allReviews,
};

/** What the website shows: published records only. Drafts never render, link or index. */
export const journeys: Journey[] = live(catalogue.journeys);
export const services: Service[] = live(allServices);
export const experiences: Experience[] = live(allExperiences);
export const guides = live(allGuides);
export const articles = live(allArticles);
export const reviews = live(allReviews).filter((r) => !r.sample && r.consent.recordedOn).sort((a, b) => a.order - b.order);
/** Design samples for preview builds only (never rendered on production). */
export const sampleReviews = allReviews.filter((r) => r.sample).sort((a, b) => a.order - b.order);
export { collections, departures, pages, faqGroups, weddingVenues };

export const journeyById = (id: string) => journeys.find((j) => j.id === id);
export const itemById = (id: string) =>
  (id.startsWith("S") ? services.find((s) => s.id === id) : experiences.find((e) => e.id === id)) ?? undefined;
export const itemHref = (id: ItemId) => {
  const item = itemById(id);
  if (!item) return undefined;
  return id.startsWith("S") ? `/services/${item.slug}` : `/experiences/${item.slug}`;
};

/** Is this service or experience part of a journey's tier manifest? */
export const includedIn = (journey: Journey, tier: Tier, id: ItemId) =>
  journey.tiers[tier].lines.some((line) => line.item === id);

export { tierLabel } from "./nav-tiers";
