const FIXTURES = {
  s1: '2027-03-15,2027-06-24\n2027-03-16,2027-06-25',
  s2: '2027-04-01,2027-06-15\n2026-06-01,2026-12-01',
  s3: '2029-03-20,2029-05-10\n2029-03-20,2029-05-05'
};

function check(text) {
  const items = text.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  return items.map((x, idx) => {
    const [a, b] = x.split(',').map(s => Date.parse((s || '').trim()));
    const days = Number(((b - a) / 86400000).toFixed(2));
    const limit = a >= Date.UTC(2029, 2, 15) ? 47 : a >= Date.UTC(2027, 2, 15) ? 100 : a >= Date.UTC(2026, 2, 15) ? 200 : 398;
    return { record: idx + 1, days, limit, exceeds: days > limit };
  });
}

const el = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function render(key) {
  const raw = FIXTURES[key];
  el('sampleView').textContent = raw;
  const rows = check(raw);
  el('result').textContent = JSON.stringify(rows, null, 2);
  let h = '<div class="table-wrap"><table class="resp-table"><thead><tr><th scope="col">Record</th><th scope="col">Validity Span</th><th scope="col">SC-081v3 Max Limit</th><th scope="col">Verdict</th></tr></thead><tbody>';
  rows.forEach(r => {
    h += '<tr><td data-label="Record">#' + r.record + '</td><td data-label="Validity Span">' + esc(r.days) + ' days</td><td data-label="SC-081v3 Max Limit">' + esc(r.limit) + ' days</td><td data-label="Verdict" class="' + (r.exceeds ? 'bad' : 'ok') + '">' + (r.exceeds ? 'Exceeds Limit (Distrusted)' : 'Compliant Within Window') + '</td></tr>';
  });
  el('humanOut').innerHTML = h + '</tbody></table></div>';
}

el('s1').onclick = () => render('s1');
el('s2').onclick = () => render('s2');
el('s3').onclick = () => render('s3');
render('s1');
