import { getPublishedComparisons, getComparisonPath } from "./comparison-definitions.ts";
import { getPublishedProducts } from "./reviews.ts";

export interface RelatedLink {
  href: string;
  kicker: string;
  title: string;
}

const MAX = 3;

const hub: RelatedLink = { href: "/compare/", kicker: "Hub", title: "All head-to-head comparisons" };
const quiz: RelatedLink = { href: "/quiz/", kicker: "Quiz", title: "Find your shortlist in four questions" };
const reviewsHub: RelatedLink = { href: "/reviews/", kicker: "Library", title: "All product dossiers" };

function comparisonsFor(productIds: string[], exclude?: string): RelatedLink[] {
  return getPublishedComparisons()
    .filter((c) => c.slug !== exclude && productIds.some((id) => c.productA === id || c.productB === id))
    .map((c) => ({ href: getComparisonPath(c), kicker: "Compare", title: c.title }));
}

function finish(links: RelatedLink[], fillers: RelatedLink[]): RelatedLink[] {
  const seen = new Set<string>();
  const out: RelatedLink[] = [];
  for (const link of [...links.slice(0, MAX), ...fillers]) {
    if (out.length >= MAX) break;
    if (seen.has(link.href)) continue;
    seen.add(link.href);
    out.push(link);
  }
  return out;
}

/** Compare-next links for a product review: its comparisons first, then library hubs. */
export function relatedForReview(productId: string): RelatedLink[] {
  return finish(comparisonsFor([productId]), [hub, quiz, reviewsHub]);
}

/** Compare-next links for a comparison page: other comparisons sharing a product, then hubs. */
export function relatedForComparison(slug: string, productA: string, productB: string): RelatedLink[] {
  const reviewLinks = getPublishedProducts()
    .filter((p) => p.slug === productA || p.slug === productB)
    .map((p) => ({ href: `/reviews/${p.slug}/`, kicker: "Dossier", title: `${p.brand} ${p.name} dossier` }));
  return finish(comparisonsFor([productA, productB], slug), [quiz, hub, ...reviewLinks]);
}

/** Compare-next links for the guides, keyed by guide slug. */
const GUIDE_LINKS: Record<string, RelatedLink[]> = {
  "spf-testing-scandal-2026": [
    { href: "/guides/what-is-no-white-cast-sunscreen/", kicker: "Guide", title: "What “no white cast” actually means" },
    { href: "/compare/", kicker: "Hub", title: "All head-to-head comparisons" },
    { href: "/quiz/", kicker: "Quiz", title: "Find your shortlist in four questions" },
  ],
  "what-is-no-white-cast-sunscreen": [
    { href: "/compare/merit-vs-ilia/", kicker: "Compare", title: "MERIT The Uniform vs ILIA Super Serum Skin Tint" },
    { href: "/guides/spf-testing-scandal-2026/", kicker: "Guide", title: "The SPF testing scandal of 2026" },
    { href: "/quiz/", kicker: "Quiz", title: "Find your shortlist in four questions" },
  ],
  "best-korean-sunscreen-australia": [
    { href: "/compare/boj-aqua-fresh-vs-merit-uniform/", kicker: "Compare", title: "BoJ Aqua-Fresh vs MERIT The Uniform" },
    { href: "/guides/what-is-no-white-cast-sunscreen/", kicker: "Guide", title: "What “no white cast” actually means" },
    { href: "/reviews/", kicker: "Library", title: "All product dossiers" },
  ],
  "what-is-pdrn-skincare": [
    { href: "/guides/", kicker: "Guides", title: "All sunscreen guides" },
    { href: "/guides/what-is-no-white-cast-sunscreen/", kicker: "Guide", title: "What “no white cast” actually means" },
    { href: "/compare/", kicker: "Hub", title: "All head-to-head comparisons" },
  ],
};

export function relatedForGuide(slug: string): RelatedLink[] {
  return GUIDE_LINKS[slug] ?? [hub, quiz, reviewsHub];
}
