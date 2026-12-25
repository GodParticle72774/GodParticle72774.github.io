function dates(pem) {
 const b=Uint8Array.from(atob(pem.replace(/-----[^-]+-----|\s/g,'')),c=>c.charCodeAt(0))
 let i=0
 function tlv(tag,enter=false){
  if(b[i++]!==tag) throw Error()
  let n=b[i++]
  if(n>=128){let k=n-128;if(!k||k>4) throw Error();n=0;while(k--)n=n*256+b[i++]}
  if(!Number.isFinite(n)||i+n>b.length)throw Error()
  const start=i;if(!enter)i+=n
  return b.slice(start,start+n)
 }
 tlv(48,true);tlv(48,true);if(b[i]===160)tlv(160)
 tlv(2);tlv(48);tlv(48);tlv(48,true)
 return [0,1].map(()=>{
  const tag=b[i];if(tag!==23&&tag!==24)throw Error()
  let v=new TextDecoder().decode(tlv(tag))
  if(tag===23)v=(+v.slice(0,2)<50?'20':'19')+v
  if(!/^\d{14}Z$/.test(v))throw Error()
  return v.replace(/(....)(..)(..)(..)(..)(..)/,'$1-$2-$3T$4:$5:$6')
 })
}
function check(text){
 if(/PRIVATE KEY/.test(text))throw Error()
 const blocks=text.match(/-----BEGIN CERTIFICATE-----[\s\S]*?-----END CERTIFICATE-----/g)
 return (blocks||text.split(/\r?\n/)).slice(0,3).map(x=>{
  const [a,b]=(blocks?dates(x):x.split(',')).map(s=>Date.parse(s.trim()))
  if(!(b>a))throw Error()
  const days=(b-a)/86400000,limit=a>=Date.UTC(2029,2,15)?47:a>=Date.UTC(2027,2,15)?100:a>=Date.UTC(2026,2,15)?200:398
  return {days,limit,exceeds:days>limit}
 })
}
const el=id=>document.getElementById(id)
el('sample').onclick=()=>{el('input').value="2027-03-15,2027-06-24"}
el('clear').onclick=()=>{el('input').value='';el('result').textContent='Ready'}
el('run').onclick=()=>{
 try {el('result').textContent=JSON.stringify(check(el('input').value.trim()),null,2)}
 catch {el('result').textContent='Unable to parse. Check the example format.'}
}
