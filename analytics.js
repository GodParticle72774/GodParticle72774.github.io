// Public Cloudflare Web Analytics site token. Empty keeps all network requests disabled.
const siteToken = "";
if (/^[a-f0-9]{32}$/i.test(siteToken) && location.protocol === "https:") {
  const beacon = document.createElement("script");
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.defer = true;
  beacon.dataset.cfBeacon = JSON.stringify({ token: siteToken, spa: false });
  document.head.appendChild(beacon);
}
