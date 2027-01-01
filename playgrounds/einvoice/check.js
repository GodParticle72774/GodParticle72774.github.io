const FIXTURES = {
  s1: '<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"><ID>Demo-Broken</ID></Invoice>',
  s2: '<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"><ID>INV-2027-01</ID><IssueDate>2027-01-15</IssueDate><AccountingSupplierParty>Seller</AccountingSupplierParty><AccountingCustomerParty>Buyer</AccountingCustomerParty><TaxTotal><TaxAmount>19.00</TaxAmount></TaxTotal><LegalMonetaryTotal><TaxExclusiveAmount>100.00</TaxExclusiveAmount><TaxInclusiveAmount>119.00</TaxInclusiveAmount><PayableAmount>119.00</PayableAmount></LegalMonetaryTotal></Invoice>',
  s3: '<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"><ID>INV-2027-02</ID><IssueDate>2027-01-15</IssueDate><AccountingSupplierParty>Seller</AccountingSupplierParty><AccountingCustomerParty>Buyer</AccountingCustomerParty><TaxTotal><TaxAmount>19.00</TaxAmount></TaxTotal><LegalMonetaryTotal><TaxExclusiveAmount>100.00</TaxExclusiveAmount><TaxInclusiveAmount>125.00</TaxInclusiveAmount><PayableAmount>125.00</PayableAmount></LegalMonetaryTotal></Invoice>'
};

function check(text) {
  const parsed = new DOMParser().parseFromString(text, 'application/xml');
  const root = parsed.documentElement;
  const get = n => root.getElementsByTagNameNS('*', n)[0]?.textContent.trim();
  const missing = ['ID', 'IssueDate', 'AccountingSupplierParty', 'AccountingCustomerParty', 'PayableAmount'].filter(n => !get(n));
  const amounts = ['TaxExclusiveAmount', 'TaxAmount', 'TaxInclusiveAmount'].map(get);
  const totals = amounts.every(v => /^-?\d{1,12}(\.\d{1,2})?$/.test(v)) ? amounts.map(v => Math.round(Number(v) * 100)) : null;
  return [{ format: root.localName, missing, balanced: totals ? totals[0] + totals[1] === totals[2] : null }];
}

const el = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function render(key) {
  const raw = FIXTURES[key];
  el('sampleView').textContent = raw;
  const rows = check(raw);
  el('result').textContent = JSON.stringify(rows, null, 2);
  let h = '<div class="table-wrap"><table class="resp-table"><thead><tr><th scope="col">XML Schema</th><th scope="col">Missing Core Fields</th><th scope="col">Net + Tax = Gross</th></tr></thead><tbody>';
  rows.forEach(r => {
    const missCls = r.missing.length ? 'bad' : 'ok';
    const balCls = r.balanced === true ? 'ok' : (r.balanced === false ? 'bad' : 'warn');
    const balTxt = r.balanced === true ? 'Balanced (Tied to Cent)' : (r.balanced === false ? 'Mismatch' : 'Totals Missing');
    h += '<tr><td data-label="XML Schema"><code>' + esc(r.format) + '</code></td><td data-label="Missing Core Fields" class="' + missCls + '">' + (r.missing.length ? esc(r.missing.join(', ')) : 'None (All core fields present)') + '</td><td data-label="Net + Tax = Gross" class="' + balCls + '">' + balTxt + '</td></tr>';
  });
  el('humanOut').innerHTML = h + '</tbody></table></div>';
}

el('s1').onclick = () => render('s1');
el('s2').onclick = () => render('s2');
el('s3').onclick = () => render('s3');
render('s1');
