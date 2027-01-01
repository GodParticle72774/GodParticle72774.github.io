(function () {
  "use strict";
  var STATES = {
    MT: { name: "Montana", nec: 600, k: 20000, mode: "DIRECT_TAP_IRIS_XML", note: "Direct MT TAP upload in IRIS XML format required starting at $600." },
    OK: { name: "Oklahoma", nec: 750, k: 20000, mode: "DIRECT_PORTAL", note: "Sub-$2,000 CF/SF filing gap: Oklahoma requires direct filing starting at $750." },
    MA: { name: "Massachusetts", nec: 2000, k: 600, mode: "TIR_26_4_HYBRID", note: "1099-NEC aligned at $2,000 (TIR 26-4); Form 1099-K requires direct filing at $600." },
    MO: { name: "Missouri", nec: 1200, k: 1200, mode: "DIRECT_RSMO_143_591", fed: true, note: "RSMo 143.591 requires direct filing only when a matching federal return is required and MO-source >= $1,200." },
    AR: { name: "Arkansas", nec: 2500, k: 20000, mode: "STATE_ABOVE_FED", note: "Arkansas threshold ($2,500) is higher than the $2,000 federal threshold." },
    CA: { name: "California", nec: 2000, k: 20000, mode: "CFSF_OK", note: "Aligned with $2,000 federal 1099-NEC threshold (CF/SF eligible)." },
    TX: { name: "Texas", nec: 0, k: 0, mode: "NO_STATE_FILING", note: "No state income tax or 1099 filing mandate." }
  };
  var FIXTURES = {
    s1: "MT,NEC,650\nOK,NEC,850\nMA,K,750",
    s2: "CA,NEC,2200\nTX,NEC,3500\nCA,NEC,1500",
    s3: "MO,NEC,1450,NO\nAR,NEC,2100\nMO,NEC,2200,YES"
  };
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function run(key) {
    var raw = FIXTURES[key];
    var preview = document.getElementById("necSample");
    var out = document.getElementById("necOut");
    if (!preview || !out) return;
    preview.textContent = raw;
    var rows = raw.split("\n");
    var h = '<div class="table-wrap"><table class="resp-table"><thead><tr><th scope="col">State</th><th scope="col">Form</th><th scope="col" class="num">Payment</th><th scope="col">Federal IRS IRIS</th><th scope="col">State Verdict</th><th scope="col">Statutory Guidance</th></tr></thead><tbody>';
    rows.forEach(function (line) {
      var p = line.split(",");
      var st = p[0], form = p[1], amt = parseFloat(p[2]), duty = p[3] || "";
      var rule = STATES[st];
      var fedThresh = form === "K" ? 20000 : 2000;
      var fedReq = duty ? duty === "YES" : amt >= fedThresh;
      var stThresh = form === "K" ? rule.k : rule.nec;
      var stReq = stThresh > 0 && amt >= stThresh && (!rule.fed || fedReq);
      var pill = "status-ok", verdict = "No State Filing Required";
      if (stReq && !fedReq) { pill = "status-crit"; verdict = "Direct State Gap (" + rule.mode + ")"; }
      else if (stReq && fedReq) { pill = "status-warn"; verdict = "Federal + State Required"; }
      h += "<tr><td data-label=\"State\"><strong>" + esc(rule.name) + "</strong> <code>" + esc(st) + "</code></td>" +
        "<td data-label=\"Form\">1099-" + esc(form) + "</td>" +
        "<td data-label=\"Payment\" class=\"num\">$" + amt.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + "</td>" +
        "<td data-label=\"Federal IRS IRIS\">" + (fedReq ? "Required" : "Not Required") + "</td>" +
        "<td data-label=\"State Verdict\"><span class=\"status-pill " + pill + "\">" + esc(verdict) + "</span></td>" +
        "<td data-label=\"Statutory Guidance\">" + esc(rule.note) + "</td></tr>";
    });
    out.innerHTML = h + "</tbody></table></div>";
  }
  document.getElementById("necS1").onclick = function () { run("s1"); };
  document.getElementById("necS2").onclick = function () { run("s2"); };
  document.getElementById("necS3").onclick = function () { run("s3"); };
  run("s1");
})();
