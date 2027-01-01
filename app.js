// GodParticle Pro Site Interactive Controller (M3 Expressive)
// Strictly local-first execution; PAYMENT_RAIL_MODE preserved at polar_hold.
(function () {
  "use strict";

  var PAYMENT_RAIL_MODE = "polar_hold";
  var COLOR_SCHEME_KEY = "gp-color-scheme";
  var RAIL_STATE_KEY = "gp-rail-collapsed";

  // -------------------------------------------------------------------------
  // 1. Catalog Supporting Pane Registry (Pre-populated with EU Data Act)
  // -------------------------------------------------------------------------
  var CATALOG_ITEMS = {
    "eu-data-act": {
      id: "eu-data-act",
      title: "EU Data Act Cloud Switching Auditor (EU 2023/2854)",
      badge: "Jan 12 Cliff",
      badgeClass: "is-error",
      scope: "Audits SaaS export manifests, Article 23 retention windows, Article 25 notice/transition/retrieval floors, and Article 29 zero-egress billing SKUs ahead of the January 12, 2027 switching cliff.",
      playground: { label: "Open Zero-Egress Playground", url: "/playgrounds/eu-data-act-jan12-2027.html" },
      links: [
        { label: "Buy Offline Pack ($19 Payhip)", url: "https://payhip.com/b/nIH1d", primary: true },
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/eu-data-act-cloud-switching-auditor-eu-2023-2854" },
        { label: "PyPI MCP 1.0.1", url: "https://pypi.org/project/eu-data-act-jan12-switching-airlock/1.0.1/" },
        { label: "Glama Directory", url: "https://glama.ai/mcp/servers/GodParticle72774/eu-data-act-jan12-switching-airlock" },
        { label: "TensorBlock", url: "https://www.tensorblock.co/mcp/servers/github-godparticle72774-eu-data-act-jan12-switching-airlock-b0a1fc79" },
        { label: "Pro Pass ($149 · 10 Packs)", url: "https://payhip.com/b/kwZar" }
      ],
      snippetLabel: "Offline Python stdlib CLI (after $19 download)",
      snippet: "python eu_data_act_auditor.py --manifest export_manifest.json --billing skus.csv --sarif out.sarif",
      guarantee: "100% Deterministic · Zero Runtime LLM · Offline Python 3.10+ Stdlib"
    },
    "chrome-p256": {
      id: "chrome-p256",
      title: "Chrome 164 ECDSA P-256 CA Chain Gate",
      badge: "Mar 15, 2027 Cliff",
      badgeClass: "is-tertiary",
      scope: "Inspects PEM X.509 certificate chains for Chrome 164's distrust of CA:TRUE root and intermediate CAs using ECDSA P-256 while confirming CA:FALSE leaf exemptions and 100-day/47-day TLS validity limits.",
      playground: { label: "Open Zero-Egress Playground", url: "/playgrounds/chrome-p256-chain.html" },
      links: [
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/chrome-164-p-256-ca-gate", primary: true },
        { label: "Payhip ($19)", url: "https://payhip.com/b/AL5PS" },
        { label: "cert-airlock-100 PyPI", url: "https://pypi.org/project/cert-airlock-100/1.2.0/" }
      ],
      snippetLabel: "Run via uvx (PEP 740 attested MCP server)",
      snippet: "uvx cert-airlock-100==1.2.0 --check-chrome-p256 fullchain.pem",
      guarantee: "100% Deterministic · Zero Runtime LLM · PEP 740 + Offline Pack"
    },
    "roth-catchup": {
      id: "roth-catchup",
      title: "Roth Catch-Up 2027 Payroll Audit",
      badge: "Q1 2027 Cliff",
      badgeClass: "is-primary",
      scope: "Evaluates payroll rows against IRS Notice 2026-66 & T.D. 10033: prior-year 2026 Box 3 FICA wages over $155,000, $25,500 deferral cap, $8,500 age 50+ catch-up, $11,750 ages 60–63 super catch-up, and $250 de minimis.",
      playground: { label: "Open Zero-Egress Playground", url: "/playgrounds/roth-catchup-2027.html" },
      links: [
        { label: "Polar Pro ($49 MoR)", url: "https://buy.polar.sh/polar_cl_gsz9TMlxqXOV3wIUFpUNJKu8BcwPqm9dpYkft0GjCxO", primary: true },
        { label: "ec01-1099-mcp PyPI", url: "https://pypi.org/project/ec01-1099-mcp/1.3.0/" }
      ],
      snippetLabel: "Run via uvx (ec01-1099-mcp 1.3.0)",
      snippet: "uvx ec01-1099-mcp==1.3.0",
      guarantee: "100% Deterministic · Zero Runtime LLM · IRS Notice 2026-66"
    },
    "gha-npm-oidc": {
      id: "gha-npm-oidc",
      title: "GitHub Actions + npm OIDC 2027 Cutover",
      badge: "Q1–Apr 2027 Cliff",
      badgeClass: "is-tertiary",
      scope: "Scans workflow YAML for Jan 5 non-expiring token rules, Feb 1 OAuth # redirect bans, Feb 28 npm OIDC Trusted Publishing cutover, 40-char commit SHA pins, and Apr 1 ubuntu-22.04 retirement.",
      playground: { label: "Open Zero-Egress Playground", url: "/playgrounds/gha-npm-oidc-2027.html" },
      links: [
        { label: "FleetGuard Agensi ($19)", url: "https://www.agensi.io/skills/gha-fleetguard-2027-ci-sunset-pack", primary: true },
        { label: "FleetGuard Payhip ($19)", url: "https://payhip.com/b/6WOwU" },
        { label: "Q1 Auth Payhip ($19)", url: "https://payhip.com/b/dGDzJ" }
      ],
      snippetLabel: "Run via uvx (gha-fleetguard-2027 1.0.0)",
      snippet: "uvx gha-fleetguard-2027==1.0.0",
      guarantee: "100% Deterministic · Zero Runtime LLM · SARIF 2.1.0 Ready"
    },
    "ifrs18-esef": {
      id: "ifrs18-esef",
      title: "IFRS 18 & ESEF 2027 P&L Validator",
      badge: "Q1 2027 Cliff",
      badgeClass: "is-primary",
      scope: "Audits Operating, Investing, and Financing P&L categories, exact integer-cent mandatory subtotals, Management-defined Performance Measures (MPMs), and ESEF iXBRL tagging effective Jan 1, 2027.",
      playground: { label: "Open Zero-Egress Playground", url: "/playgrounds/ifrs18-esef-2027.html" },
      links: [
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/ifrs-18-and-esef-2027-validator-pack", primary: true },
        { label: "SkillHQ ($19 MoR)", url: "https://skillhq.dev/skills/godparticle72774/ifrs18-esef-2027-validator-pack" },
        { label: "Payhip ($19)", url: "https://payhip.com/b/5i6Lx" }
      ],
      snippetLabel: "Run via uvx (ifrs18-esef-validator 1.0.0)",
      snippet: "uvx ifrs18-esef-validator==1.0.0",
      guarantee: "100% Deterministic · Zero Runtime LLM · Integer-Cent Math"
    },
    "eu-einvoice": {
      id: "eu-einvoice",
      title: "EU 2027 E-Invoice Preflight (EN 16931 / KSeF)",
      badge: "Q1 2027 Cliff",
      badgeClass: "is-primary",
      scope: "Verifies EN 16931 UBL/CII XML arithmetic and national mandates across Germany Wave 2 (> EUR 800k turnover), Poland KSeF FA(3) Mod-11 NIP tax IDs, and Slovakia Peppol 2027 profiles.",
      playground: { label: "Open Zero-Egress Playground", url: "/playgrounds/eu-einvoice-2027.html" },
      links: [
        { label: "Polar Pro ($49 MoR)", url: "https://buy.polar.sh/polar_cl_40m79tpISG59gkVHzXe90THQ1tIhiUhAtGfvm476Kk8", primary: true },
        { label: "Agensi ($19)", url: "https://www.agensi.io/skills/germany-2027-xrechnung-zugferd-en-16931-pack" },
        { label: "Payhip ($19)", url: "https://payhip.com/b/zkQU7" }
      ],
      snippetLabel: "Run via uvx (gp-einvoice-mcp 1.1.0)",
      snippet: "uvx gp-einvoice-mcp==1.1.0",
      guarantee: "100% Deterministic · Zero Runtime LLM · Hardened defusedxml"
    },
    "eu-battery": {
      id: "eu-battery",
      title: "EU Battery Passport 2027 Auditor",
      badge: "Feb 18, 2027 Cliff",
      badgeClass: "is-primary",
      scope: "Validates Regulation (EU) 2023/1542 JSON-LD battery passports, 3-tier access-group field isolation, Article 7 lifecycle carbon-footprint tie-outs, and GS1 GTIN-14 Mod-10 check digits.",
      playground: { label: "Open Zero-Egress Playground", url: "/playgrounds/eu-battery-passport-2027.html" },
      links: [
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/eu-battery-passport-2027-auditor", primary: true },
        { label: "SkillHQ ($19 MoR)", url: "https://skillhq.dev/skills/godparticle72774/eu-battery-passport-2027-pack" },
        { label: "Payhip ($19)", url: "https://payhip.com/b/Gcho7" }
      ],
      snippetLabel: "Run via uvx (eu-battery-passport-2027 1.0.0)",
      snippet: "uvx eu-battery-passport-2027==1.0.0",
      guarantee: "100% Deterministic · Zero Runtime LLM · Reg. (EU) 2023/1542"
    },
    "shopify-token": {
      id: "shopify-token",
      title: "Shopify Expiring Token & GraphQL Audit",
      badge: "Jan–Apr 2027 Cliff",
      badgeClass: "is-tertiary",
      scope: "Checks shopify.app.toml, Prisma/SQL session tables, and API calls for Jan 1 / Apr 1, 2027 public-app offline OAuth token refresh rotation and legacy REST/ScriptTag removals.",
      playground: { label: "Open Zero-Egress Playground", url: "/playgrounds/shopify-expiring-token-audit.html" },
      links: [
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/shopify-expiring-token-audit", primary: true },
        { label: "Payhip ($19)", url: "https://payhip.com/b/zHTy0" },
        { label: "ShopGuard Offline ($29)", url: "https://payhip.com/b/ewL8t" }
      ],
      snippetLabel: "Run ShopGuard CLI offline",
      snippet: "npx shopguard-cli@1.2.0 --scan . --sarif shopguard.sarif",
      guarantee: "100% Deterministic · Zero Runtime LLM · Offline AST Scan"
    },
    "google-cse": {
      id: "google-cse",
      title: "Google CSE 2027 Shutdown Auditor",
      badge: "Q1 2027 Cliff",
      badgeClass: "is-error",
      scope: "Detects retiring Google Custom Search JSON API calls (build('customsearch'), .cse().list()), LangChain/LlamaIndex wrappers, full-web cse.js embeds, and retired Bing Search v7.0 URLs.",
      playground: { label: "Open Zero-Egress Playground", url: "/playgrounds/google-cse-shutdown-2027.html" },
      links: [
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/google-cse-shutdown-2027-pack", primary: true },
        { label: "Payhip ($19)", url: "https://payhip.com/b/JV94h" }
      ],
      snippetLabel: "Offline Python stdlib repository audit",
      snippet: "python google_cse_shutdown_audit.py --root . --sarif cse-audit.sarif",
      guarantee: "100% Deterministic · Zero Runtime LLM · SARIF 2.1.0 Output"
    },
    "ls-tco": {
      id: "ls-tco",
      title: "Lemon Squeezy Shutdown TCO Calculator",
      badge: "Mar 31, 2027 Cliff",
      badgeClass: "is-tertiary",
      scope: "Quantifies non-migratable PayPal subscription revenue, post-cutoff annual license keys, and exact 24-month cent-level fees comparing Stripe Managed Payments against Polar & Paddle.",
      playground: { label: "Open Zero-Egress Calculator", url: "/playgrounds/ls-shutdown-tco-2027.html" },
      links: [
        { label: "Payhip ($19)", url: "https://payhip.com/b/hB923", primary: true },
        { label: "Polar Docs", url: "https://docs.polar.sh" }
      ],
      snippetLabel: "Offline Python TCO batch modeler",
      snippet: "python ls_shutdown_tco.py --subscriptions export.csv --horizon-months 24",
      guarantee: "100% Deterministic · Zero Runtime LLM · Exact Cent Ledger"
    },
    "w2-obbba": {
      id: "w2-obbba",
      title: "TY 2026 Form W-2 OBBBA & TTOC Validator",
      badge: "Feb 1, 2027 Cliff",
      badgeClass: "is-primary",
      scope: "Separates qualified FLSA 0.5x overtime premiums (Box 12 Code TT) from 1.5x gross pay, and checks Code TP voluntary tips against all 71 Treasury Tipped Occupation Codes (Box 14b), Code TA, and Copy A limits.",
      playground: { label: "Open Zero-Egress Playground", url: "/playgrounds/w2-obbba-2027.html" },
      links: [
        { label: "Polar Pro ($49 MoR)", url: "https://buy.polar.sh/polar_cl_OKqtpKZTQT5T0zOWenEMhztfdBYkpKKdfVqDt41tbuN", primary: true },
        { label: "Payhip ($19)", url: "https://payhip.com/b/vWJuR" },
        { label: "w2-obbba-mcp PyPI", url: "https://pypi.org/project/w2-obbba-mcp/1.0.1/" }
      ],
      snippetLabel: "Run via uvx (w2-obbba-mcp 1.0.1)",
      snippet: "uvx w2-obbba-mcp==1.0.1",
      guarantee: "100% Deterministic · Zero Runtime LLM · TD 10044 Compliant"
    },
    "irs-iris": {
      id: "irs-iris",
      title: "IRS IRIS 100-Row Splitter & 1099 State Gate",
      badge: "Q1 2027 Cliff",
      badgeClass: "is-primary",
      scope: "Splits 1099 payee CSVs into header-repeating 100-row IRS IRIS upload files, excludes 1099-K payment card rows, flags reportable corporate medical/attorney payments, and routes state XML vs. Pub 1220 portals.",
      playground: { label: "Open Zero-Egress Splitter", url: "/playgrounds/irs-iris-100row-splitter-2027.html" },
      links: [
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/irs-2027-1099-iris-1099-da-migration-pack", primary: true },
        { label: "SkillHQ ($19 MoR)", url: "https://skillhq.dev/skills/godparticle72774/irs-2027-1099-iris-da-migration-pack" },
        { label: "Payhip ($19)", url: "https://payhip.com/b/YjcMb" }
      ],
      snippetLabel: "Run via uvx (ec01-1099-mcp 1.3.0)",
      snippet: "uvx ec01-1099-mcp==1.3.0",
      guarantee: "100% Deterministic · Zero Runtime LLM · 51-Jurisdiction Matrix"
    },
    "m365-smtp": {
      id: "m365-smtp",
      title: "M365 SMTP Basic Auth 2027 Auditor",
      badge: "Q1–Apr 2027 Cliff",
      badgeClass: "is-tertiary",
      scope: "Classifies Exchange Online 90-day SMTP AUTH telemetry into XOAUTH2, Direct Send, certificate connectors, or the 50-mailbox temporary cap—plus Feb 1 SMS/Voice MFA and Apr 1 EWS retirement checks.",
      playground: { label: "Open Zero-Egress Auditor", url: "/playgrounds/m365-smtp-basic-auth-2027.html" },
      links: [
        { label: "Payhip ($19)", url: "https://payhip.com/b/zX5iC", primary: true },
        { label: "Microsoft Learn Exchange", url: "https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-basic-authentication-exchange-online" }
      ],
      snippetLabel: "Offline Exchange telemetry classifier",
      snippet: "python m365_smtp_basic_auth_audit.py --csv smtp_auth_90d.csv --out report.json",
      guarantee: "100% Deterministic · Zero Runtime LLM · Zero Tenant Credentials"
    },
    "ai-sunset": {
      id: "ai-sunset",
      title: "AI Model & API Sunset 2027 Auditor",
      badge: "Jan–Feb 2027 Cliff",
      badgeClass: "is-error",
      scope: "Audits source code, .env files, and exported n8n workflows for Jan/Feb 2027 removals: NYT API, OpenAI tts-1 / gpt-4o / gpt-4.1 / gpt-realtime / whisper-1, Meta Graph v21.0, claude-opus-4-5, and Atlassian Connect.",
      playground: { label: "Open Zero-Egress Auditor", url: "/playgrounds/ai-model-sunset-2027.html" },
      links: [
        { label: "Payhip ($19)", url: "https://payhip.com/b/luB5o", primary: true },
        { label: "OpenAI Deprecations", url: "https://platform.openai.com/docs/deprecations" }
      ],
      snippetLabel: "Offline AST & workflow scanner",
      snippet: "python ai_model_sunset_audit.py --root . --n8n workflows/ --sarif sunsets.sarif",
      guarantee: "100% Deterministic · Zero Runtime LLM · Zero Code Upload"
    },
    "classic-previews": {
      id: "classic-previews",
      title: "Classic Quick-Check Previews & Tax Guides",
      badge: "Zero-Egress Previews",
      badgeClass: "is-success",
      scope: "Single-purpose quick previews for SC-081v3 certificate lifetimes, EN 16931 invoice arithmetic, EC-01 1099 thresholds, and TY 2026 1099-NEC / 1099-DA guides.",
      playground: { label: "Open CertAirlock Preview", url: "/playgrounds/cert-airlock-100/" },
      links: [
        { label: "EN 16931 Preview", url: "/playgrounds/einvoice/", primary: true },
        { label: "EC-01 1099 Preview", url: "/playgrounds/ec01/" },
        { label: "1099-NEC Guide", url: "/1099-nec/" }
      ],
      snippetLabel: "Install shared statutory core engines",
      snippet: "pip install gp-agent-chassis==1.0.1 w2-obbba-2026==1.0.1 irs-1099-2026==1.0.0",
      guarantee: "100% Deterministic · connect-src 'none' · Zero Analytics"
    },
    "m2m-x402": {
      id: "m2m-x402",
      title: "m2m-x402-oracles (Hosted Edge MCP v2.0.0)",
      badge: "Hosted Edge · Ed25519",
      badgeClass: "is-primary",
      scope: "Streamable HTTP MCP 2026-07-28 gateway on api.godparticle.dev serving 6 Ed25519-signed tools: NPI/OIG verification, Shopify ScriptTag audit, Roth 2027, SC-081v3 TLS, and GHA 2027 workflow lint.",
      playground: { label: "Inspect mcp.json Manifest", url: "https://api.godparticle.dev/.well-known/mcp.json" },
      links: [
        { label: "MCP Endpoint", url: "https://api.godparticle.dev/mcp", primary: true },
        { label: "Official MCP Registry", url: "https://registry.modelcontextprotocol.io/v0.1/servers/io.github.GodParticle72774%2Fm2m-x402-oracles/versions/2.0.0" },
        { label: "Glama Connector", url: "https://glama.ai/mcp/connectors/io.github.GodParticle72774/m2m-x402-oracles" }
      ],
      snippetLabel: "Streamable HTTP MCP client config",
      snippet: "{\"mcpServers\":{\"godparticle-x402\":{\"type\":\"streamable-http\",\"url\":\"https://api.godparticle.dev/mcp\"}}}",
      guarantee: "Ed25519 Signed Receipts · x402 USDC on Base or Polar Credits"
    },
    "cert-airlock-mcp": {
      id: "cert-airlock-mcp",
      title: "cert-airlock-100 v1.2.0 (13 MCP Tools)",
      badge: "PEP 740 OIDC",
      badgeClass: "is-success",
      scope: "CA/B SC-081v3 100-day/47-day TLS certificate lifecycles, ACME ARI windows, CycloneDX 1.6 CBOM generation, BIMI SVG checks, Kubernetes/Terraform manifests, and Chrome 164 P-256 CA chain audits.",
      playground: { label: "Open TLS Chain Playground", url: "/playgrounds/chrome-p256-chain.html" },
      links: [
        { label: "PyPI 1.2.0 (PEP 740)", url: "https://pypi.org/project/cert-airlock-100/1.2.0/", primary: true },
        { label: "Signed .mcpb Release", url: "https://github.com/GodParticle72774/cert-airlock-100/releases/tag/v1.2.0" },
        { label: "SC-081 Agensi ($19)", url: "https://www.agensi.io/skills/ca-b-sc-081-100-day-tls-acme-ari-pack" }
      ],
      snippetLabel: "Run or install via uvx / pip",
      snippet: "uvx cert-airlock-100==1.2.0",
      guarantee: "100% Deterministic · PEP 740 Attested · 13 Stdio/HTTP Tools"
    },
    "gp-einvoice-mcp": {
      id: "gp-einvoice-mcp",
      title: "gp-einvoice-mcp v1.1.0 (9 MCP Tools)",
      badge: "PEP 740 OIDC",
      badgeClass: "is-success",
      scope: "EN 16931 invoice arithmetic, Germany XRechnung 3.0.2 & ZUGFeRD Wave 2, Poland KSeF FA(3) hardened defusedxml parsing, and Slovakia Peppol 2027 preflight validation.",
      playground: { label: "Open E-Invoice Playground", url: "/playgrounds/eu-einvoice-2027.html" },
      links: [
        { label: "PyPI 1.1.0 (PEP 740)", url: "https://pypi.org/project/gp-einvoice-mcp/1.1.0/", primary: true },
        { label: "Signed .mcpb Release", url: "https://github.com/GodParticle72774/gp-einvoice-mcp/releases/tag/v1.1.0" },
        { label: "Polar Pro ($49 MoR)", url: "https://buy.polar.sh/polar_cl_40m79tpISG59gkVHzXe90THQ1tIhiUhAtGfvm476Kk8" }
      ],
      snippetLabel: "Run or install via uvx / pip",
      snippet: "uvx gp-einvoice-mcp==1.1.0",
      guarantee: "100% Deterministic · PEP 740 Attested · defusedxml Hardened"
    },
    "ec01-1099-mcp": {
      id: "ec01-1099-mcp",
      title: "ec01-1099-mcp v1.3.0 (15 MCP Tools)",
      badge: "PEP 740 OIDC",
      badgeClass: "is-success",
      scope: "TY 2026 1099-NEC/K state threshold gaps, Missouri RSMo 143.591 direct-filing checks, IRS IRIS CSV preflight, 2027 state PFML rates, and IRS Notice 2026-66 Roth catch-up audits.",
      playground: { label: "Open Roth 2027 Playground", url: "/playgrounds/roth-catchup-2027.html" },
      links: [
        { label: "PyPI 1.3.0 (PEP 740)", url: "https://pypi.org/project/ec01-1099-mcp/1.3.0/", primary: true },
        { label: "Signed .mcpb Release", url: "https://github.com/GodParticle72774/ec01-1099-mcp/releases/tag/v1.3.0" },
        { label: "Polar 51-State ($49)", url: "https://buy.polar.sh/polar_cl_gsz9TMlxqXOV3wIUFpUNJKu8BcwPqm9dpYkft0GjCxO" }
      ],
      snippetLabel: "Run or install via uvx / pip",
      snippet: "uvx ec01-1099-mcp==1.3.0",
      guarantee: "100% Deterministic · PEP 740 Attested · 15 Statutory Tools"
    },
    "w2-obbba-mcp": {
      id: "w2-obbba-mcp",
      title: "w2-obbba-mcp v1.0.1 (7 MCP Tools)",
      badge: "PEP 740 OIDC",
      badgeClass: "is-success",
      scope: "TY 2026 Form W-2 / W-3 OBBBA Code TT qualified FLSA overtime, Box 14b Treasury Tipped Occupation Codes, Code TP tips, and Code TA employer contribution preflight.",
      playground: { label: "Open W-2 OBBBA Playground", url: "/playgrounds/w2-obbba-2027.html" },
      links: [
        { label: "PyPI 1.0.1 (PEP 740)", url: "https://pypi.org/project/w2-obbba-mcp/1.0.1/", primary: true },
        { label: "Signed .mcpb Release", url: "https://github.com/GodParticle72774/w2-obbba-mcp/releases/tag/v1.0.1" },
        { label: "Polar Pro ($49 MoR)", url: "https://buy.polar.sh/polar_cl_OKqtpKZTQT5T0zOWenEMhztfdBYkpKKdfVqDt41tbuN" }
      ],
      snippetLabel: "Run or install via uvx / pip",
      snippet: "uvx w2-obbba-mcp==1.0.1",
      guarantee: "100% Deterministic · PEP 740 Attested · Zero Runtime LLM"
    },
    "ifrs18-mcp": {
      id: "ifrs18-mcp",
      title: "ifrs18-esef-validator v1.0.0 (5 MCP Tools)",
      badge: "PEP 740 OIDC",
      badgeClass: "is-success",
      scope: "Jan 1, 2027 IFRS 18 Operating, Investing, and Financing P&L subtotals, Management-defined Performance Measure reconciliations, and ESEF iXBRL validation.",
      playground: { label: "Open IFRS 18 Playground", url: "/playgrounds/ifrs18-esef-2027.html" },
      links: [
        { label: "PyPI 1.0.0 (PEP 740)", url: "https://pypi.org/project/ifrs18-esef-validator/1.0.0/", primary: true },
        { label: "SkillHQ ($19 MoR)", url: "https://skillhq.dev/skills/godparticle72774/ifrs18-esef-2027-validator-pack" },
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/ifrs-18-and-esef-2027-validator-pack" }
      ],
      snippetLabel: "Run or install via uvx / pip",
      snippet: "uvx ifrs18-esef-validator==1.0.0",
      guarantee: "100% Deterministic · PEP 740 Attested · Zero Runtime LLM"
    },
    "eu-battery-mcp": {
      id: "eu-battery-mcp",
      title: "eu-battery-passport-2027 v1.0.0 (6 MCP Tools)",
      badge: "PEP 740 OIDC",
      badgeClass: "is-success",
      scope: "Feb 18, 2027 Regulation (EU) 2023/1542 digital battery passport JSON-LD schema, GS1 Digital Link GTIN-14 check digits, carbon-footprint tie-outs, and recycled-content checks.",
      playground: { label: "Open Battery Playground", url: "/playgrounds/eu-battery-passport-2027.html" },
      links: [
        { label: "PyPI 1.0.0 (PEP 740)", url: "https://pypi.org/project/eu-battery-passport-2027/1.0.0/", primary: true },
        { label: "SkillHQ ($19 MoR)", url: "https://skillhq.dev/skills/godparticle72774/eu-battery-passport-2027-pack" },
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/eu-battery-passport-2027-auditor" }
      ],
      snippetLabel: "Run or install via uvx / pip",
      snippet: "uvx eu-battery-passport-2027==1.0.0",
      guarantee: "100% Deterministic · PEP 740 Attested · Zero Runtime LLM"
    },
    "gha-fleetguard-mcp": {
      id: "gha-fleetguard-mcp",
      title: "gha-fleetguard-2027 v1.0.0 (5 MCP Tools)",
      badge: "PEP 740 OIDC",
      badgeClass: "is-success",
      scope: "Apr 1, 2027 ubuntu-22.04 runner retirement, 40-char commit SHA pinning, OIDC least-privilege permissions, and Node 20-to-24 migration checks for GitHub Actions.",
      playground: { label: "Open GHA 2027 Playground", url: "/playgrounds/gha-npm-oidc-2027.html" },
      links: [
        { label: "PyPI 1.0.0 (PEP 740)", url: "https://pypi.org/project/gha-fleetguard-2027/1.0.0/", primary: true },
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/gha-fleetguard-2027-ci-sunset-pack" },
        { label: "Payhip ($19)", url: "https://payhip.com/b/6WOwU" }
      ],
      snippetLabel: "Run or install via uvx / pip",
      snippet: "uvx gha-fleetguard-2027==1.0.0",
      guarantee: "100% Deterministic · PEP 740 Attested · .mcpb SHA-256 Verified"
    },
    "eu-data-act-mcp": {
      id: "eu-data-act-mcp",
      title: "eu-data-act-jan12-switching-airlock v1.0.1 (3 MCP Tools)",
      badge: "PEP 740 OIDC",
      badgeClass: "is-success",
      scope: "Jan 12, 2027 Regulation (EU) 2023/2854 Chapter VI cloud switching notice, transition, and retrieval floors, Article 23 export manifests, and Article 29 zero-egress billing SKUs.",
      playground: { label: "Open EU Data Act Playground", url: "/playgrounds/eu-data-act-jan12-2027.html" },
      links: [
        { label: "PyPI 1.0.1 (PEP 740)", url: "https://pypi.org/project/eu-data-act-jan12-switching-airlock/1.0.1/", primary: true },
        { label: "Glama Directory", url: "https://glama.ai/mcp/servers/GodParticle72774/eu-data-act-jan12-switching-airlock" },
        { label: "TensorBlock", url: "https://www.tensorblock.co/mcp/servers/github-godparticle72774-eu-data-act-jan12-switching-airlock-b0a1fc79" },
        { label: "Agensi ($19 MoR)", url: "https://www.agensi.io/skills/eu-data-act-cloud-switching-auditor-eu-2023-2854" },
        { label: "Payhip ($19)", url: "https://payhip.com/b/nIH1d" }
      ],
      snippetLabel: "Run or install via uvx / pip",
      snippet: "uvx eu-data-act-jan12-switching-airlock==1.0.1",
      guarantee: "100% Deterministic · PEP 740 Attested · .mcpb SHA-256 Verified"
    },
    "security-packs": {
      id: "security-packs",
      title: "FedRAMP 20x, Terraform, Receipt Binder & HTS Packs",
      badge: "Offline Python Packs",
      badgeClass: "is-primary",
      scope: "Standalone pure-stdlib offline Python 3.10+ packs for FedRAMP 20x OSCAL validation, Terraform state secret scanning, Ed25519 receipt binding, and US HTS Chapter 99 tariff checks.",
      links: [
        { label: "FedRAMP 20x Payhip ($19)", url: "https://payhip.com/b/9mAn3", primary: true },
        { label: "FedRAMP 20x Agensi ($19)", url: "https://www.agensi.io/skills/fedramp-20x-oscal-validator" },
        { label: "US HTS Agensi ($19)", url: "https://www.agensi.io/skills/us-hts-chapter-99-tariff-checker" },
        { label: "Terraform State Payhip ($19)", url: "https://payhip.com/b/qNLJr" },
        { label: "Terraform State Agensi ($19)", url: "https://www.agensi.io/skills/terraform-state-secret-validator" },
        { label: "Receipt Binder Agensi ($19)", url: "https://www.agensi.io/skills/gp-receipt-as-product-ed25519-pack" }
      ],
      snippetLabel: "Run any offline pack locally",
      snippet: "python -m unittest discover -s tests && python cli.py --help",
      guarantee: "100% Deterministic · Zero External Dependencies · CR-21 Verified"
    },
    "web-auth-packs": {
      id: "web-auth-packs",
      title: "Consent Mode v2, Passkey DBSC, Webhooks & Mobile Packs",
      badge: "Offline Python Packs",
      badgeClass: "is-primary",
      scope: "Pure-stdlib offline Python 3.10+ validators for Google Consent Mode v2 & Chrome MV3, Passkey DBSC & WebAuthn, HMAC webhook replay/payload diffs, Game Release preflight, and Play Billing 8 / Xcode 27 / Gradle 9.",
      links: [
        { label: "Consent Mode Payhip ($19)", url: "https://payhip.com/b/1MPqj", primary: true },
        { label: "Passkey DBSC Payhip ($19)", url: "https://payhip.com/b/lD9tr" },
        { label: "Webhook Diff Payhip ($19)", url: "https://payhip.com/b/7kFR9" },
        { label: "Game Release Payhip ($19)", url: "https://payhip.com/b/Q3nI4" },
        { label: "Play Billing 8 Payhip ($19)", url: "https://payhip.com/b/QNWcn" },
        { label: "Play Billing 8 Agensi ($19)", url: "https://www.agensi.io/skills/play-billing-8-xcode-27-and-gradle-9-validator" }
      ],
      snippetLabel: "Run any offline pack locally",
      snippet: "python -m unittest discover -s tests && python cli.py --help",
      guarantee: "100% Deterministic · Zero External Dependencies · CR-21 Verified"
    },
    "enterprise-data-packs": {
      id: "enterprise-data-packs",
      title: "BankBridge OFX/QFX/MT940, ZPL, Manuscript & Autopilot Packs",
      badge: "Offline Python Packs",
      badgeClass: "is-primary",
      scope: "Standalone pure-stdlib offline Python 3.10+ validators for OFX/QFX/MT940 bank statements, manuscript statistical integrity, Zebra ZPL thermal labels, and Windows Autopilot compliance.",
      links: [
        { label: "BankBridge Payhip ($19)", url: "https://payhip.com/b/AqHmk", primary: true },
        { label: "BankBridge Agensi ($19)", url: "https://www.agensi.io/skills/bank-statement-ofx-qfx-and-mt940-validator" },
        { label: "Manuscript Stats Payhip ($19)", url: "https://payhip.com/b/bL5rj" },
        { label: "Zebra ZPL Payhip ($19)", url: "https://payhip.com/b/VswC8" },
        { label: "Zebra ZPL Agensi ($19)", url: "https://www.agensi.io/skills/zebra-zpl-label-and-barcode-airlock" },
        { label: "Windows Autopilot Payhip ($19)", url: "https://payhip.com/b/yMNeo" },
        { label: "Windows Autopilot Agensi ($19)", url: "https://www.agensi.io/skills/windows-autopilot-and-update-compliance-auditor" }
      ],
      snippetLabel: "Run any offline pack locally",
      snippet: "python -m unittest discover -s tests && python cli.py --help",
      guarantee: "100% Deterministic · Zero External Dependencies · CR-21 Verified"
    },
    "wave4-packs": {
      id: "wave4-packs",
      title: "C2PA, FLSA 2027, CBP Importer, Grafana 12 & MySQL-to-D1 Packs",
      badge: "Offline Python Packs",
      badgeClass: "is-primary",
      scope: "Standalone pure-stdlib offline Python 3.10+ validators for California AB 853 / C2PA Content Credentials, FLSA 2027 independent contractor audits, CBP Foreign Importer of Record manifests, Grafana 12 AngularJS removal, and MySQL-to-Cloudflare D1 schema migrations.",
      links: [
        { label: "CA AB 853 & C2PA Payhip ($19)", url: "https://payhip.com/b/YfNSC", primary: true },
        { label: "FLSA 2027 Auditor Payhip ($19)", url: "https://payhip.com/b/rW6BZ" },
        { label: "CBP Importer Payhip ($19)", url: "https://payhip.com/b/9Me8n" },
        { label: "Grafana 12 Linter Payhip ($19)", url: "https://payhip.com/b/zBV9H" },
        { label: "MySQL to D1 Payhip ($19)", url: "https://payhip.com/b/fFVyD" }
      ],
      snippetLabel: "Run any offline pack locally",
      snippet: "python -m unittest discover -s tests && python *_offline.py --help",
      guarantee: "100% Deterministic · Zero External Dependencies · CR-21 Verified"
    },
    "sarif-actions": {
      id: "sarif-actions",
      title: "9 MIT SARIF 2.1.0 GitHub Actions & Agent Skills",
      badge: "MIT · SARIF 2.1.0",
      badgeClass: "is-success",
      scope: "Drop-in CI compliance gates emitting standard SARIF 2.1.0 code-scanning annotations on GitHub Pull Requests, plus MIT-licensed compliance-agent-skills (gemini-extension.json).",
      links: [
        { label: "compliance-agent-skills", url: "https://github.com/GodParticle72774/compliance-agent-skills", primary: true },
        { label: "shopguard-ci-action", url: "https://github.com/GodParticle72774/shopguard-ci-action" },
        { label: "policy-shield-action", url: "https://github.com/GodParticle72774/policy-shield-action" }
      ],
      snippetLabel: "Pin action by immutable tag or SHA in .github/workflows",
      snippet: "uses: GodParticle72774/shopguard-ci-action@v1",
      guarantee: "MIT Open Source · Deterministic SARIF 2.1.0 · Zero Telemetry"
    },
    "apify-actors": {
      id: "apify-actors",
      title: "9 Apify Pay-Per-Event Actors (OpenAPI 3.1 + /mcp)",
      badge: "9 Cloud Actors",
      badgeClass: "is-primary",
      scope: "Stateless hosted Actors with OpenAPI 3.1 schemas and Standby /mcp endpoints on Apify Store for OFAC sanctions, NPI/OIG verification, SEC EDGAR, GovCon SAM, domain deliverability, and Shopify sunset leads.",
      links: [
        { label: "Browse Apify Store (9/9)", url: "https://apify.com/godparticle", primary: true },
        { label: "Universal MCP Credits ($19)", url: "https://buy.polar.sh/polar_cl_zbL53gEC4vHoRGPMyZHFSsbfxhgFCxMXbfyaP4KY2Hv" }
      ],
      snippetLabel: "Connect via Apify MCP Gateway",
      snippet: "https://mcp.apify.com/?actors=godparticle/npi-oig-provider-verifier",
      guarantee: "Pay-Per-Event · OpenAPI 3.1 · Standby /mcp Ready"
    },
    "ide-desktop": {
      id: "ide-desktop",
      title: "ShopGuard, Frostline & DockPack LocalVault",
      badge: "IDE · Browser · Windows",
      badgeClass: "is-primary",
      scope: "Real-time ShopGuard v1.3.0 diagnostics in VS Code & Open VSX, Frostline v1.0.0 EPA HFC leak-rate calculator in Chrome & Edge, and DockPack LocalVault 0.1.1.0 on Microsoft Store.",
      links: [
        { label: "ShopGuard VS Code", url: "https://marketplace.visualstudio.com/items?itemName=GodParticle.shopguard-vscode", primary: true },
        { label: "Frostline Chrome Store", url: "https://chromewebstore.google.com/detail/frostline-%E2%80%93-hfc-leak-rate/gkajalngoalkpmfcjimpbdnbedcdifjk" },
        { label: "LocalVault Microsoft Store", url: "https://apps.microsoft.com/detail/9NQ0N96R7HM1" }
      ],
      snippetLabel: "Install ShopGuard extension & CLI",
      snippet: "code --install-extension GodParticle.shopguard-vscode && npx shopguard-cli@1.2.0 --help",
      guarantee: "100% Local Execution · Zero Source Code Upload"
    },
    "game-creative": {
      id: "game-creative",
      title: "Game Audio, Godot QA & TokenForge Design Tools",
      badge: "Fab Live",
      badgeClass: "is-tertiary",
      scope: "260 procedural 48 kHz branching UI sound effects live on Epic Games Fab & itch.io, Godot Touch Gesture Recorder Lite & Pro, Camera QA & Occlusion Pro, and TokenForge Tailwind v4 Figma.",
      links: [
        { label: "Epic Games Fab (Live)", url: "https://www.fab.com/listings/13aa2d65-eb6a-4ae8-affd-4f243baca012", primary: true },
        { label: "itch.io UI SFX", url: "https://godparticle72774.itch.io/tactile-branching-ui-sfx-260-procedural-48khz-sounds" },
        { label: "Godot Asset Store", url: "https://store.godotengine.org/asset/godparticle/godparticle-touch-gesture-recorder-lite/" }
      ],
      snippetLabel: "Clone TokenForge Tailwind v4 Figma source",
      snippet: "git clone https://github.com/GodParticle72774/tokenforge-tailwind-v4-figma.git",
      guarantee: "Royalty-Free Production Assets · Offline Godot Addons"
    }
  };

  // -------------------------------------------------------------------------
  // 2. Theme Toggle (light / dark override + system fallback)
  // -------------------------------------------------------------------------
  function getEffectiveTheme() {
    var attr = document.documentElement.getAttribute("data-color-scheme");
    if (attr === "light" || attr === "dark") return attr;
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function syncThemeButtons() {
    var mode = getEffectiveTheme();
    var nextLabel = mode === "dark" ? "Light theme" : "Dark theme";
    var isDark = mode === "dark";
    document.querySelectorAll(".js-theme-toggle").forEach(function (btn) {
      btn.setAttribute("aria-pressed", isDark ? "true" : "false");
      btn.setAttribute("aria-label", "Switch to " + nextLabel.toLowerCase());
      var lbl = btn.querySelector(".js-theme-label");
      if (lbl) lbl.textContent = nextLabel;
    });
  }

  function toggleTheme() {
    var next = getEffectiveTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-color-scheme", next);
    try {
      window.localStorage.setItem(COLOR_SCHEME_KEY, next);
    } catch (_err) {
      // Ignore storage failures under private browsing
    }
    syncThemeButtons();
  }

  // -------------------------------------------------------------------------
  // 3. Adaptive Navigation Rail Toggle & Active Section Tracking
  // -------------------------------------------------------------------------
  function initNavigation() {
    var shell = document.getElementById("appShell");
    var railToggle = document.getElementById("railToggle");
    if (shell && railToggle) {
      try {
        if (window.localStorage.getItem(RAIL_STATE_KEY) === "1") {
          shell.classList.add("rail-collapsed");
          railToggle.setAttribute("aria-expanded", "false");
        }
      } catch (_err) {
        // Ignore storage errors
      }

      railToggle.addEventListener("click", function () {
        var isDesktopWide = window.innerWidth >= 1200;
        if (isDesktopWide) {
          var collapsed = shell.classList.toggle("rail-collapsed");
          shell.classList.remove("rail-expanded");
          railToggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
          try {
            window.localStorage.setItem(RAIL_STATE_KEY, collapsed ? "1" : "0");
          } catch (_err) {
            // Ignore
          }
        } else {
          var expanded = shell.classList.toggle("rail-expanded");
          shell.classList.remove("rail-collapsed");
          railToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
        }
      });
    }

    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll(".m3-rail-item[href^='#'], .m3-nav-bar-item[href^='#']")
    );

    function setActiveNav(targetHash) {
      navLinks.forEach(function (link) {
        var match = link.getAttribute("href") === targetHash;
        link.classList.toggle("is-active", match);
        if (match) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setActiveNav(link.getAttribute("href"));
      });
    });

    if ("IntersectionObserver" in window) {
      var trackedIds = ["hero", "catalog", "playgrounds", "pricing", "verified"];
      var sections = trackedIds
        .map(function (id) { return document.getElementById(id); })
        .filter(Boolean);
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveNav("#" + entry.target.id);
            }
          });
        },
        { rootMargin: "-20% 0px -65% 0px", threshold: 0.01 }
      );
      sections.forEach(function (sec) { observer.observe(sec); });
    }
  }

  // -------------------------------------------------------------------------
  // 4. Hero Split Button Menu (Escape & Outside-Click Close)
  // -------------------------------------------------------------------------
  function initHeroSplitButton() {
    var trigger = document.getElementById("heroSplitTrigger");
    var menu = document.getElementById("heroSplitMenu");
    if (!trigger || !menu) return;

    function closeMenu() {
      menu.classList.remove("is-open");
      trigger.setAttribute("aria-expanded", "false");
    }

    function openMenu() {
      menu.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }

    trigger.addEventListener("click", function (ev) {
      ev.stopPropagation();
      if (menu.classList.contains("is-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menu.addEventListener("click", function (ev) {
      var item = ev.target.closest(".m3-split-menu-item");
      if (!item) return;
      var inspectId = item.getAttribute("data-inspect");
      closeMenu();
      if (inspectId && CATALOG_ITEMS[inspectId]) {
        selectCatalogItem(inspectId, window.innerWidth < 1024);
      }
    });

    document.addEventListener("click", function (ev) {
      if (!menu.classList.contains("is-open")) return;
      if (!menu.contains(ev.target) && !trigger.contains(ev.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu();
        trigger.focus();
      }
    });
  }

  // -------------------------------------------------------------------------
  // 5. Supporting Pane Selection & Mobile Modal Sheet
  // -------------------------------------------------------------------------
  var lastTriggerEl = null;

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function renderSupportingPane(item) {
    var titleEl = document.getElementById("paneTitle");
    var badgeEl = document.getElementById("paneBadge");
    var scopeEl = document.getElementById("paneScope");
    var actionsEl = document.getElementById("paneActions");
    var linksEl = document.getElementById("paneLinks");
    var snippetLabelEl = document.getElementById("paneSnippetLabel");
    var snippetEl = document.getElementById("paneSnippet");
    var copyBtn = document.getElementById("paneCopyBtn");
    var guaranteeEl = document.getElementById("paneGuarantee");

    if (!titleEl || !item) return;

    titleEl.textContent = item.title;
    if (badgeEl) {
      badgeEl.className = "m3-shape-badge " + (item.badgeClass || "is-primary");
      var badgeText = badgeEl.querySelector(".js-badge-text");
      if (badgeText) badgeText.textContent = item.badge;
    }
    if (scopeEl) scopeEl.textContent = item.scope;

    if (actionsEl) {
      actionsEl.innerHTML = "";
      if (item.playground) {
        var pgLink = createEl("a", "m3-btn m3-btn-filled", item.playground.label);
        pgLink.href = item.playground.url;
        actionsEl.appendChild(pgLink);
      }
      if (item.links && item.links.length > 0) {
        var first = item.links[0];
        var primaryBtn = createEl("a", "m3-btn m3-btn-tonal", first.label);
        primaryBtn.href = first.url;
        if (first.url.indexOf("http") === 0) {
          primaryBtn.target = "_blank";
          primaryBtn.rel = "noopener";
        }
        actionsEl.appendChild(primaryBtn);
      }
    }

    if (linksEl) {
      linksEl.innerHTML = "";
      (item.links || []).slice(1).forEach(function (lnk) {
        var a = createEl("a", "m3-btn m3-btn-outlined", lnk.label);
        a.href = lnk.url;
        if (lnk.url.indexOf("http") === 0) {
          a.target = "_blank";
          a.rel = "noopener";
        }
        linksEl.appendChild(a);
      });
    }

    if (snippetLabelEl) snippetLabelEl.textContent = item.snippetLabel || "CLI / MCP command";
    if (snippetEl) snippetEl.textContent = item.snippet || "";
    if (copyBtn) copyBtn.textContent = "Copy";
    if (guaranteeEl) guaranteeEl.textContent = item.guarantee || "100% Deterministic · Zero Runtime LLM";
  }

  function openSupportingSheet() {
    var pane = document.getElementById("supportingPane");
    var scrim = document.getElementById("paneScrim");
    if (!pane || !scrim) return;
    pane.classList.add("is-open");
    scrim.classList.add("is-open");
    var closeBtn = document.getElementById("paneCloseBtn");
    if (closeBtn && window.innerWidth < 1024) {
      closeBtn.focus();
    }
  }

  function closeSupportingSheet() {
    var pane = document.getElementById("supportingPane");
    var scrim = document.getElementById("paneScrim");
    if (!pane || !scrim) return;
    pane.classList.remove("is-open");
    scrim.classList.remove("is-open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  function selectCatalogItem(itemId, shouldOpenSheet, triggerEl) {
    var item = CATALOG_ITEMS[itemId];
    if (!item) return;
    if (triggerEl) lastTriggerEl = triggerEl;

    document.querySelectorAll(".catalog-item[data-item-id]").forEach(function (card) {
      var active = card.getAttribute("data-item-id") === itemId;
      card.classList.toggle("is-selected", active);
      var btn = card.querySelector(".js-inspect-btn");
      if (btn) btn.setAttribute("aria-expanded", active ? "true" : "false");
    });

    renderSupportingPane(item);
    if (shouldOpenSheet || window.innerWidth < 1024) {
      openSupportingSheet();
    }
  }

  function initSupportingPane() {
    renderSupportingPane(CATALOG_ITEMS["eu-data-act"]);

    var closeBtn = document.getElementById("paneCloseBtn");
    var scrim = document.getElementById("paneScrim");
    if (closeBtn) closeBtn.addEventListener("click", closeSupportingSheet);
    if (scrim) scrim.addEventListener("click", closeSupportingSheet);

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        var pane = document.getElementById("supportingPane");
        if (pane && pane.classList.contains("is-open")) {
          closeSupportingSheet();
        }
      }
    });

    var copyBtn = document.getElementById("paneCopyBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var snippetEl = document.getElementById("paneSnippet");
        var text = snippetEl ? snippetEl.textContent : "";
        if (!text) return;
        function markCopied() {
          copyBtn.textContent = "Copied";
          window.setTimeout(function () {
            copyBtn.textContent = "Copy";
          }, 1800);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(markCopied).catch(function () {
            fallbackCopy(text);
            markCopied();
          });
        } else {
          fallbackCopy(text);
          markCopied();
        }
      });
    }

    document.querySelectorAll(".catalog-item[data-item-id]").forEach(function (card) {
      var itemId = card.getAttribute("data-item-id");
      card.addEventListener("click", function (ev) {
        if (ev.target.closest("a, summary, details, input, textarea, select")) {
          return;
        }
        var inspectBtn = ev.target.closest(".js-inspect-btn");
        selectCatalogItem(itemId, window.innerWidth < 1024, inspectBtn || card);
      });
    });
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_err) {
      // Ignore copy fallback failure
    }
    document.body.removeChild(ta);
  }

  // -------------------------------------------------------------------------
  // 6. Connected Filter Group + Instant Client-Side Search
  // -------------------------------------------------------------------------
  var activeCategory = "all";

  function applyCatalogFilter() {
    var searchInput = document.getElementById("catalogSearch");
    var clearBtn = document.getElementById("catalogSearchClear");
    var countEl = document.getElementById("catalogCount");
    var emptyEl = document.getElementById("catalogEmpty");

    var query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    if (clearBtn) {
      clearBtn.classList.toggle("hidden", query.length === 0);
    }

    var cards = document.querySelectorAll(".m3-feed-pane .catalog-item");
    var shown = 0;

    cards.forEach(function (card) {
      var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
      var catMatch = activeCategory === "all" || cats.indexOf(activeCategory) !== -1;
      var haystack = (card.getAttribute("data-search") || card.textContent || "").toLowerCase();
      var queryMatch = !query || haystack.indexOf(query) !== -1;
      var visible = catMatch && queryMatch;
      card.classList.toggle("hidden", !visible);
      if (visible) shown += 1;
    });

    document.querySelectorAll(".gp-feed-group").forEach(function (group) {
      var visibleInside = group.querySelectorAll(".catalog-item:not(.hidden)").length;
      group.classList.toggle("hidden", visibleInside === 0);
    });

    if (emptyEl) {
      emptyEl.classList.toggle("hidden", shown > 0);
    }

    var labelMap = {
      all: "All",
      "q1-2027": "Q1 2027 Cliffs",
      "security-devops": "Security & DevOps",
      "mcp-apis": "MCP & APIs",
      "game-creative": "Game & Creative"
    };

    if (countEl) {
      countEl.textContent = shown + " / " + cards.length + " shown (" + (labelMap[activeCategory] || activeCategory) + ")";
    }
  }

  function initCatalogControls() {
    var filterBtns = document.querySelectorAll(".m3-connected-btn[data-filter]");
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-filter") || "all";
        filterBtns.forEach(function (other) {
          var active = other === btn;
          other.setAttribute("aria-pressed", active ? "true" : "false");
          other.classList.toggle("is-active", active);
        });
        applyCatalogFilter();
      });
    });

    var searchInput = document.getElementById("catalogSearch");
    var clearBtn = document.getElementById("catalogSearchClear");
    if (searchInput) {
      searchInput.addEventListener("input", applyCatalogFilter);
    }
    if (clearBtn && searchInput) {
      clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        applyCatalogFilter();
        searchInput.focus();
      });
    }

    var resetBtn = document.getElementById("catalogResetBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        activeCategory = "all";
        filterBtns.forEach(function (b) {
          var active = b.getAttribute("data-filter") === "all";
          b.setAttribute("aria-pressed", active ? "true" : "false");
          b.classList.toggle("is-active", active);
        });
        if (searchInput) searchInput.value = "";
        applyCatalogFilter();
      });
    }

    applyCatalogFilter();
  }

  // -------------------------------------------------------------------------
  // 7. Inline 3-Row Deterministic Browser Validators
  // -------------------------------------------------------------------------
  var NEC_STATES = {
    DC: { name: "District of Columbia", nec: 600, k: 600, mode: "DIRECT_PORTAL", channel: "Direct MyTax.DC portal upload", note: "Sub-$2,000 CF/SF filing gap: DC requires direct filing starting at $600." },
    MS: { name: "Mississippi", nec: 600, k: 20000, mode: "DIRECT_PORTAL", channel: "Direct MS TAP portal upload", note: "Sub-$2,000 CF/SF filing gap (advisory): direct state reporting at $600." },
    MT: { name: "Montana", nec: 600, k: 20000, mode: "DIRECT_TAP_IRIS_XML", channel: "Direct MT TAP (IRIS XML format)", note: "Direct Montana TAP upload in IRIS XML format required starting at $600." },
    WI: { name: "Wisconsin", nec: 600, k: 20000, mode: "DIRECT_PORTAL", channel: "Direct WI My Tax Account", note: "Sub-$2,000 CF/SF filing gap: direct state reporting starting at $600." },
    OK: { name: "Oklahoma", nec: 750, k: 20000, mode: "DIRECT_PORTAL", channel: "Direct OkTAP portal upload", note: "Sub-$2,000 CF/SF filing gap: Oklahoma requires direct filing starting at $750." },
    NJ: { name: "New Jersey", nec: 1000, k: 1000, mode: "DIRECT_PORTAL", channel: "Direct NJ portal upload", note: "Sub-$2,000 CF/SF filing gap: New Jersey requires direct filing starting at $1,000." },
    MO: { name: "Missouri", nec: 1200, k: 1200, mode: "DIRECT_RSMO_143_591", channel: "Direct Missouri DOR filing", requiresFederal: true, note: "RSMo 143.591 & MO DOR require direct filing only when the same federal form is required and MO-source payments are at least $1,200 (due Mar 1, 2027)." },
    AL: { name: "Alabama", nec: 1500, k: 20000, mode: "DIRECT_PORTAL", channel: "Direct My Alabama Taxes upload", note: "Sub-$2,000 CF/SF filing gap: Alabama requires direct filing starting at $1,500." },
    MA: { name: "Massachusetts", nec: 2000, k: 600, mode: "TIR_26_4_HYBRID", channel: "MassTaxConnect direct upload", note: "1099-NEC aligned at $2,000 (TIR 26-4); Form 1099-K requires direct filing at $600." },
    VA: { name: "Virginia", nec: 2000, k: 600, mode: "HYBRID", channel: "Virginia Tax direct upload", note: "1099-NEC aligned at $2,000; Form 1099-K requires direct filing at $600." },
    MD: { name: "Maryland", nec: 2000, k: 2000, mode: "CFSF_OK", channel: "IRS CF/SF forwarding eligible", note: "Aligned with $2,000 federal threshold." },
    VT: { name: "Vermont", nec: 2000, k: 2000, mode: "IRIS_XML", channel: "myVTax (IRIS XML)", note: "Aligned with $2,000 threshold using IRIS XML." },
    CA: { name: "California", nec: 2000, k: 20000, mode: "CFSF_OK", channel: "IRS CF/SF forwarding eligible", note: "Aligned with $2,000 federal 1099-NEC threshold." },
    AR: { name: "Arkansas", nec: 2500, k: 20000, mode: "STATE_ABOVE_FED", channel: "Direct Arkansas ATAP (>= $2,500)", note: "Arkansas threshold ($2,500) is higher than the $2,000 federal threshold." },
    TX: { name: "Texas", nec: 0, k: 0, mode: "NO_STATE_FILING", channel: "None", note: "No state income tax or 1099 filing mandate." },
    FL: { name: "Florida", nec: 0, k: 0, mode: "NO_STATE_FILING", channel: "None", note: "No state income tax or 1099 filing mandate." }
  };

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtUsd(n) {
    return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function statusCell(pillClass, humanText, machineCode) {
    return (
      '<div class="status-cell"><span class="status-pill ' + pillClass + '">' + esc(humanText) + "</span>" +
      (machineCode ? '<code class="code-tag">' + esc(machineCode) + "</code>" : "") + "</div>"
    );
  }

  function runNec() {
    var inputEl = document.getElementById("necInput");
    var outEl = document.getElementById("necOut");
    if (!inputEl || !outEl) return;
    var lines = inputEl.value.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var capped = lines.length > 3;
    var rows = lines.slice(0, 3);
    var jsonOut = [];
    var html = '<div class="table-wrap"><table class="resp-table" aria-label="1099 state threshold results"><thead><tr>' +
      '<th scope="col">State</th><th scope="col">Form</th><th scope="col" class="num">Payment</th>' +
      '<th scope="col">Federal IRS IRIS</th><th scope="col">State Filing Verdict</th><th scope="col">Statutory Guidance</th>' +
      "</tr></thead><tbody>";

    rows.forEach(function (line) {
      var parts = line.split(",").map(function (x) { return x.trim().toUpperCase(); });
      var st = parts[0] || "??", form = parts[1] || "NEC", rawAmt = parts[2] || "", amt = parseFloat(rawAmt);
      if (!/^\d+(?:\.\d{1,2})?$/.test(rawAmt) || isNaN(amt) || !isFinite(amt)) {
        jsonOut.push({ state: st, form: "1099-" + form, error: "INVALID_AMOUNT", raw_amount: rawAmt });
        html += "<tr>" +
          '<td data-label="State"><strong>' + esc(st) + "</strong></td>" +
          '<td data-label="Form" class="nowrap">1099-' + esc(form) + "</td>" +
          '<td data-label="Payment" class="num">' + statusCell("status-crit", "Invalid Amount", "INVALID_AMOUNT") + "</td>" +
          '<td data-label="Federal IRS IRIS">—</td>' +
          '<td data-label="State Filing Verdict">' + statusCell("status-crit", "Input Parse Error", "PARSE_ERROR") + "</td>" +
          '<td data-label="Statutory Guidance">Enter a valid non-negative dollar amount (for example <code>1450</code> or <code>1450.00</code>).</td></tr>';
        return;
      }
      var rule = NEC_STATES[st];
      var fedThresh = form === "K" ? 20000 : 2000;
      var fedReq = amt >= fedThresh;
      var explicitDuty = "";
      if (rule && rule.requiresFederal) {
        var duty = parts[3] || "";
        if ((form !== "NEC" && form !== "K") || parts.length > 4 || ["", "YES", "NO"].indexOf(duty) === -1 || (form === "K" && !duty)) {
          jsonOut.push({ state: st, form: "1099-" + form, amount_usd: amt, error: "MO_FEDERAL_DUTY_FLAG_REQUIRED" });
          html += '<tr><td colspan="6"><strong>Missouri (' + esc(st) + ')</strong>: Provide a valid Missouri-source amount and, for Form 1099-K, add <code>YES</code> or <code>NO</code> in column 4 to indicate whether a federal 1099-K is required (e.g., <code>MO,K,1500,YES</code>).</td></tr>';
          return;
        }
        if (duty) {
          fedReq = duty === "YES";
          explicitDuty = duty;
        }
      }
      var fedHuman = fedReq ? "Required (>= $" + fedThresh.toLocaleString("en-US") + ")" :
        (explicitDuty === "NO" ? "Not Required (Col 4: NO)" : "Not Required (< $" + fedThresh.toLocaleString("en-US") + ")");
      var fedCode = fedReq ? "FED_IRIS_REQUIRED" : "NO_FED_DUTY_MODELED";

      if (!rule) {
        jsonOut.push({ state: st, form: "1099-" + form, amount_usd: amt, federal_iris_required: fedReq, federal_code: fedCode, verdict_code: "FULL_51_STATE_PACK_REQUIRED" });
        html += "<tr>" +
          '<td data-label="State"><strong>' + esc(st) + "</strong></td>" +
          '<td data-label="Form" class="nowrap">Form 1099-' + esc(form) + "</td>" +
          '<td data-label="Payment" class="num">' + fmtUsd(amt) + "</td>" +
          '<td data-label="Federal IRS IRIS">' + statusCell(fedReq ? "status-warn" : "status-neutral", fedHuman, fedCode) + "</td>" +
          '<td data-label="State Filing Verdict">' + statusCell("status-warn", "Included in 51-State Pack", "PACK_51_STATE") + "</td>" +
          '<td data-label="Statutory Guidance">This free preview models 16 flagship states; unlock all 51 jurisdictions in the $49 Polar suite.</td></tr>';
        return;
      }

      var stThresh = form === "K" ? rule.k : rule.nec;
      var stReq = stThresh > 0 && amt >= stThresh && (!rule.requiresFederal || fedReq);
      var verdictHuman = "No State Filing Required";
      var verdictCode = "NO_STATE_FILING";
      var pillCls = "status-ok";
      if (stReq && !fedReq) {
        verdictHuman = "Direct State Filing Required";
        verdictCode = "DEAD_ZONE:" + rule.mode;
        pillCls = "status-crit";
      } else if (stReq && fedReq) {
        verdictHuman = "Federal + State Filing Required";
        verdictCode = "STATE_AND_FED:" + rule.mode;
        pillCls = "status-warn";
      }

      jsonOut.push({
        state: st,
        state_name: rule.name,
        form: "1099-" + form,
        amount_usd: Number(amt.toFixed(2)),
        federal_iris_required: fedReq,
        federal_code: fedCode,
        state_filing_required: stReq,
        verdict: verdictHuman,
        verdict_code: verdictCode,
        filing_channel: rule.channel,
        statutory_note: rule.note
      });

      html += "<tr>" +
        '<td data-label="State" class="nowrap"><strong>' + esc(rule.name) + '</strong> <code class="code-tag">' + esc(st) + "</code></td>" +
        '<td data-label="Form" class="nowrap">Form 1099-' + esc(form) + "</td>" +
        '<td data-label="Payment" class="num">' + fmtUsd(amt) + "</td>" +
        '<td data-label="Federal IRS IRIS">' + statusCell(fedReq ? "status-warn" : "status-neutral", fedHuman, fedCode) + "</td>" +
        '<td data-label="State Filing Verdict">' + statusCell(pillCls, verdictHuman, verdictCode) + "</td>" +
        '<td data-label="Statutory Guidance">' + esc(rule.note) + "</td></tr>";
    });
    html += "</tbody></table></div>";
    if (capped) {
      html += '<p class="muted" style="margin-top:10px;color:var(--warn);">Free browser check evaluates the first 3 rows. Use the $49 51-State Suite for unlimited CSV batches and SARIF 2.1.0 output.</p>';
    }
    html += "<details><summary>Machine-readable JSON output (" + jsonOut.length + " row" + (jsonOut.length === 1 ? "" : "s") + ")</summary><pre>" + esc(JSON.stringify(jsonOut, null, 2)) + "</pre></details>";
    outEl.innerHTML = html;
  }

  function runDa() {
    var inputEl = document.getElementById("daInput");
    var outEl = document.getElementById("daOut");
    if (!inputEl || !outEl) return;
    var lines = inputEl.value.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var capped = lines.length > 3;
    var rows = lines.slice(0, 3);
    var jsonOut = [];
    var typeNames = { CRYPTO: "Digital Asset", STABLECOIN: "Qualifying Stablecoin", PDAP: "Specified PDAP", NFT: "Specified NFT" };
    var html = '<div class="table-wrap"><table class="resp-table" aria-label="Form 1099-DA disposition results"><thead><tr>' +
      '<th scope="col">Asset Class</th><th scope="col">Symbol</th><th scope="col">Holding Bucket</th>' +
      '<th scope="col" class="num">Net Proceeds</th><th scope="col">DTIF Token ID</th><th scope="col">1099-DA Reporting Verdict</th>' +
      "</tr></thead><tbody>";

    rows.forEach(function (line) {
      var p = line.split(",").map(function (x) { return x.trim(); });
      var t = (p[0] || "CRYPTO").toUpperCase(), sym = (p[1] || "ASSET").toUpperCase();
      var acq = p[2] || "2026-01-01", sale = p[3] || "2026-06-01";
      var proc = parseFloat(p[4] || "0"), fees = parseFloat(p[5] || "0"), dti = (p[7] || "999999999").toUpperCase();
      if (isNaN(proc) || isNaN(fees) || !isFinite(proc) || !isFinite(fees) || proc < 0 || fees < 0) {
        jsonOut.push({ asset_type: t, symbol: sym, error: "INVALID_PROCEEDS_OR_FEES" });
        html += "<tr>" +
          '<td data-label="Asset Class">' + esc(t) + '</td><td data-label="Symbol">' + esc(sym) + '</td><td data-label="Holding Bucket">—</td>' +
          '<td data-label="Net Proceeds" class="num">' + statusCell("status-crit", "Invalid Amount", "INVALID_AMOUNT") + "</td>" +
          '<td data-label="DTIF Token ID"><code>' + esc(dti) + "</code></td>" +
          '<td data-label="1099-DA Reporting Verdict">Enter valid non-negative proceeds and transaction fees.</td></tr>';
        return;
      }
      var net = Math.max(0, proc - fees);
      var covered = acq >= "2026-01-01";
      var days = Math.round((new Date(sale) - new Date(acq)) / 86400000);
      var bucketHuman = !covered ? "Noncovered (Pre-2026, Box 9)" : (days > 365 ? "Covered Long-Term (> 1 yr)" : "Covered Short-Term (<= 1 yr)");
      var bucketCode = !covered ? "NONCOVERED_BOX9" : (days > 365 ? "COVERED_LT" : "COVERED_ST");
      var dtiOk = /^[A-Z0-9]{9}$/.test(dti);
      var dtiHuman = dti === "999999999" ? "Unregistered Fallback" : (dtiOk ? "Valid DTIF ID" : "Invalid Format");
      var verdictHuman = "Reportable (Mandatory Basis)";
      var verdictCode = "REPORTABLE_COVERED_BASIS";
      var pillCls = "status-warn";

      if (!covered && t === "CRYPTO") {
        verdictHuman = "Reportable (Gross Proceeds Only)";
        verdictCode = "REPORTABLE_NONCOVERED_BOX9";
        pillCls = "status-ok";
      }
      if (t === "STABLECOIN") {
        if (net <= 10000) {
          verdictHuman = "Exempt (<= $10,000 De Minimis)";
          verdictCode = "EXEMPT_STABLECOIN_LE_10K";
          pillCls = "status-ok";
        } else {
          verdictHuman = "Report 1 Aggregated 1099-DA (> $10k)";
          verdictCode = "REPORT_AGGREGATED_STABLECOIN_GT_10K";
          pillCls = "status-crit";
        }
      } else if (t === "PDAP") {
        if (proc <= 600) {
          verdictHuman = "Exempt (<= $600 PDAP Threshold)";
          verdictCode = "EXEMPT_PDAP_LE_600";
          pillCls = "status-ok";
        } else {
          verdictHuman = "100% Reportable (All-or-Nothing > $600)";
          verdictCode = "REPORT_ALL_PDAP_GT_600";
          pillCls = "status-crit";
        }
      } else if (t === "NFT") {
        if (net <= 600) {
          verdictHuman = "Exempt (<= $600 Specified NFT)";
          verdictCode = "EXEMPT_NFT_LE_600";
          pillCls = "status-ok";
        } else {
          verdictHuman = "Reportable Specified NFT (> $600)";
          verdictCode = "REPORT_SPECIFIED_NFT_GT_600";
          pillCls = "status-crit";
        }
      }

      jsonOut.push({
        asset_type: t,
        symbol: sym,
        bucket: bucketCode,
        net_proceeds_usd: Number(net.toFixed(2)),
        dtif_dti: dti,
        dtif_valid: dtiOk,
        verdict: verdictHuman,
        verdict_code: verdictCode
      });

      html += "<tr>" +
        '<td data-label="Asset Class"><strong>' + esc(typeNames[t] || t) + '</strong> <code class="code-tag">' + esc(t) + "</code></td>" +
        '<td data-label="Symbol" class="nowrap"><code>' + esc(sym) + "</code></td>" +
        '<td data-label="Holding Bucket">' + esc(bucketHuman) + "</td>" +
        '<td data-label="Net Proceeds" class="num">' + fmtUsd(net) + "</td>" +
        '<td data-label="DTIF Token ID"><code>' + esc(dti) + '</code> <span class="muted">(' + esc(dtiHuman) + ")</span></td>" +
        '<td data-label="1099-DA Reporting Verdict">' + statusCell(pillCls, verdictHuman, verdictCode) + "</td></tr>";
    });
    html += "</tbody></table></div>";
    if (capped) {
      html += '<p class="muted" style="margin-top:10px;color:var(--warn);">Free browser check evaluates the first 3 rows. Unlock FIFO/HIFO/Specific-ID lot splitting and 40 test vectors in the $59 Polar suite.</p>';
    }
    html += "<details><summary>Machine-readable JSON output (" + jsonOut.length + " disposition" + (jsonOut.length === 1 ? "" : "s") + ")</summary><pre>" + esc(JSON.stringify(jsonOut, null, 2)) + "</pre></details>";
    outEl.innerHTML = html;
  }

  function runShop() {
    var inputEl = document.getElementById("shopInput");
    var outEl = document.getElementById("shopOut");
    if (!inputEl || !outEl) return;
    var lines = inputEl.value.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var capped = lines.length > 3;
    var rows = lines.slice(0, 3);
    var jsonOut = [];
    var RULES = [
      { id: "SHP-SCRIPTTAG-2027", re: /ScriptTag|asyncLoad|checkout\.liquid|Shopify\.Checkout\.OrderStatus|additional_scripts/i, sev: "CRITICAL", humanSev: "Action Required", cliff: "Mar 1, 2027 (Shopify Sunset)", fix: "Migrate to Shopify Web Pixels or Checkout UI Extensions." },
      { id: "SHP-APP-EMBED-2027", re: /klaviyo|yotpo|judge\.me|recharge|loox|privy|gorgias|hotjar|clarity|smile\.io|omnisend|attentive|okendo|stamped/i, sev: "HIGH", humanSev: "Review App Embed", cliff: "Mar 1, 2027 (Third-Party ScriptTag)", fix: "Confirm App Embed Block or Web Pixel upgrade in Shopify Admin." },
      { id: "MOR-LS-SHUTDOWN-2027", re: /lemonsqueezy\.com|@lemonsqueezy\/lemonsqueezy\.js|X-Signature/i, sev: "CRITICAL", humanSev: "Action Required", cliff: "Mar 31, 2027 (Lemon Squeezy Shutdown)", fix: "Migrate checkout, X-Signature webhooks, and license keys to Polar.sh or Stripe." }
    ];
    var html = '<div class="table-wrap"><table class="resp-table" aria-label="March 2027 code scan results"><thead><tr>' +
      '<th scope="col">Line</th><th scope="col">Severity</th><th scope="col">Sunset Deadline</th><th scope="col">Recommended Migration</th>' +
      "</tr></thead><tbody>";

    rows.forEach(function (line, idx) {
      var matched = null;
      for (var i = 0; i < RULES.length; i++) {
        if (RULES[i].re.test(line)) { matched = RULES[i]; break; }
      }
      if (matched) {
        var cls = matched.sev === "CRITICAL" ? "status-crit" : "status-warn";
        jsonOut.push({ line: idx + 1, severity: matched.sev, rule_id: matched.id, deadline: matched.cliff, remediation: matched.fix });
        html += "<tr>" +
          '<td data-label="Line" class="nowrap"><code>Line ' + (idx + 1) + "</code></td>" +
          '<td data-label="Severity">' + statusCell(cls, matched.humanSev, matched.id) + "</td>" +
          '<td data-label="Sunset Deadline">' + esc(matched.cliff) + "</td>" +
          '<td data-label="Recommended Migration">' + esc(matched.fix) + "</td></tr>";
      } else {
        jsonOut.push({ line: idx + 1, severity: "PASS", rule_id: "CLEAN", deadline: null, remediation: "No March 2027 sunset pattern detected." });
        html += "<tr>" +
          '<td data-label="Line" class="nowrap"><code>Line ' + (idx + 1) + "</code></td>" +
          '<td data-label="Severity">' + statusCell("status-ok", "Compliant", "PASS") + "</td>" +
          '<td data-label="Sunset Deadline">None detected</td>' +
          '<td data-label="Recommended Migration">No March 2027 breaking pattern found in this snippet.</td></tr>';
      }
    });
    html += "</tbody></table></div>";
    if (capped) {
      html += '<p class="muted" style="margin-top:10px;color:var(--warn);">Free browser check evaluates the first 3 lines. Install ShopGuard VS Code or the SARIF GitHub Action for full-repository scans.</p>';
    }
    html += "<details><summary>Machine-readable JSON output (" + jsonOut.length + " snippet" + (jsonOut.length === 1 ? "" : "s") + ")</summary><pre>" + esc(JSON.stringify(jsonOut, null, 2)) + "</pre></details>";
    outEl.innerHTML = html;
  }

  function switchTab(id) {
    ["t1099nec", "t1099da", "tshopify"].forEach(function (k) {
      var panel = document.getElementById(k);
      if (panel) panel.classList.toggle("hidden", k !== id);
    });
    document.querySelectorAll(".js-validator-tab").forEach(function (tab) {
      var active = tab.getAttribute("data-tab") === id;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", active ? "true" : "false");
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function initValidators() {
    document.querySelectorAll(".js-validator-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        switchTab(tab.getAttribute("data-tab"));
      });
    });

    var btnRunNec = document.getElementById("btnRunNec");
    var btnSampleNec = document.getElementById("btnSampleNec");
    var btnRunDa = document.getElementById("btnRunDa");
    var btnSampleDa = document.getElementById("btnSampleDa");
    var btnRunShop = document.getElementById("btnRunShop");
    var btnSampleShop = document.getElementById("btnSampleShop");

    if (btnRunNec) btnRunNec.addEventListener("click", runNec);
    if (btnSampleNec) {
      btnSampleNec.addEventListener("click", function () {
        var el = document.getElementById("necInput");
        if (el) el.value = "MT,NEC,650\nAR,NEC,2100\nMO,NEC,1250";
        runNec();
      });
    }
    if (btnRunDa) btnRunDa.addEventListener("click", runDa);
    if (btnSampleDa) {
      btnSampleDa.addEventListener("click", function () {
        var el = document.getElementById("daInput");
        if (el) el.value = "CRYPTO,ETH,2026-01-10,2026-09-05,4200,25,3100,XJ95K1M2P\nSTABLECOIN,USDC,2026-01-05,2026-05-01,10500,50,10500,4H95J0R2X\nPDAP,SOL,2026-04-01,2026-04-02,600.01,0,590,999999999";
        runDa();
      });
    }
    if (btnRunShop) btnRunShop.addEventListener("click", runShop);
    if (btnSampleShop) {
      btnSampleShop.addEventListener("click", function () {
        var el = document.getElementById("shopInput");
        if (el) el.value = "asyncLoad('/assets/yotpo.js');\n{% include 'checkout.liquid' %}\nverifyWebhook('X-Signature')";
        runShop();
      });
    }

    runNec();
    if (window.location.hash === "#tshopify") {
      switchTab("tshopify");
      runShop();
    } else if (window.location.hash === "#t1099da") {
      switchTab("t1099da");
      runDa();
    }
  }

  // -------------------------------------------------------------------------
  // 8. Boot
  // -------------------------------------------------------------------------
  function boot() {
    document.documentElement.setAttribute("data-payment-rail-mode", PAYMENT_RAIL_MODE);

    document.querySelectorAll(".js-theme-toggle").forEach(function (btn) {
      btn.addEventListener("click", toggleTheme);
    });
    syncThemeButtons();

    initNavigation();
    initHeroSplitButton();
    initSupportingPane();
    initCatalogControls();
    initValidators();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
