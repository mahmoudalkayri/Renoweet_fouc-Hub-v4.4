import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),A=require('../renoweet-accounting-engine-v4.4.js'),C=require('../renoweet-credit-notes.js'),{Window}=await import(process.env.DOM_TEST_MODULE||'happy-dom');
const w=new Window({url:'https://renoweet.test',settings:{enableJavaScriptEvaluation:true,suppressInsecureJavaScriptEnvironmentWarning:true,disableJavaScriptFileLoading:true}}),d=w.document,copy=x=>JSON.parse(JSON.stringify(x));
d.body.innerHTML='<section id="invoices"></section>';w.RenoweetAccounting=A;w.RenoweetCreditNotes=C;
vm.runInContext(fs.readFileSync(new URL('../renoweet-credit-notes-ui.js',import.meta.url),'utf8'),w);
const invoice={'Record ID':'one','Invoice #':'2026-111','Invoice date':'2026-10-01',Date:'2026-10-01',Customer:'Client <safe>',Address:'Site & address',Status:'Open','Line items JSON':JSON.stringify([{description:'Work',quantity:1,unitNet:100,vatRate:21}])};
let book=A.normalizeBookkeeping({invoices:[invoice]}),ctx={year:2026,readOnly:false},closed=false,saves=0,preview='',previewRow,ready;
const period={year:2026,quarter:4,start:'2026-10-01',end:'2026-12-31',label:'Q4 2026'};
let ui;ui=w.RenoweetCreditNotesUI.mount({getBook:()=>book,context:()=>ctx,period:()=>period,company:()=>({companyName:'Renoweet',address:'Company address',kvk:'123',btw:'NL123'}),companyReady:async()=>{if(ready)await ready},logo:()=>'',editable:async()=>!closed,persist:()=>{saves++;book=copy(book);ui.renderLedger()},preview:(markup,row)=>{preview=markup;previewRow=row}});
const form=()=>d.querySelector('#creditDocumentForm'),field=(name,value)=>{const n=form().elements.namedItem(name);n.value=value;return n},settle=async()=>{for(let i=0;i<10;i++)await new Promise(r=>setTimeout(r,0))},submit=async()=>{form().dispatchEvent(new w.Event('submit',{bubbles:true,cancelable:true}));await settle()};
ui.renderLedger();d.querySelector('[data-credit-action="new"]').click();
assert.equal(field('amount','121').value,'121');field('date','2026-11-27');field('reason','Agreed settlement <safe>');await submit();
assert.equal(book.creditNotes.length,1);assert.equal(saves,1);assert.equal(book.payments.length,0);
assert(preview.includes('CREDITFACTUUR'));assert(preview.includes('2026-111'));assert(preview.includes('CR2026-001'));assert(preview.includes('Client &lt;safe&gt;'));assert(!preview.includes('Client <safe>'));
assert(preview.includes(new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'}).format(-121)));assert(!preview.includes('Betaling op'));
assert.equal(previewRow._creditDocument,true);assert.equal(previewRow['Gross incl. VAT'],-121);
// Credits use the existing invoice PDF/share path, with credit-specific naming and wording.
const originalPage=fs.readFileSync(new URL('../Renoweet-Bookkeeping-Drive-v2.2.html',import.meta.url),'utf8');
const pdfFunction=originalPage.slice(originalPage.indexOf('async function makeBookkeepingInvoicePdfFile(){'),originalPage.indexOf('async function printBookkeepingInvoicePdf(){'));
const shareFunction=originalPage.slice(originalPage.indexOf('function invoiceShareMessage(r){'),originalPage.indexOf('function normalizeWhatsAppNumber(raw){'));
let pdfOptions;w.currentPreviewInvoice=previewRow;w.euro=new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'});
w.RenoweetPrintLayout={createPdf:async options=>{pdfOptions=options;return {name:options.fileName}}};
const previewHost=d.createElement('div');previewHost.id='invoicePreview';previewHost.innerHTML=preview;d.body.append(previewHost);
vm.runInContext(pdfFunction+shareFunction,w);await w.makeBookkeepingInvoicePdfFile();
assert.equal(pdfOptions.fileName,'Creditfactuur-CR2026-001.pdf');assert.match(pdfOptions.label,/Creditfactuur/);assert(pdfOptions.source.querySelector('.ros-doc-table'));
assert.match(w.invoiceShareMessage(previewRow),/creditfactuur CR2026-001 voor factuur 2026-111/);assert(!w.invoiceShareMessage(previewRow).includes('Betaling op'));
assert(d.querySelector('#creditInvoiceRegister').textContent.includes('CR2026-001'));
assert.equal(A.invoiceState(book.invoices[0],book.payments,book.creditNotes).status,'credited');
ui.openExisting(book.creditNotes[0].id);assert.equal(saves,1,'Viewing must not post another credit.');
// Refunds can only represent actual money paid back.
book.payments.push({id:'paid',invoiceId:'one',date:'2026-10-03',amount:121});
ui.renderLedger();d.querySelector('[data-credit-action="refund"]').click();field('date','2026-11-28');field('amount','121');field('reference','Bank transfer');await submit();
assert.equal(book.payments.length,2);assert.equal(book.payments.at(-1).amount,-121);assert.equal(A.cashReport(book,period).movement,0);
ui.openRefund(book.creditNotes[0].id,book.payments.at(-1).id);field('date','2026-11-28');field('amount','60.50');await submit();
assert.equal(book.payments.length,2);assert.equal(book.payments.at(-1).amount,-60.5);
w.confirm=()=>true;await ui.removeRefund(book.payments.at(-1).id);assert.equal(book.payments.length,1);assert.equal(book.deleted.at(-1).Type,'Customer refund');assert.equal(book.invoices[0].Status,'Open');
// Existing credits receive a document without changing their financial values.
book.creditNotes.push({id:'old',invoiceId:'one','Invoice #':'2026-111',date:'2026-11-27',gross:0,net:0,vat:0,reason:'Existing correction'});
ui.openExisting('old');field('number','OLD-2026');await submit();assert.equal(book.creditNotes.length,2);assert.equal(book.creditNotes.at(-1).gross,0);assert(C.readDocument(book.creditNotes.at(-1)));
// Stale, closed-year and closed-quarter editors cannot post records.
book=A.normalizeBookkeeping({invoices:[copy(invoice)]});ui.open('one');field('date','2026-11-27');field('reason','Settlement');book.payments.push({id:'remote',invoiceId:'one',amount:1,date:'2026-11-27'});await submit();
assert(d.querySelector('#creditDocumentError').textContent.includes('changed'));assert.equal(book.creditNotes.length,0);ui.close();
ui.open('one');field('date','2026-11-27');field('reason','Settlement');ctx={year:2026,readOnly:true};await submit();assert.equal(book.creditNotes.length,0);assert(d.querySelector('#creditDocumentError').textContent.includes('editable year'));ui.close();
ctx={year:2026,readOnly:false};closed=true;ui.open('one');field('date','2026-11-27');field('reason','Settlement');await submit();assert.equal(book.creditNotes.length,0);ui.close();
console.log('Credit invoice UI passed: issue/preview/number/VAT/reason, safe text, existing-credit document, refund edit, current-quarter register and stale/read-only/closed-quarter guards.');
await w.happyDOM.close();
