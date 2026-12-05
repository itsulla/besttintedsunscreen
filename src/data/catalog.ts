export const PUBLICATION_STATES = [
  "discovered",
  "identity_verified",
  "acquired",
  "testing",
  "editorial_ready",
  "published",
  "monitored",
  "retired",
] as const;

export type PublicationState = (typeof PUBLICATION_STATES)[number];

export const PUBLICATION_TRANSITIONS: Record<PublicationState, readonly PublicationState[]> = {
  discovered: ["identity_verified"],
  identity_verified: ["discovered", "acquired"],
  acquired: ["identity_verified", "testing"],
  testing: ["acquired", "editorial_ready"],
  editorial_ready: ["testing", "published"],
  published: ["monitored", "retired"],
  monitored: ["published", "retired"],
  retired: [],
};

export function canTransitionPublicationState(from: PublicationState, to: PublicationState): boolean {
  return PUBLICATION_TRANSITIONS[from].includes(to);
}
export type Market = "US" | "UK_EU" | "CA" | "AU" | "HK_ASIA" | "GLOBAL";
export type FilterClass = "mineral" | "chemical" | "hybrid" | "unverified";
export type TintKind = "tinted" | "tone_up" | "untinted";
export type ReleaseStatus = "active" | "retired" | "availability_unverified";

export interface ShadeIdentity {
  id: string;
  label: string;
  depth?: string;
  undertone?: string;
}

export interface FormulaIdentity {
  market: Market;
  version: string;
  versionBasis: "source_snapshot" | "brand_launch" | "packaging_verified";
  spfClaim: string;
  uvaClaim?: string;
  filterClass: FilterClass;
  filters: string[];
  waterResistanceMinutes?: number;
  tint: TintKind;
  shades: ShadeIdentity[];
  shadeNamesVerified: boolean;
}

export interface ReferencePrice {
  amount: number;
  currency: string;
  display: string;
  checkedAt: string;
  basis: "brand_listed" | "legacy_display";
}

export interface CatalogProduct {
  id: string;
  brand: string;
  name: string;
  masterSku?: string;
  gtin?: string;
  officialUrl: string;
  sourceCheckedAt: string;
  releaseStatus: ReleaseStatus;
  status: PublicationState;
  formula: FormulaIdentity;
  referencePrice: ReferencePrice;
  replaces?: string;
  replacedBy?: string;
}

const numberedShades = (count: number, prefix = "Shade"): ShadeIdentity[] =>
  Array.from({ length: count }, (_, index) => ({
    id: String(index + 1),
    label: `${prefix} ${index + 1}`,
  }));

const formula = (
  market: Market,
  spfClaim: string,
  filterClass: FilterClass,
  tint: TintKind,
  shadeCount: number,
  filters: string[] = [],
  extra: Partial<FormulaIdentity> = {},
): FormulaIdentity => ({
  market,
  version: "source-snapshot-2026-07-29",
  versionBasis: "source_snapshot",
  spfClaim,
  filterClass,
  filters,
  tint,
  shades: numberedShades(shadeCount),
  shadeNamesVerified: shadeCount === 0,
  ...extra,
});

export const CATALOG: Record<string, CatalogProduct> = {
  "beauty-of-joseon-relief-sun-aqua-fresh": {
    id: "beauty-of-joseon-relief-sun-aqua-fresh",
    brand: "Beauty of Joseon",
    name: "Relief Sun: Aqua-Fresh",
    officialUrl: "https://beautyofjoseon.com/collections/sunscreen", // the standalone product page was retired; brand range page (checked 5 Dec 2026)
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "availability_unverified",
    status: "published",
    referencePrice: { amount: 13.5, currency: "USD", display: "$13.50", checkedAt: "2026-07-29", basis: "legacy_display" },
    formula: formula("GLOBAL", "SPF 50+", "chemical", "untinted", 0, [], { uvaClaim: "PA++++" }),
  },
  "merit-the-uniform-tinted-mineral": {
    id: "merit-the-uniform-tinted-mineral",
    brand: "MERIT",
    name: "The Uniform Tinted Mineral Sunscreen",
    officialUrl: "https://www.meritbeauty.com/products/the-uniform-spf-45",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "published",
    referencePrice: { amount: 45, currency: "USD", display: "$45", checkedAt: "2026-07-29", basis: "legacy_display" },
    formula: formula("US", "SPF 45", "mineral", "tinted", 12, ["zinc oxide"]),
  },
  "skin1004-centella-hyalu-cica-water-fit": {
    id: "skin1004-centella-hyalu-cica-water-fit",
    brand: "SKIN1004",
    name: "Hyalu-Cica Water-Fit Sun Serum UV",
    officialUrl: "https://www.skin1004.com/products/hyalu-cica-water-fit-sun-serum-uv",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "published",
    referencePrice: { amount: 18.99, currency: "USD", display: "$18.99", checkedAt: "2026-07-29", basis: "legacy_display" },
    formula: formula("GLOBAL", "SPF 50+", "chemical", "untinted", 0, [], { uvaClaim: "PA++++" }),
  },
  "numbuzin-no3-porcelain-base-skip-tone-up": {
    id: "numbuzin-no3-porcelain-base-skip-tone-up",
    brand: "numbuzin",
    name: "No.3 Porcelain Base-skip Tone Up Beige",
    officialUrl: "https://numbuzin.com/",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "availability_unverified",
    status: "published",
    referencePrice: { amount: 19.59, currency: "USD", display: "$19.59", checkedAt: "2026-07-29", basis: "legacy_display" },
    formula: formula("GLOBAL", "SPF 50+", "hybrid", "tone_up", 1, [], { uvaClaim: "PA++++" }),
  },
  "live-tinted-hueguard-3-in-1-mineral": {
    id: "live-tinted-hueguard-3-in-1-mineral",
    brand: "Live Tinted",
    name: "Hueguard 3-in-1 Mineral Sunscreen",
    officialUrl: "https://www.livetinted.com/products/hueguard",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "published",
    referencePrice: { amount: 36, currency: "USD", display: "$36", checkedAt: "2026-07-29", basis: "legacy_display" },
    formula: formula("US", "SPF 30", "mineral", "tinted", 4, ["zinc oxide"]),
  },
  "beauty-of-joseon-daily-tinted-fluid": {
    id: "beauty-of-joseon-daily-tinted-fluid",
    brand: "Beauty of Joseon",
    name: "Daily Tinted Fluid Sunscreen",
    officialUrl: "https://beautyofjoseon.com/collections/sunscreen", // product retired; brand range page (checked 5 Dec 2026)
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "retired",
    status: "retired",
    referencePrice: { amount: 16, currency: "USD", display: "$16", checkedAt: "2026-07-29", basis: "legacy_display" },
    formula: formula("US", "SPF 40", "unverified", "tinted", 12),
    replacedBy: "beauty-of-joseon-tinted-mineral-dayscreen-spf-30",
  },
  "ilia-super-serum-skin-tint": {
    id: "ilia-super-serum-skin-tint",
    brand: "ILIA",
    name: "Super Serum Skin Tint SPF 40",
    officialUrl: "https://iliabeauty.com/products/super-serum-skin-tint-spf-40-tinted-moisturizer",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "published",
    referencePrice: { amount: 48, currency: "USD", display: "$48", checkedAt: "2026-07-29", basis: "legacy_display" },
    formula: formula("US", "SPF 40", "mineral", "tinted", 30, ["zinc oxide"]),
  },
  "eltamd-uv-clear-tinted-spf-46": {
    id: "eltamd-uv-clear-tinted-spf-46",
    brand: "EltaMD",
    name: "UV Clear Tinted Broad-Spectrum SPF 46",
    officialUrl: "https://eltamd.com/products/uv-clear-broad-spectrum-spf-46",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "published",
    referencePrice: { amount: 47, currency: "USD", display: "$47", checkedAt: "2026-07-29", basis: "legacy_display" },
    formula: formula("US", "SPF 46", "hybrid", "tinted", 1, ["zinc oxide", "octinoxate"]),
  },
  "la-roche-posay-anthelios-mineral-tinted": {
    id: "la-roche-posay-anthelios-mineral-tinted",
    brand: "La Roche-Posay",
    name: "Anthelios Mineral Tinted Sunscreen SPF 50",
    officialUrl: "https://www.laroche-posay.us/our-products/sun/face-sunscreen/anthelios-mineral-tinted-sunscreen-for-face-spf-50-883140020899.html",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "published",
    referencePrice: { amount: 39.99, currency: "USD", display: "$39.99", checkedAt: "2026-07-29", basis: "legacy_display" },
    formula: formula("US", "SPF 50", "mineral", "tinted", 4, ["titanium dioxide"], { waterResistanceMinutes: 40 }),
  },
  "beauty-of-joseon-tinted-mineral-dayscreen-spf-30": {
    id: "beauty-of-joseon-tinted-mineral-dayscreen-spf-30",
    brand: "Beauty of Joseon",
    name: "Tinted Mineral Dayscreen SPF 30",
    masterSku: "01BU034",
    officialUrl: "https://beautyofjoseon.com/products/tinted-mineral-dayscreen-spf-30-us",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "identity_verified",
    referencePrice: { amount: 20, currency: "USD", display: "$20", checkedAt: "2026-07-29", basis: "brand_listed" },
    formula: formula("US", "SPF 30", "mineral", "tinted", 15, ["zinc oxide", "titanium dioxide"], { version: "launch-2026-06", versionBasis: "brand_launch" }),
    replaces: "beauty-of-joseon-daily-tinted-fluid",
  },
  "elf-halo-glow-skin-tint-spf-50": {
    id: "elf-halo-glow-skin-tint-spf-50",
    brand: "e.l.f. Cosmetics",
    name: "Halo Glow Skin Tint Mineral SPF 50",
    masterSku: "300252",
    officialUrl: "https://www.elfcosmetics.com/halo-glow-skin-tint-mineral-spf-50/300252.html",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "identity_verified",
    referencePrice: { amount: 18, currency: "USD", display: "$18", checkedAt: "2026-07-29", basis: "brand_listed" },
    formula: formula("US", "SPF 50", "mineral", "tinted", 18, ["zinc oxide"], { version: "launch-2025-06", versionBasis: "brand_launch", waterResistanceMinutes: 80 }),
  },
  "transparent-lab-mineral-tinted-sunscreen-light": {
    id: "transparent-lab-mineral-tinted-sunscreen-light",
    brand: "Transparent Lab",
    name: "Mineral Tinted Sunscreen Light",
    masterSku: "43673",
    gtin: "8436585436736",
    officialUrl: "https://nichebeautylab.com/products/mineral-tinted-sunscreen-light",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "identity_verified",
    referencePrice: { amount: 24.95, currency: "EUR", display: "€24.95", checkedAt: "2026-07-29", basis: "brand_listed" },
    formula: formula("UK_EU", "SPF 50", "mineral", "tinted", 1, ["zinc oxide", "titanium dioxide"], { shadeNamesVerified: true, shades: [{ id: "light", label: "Light" }] }),
  },
  "transparent-lab-mineral-tinted-sunscreen-medium": {
    id: "transparent-lab-mineral-tinted-sunscreen-medium",
    brand: "Transparent Lab",
    name: "Mineral Tinted Sunscreen Medium",
    masterSku: "43674",
    gtin: "8436585436743",
    officialUrl: "https://nichebeautylab.com/products/mineral-tinted-sunscreen-medium",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "identity_verified",
    referencePrice: { amount: 24.95, currency: "EUR", display: "€24.95", checkedAt: "2026-07-29", basis: "brand_listed" },
    formula: formula("UK_EU", "SPF 50", "mineral", "tinted", 1, ["zinc oxide", "titanium dioxide"], { shadeNamesVerified: true, shades: [{ id: "medium", label: "Medium" }] }),
  },
  "transparent-lab-mineral-tinted-sunscreen-dark": {
    id: "transparent-lab-mineral-tinted-sunscreen-dark",
    brand: "Transparent Lab",
    name: "Mineral Tinted Sunscreen Dark",
    masterSku: "43675",
    gtin: "8436585436750",
    officialUrl: "https://nichebeautylab.com/products/mineral-tinted-sunscreen-dark",
    sourceCheckedAt: "2026-07-29",
    releaseStatus: "active",
    status: "identity_verified",
    referencePrice: { amount: 24.95, currency: "EUR", display: "€24.95", checkedAt: "2026-07-29", basis: "brand_listed" },
    formula: formula("UK_EU", "SPF 50", "mineral", "tinted", 1, ["zinc oxide", "titanium dioxide"], { shadeNamesVerified: true, shades: [{ id: "dark", label: "Dark" }] }),
  },
};

const PUBLIC_ROUTE_STATES = new Set<PublicationState>(["published", "monitored", "retired"]);

/** Retired records remain public as historical dossiers, but cannot re-enter rankings. */
export function getPublishedCatalog(): CatalogProduct[] {
  return Object.values(CATALOG).filter((product) => PUBLIC_ROUTE_STATES.has(product.status));
}

export function getCatalogProduct(id: string): CatalogProduct | undefined {
  return CATALOG[id];
}

export function isPublicCatalogProduct(id: string): boolean {
  const product = CATALOG[id];
  return Boolean(product && PUBLIC_ROUTE_STATES.has(product.status));
}
