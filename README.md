# GodParticle · Browser playgrounds and developer tools

Check a sample in your browser or connect a local validator to an MCP client. The [browser playgrounds](https://godparticle72774.github.io/) run with `connect-src 'none'` and keep inputs in the tab. Try [certificate checks](https://godparticle72774.github.io/playgrounds/cert-airlock-100/), [invoice XML](https://godparticle72774.github.io/playgrounds/einvoice/) or [1099 records](https://godparticle72774.github.io/playgrounds/ec01/).

## Local validators

| Task | PyPI release | Official MCP Registry |
| --- | --- | --- |
| Check certificates and export fleet findings | [cert-airlock-100 1.0.0](https://pypi.org/project/cert-airlock-100/1.0.0/) | [Registry definition](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.GodParticle72774%2Fcert-airlock-100/versions/1.0.0) |
| Validate invoice XML and reconcile totals | [gp-einvoice-mcp 1.0.0](https://pypi.org/project/gp-einvoice-mcp/1.0.0/) | [Registry definition](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.GodParticle72774%2Fgp-einvoice-mcp/versions/1.0.0) |
| Check 1099 records and IRIS exports | [ec01-1099-mcp 1.2.0](https://pypi.org/project/ec01-1099-mcp/1.2.0/) | [Registry definition](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.GodParticle72774%2Fec01-1099-mcp/versions/1.2.0) |
| Check wage records and reconcile W-2 batches | [w2-obbba-mcp 1.0.1](https://pypi.org/project/w2-obbba-mcp/1.0.1/) | [Registry definition](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.GodParticle72774%2Fw2-obbba-mcp/versions/1.0.1) |

The four servers above, the [shared runtime 1.0.1](https://pypi.org/project/gp-agent-chassis/1.0.1/) (`gp-agent-chassis`) and [w2-obbba-2026 1.0.1](https://pypi.org/project/w2-obbba-2026/1.0.1/) ship with PEP 740 provenance from GitHub Actions via OIDC. The standalone [irs-1099-2026 1.0.0](https://pypi.org/project/irs-1099-2026/1.0.0/) package provides 1099 rules.

## Hosted services and discovery

- [m2m-x402-oracles 2.0.0](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.GodParticle72774%2Fm2m-x402-oracles/versions/2.0.0) is the fifth Official MCP Registry entry. This [Cloudflare Worker](https://m2m-x402-oracles.godparticle.workers.dev/.well-known/mcp.json) processes remote requests, signs receipts with Ed25519 and publishes five discovery routes under `/.well-known/`.
- [Nine Apify Actors](https://apify.com/godparticle) expose Standby MCP endpoints. See the [machine-readable catalog](https://godparticle72774.github.io/.well-known/mcp-catalog.json) and [llms.txt](https://godparticle72774.github.io/llms.txt).
- [compliance-agent-skills](https://github.com/GodParticle72774/compliance-agent-skills) provides MIT-licensed skills for skills.sh and a Gemini CLI extension with `gemini-extension.json`.

## Editors, CI and desktop tools

- **ShopGuard 1.2.0** checks Shopify integrations in [VS Code](https://marketplace.visualstudio.com/items?itemName=GodParticle.shopguard-vscode), [Open VSX](https://open-vsx.org/extension/GodParticle/shopguard-vscode) and the [npm CLI](https://registry.npmjs.org/shopguard-cli/1.2.0).
- Three GitHub Marketplace Actions cover [ShopGuard](https://github.com/GodParticle72774/shopguard-ci-action), [Policy Shield](https://github.com/GodParticle72774/policy-shield-action) and [1099 IRIS](https://github.com/GodParticle72774/irs-iris-1099-ci-action).
- [DockPack LocalVault 0.1.1.0](https://apps.microsoft.com/detail/9NQ0N96R7HM1) runs offline checks on Windows.
- [Camera QA](https://godparticle72774.itch.io/godparticle-camera-qa-occlusion-pro-godot-43-48) and [Touch Gesture Recorder](https://godparticle72774.itch.io/godparticle-godot-touch-gesture-recorder-pro) help Godot developers test scenes and input.

## Site maintenance

Keep the three playgrounds and the root validators isolated from analytics. Only the static [1099-NEC](1099-nec/) and [1099-DA](1099-da/) introductions load `analytics.js`. Check the browser network log with synthetic input after changing a validator.
