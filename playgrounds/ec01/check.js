const matrix = {"DC": {"n": 600, "f": null, "skip": false, "direct": true}, "MS": {"n": 600, "f": null, "skip": false, "direct": false}, "MT": {"n": 600, "f": null, "skip": false, "direct": true}, "WI": {"n": 600, "f": null, "skip": false, "direct": false}, "OK": {"n": 750, "f": null, "skip": false, "direct": true}, "NJ": {"n": 1000, "f": null, "skip": false, "direct": false}, "MO": {"n": 1200, "f": true, "skip": false, "direct": true}, "AL": {"n": 1500, "f": null, "skip": false, "direct": false}, "AR": {"n": 2500, "f": null, "skip": false, "direct": true}, "IA": {"n": 2000, "f": null, "skip": false, "direct": true}, "KY": {"n": 2000, "f": null, "skip": false, "direct": true}, "OR": {"n": 2000, "f": null, "skip": false, "direct": true}, "VT": {"n": 2000, "f": null, "skip": false, "direct": true}, "PA": {"n": 2000, "f": null, "skip": false, "direct": true}, "MA": {"n": 2000, "f": null, "skip": false, "direct": true}, "MI": {"n": 2000, "f": null, "skip": false, "direct": true}, "DE": {"n": 2000, "f": null, "skip": false, "direct": true}, "KS": {"n": 2000, "f": null, "skip": false, "direct": true}, "RI": {"n": 2000, "f": null, "skip": false, "direct": true}, "CT": {"n": 2000, "f": null, "skip": false, "direct": true}, "ME": {"n": 2000, "f": null, "skip": false, "direct": true}, "CA": {"n": 2000, "f": null, "skip": false, "direct": false}, "HI": {"n": 2000, "f": null, "skip": false, "direct": false}, "ID": {"n": 2000, "f": null, "skip": false, "direct": false}, "LA": {"n": 2000, "f": null, "skip": false, "direct": false}, "NC": {"n": 2000, "f": null, "skip": false, "direct": false}, "ND": {"n": 2000, "f": null, "skip": false, "direct": false}, "NE": {"n": 2000, "f": null, "skip": false, "direct": false}, "SC": {"n": 2000, "f": null, "skip": false, "direct": false}, "IL": {"n": null, "f": null, "skip": false, "direct": true}, "NY": {"n": null, "f": null, "skip": false, "direct": true}, "UT": {"n": null, "f": null, "skip": false, "direct": true}, "VA": {"n": null, "f": null, "skip": false, "direct": true}, "WV": {"n": null, "f": null, "skip": false, "direct": true}, "AZ": {"n": null, "f": null, "skip": false, "direct": true}, "CO": {"n": null, "f": null, "skip": false, "direct": true}, "GA": {"n": null, "f": null, "skip": false, "direct": true}, "IN": {"n": null, "f": null, "skip": false, "direct": true}, "MD": {"n": null, "f": null, "skip": false, "direct": true}, "MN": {"n": null, "f": null, "skip": false, "direct": true}, "NM": {"n": null, "f": null, "skip": false, "direct": true}, "OH": {"n": null, "f": null, "skip": false, "direct": true}, "AK": {"n": null, "f": null, "skip": true, "direct": true}, "FL": {"n": null, "f": null, "skip": true, "direct": true}, "NV": {"n": null, "f": null, "skip": true, "direct": true}, "NH": {"n": null, "f": null, "skip": true, "direct": true}, "SD": {"n": null, "f": null, "skip": true, "direct": true}, "TN": {"n": null, "f": null, "skip": true, "direct": true}, "TX": {"n": null, "f": null, "skip": true, "direct": true}, "WA": {"n": null, "f": null, "skip": true, "direct": true}, "WY": {"n": null, "f": null, "skip": true, "direct": true}};

function check(text) {
  const lines = text.split(/\r?\n/).map(s => s.trim()).filter(Boolean).slice(0, 3);
  if (!lines.length) throw Error();
  return lines.map(line => {
    const parts = line.toUpperCase().split(',').map(s => s.trim()), [code, value] = parts, r = matrix[code];
    if (parts.length !== 2 || !r || !/^\d{1,10}(?:\.\d{1,2})?$/.test(value)) throw Error();
    const amount = Number(value);
    const federal = amount >= 2000;
    const state = !r.skip && r.n != null && amount >= r.n && (!r.f || federal);
    return { code, amount, federal, state, direct: state && (!federal || r.direct) };
  });
}

const el = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function render() {
  const raw = el('input').value.trim();
  if (!raw) {
    el('humanOut').innerHTML = '';
    el('result').textContent = 'Ready';
    return;
  }
  try {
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
  } catch {
    el('humanOut').innerHTML = '<p class="bad">Unable to parse input. Use STATE,AMOUNT per line (for example MO,1250).</p>';
    el('result').textContent = 'Unable to parse. Check the example format.';
  }
}

el('sample').onclick = () => { el('input').value = 'MO,1250\nOK,850\nAR,2100'; render(); };
el('clear').onclick = () => { el('input').value = ''; el('humanOut').innerHTML = ''; el('result').textContent = 'Ready'; };
el('run').onclick = render;
render();
