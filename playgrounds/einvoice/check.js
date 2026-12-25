function check(text){
 if(/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(text))throw Error()
 return text.split(/^---\s*$/m).slice(0,3).map(x=>{
  const root=new DOMParser().parseFromString(x.trim(),'application/xml').documentElement
  const cii=root.localName==='CrossIndustryInvoice'
  if(cii?!/^urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:/.test(root.namespaceURI):
   !['Invoice','CreditNote'].includes(root.localName)||root.namespaceURI!=='urn:oasis:names:specification:ubl:schema:xsd:'+root.localName+'-2')throw Error()
  const get=n=>root.getElementsByTagNameNS('*',n)[0]?.textContent.trim()
  const missing=(cii?['ID','IssueDateTime','SellerTradeParty','BuyerTradeParty','DuePayableAmount']:['ID','IssueDate','AccountingSupplierParty','AccountingCustomerParty','PayableAmount']).filter(n=>!get(n))
  const amounts=(cii?['TaxBasisTotalAmount','TaxTotalAmount','GrandTotalAmount']:['TaxExclusiveAmount','TaxAmount','TaxInclusiveAmount']).map(get)
  const totals=amounts.every(v=>/^-?\d{1,12}(\.\d{1,2})?$/.test(v))?amounts.map(v=>Math.round(Number(v)*100)):null
  return {format:root.localName,missing,balanced:totals?totals[0]+totals[1]===totals[2]:null}
 })
}
const el=id=>document.getElementById(id)
el('sample').onclick=()=>{el('input').value="<Invoice xmlns=\"urn:oasis:names:specification:ubl:schema:xsd:Invoice-2\"><ID>Demo</ID></Invoice>"}
el('clear').onclick=()=>{el('input').value='';el('result').textContent='Ready'}
el('run').onclick=()=>{
 try {el('result').textContent=JSON.stringify(check(el('input').value.trim()),null,2)}
 catch {el('result').textContent='Unable to parse. Check the example format.'}
}
