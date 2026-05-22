/**
 * Affiliate links for Best Tinted Sunscreen.
 *
 * Amazon Associates tag: lekkerandco-20  (amazon.com / US)
 * Stylevana AWIN:        awinmid=90791,  awinaffid=2880825
 * YesStyle AWIN:         awinmid=63156,  awinaffid=2880825
 * StyleKorean referral:  still needs to be set (ref=REPLACE placeholders below)
 *
 * Direct /dp/ASIN/ links are used wherever we've verified the ASIN matches
 * the intended product. Links with `/s?k=...` are search fallbacks used
 * when a product is not yet listed on Amazon US (e.g. BoJ Aqua-Fresh) — the
 * tag is still attached so any purchase within 24h earns commission.
 *
 * ASINs were last verified: April 2026. Re-run `node scripts/verify-asins.mjs`
 * if listings change.
 *
 * Stylevana & YesStyle product URLs verified: May 2026 via playwright-cli.
 * Both stock: BoJ Aqua-Fresh, SKIN1004 Centella (of our 9 products).
 */

const TAG = "lekkerandco-20";
const dp = (asin: string) => `https://www.amazon.com/dp/${asin}/?tag=${TAG}`;
const search = (query: string) =>
  `https://www.amazon.com/s?k=${query.replace(/\s+/g, "+")}&tag=${TAG}`;

// AWIN affiliate ID (shared across all AWIN merchants)
const AWIN_AFF = "2880825";
const awin = (mid: string, productUrl: string) =>
  `https://www.awin1.com/cread.php?awinmid=${mid}&awinaffid=${AWIN_AFF}&ued=${encodeURIComponent(productUrl)}`;

// Per-merchant helpers
const stylevana  = (url: string) => awin("90791", url);
const yesstyle   = (url: string) => awin("63156", url);

export const AFFILIATE = {
  bojAquaFresh: {
    // No direct Amazon US ASIN — search fallback earns on any purchase within 24h.
    // Prefer Stylevana / YesStyle for direct product links.
    amazon: search("beauty of joseon relief sun aqua fresh"),
    stylevana: stylevana(
      "https://www.stylevana.com/en_US/beauty-of-joseon-relief-sun-aqua-fresh-rice-b5-spf50-pa-50ml27125.html"
    ),
    yesstyle: yesstyle(
      "https://www.yesstyle.com/en/beauty-of-joseon-relief-sun-aqua-fresh-50ml/info.html/pid.1130222654"
    ),
    stylekorean:
      "https://www.stylekorean.com/shop/goods/goods_search.php?keyword=beauty+of+joseon+aqua+fresh&ref=REPLACE",
  },
  bojRice: {
    // Verified: "Relief Sun Organic Korean sunscreen SPF50+ PA++++ Rice & Probiotics"
    amazon: dp("B0G4Z5G1NT"),
    stylekorean:
      "https://www.stylekorean.com/shop/goods/goods_search.php?keyword=beauty+of+joseon+rice+probiotics&ref=REPLACE",
  },
  bojDayDew: {
    // Verified: "Matte Sun Stick Mugwort + Camelia Korean Sunscreen Stick"
    // (Used in the Matte Sun Stick comparison row — not the Day Dew sunscreen.)
    amazon: dp("B0D17YFZSZ"),
    stylekorean:
      "https://www.stylekorean.com/shop/goods/goods_search.php?keyword=beauty+of+joseon+matte+sun+stick&ref=REPLACE",
  },
  meritUniform: {
    // Verified: "The Uniform Tinted Mineral Sunscreen Broad Spectrum SPF 45, Fragrance Free"
    amazon: dp("B0F9XHMVVV"),
    merit:
      "https://www.meritbeauty.com/products/the-uniform-tinted-mineral-sunscreen?ref=REPLACE",
  },
  skin1004Centella: {
    // Verified ASIN: "SKIN1004 Centella Hyalu-Cica Water-Fit Sun Serum UV, Korean Sunscreen SPF 50"
    amazon: dp("B0FXH5LHN8"),
    stylevana: stylevana(
      "https://www.stylevana.com/en_US/skin1004-madagascar-centella-hyalu-cica-water-fit-sun-serum-spf50-pa-50ml28868.html"
    ),
    yesstyle: yesstyle(
      "https://www.yesstyle.com/en/skin1004-madagascar-centella-hyalu-cica-water-fit-sun-serum-50ml/info.html/pid.1113888108"
    ),
    stylekorean:
      "https://www.stylekorean.com/shop/goods/goods_search.php?keyword=skin1004+centella+sun+serum&ref=REPLACE",
  },
  numbuzin3: {
    // Verified: "numbuzin No.3 Porcelain Base-skip Tone Up Beige | SPF50+ PA++++"
    // Tone-up tinted sunscreen that doubles as a makeup base.
    amazon: dp("B09HRNCKN4"),
    stylekorean:
      "https://www.stylekorean.com/shop/goods/goods_search.php?keyword=numbuzin+no.3+base+skip&ref=REPLACE",
  },
  numbuzin9: {
    // Verified: "numbuzin No.9 Sunscreen | Super Defense Glow Sunscreen | Broad Spectrum SPF 50"
    amazon: dp("B0F5WFX4L7"),
    stylekorean:
      "https://www.stylekorean.com/shop/goods/goods_search.php?keyword=numbuzin+no.9+sunscreen&ref=REPLACE",
  },
  liveTinted: {
    // Verified: "Live Tinted Hueguard 3-in-1 Mineral Sunscreen, Moisturizer, Primer"
    amazon: dp("B0BG432CRD"),
  },
  bojDailyTinted: {
    // Verified: "Beauty of Joseon Daily Tinted Fluid Sunscreen 12 Shades SPF 40" (US formula)
    amazon: dp("B0DP5ZPRXC"),
    stylekorean:
      "https://www.stylekorean.com/shop/goods/goods_search.php?keyword=beauty+of+joseon+daily+tinted+fluid&ref=REPLACE",
  },
  iliaSerumTint: {
    // Ilia Super Serum Skin Tint SPF 40 — sold via Sephora + brand site + Amazon
    amazon: search("ilia super serum skin tint spf 40"),
    sephora: "https://www.sephora.com/product/ilia-super-serum-skin-tint-spf-40-P508913",
  },
  eltaMDClear: {
    // Verified: "EltaMD UV Clear Broad-Spectrum SPF 46 Tinted Face Sunscreen"
    amazon: dp("B00ZPWR0N8"),
  },
  lrpAnthelios: {
    // Verified: "La Roche-Posay Anthelios Mineral Tinted Ultra-Light Fluid SPF 50"
    amazon: dp("B007U54P36"),
  },
  ceraveMineral: {
    // Verified: "CeraVe 100% Mineral Sunscreen SPF 50, Face sunscreen with Zinc Oxide & Titanium Dioxide"
    amazon: dp("B07KLY4RYG"),
  },
  medicubePDRN: {
    // Verified: "medicube PDRN Pink Peptide Serum with Rose PDRN"
    amazon: dp("B0DCJ7952P"),
  },
  cosrxPDRN: {
    // Search fallback — COSRX PDRN Collagen serum ASIN varies by listing
    amazon: search("COSRX 5 PDRN collagen intense vitalizing serum"),
  },
};
