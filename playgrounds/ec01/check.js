const matrix = {"DC": {"n": 600, "f": null, "skip": false, "direct": true}, "MS": {"n": 600, "f": null, "skip": false, "direct": false}, "MT": {"n": 600, "f": null, "skip": false, "direct": true}, "WI": {"n": 600, "f": null, "skip": false, "direct": false}, "OK": {"n": 750, "f": null, "skip": false, "direct": true}, "NJ": {"n": 1000, "f": null, "skip": false, "direct": false}, "MO": {"n": 1200, "f": true, "skip": false, "direct": true}, "AL": {"n": 1500, "f": null, "skip": false, "direct": false}, "AR": {"n": 2500, "f": null, "skip": false, "direct": true}, "IA": {"n": 2000, "f": null, "skip": false, "direct": true}, "KY": {"n": 2000, "f": null, "skip": false, "direct": true}, "OR": {"n": 2000, "f": null, "skip": false, "direct": true}, "VT": {"n": 2000, "f": null, "skip": false, "direct": true}, "PA": {"n": 2000, "f": null, "skip": false, "direct": true}, "MA": {"n": 2000, "f": null, "skip": false, "direct": true}, "MI": {"n": 2000, "f": null, "skip": false, "direct": true}, "DE": {"n": 2000, "f": null, "skip": false, "direct": true}, "KS": {"n": 2000, "f": null, "skip": false, "direct": true}, "RI": {"n": 2000, "f": null, "skip": false, "direct": true}, "CT": {"n": 2000, "f": null, "skip": false, "direct": true}, "ME": {"n": 2000, "f": null, "skip": false, "direct": true}, "CA": {"n": 2000, "f": null, "skip": false, "direct": false}, "HI": {"n": 2000, "f": null, "skip": false, "direct": false}, "ID": {"n": 2000, "f": null, "skip": false, "direct": false}, "LA": {"n": 2000, "f": null, "skip": false, "direct": false}, "NC": {"n": 2000, "f": null, "skip": false, "direct": false}, "ND": {"n": 2000, "f": null, "skip": false, "direct": false}, "NE": {"n": 2000, "f": null, "skip": false, "direct": false}, "SC": {"n": 2000, "f": null, "skip": false, "direct": false}, "IL": {"n": null, "f": null, "skip": false, "direct": true}, "NY": {"n": null, "f": null, "skip": false, "direct": true}, "UT": {"n": null, "f": null, "skip": false, "direct": true}, "VA": {"n": null, "f": null, "skip": false, "direct": true}, "WV": {"n": null, "f": null, "skip": false, "direct": true}, "AZ": {"n": null, "f": null, "skip": false, "direct": true}, "CO": {"n": null, "f": null, "skip": false, "direct": true}, "GA": {"n": null, "f": null, "skip": false, "direct": true}, "IN": {"n": null, "f": null, "skip": false, "direct": true}, "MD": {"n": null, "f": null, "skip": false, "direct": true}, "MN": {"n": null, "f": null, "skip": false, "direct": true}, "NM": {"n": null, "f": null, "skip": false, "direct": true}, "OH": {"n": null, "f": null, "skip": false, "direct": true}, "AK": {"n": null, "f": null, "skip": true, "direct": true}, "FL": {"n": null, "f": null, "skip": true, "direct": true}, "NV": {"n": null, "f": null, "skip": true, "direct": true}, "NH": {"n": null, "f": null, "skip": true, "direct": true}, "SD": {"n": null, "f": null, "skip": true, "direct": true}, "TN": {"n": null, "f": null, "skip": true, "direct": true}, "TX": {"n": null, "f": null, "skip": true, "direct": true}, "WA": {"n": null, "f": null, "skip": true, "direct": true}, "WY": {"n": null, "f": null, "skip": true, "direct": true}};

const FIXTURES = {
  s1: 'MO,1250\nOK,850\nDC,650',
  s2: 'CA,2100\nTX,2500\nNC,2000',
  s3: 'AR,2100\nAR,2600\nMO,2200'
};

function check(text) {
  const lines = text.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  return lines.map(line => {
    const [code, value] = line.toUpperCase().split(',').map(s => s.trim());
    const r = matrix[code];
    const amount = Number(value);
    const federal = amount >= 2000;
    const state = !r.skip && r.n != null && amount >= r.n && (!r.f || federal);
    return { code, amount, federal, state, direct: state && (!federal || r.direct) };
  });
}

const el = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function render(key) {
  const raw = FIXTURES[key];
  el('sampleView').textContent = raw;
  const rows = check(raw);
  el('result').textContent = JSON.stringify(rows.map(({ code, federal, state, direct }) => ({ code, federal, state, direct })), null, 2);
  let h = '<div class="table-wrap"><table class="resp-table"><thead><tr><th scope="col">State</th><th scope="col">Amount</th><th scope="col">Federal IRS IRIS</th><th scope="col">State Filing</th><th scope="col">Direct State Upload</th></tr></thead><tbody>';
  rows.forEach(r => {
    const stCls = r.direct && !r.federal ? 'bad' : (r.state ? 'warn' : 'ok');
    const stLabel = r.state ? 'Required' : 'Not Required';
    const dirLabel = r.direct ? (r.federal ? 'Yes (Direct Portal)' : 'Yes (Sub-$2k Gap)') : (r.state ? 'CF/SF Eligible' : 'None');
    h += '<tr><td data-label="State"><strong>' + esc(r.code) + '</strong></td><td data-label="Amount">$' + r.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '</td><td data-label="Federal IRS IRIS">' + (r.federal ? 'Required (>= $2,000)' : 'Not Required (< $2,000)') + '</td><td data-label="State Filing" class="' + stCls + '">' + stLabel + '</td><td data-label="Direct State Upload" class="' + stCls + '">' + dirLabel + '</td></tr>';
  });
  el('humanOut').innerHTML = h + '</tbody></table></div>';
}

el('s1').onclick = () => render('s1');
el('s2').onclick = () => render('s2');
el('s3').onclick = () => render('s3');
render('s1');
