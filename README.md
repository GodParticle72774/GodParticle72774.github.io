# GodParticle 2026–2027 Deterministic Compliance & Developer Tools Hub

**Live Site:** [https://godparticle72774.github.io/](https://godparticle72774.github.io/)  
**Author:** M.A.B. (GodParticle) · **License:** MIT  
**Calculator architecture:** 100% static, zero-egress client-side HTML/JS (`Content-Security-Policy: connect-src 'none'`). No cookies, no analytics beacons, and no payee/trade data ever leaves your browser.

## Interactive Free Browser Validators (3-Row Instant Check)
1. **TY2026 Form 1099-NEC / 1099-K State Cliff & CF/SF Dead-Zone Validator** — Checks state thresholds. Missouri requires direct filing only if the same federal 1099 is required and Missouri-source payments total at least $1,200. Under RSMo 143.591 and DOR instructions, the Sunday deadline of February 28 moves to Monday, March 1, 2027. A $1,450 NEC payment alone does not trigger filing. -> [Full 51-State Commercial Pack ($49)](https://buy.polar.sh/polar_cl_gsz9TMlxqXOV3wIUFpUNJKu8BcwPqm9dpYkft0GjCxO) · [DockPack LocalVault (Microsoft Store)](https://apps.microsoft.com/detail/9NQ0N96R7HM1).
2. **TY2026 IRS Form 1099-DA Crypto 4-Bucket Lot-Splitter & De Minimis Checker** — Splits single dispositions across covered ST/LT (`>=2026-01-01`) vs noncovered pre-2026 lots and flags `$10,000` stablecoin & `$600` all-or-nothing PDAP/NFT statutory cliffs -> [Full 40-Vector Commercial Pack ($59)](https://buy.polar.sh/polar_cl_n4bVIJnOf8g3nLCsKUeEy60m3lHwzQAmL2IRG1QN5ur).
3. **Shopify March 1, 2027 ScriptTag & Lemon Squeezy March 31, 2027 Sunset Scanner** — Flags legacy `ScriptTag`/`asyncLoad`/`checkout.liquid` and Lemon Squeezy endpoints -> [ShopGuard VS Code](https://marketplace.visualstudio.com/items?itemName=GodParticle.shopguard-vscode) · [Open VSX](https://open-vsx.org/extension/GodParticle/shopguard-vscode) · [ShopGuard Pro ($19/mo)](https://buy.polar.sh/polar_cl_SiC0WSswTPE6iMBmcb4iJEU5Q0h7LzfCLCPuV14vphh).

*Disclaimer: Developer engineering reference tools only; not tax, accounting, or legal advice (IRS Circular 230 notice).*

## Landing pages

Use [1099-NEC](1099-nec/) and [1099-DA](1099-da/) as repository homepages. Both link to the isolated calculator. Only these two static introductions load `analytics.js`. Paste the public Cloudflare Web Analytics site token into `siteToken` to enable page views on HTTPS. Leave it empty to disable. Never add the beacon to the calculator or change its `connect-src 'none'` policy.

Check [Cloudflare collection endpoints](https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/) before publishing. Verify a landing page records a visit and entering sample payments in the calculator makes no network requests.
