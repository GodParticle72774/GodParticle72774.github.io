(function () {
  "use strict";
  var FIXTURES = {
    s1: "CRYPTO,BTC,2025-11-10,2026-06-15,18500,50,12000,4H95J0R2X\nSTABLECOIN,USDC,2026-02-01,2026-08-20,10150,100,10150,999999999\nPDAP,ETH,2026-03-01,2026-09-01,605,0,550,XJ95K1M2P",
    s2: "STABLECOIN,USDC,2026-01-10,2026-09-10,9800,20,9800,4H95J0R2X\nPDAP,SOL,2026-02-01,2026-05-01,600,0,520,XJ95K1M2P\nNFT,ETH,2026-04-01,2026-07-01,550,10,400,999999999",
    s3: "PDAP,SOL,2026-04-01,2026-04-02,600.01,0,590,999999999\nCRYPTO,ETH,2025-05-01,2026-08-01,4200,25,3100,XJ95K1M2P\nSTABLECOIN,USDC,2026-01-05,2026-05-01,10500,50,10500,4H95J0R2X"
  };
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function run(key) {
    var raw = FIXTURES[key];
    var preview = document.getElementById("daSample");
    var out = document.getElementById("daOut");
    if (!preview || !out) return;
    preview.textContent = raw;
    var h = '<div class="table-wrap"><table class="resp-table"><thead><tr><th scope="col">Asset Class</th><th scope="col">Symbol</th><th scope="col">Holding Bucket</th><th scope="col" class="num">Net Proceeds</th><th scope="col">DTIF DTI</th><th scope="col">1099-DA Verdict</th></tr></thead><tbody>';
    raw.split("\n").forEach(function (line) {
      var p = line.split(",");
      var t = p[0], sym = p[1], acq = p[2], sale = p[3], proc = parseFloat(p[4]), fees = parseFloat(p[5]), dti = p[7];
      var net = Math.max(0, proc - fees);
      var covered = acq >= "2026-01-01";
      var days = Math.round((new Date(sale) - new Date(acq)) / 86400000);
      var bucket = !covered ? "Noncovered (Box 9)" : (days > 365 ? "Covered Long-Term" : "Covered Short-Term");
      var pill = "status-warn", verdict = "Reportable (Mandatory Basis)";
      if (!covered && t === "CRYPTO") { pill = "status-ok"; verdict = "Reportable (Gross Proceeds Only)"; }
      else if (t === "STABLECOIN") {
        if (net <= 10000) { pill = "status-ok"; verdict = "Exempt (<= $10,000)"; }
        else { pill = "status-crit"; verdict = "Report 1 Aggregated 1099-DA (> $10k)"; }
      } else if (t === "PDAP") {
        if (proc <= 600) { pill = "status-ok"; verdict = "Exempt (<= $600 PDAP)"; }
        else { pill = "status-crit"; verdict = "100% Reportable (Cliff > $600)"; }
      } else if (t === "NFT") {
        if (net <= 600) { pill = "status-ok"; verdict = "Exempt (<= $600 NFT)"; }
        else { pill = "status-crit"; verdict = "Reportable (> $600)"; }
      }
      h += "<tr><td data-label=\"Asset Class\"><strong>" + esc(t) + "</strong></td>" +
        "<td data-label=\"Symbol\"><code>" + esc(sym) + "</code></td>" +
        "<td data-label=\"Holding Bucket\">" + esc(bucket) + "</td>" +
        "<td data-label=\"Net Proceeds\" class=\"num\">$" + net.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "</td>" +
        "<td data-label=\"DTIF DTI\"><code>" + esc(dti) + "</code></td>" +
        "<td data-label=\"1099-DA Verdict\"><span class=\"status-pill " + pill + "\">" + esc(verdict) + "</span></td></tr>";
    });
    out.innerHTML = h + "</tbody></table></div>";
  }
  document.getElementById("daS1").onclick = function () { run("s1"); };
  document.getElementById("daS2").onclick = function () { run("s2"); };
  document.getElementById("daS3").onclick = function () { run("s3"); };
  run("s1");
})();
