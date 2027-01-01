# GodParticle · Browser Playgrounds & Deterministic Developer Tools (`godparticle.dev`)

Live site: **[https://godparticle.dev/](https://godparticle.dev/)** · Contact: `support@godparticle.dev`

Run locked sample fixtures locally in your browser or purchase an offline Python validator pack. Every browser playground enforces `Content-Security-Policy: connect-src 'none'` and keeps inputs strictly in browser memory:

- [Chrome 164 ECDSA P-256 CA Chain Gate](https://godparticle.dev/playgrounds/chrome-p256-chain.html)
- [2027 Roth Catch-Up Payroll Checker](https://godparticle.dev/playgrounds/roth-catchup-2027.html)
- [2027 GitHub Actions, npm OIDC & OAuth # Checker](https://godparticle.dev/playgrounds/gha-npm-oidc-2027.html)
- [IFRS 18 & ESEF 2027 P&L Tie-Out Checker](https://godparticle.dev/playgrounds/ifrs18-esef-2027.html)
- [EU 2027 E-Invoice Preflight (DE · PL KSeF FA(3) · SK Peppol)](https://godparticle.dev/playgrounds/eu-einvoice-2027.html)
- [EU Battery Passport (Reg. 2023/1542) JSON-LD & GS1 GTIN Auditor](https://godparticle.dev/playgrounds/eu-battery-passport-2027.html)
- [CertAirlock-100 Preview](https://godparticle.dev/playgrounds/cert-airlock-100/) · [EN 16931 Invoice XML](https://godparticle.dev/playgrounds/einvoice/) · [1099 / IRIS Records](https://godparticle.dev/playgrounds/ec01/)

## Local Validators (PyPI + Official MCP Registry)

| Task | PyPI release | Official MCP Registry |
| --- | --- | --- |
| CA/B SC-081v3 100d/47d TLS, ACME ARI & CBOM | [cert-airlock-100 1.1.0](https://pypi.org/project/cert-airlock-100/1.1.0/) | [Registry definition](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.GodParticle72774%2Fcert-airlock-100/versions/1.1.0) |
| EN 16931, XRechnung, ZUGFeRD, PL KSeF FA(3) & SK Peppol 2027 | [gp-einvoice-mcp 1.1.0](https://pypi.org/project/gp-einvoice-mcp/1.1.0/) | [Registry definition](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.GodParticle72774%2Fgp-einvoice-mcp/versions/1.1.0) |
| Check 1099 records, IRIS exports & 2027 Roth catch-up | [ec01-1099-mcp 1.3.0](https://pypi.org/project/ec01-1099-mcp/1.3.0/) | [Registry definition](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.GodParticle72774%2Fec01-1099-mcp/versions/1.3.0) |
| Check wage records and reconcile W-2 batches | [w2-obbba-mcp 1.0.1](https://pypi.org/project/w2-obbba-mcp/1.0.1/) | [Registry definition](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.GodParticle72774%2Fw2-obbba-mcp/versions/1.0.1) |

## Hosted Services, Discovery & Commercial Suites

- **[api.godparticle.dev](https://api.godparticle.dev/.well-known/mcp.json)** (`m2m-x402-oracles 2.0.0`): Streamable HTTP MCP 2026-07-28 gateway with Ed25519 clearance receipts.
- **Discovery & Commercial Storefronts:** [mcp-catalog.json](https://godparticle.dev/.well-known/mcp-catalog.json) · [llms.txt](https://godparticle.dev/llms.txt) · [Nine Apify Actors](https://apify.com/godparticle) · [Payhip Storefront](https://payhip.com/GodParticle) · [Agensi Storefront](https://www.agensi.io/creators/godparticle).
- **Standalone Offline Packs:** [SkillHQ IFRS 18](https://skillhq.dev/skills/godparticle72774/ifrs18-esef-2027-validator-pack) · [SkillHQ EU Battery Passport](https://skillhq.dev/skills/godparticle72774/eu-battery-passport-2027-pack) · [Payhip Basic ($6.99–$7.99) &amp; Pro Workpaper ($11.99–$14.99)](https://payhip.com/GodParticle) · [Payhip All-10 Pro Pass ($59)](https://payhip.com/b/kwZar) · [Payhip 5-Seat Team Pack ($119)](https://payhip.com/b/zBwAQ) · [Polar 5-Seat Team Pack ($299)](https://buy.polar.sh/polar_cl_R9mWjGaIgxE4mZVwkOIZgGTtsJwEElGrzOvmp4DKuj0).

## Design System & Maintenance

Built strictly on zero-dependency CSS combining **Apple Human Interface Guidelines** (clarity, 44px hit targets, dark/light adaptive polarity, translucent sticky nav, reduced-motion respect), **Material Design 3 Layout** (compact/medium/expanded window classes `<600px` / `600–839px` / `>=840px` and tonal surface elevation), **Microsoft Fluent 2** (hairline 1px stroke cards, `8px`/`12px` radii, crisp focus rings), and **IBM Carbon 2x Spacing** (`8/12/16/24/32/48/64px` scale). Keep all playgrounds isolated from analytics (`connect-src 'none'`).
