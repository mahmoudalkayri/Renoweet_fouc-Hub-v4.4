'use strict';
const assert=require('node:assert/strict'),A=require('../renoweet-accounting-engine-v4.4.js'),C=require('../renoweet-credit-notes.js');
const inv=(id='one',lines=[{description:'Work',quantity:1,unitNet:100,vatRate:21}])=>({'Record ID':id,'Invoice #':id,Date:'2026-09-01',Customer:'Client',Address:'Site 1',Status:'Open','Line items JSON':JSON.stringify(lines)});
const book=(r=inv())=>A.normalizeBookkeeping({invoices:[r],control:{VATAccountingBasis:'invoice'}});
const q3={year:2026,quarter:3,start:'2026-07-01',end:'2026-09-30'},q4={year:2026,quarter:4,start:'2026-10-01',end:'2026-12-31'};
const input=(amount=121)=>({date:'2026-11-27',amount,reason:'Agreed settlement; nothing further payable'});
let b=book(),before=JSON.stringify(b.invoices[0]),c=C.create(b,'one',input(),{companyName:'Renoweet'});
b.creditNotes.push(c);
assert.equal(c['Credit note #'],'CR2026-001');assert.deepEqual([c.net,c.vat,c.gross],[100,21,121]);
assert.equal(A.invoiceState(b.invoices[0],[],b.creditNotes).status,'credited');
assert.equal(A.receivables(b,q3),0);assert.equal(A.receivablesAt(b,'2026-12-31'),0);assert.equal(A.receivablesAt(b,'2026-09-30'),121);
assert.equal(A.vatReport(b,q3).outputVat,21);assert.equal(A.vatReport(b,q4).outputVat,-21);
assert.equal(A.profitAndLoss(b,q4).revenue,-100);assert.equal(A.annualProfitAndLoss(b,2026).revenue,0);
assert.equal(A.cashReport(b,q4).movement,0);assert.equal(JSON.stringify(b.invoices[0]),before);
// This is the user's false Paid warning: a full credit is not a missing payment.
b.invoices[0].Status='Paid';assert.equal(A.paymentReconciliation(b)[0].status,'ok');
assert.equal(A.migrateLegacyPaidInvoices(b).length,0);assert.equal(b.payments.length,0);
assert.throws(()=>C.create(b,'one',input(1)),/cannot exceed/);
const d=C.readDocument(c);assert.equal(d.originalNumber,'one');assert.equal(d.gross,121);
b.invoices[0].Customer='Changed';assert.equal(C.readDocument(c).customer,'Client');
b=book();b.payments.push({id:'paid',invoiceId:'one',date:'2026-09-02',amount:121});
c=C.create(b,'one',input(60.5));b.creditNotes.push(c);
assert.equal(A.invoiceState(b.invoices[0],b.payments,b.creditNotes).status,'refund_due');
assert.equal(C.refundBalance(b,c),60.5);assert.equal(A.cashReport(b,q4).movement,0);
const refund=C.refund(b,c.id,{date:'2026-11-28',amount:60.5,method:'Bank'});b.payments.push(refund);
assert.equal(refund.amount,-60.5);assert.equal(A.cashReport(b,q4).movement,-60.5);assert.equal(A.cashReport(b,q4).cashOut,60.5);assert.equal(A.cashReport(b,q4).cashIn,0);assert.equal(A.cashReport(b,q4).customerRefunds,60.5);
assert.equal(C.refundBalance(b,c),0);assert.equal(A.invoiceState(b.invoices[0],b.payments,b.creditNotes).status,'paid');
b.invoices[0].Status='Paid';b.invoices[0]['Paid date']='2026-09-02';assert.equal(A.paymentReconciliation(b)[0].status,'ok','A later refund must not replace the original receipt settlement date.');
assert.throws(()=>C.refund(b,c.id,{date:'2026-11-28',amount:1}),/cannot exceed/);
assert.equal(C.refund(b,c.id,{date:'2026-11-28',amount:30},refund.id).amount,-30);
assert.throws(()=>C.refund(b,c.id,{date:'2026-11-26',amount:1}),/before the credit/);
// Partial credits can select the VAT group; all later credits honor that choice.
b=book(inv('mixed',[{description:'Low',quantity:1,unitNet:100,vatRate:9},{description:'High',quantity:1,unitNet:100,vatRate:21}]));
c=C.create(b,'mixed',{...input(109),selection:'9'});b.creditNotes.push(c);
assert.deepEqual([c.net,c.vat],[100,9]);assert.equal(C.remaining(b,b.invoices[0]).length,1);
const second=C.create(b,'mixed',input(121));b.creditNotes.push(second);
assert.deepEqual([second.net,second.vat],[100,21]);assert.equal(second['Credit note #'],'CR2026-002');
assert.equal(A.invoiceState(b.invoices[0],[],b.creditNotes).status,'credited');
assert.equal(A.vatReport(b,q4).outputVat,-30);assert.equal(A.vatReport(b,q4).vatRates.find(x=>x.key==='9').vat,-9);
// Repeated cent-sized credits must finish at the invoice's exact VAT and net amounts.
b=book();for(let i=0;i<121;i++)b.creditNotes.push(C.create(b,'one',input(1)));
assert.deepEqual(A.creditTotals(b.invoices[0],b.creditNotes),{net:100,vat:21,gross:121});
const existing={id:'old',invoiceId:'one','Invoice #':'one',date:'2026-11-27',net:100,vat:21,gross:121,reason:'Settlement'};
b=book();b.creditNotes.push(existing);
const prepared=C.prepareExisting(b,'old',{companyName:'Renoweet'});
assert.equal(b.creditNotes.length,1);assert.equal(existing['Document JSON'],undefined);
assert.equal(prepared.gross,existing.gross);assert.equal(C.readDocument(prepared).number,'CR2026-001');
assert.throws(()=>C.create(book(),'one',{...input(),date:'2026-08-31'}),/before the original/);
const archived=book();archived.deleted.push({'Original record':{'Credit note #':'CR2026-005'}});assert.equal(C.nextNumber(archived,'2026-11-27'),'CR2026-006');
// Cash-basis VAT cannot be reclaimed when the customer never paid it.
b=book();b.control.VATAccountingBasis='cash';b.creditNotes.push(C.create(b,'one',input()));
assert.equal(A.vatReport(b,q3).outputVat,0);assert.equal(A.vatReport(b,q4).outputVat,0);
b=book();b.control.VATAccountingBasis='cash';b.payments.push({id:'cash',invoiceId:'one',date:'2026-09-02',amount:121});
b.creditNotes.push(C.create(b,'one',input()));assert.equal(A.vatReport(b,q3).outputVat,21);assert.equal(A.vatReport(b,q4).outputVat,-21);
assert.equal(C.refundBalance(b,b.creditNotes[0]),121);
// Old workbook credits can link by original number even without a modern invoiceId.
const oldNumber={...existing};delete oldNumber.invoiceId;b.creditNotes=[oldNumber];
assert.equal(C.refundBalance(b,oldNumber),121);
console.log('Credit invoices passed: full settlement, independent credit dates, exact mixed VAT and residual cents, no fake paid warning, immutable documents, refunds and limits, existing-credit preparation, numbering and archived receivables.');
