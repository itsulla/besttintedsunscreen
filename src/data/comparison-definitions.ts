export interface ComparisonDefinition {
  slug: string;
  label: string;
  title: string;
  summary: string;
  productA: string;
  productB: string;
  verdict: string;
  status: "draft" | "published";
  datePublished: string;
  dateModified: string;
}

export const COMPARISONS: ComparisonDefinition[] = [
  {
    slug: "boj-aqua-fresh-vs-merit-uniform",
    label: "Untinted K-beauty vs mineral tint",
    title: "BoJ Aqua-Fresh vs MERIT The Uniform",
    summary: "An untinted chemical sunscreen against a 12-shade mineral tint: the real decision is coverage, filter preference, finish, and budget.",
    productA: "beauty-of-joseon-relief-sun-aqua-fresh",
    productB: "merit-the-uniform-tinted-mineral",
    verdict: "Choose Aqua-Fresh for an untinted sunscreen layer; choose MERIT when tint and mineral filters are the point. Neither has a controlled site wear test on file yet.",
    status: "published",
    datePublished: "2026-04-01",
    dateModified: "2026-07-29",
  },
  {
    slug: "beauty-of-joseon-aqua-fresh-vs-daily-tinted",
    label: "Same brand, different job",
    title: "BoJ Aqua-Fresh vs Daily Tinted Fluid",
    summary: "The current untinted Aqua-Fresh compared with a retired 12-shade tinted formula, with formula status made explicit.",
    productA: "beauty-of-joseon-relief-sun-aqua-fresh",
    productB: "beauty-of-joseon-daily-tinted-fluid",
    verdict: "Aqua-Fresh remains the untinted option. Daily Tinted Fluid is retained only as a historical formula and should not be treated as the current BOJ tint.",
    status: "published",
    datePublished: "2026-05-01",
    dateModified: "2026-07-29",
  },
  {
    slug: "merit-vs-ilia",
    label: "Mineral tint head-to-head",
    title: "MERIT The Uniform vs ILIA Super Serum Skin Tint",
    summary: "Two premium mineral tints compared on SPF, shade range, finish, evidence status, and market availability.",
    productA: "merit-the-uniform-tinted-mineral",
    productB: "ilia-super-serum-skin-tint",
    verdict: "MERIT is the lower-priced satin option; ILIA offers the much wider brand-listed shade range and a dewier serum finish. Both remain community dossiers pending controlled testing.",
    status: "published",
    datePublished: "2026-07-29",
    dateModified: "2026-07-29",
  },
  {
    slug: "ilia-vs-eltamd",
    label: "Shade range vs clinical positioning",
    title: "ILIA Super Serum Skin Tint vs EltaMD UV Clear Tinted",
    summary: "A 30-shade mineral skin tint compared with a single-tint hybrid sunscreen positioned for acne-prone and reactive skin.",
    productA: "ilia-super-serum-skin-tint",
    productB: "eltamd-uv-clear-tinted-spf-46",
    verdict: "ILIA gives more shade flexibility; EltaMD is the simpler single-tint route. Shade fit and reactive-skin tolerance still require individual testing.",
    status: "published",
    datePublished: "2026-07-29",
    dateModified: "2026-07-29",
  },
  {
    slug: "eltamd-vs-la-roche-posay",
    label: "Dermatology staples",
    title: "EltaMD UV Clear Tinted vs La Roche-Posay Anthelios Mineral Tinted",
    summary: "Hybrid SPF 46 versus mineral SPF 50, compared on filters, shade count, finish, and water-resistance claims.",
    productA: "eltamd-uv-clear-tinted-spf-46",
    productB: "la-roche-posay-anthelios-mineral-tinted",
    verdict: "EltaMD is the hybrid, single-tint option; La Roche-Posay is the mineral option with four brand-listed shades and a 40-minute water-resistance claim.",
    status: "published",
    datePublished: "2026-07-29",
    dateModified: "2026-07-29",
  },
  {
    slug: "merit-vs-live-tinted",
    label: "Mineral tint vs 3-in-1 mineral tint",
    title: "MERIT The Uniform vs Live Tinted Hueguard",
    summary: "A mineral tint compared with a 3-in-1 mineral tint, on SPF, finish, dossier price, and evidence status.",
    productA: "merit-the-uniform-tinted-mineral",
    productB: "live-tinted-hueguard-3-in-1-mineral",
    verdict: "MERIT has the higher SPF label (45 vs 30); Live Tinted is the lower-priced option ($36 vs $45 dossier prices) and is positioned as a 3-in-1. Both remain community dossiers with no controlled wear test on file.",
    status: "published",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
  },
  {
    slug: "la-roche-posay-vs-live-tinted",
    label: "Two four-shade mineral tints",
    title: "La Roche-Posay Anthelios Mineral Tinted vs Live Tinted Hueguard",
    summary: "Two four-shade mineral tints compared on SPF, filters, finish, and dossier price.",
    productA: "la-roche-posay-anthelios-mineral-tinted",
    productB: "live-tinted-hueguard-3-in-1-mineral",
    verdict: "La Roche-Posay carries the higher SPF label (50 vs 30) and a 40-minute water-resistance claim; Live Tinted is the lower-priced option ($36 vs $39.99 dossier prices) and is positioned as a 3-in-1. Both remain community dossiers with no controlled wear test on file.",
    status: "published",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
  },
];

export function getComparison(slug: string): ComparisonDefinition | undefined {
  return COMPARISONS.find((comparison) => comparison.slug === slug && comparison.status === "published");
}

export function getPublishedComparisons(): ComparisonDefinition[] {
  return COMPARISONS.filter((comparison) => comparison.status === "published");
}

export function findComparisonForProducts(productA: string, productB: string): ComparisonDefinition | undefined {
  return getPublishedComparisons().find((comparison) =>
    (comparison.productA === productA && comparison.productB === productB)
    || (comparison.productA === productB && comparison.productB === productA),
  );
}

export function getComparisonPath(comparison: ComparisonDefinition): string {
  return `/compare/${comparison.slug}/`;
}
