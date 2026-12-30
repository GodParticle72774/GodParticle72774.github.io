function dates(pem) {
  const b = Uint8Array.from(atob(pem.replace(/-----[^-]+-----|\s/g, '')), c => c.charCodeAt(0));
  let i = 0;
  function tlv(tag, enter = false) {
    if (b[i++] !== tag) throw Error();
    let n = b[i++];
    if (n >= 128) { let k = n - 128; if (!k || k > 4) throw Error(); n = 0; while (k--) n = n * 256 + b[i++]; }
    if (!Number.isFinite(n) || i + n > b.length) throw Error();
    const start = i; if (!enter) i += n;
    return b.slice(start, start + n);
  }
  tlv(48, true); tlv(48, true); if (b[i] === 160) tlv(160);
  tlv(2); tlv(48); tlv(48); tlv(48, true);
  return [0, 1].map(() => {
    const tag = b[i]; if (tag !== 23 && tag !== 24) throw Error();
    let v = new TextDecoder().decode(tlv(tag));
    if (tag === 23) v = (+v.slice(0, 2) < 50 ? '20' : '19') + v;
    if (!/^\d{14}Z$/.test(v)) throw Error();
    return v.replace(/(....)(..)(..)(..)(..)(..)/, '$1-$2-$3T$4:$5:$6');
  });
}

function check(text) {
  if (/PRIVATE KEY/i.test(text)) throw Error('Refused: never paste private keys.');
  const blocks = text.match(/-----BEGIN CERTIFICATE-----[\s\S]*?-----END CERTIFICATE-----/g);
  const items = (blocks || text.split(/\r?\n/).map(s => s.trim()).filter(Boolean)).slice(0, 3);
  if (!items.length) throw Error('Enter at least one certificate or date pair.');
  return items.map((x, idx) => {
    const [a, b] = (blocks ? dates(x) : x.split(',')).map(s => Date.parse((s || '').trim()));
    if (!(b > a)) throw Error();
    const days = Number(((b - a) / 86400000).toFixed(2));
    const limit = a >= Date.UTC(2029, 2, 15) ? 47 : a >= Date.UTC(2027, 2, 15) ? 100 : a >= Date.UTC(2026, 2, 15) ? 200 : 398;
    return { record: idx + 1, days, limit, exceeds: days > limit };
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
    el('result').textContent = JSON.stringify(rows, null, 2);
    let h = '<div class="table-wrap"><table class="resp-table"><thead><tr><th scope="col">Record</th><th scope="col">Validity Span</th><th scope="col">SC-081v3 Max Limit</th><th scope="col">Verdict</th></tr></thead><tbody>';
    rows.forEach(r => {
      h += '<tr><td data-label="Record">#' + r.record + '</td><td data-label="Validity Span">' + esc(r.days) + ' days</td><td data-label="SC-081v3 Max Limit">' + esc(r.limit) + ' days</td><td data-label="Verdict" class="' + (r.exceeds ? 'bad' : 'ok') + '">' + (r.exceeds ? 'Exceeds Limit (Distrusted)' : 'Compliant Within Window') + '</td></tr>';
    });
    el('humanOut').innerHTML = h + '</tbody></table></div>';
  } catch (e) {
    el('humanOut').innerHTML = '<p class="bad">Unable to parse input. Enter a public PEM certificate or YYYY-MM-DD,YYYY-MM-DD date pair.</p>';
    el('result').textContent = 'Unable to parse. Check the example format.';
  }
}

el('sample').onclick = () => { el('input').value = '2027-03-15,2027-06-24\n2027-04-01,2027-06-15'; render(); };
el('clear').onclick = () => { el('input').value = ''; el('humanOut').innerHTML = ''; el('result').textContent = 'Ready'; };
el('run').onclick = render;
render();
