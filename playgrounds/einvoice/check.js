function check(text) {
  if (/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(text)) throw Error();
  const docs = text.split(/^---\s*$/m).map(s => s.trim()).filter(Boolean).slice(0, 3);
  if (!docs.length) throw Error();
  return docs.map(x => {
    const parsed = new DOMParser().parseFromString(x, 'application/xml');
    if (parsed.getElementsByTagName('parsererror').length) throw Error();
    const root = parsed.documentElement;
    const cii = root.localName === 'CrossIndustryInvoice';
    if (cii ? !/^urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:/.test(root.namespaceURI) :
      !['Invoice', 'CreditNote'].includes(root.localName) || root.namespaceURI !== 'urn:oasis:names:specification:ubl:schema:xsd:' + root.localName + '-2') throw Error();
    const get = n => root.getElementsByTagNameNS('*', n)[0]?.textContent.trim();
    const missing = (cii ? ['ID', 'IssueDateTime', 'SellerTradeParty', 'BuyerTradeParty', 'DuePayableAmount'] : ['ID', 'IssueDate', 'AccountingSupplierParty', 'AccountingCustomerParty', 'PayableAmount']).filter(n => !get(n));
    const amounts = (cii ? ['TaxBasisTotalAmount', 'TaxTotalAmount', 'GrandTotalAmount'] : ['TaxExclusiveAmount', 'TaxAmount', 'TaxInclusiveAmount']).map(get);
    const totals = amounts.every(v => /^-?\d{1,12}(\.\d{1,2})?$/.test(v)) ? amounts.map(v => Math.round(Number(v) * 100)) : null;
    return { format: root.localName, missing, balanced: totals ? totals[0] + totals[1] === totals[2] : null };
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
    let h = '<div class="table-wrap"><table class="resp-table"><thead><tr><th scope="col">XML Schema</th><th scope="col">Missing Core Fields</th><th scope="col">Net + Tax = Gross</th></tr></thead><tbody>';
    rows.forEach(r => {
      const missCls = r.missing.length ? 'bad' : 'ok';
      const balCls = r.balanced === true ? 'ok' : (r.balanced === false ? 'bad' : 'warn');
      const balTxt = r.balanced === true ? 'Balanced (Tied to Cent)' : (r.balanced === false ? 'Mismatch' : 'Totals Missing');
      h += '<tr><td data-label="XML Schema"><code>' + esc(r.format) + '</code></td><td data-label="Missing Core Fields" class="' + missCls + '">' + (r.missing.length ? esc(r.missing.join(', ')) : 'None (All core fields present)') + '</td><td data-label="Net + Tax = Gross" class="' + balCls + '">' + balTxt + '</td></tr>';
    });
    el('humanOut').innerHTML = h + '</tbody></table></div>';
  } catch {
    el('humanOut').innerHTML = '<p class="bad">Unable to parse XML. Provide valid UBL 2.1 Invoice/CreditNote or UN/CEFACT CII XML without DTD declarations.</p>';
    el('result').textContent = 'Unable to parse. Check the example format.';
  }
}

el('sample').onclick = () => { el('input').value = '<Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2"><ID>Demo</ID></Invoice>'; render(); };
el('clear').onclick = () => { el('input').value = ''; el('humanOut').innerHTML = ''; el('result').textContent = 'Ready'; };
el('run').onclick = render;
render();
