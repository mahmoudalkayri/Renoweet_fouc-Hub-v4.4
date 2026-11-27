/* Credit documents and actual refunds share the existing accounting ledgers. */
(function(root,factory){
 const api=factory(typeof module==='object'&&module.exports?require('./renoweet-accounting-engine-v4.4.js'):root.RenoweetAccounting);
 if(typeof module==='object'&&module.exports)module.exports=api;root.RenoweetCreditNotes=api;
})(globalThis,function(A){
 'use strict';
 const copy=x=>JSON.parse(JSON.stringify(x)),cents=n=>Math.round(A.num(n)*100),value=n=>n/100;
 const key=c=>A.text(c.id||c['Credit Note ID']);
 const label=k=>({'21':'21% BTW','9':'9% BTW','0':'0% BTW',reverse:'BTW verlegd',eu:'EU B2B',exempt:'Vrijgesteld',outside:'Buiten heffing',passThrough:'Doorlopende post',unallocated:'Volgens oorspronkelijke factuur',other:'Overige BTW'}[k]||k);
 function invoice(book,id){const r=book.invoices.find(r=>A.invoiceId(r)===id);if(!r)throw Error('The original invoice changed or was removed. Reopen the credit form.');return r}
 function linkedInvoice(book,c){return invoice(book,A.text(c.invoiceId||c['Invoice ID'])||A.invoiceId(book.invoices.find(r=>r['Invoice #']===c['Invoice #'])))}
 function validDate(date){if(!/^\d{4}-\d{2}-\d{2}$/.test(date||'')||A.iso(date)!==date)throw Error('Choose a valid credit or refund date.')}
 function remaining(book,r){
  const map=new Map(A.invoiceVatRates(r).map(x=>[x.key,{...x}]));
  for(const c of A.creditsFor(r,book.creditNotes))for(const x of A.creditVatRates(c,r)){
   const row=map.get(x.key);
   if(!row)throw Error('An existing credit has an unallocated VAT split. Review that credit before adding another.');
   row.net=A.round2(row.net-x.net);row.vat=A.round2(row.vat-x.vat);
  }
  const rows=[...map.values()].map(x=>({...x,gross:A.round2(x.net+x.vat)}));
  if(rows.some(x=>x.net<-.009||x.vat<-.009))throw Error('Existing credits exceed an original VAT group. Review the credit ledger.');
  return rows.filter(x=>x.gross>.009);
 }
 function allocate(book,r,amount,selection='all'){
  const rows=remaining(book,r).filter(x=>selection==='all'||x.key===selection),total=rows.reduce((s,x)=>s+cents(x.gross),0),target=cents(amount);
  if(target<=0||target>total)throw Error('Credit note cannot exceed the remaining invoice value in the selected VAT group.');
  let left=target,capacity=total;
  const vatRates=rows.map(x=>{
   const gross=Math.min(cents(x.gross),Math.round(left*cents(x.gross)/capacity));
   left-=gross;capacity-=cents(x.gross);
   const net=gross===cents(x.gross)?cents(x.net):Math.round(cents(x.net)*gross/cents(x.gross));
   return {key:x.key,net:value(net),vat:value(gross-net)};
  }).filter(x=>cents(x.net+x.vat)>0);
  const net=A.round2(vatRates.reduce((s,x)=>s+x.net,0)),vat=A.round2(vatRates.reduce((s,x)=>s+x.vat,0));
  return {net,vat,gross:A.round2(net+vat),taxableNet:A.round2(vatRates.filter(x=>['21','9','other'].includes(x.key)).reduce((s,x)=>s+x.net,0)),reverseChargeNet:A.round2(vatRates.filter(x=>x.key==='reverse').reduce((s,x)=>s+x.net,0)),zeroRatedNet:A.round2(vatRates.filter(x=>!['21','9','other','reverse'].includes(x.key)).reduce((s,x)=>s+x.net,0)),vatRates};
 }
 function nextNumber(book,date){
  const prefix='CR'+date.slice(0,4)+'-',records=[...book.creditNotes,...(book.deleted||[]).map(x=>x['Original record']).filter(Boolean)];
  const numbers=records.map(c=>A.text(c['Credit note #'])),indexes=numbers.filter(n=>n.startsWith(prefix)&&/^\d+$/.test(n.slice(prefix.length))).map(n=>Number(n.slice(prefix.length)));
  return prefix+String(Math.max(0,...indexes)+1).padStart(3,'0');
 }
 function documentFor(r,c,company){
  const b=A.creditBreakdown(c,r);
  return {version:1,number:c['Credit note #'],date:A.iso(c.date||c.Date),reason:c.reason||c.Reason||'',company:copy(company||{}),originalNumber:r['Invoice #'],originalDate:A.iso(r['Invoice date']||r.Date),customer:r.Customer||'',address:r.Address||'',contact:r.Contact||'',customerVat:r['Customer VAT ID']||'',project:r.Project||'',projectNumber:r['Project number']||'',description:r['Work description']||r.Description||'',net:b.net,vat:b.vat,gross:b.gross,vatRates:A.creditVatRates(c,r)};
 }
 function create(book,id,options,company){
  const r=invoice(book,id),date=A.text(options.date),reason=A.text(options.reason);
  validDate(date);
  if(!A.isIssued(r)||!r['Invoice #'])throw Error('Issue the original invoice before creating a credit.');
  if(date<A.iso(r['Invoice date']||r.Date))throw Error('The credit date cannot be before the original invoice date.');
  if(!reason||reason.length>2000)throw Error('Enter the settlement, cancellation or price-reduction reason (up to 2000 characters).');
  const breakdown=allocate(book,r,options.amount,options.selection||'all');
  const c={id:A.makeId('CRN'),invoiceId:A.invoiceId(r),'Invoice #':r['Invoice #'],'Credit note #':nextNumber(book,date),date,reason,net:breakdown.net,vat:breakdown.vat,gross:breakdown.gross,'Breakdown JSON':JSON.stringify(breakdown)};
  c['Document JSON']=JSON.stringify(documentFor(r,c,company));return c;
 }
 function prepareExisting(book,id,company,number=''){
  const c=book.creditNotes.find(c=>key(c)===id);if(!c)throw Error('This credit changed or was removed.');
  if(c['Document JSON'])return copy(c);
  const r=linkedInvoice(book,c);
  const row=copy(c),date=A.iso(c.date||c.Date);validDate(date);
  if(!A.text(c.reason||c.Reason))throw Error('Add a credit reason before preparing the document.');
  row['Credit note #']=A.text(number)||c['Credit note #']||nextNumber(book,date);
  if(book.creditNotes.some(x=>key(x)!==id&&x['Credit note #']===row['Credit note #']))throw Error('This credit number is already used.');
  row.invoiceId=A.invoiceId(r);row['Document JSON']=JSON.stringify(documentFor(r,row,company));return row;
 }
 function refundBalance(book,c,excludePayment=''){
  const r=linkedInvoice(book,c),payments=book.payments.filter(p=>A.text(p.id||p['Payment ID'])!==excludePayment);
  const paid=A.paymentTotal(r,payments),due=Math.max(0,A.round2(A.invoiceTotals(r).gross-A.creditTotals(r,book.creditNotes).gross));
  const refunded=A.round2(payments.filter(p=>p.creditNoteId===key(c)&&A.num(p.amount??p.Amount)<0).reduce((s,p)=>s-A.num(p.amount??p.Amount),0));
  return Math.max(0,Math.min(A.round2(c.gross??c.Gross)-refunded,A.round2(paid-due)));
 }
 function refund(book,id,options,existingId=''){
  const c=book.creditNotes.find(c=>key(c)===id);if(!c)throw Error('This credit changed or was removed.');
  const r=linkedInvoice(book,c),date=A.text(options.date),amount=A.round2(options.amount);
  validDate(date);
  if(date<A.iso(c.date||c.Date))throw Error('The refund date cannot be before the credit date.');
  const existing=existingId?book.payments.find(p=>A.text(p.id||p['Payment ID'])===existingId&&p.creditNoteId===id&&A.num(p.amount)<0):null;
  if(existingId&&!existing)throw Error('The refund changed or was removed. Reopen the form.');
  if(amount<=0||amount>refundBalance(book,c,existingId)+.009)throw Error('Refund cannot exceed the credited amount actually owed back to the customer.');
  return {...existing,id:existing?.id||A.makeId('REF'),invoiceId:A.invoiceId(r),'Invoice #':r['Invoice #'],creditNoteId:id,kind:'customer-refund',date,amount:-amount,method:options.method||'Bank',reference:A.text(options.reference)};
 }
 function readDocument(c){try{const d=JSON.parse(c['Document JSON']||'null');if(d?.version===1&&d.number)return d}catch{}return null}
 return {key,label,invoice,linkedInvoice,remaining,allocate,nextNumber,create,prepareExisting,refundBalance,refund,readDocument};
});
