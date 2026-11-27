(function(root){
 'use strict';
 const C=root.RenoweetCreditNotes,A=root.RenoweetAccounting;
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const money=n=>new Intl.NumberFormat('nl-NL',{style:'currency',currency:'EUR'}).format(A.num(n));
 const number=s=>{s=String(s||'').replace(/\s|€/g,'');if(s.includes(',')&&s.includes('.'))s=s.lastIndexOf(',')>s.lastIndexOf('.')?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');else s=s.replace(',','.');return A.num(s)};
 function renderDocument(d,logo){
  const company=d.company||{},h=k=>esc(company[k]||''),negative=n=>money(-Math.abs(n));
  return `<div class="ros-invoice-preview"><section class="ros-invoice-page"><div class="ros-invoice-content"><div class="ros-doc-header"><div class="ros-doc-brand"><div class="ros-doc-brandline">${logo?`<img src="${esc(logo)}" alt="Company logo">`:''}<h2>${h('companyName')}</h2></div><p>${h('address')}<br>KVK ${h('kvk')} · BTW ${h('btw')}<br>${h('phone')} · ${h('email')}</p></div><div class="ros-doc-title"><h1>CREDITFACTUUR</h1><div><strong>Creditnummer</strong> ${esc(d.number)}<br><strong>Datum</strong> ${esc(d.date)}</div></div></div><div class="ros-doc-rule"></div><div class="ros-doc-party"><div><div class="ros-doc-kicker">AAN</div><strong>${esc(d.customer)}</strong><br>${esc(d.address)}${d.customerVat?'<br>BTW-id: '+esc(d.customerVat):''}</div><div><div class="ros-doc-kicker">OORSPRONKELIJKE FACTUUR</div><strong>${esc(d.originalNumber)}</strong><br>Factuurdatum: ${esc(d.originalDate)}${d.project?'<br>'+esc(d.project):''}${d.projectNumber?'<br>Projectnummer: '+esc(d.projectNumber):''}</div></div><div class="ros-invoice-terms"><p><b>Reden van creditering</b></p><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(d.reason)}</p></div><div class="ros-doc-section-title">Correctie op factuur ${esc(d.originalNumber)}</div><table class="ros-doc-table"><thead><tr><th class="d">Omschrijving</th><th class="q">BTW</th><th class="r">Excl. BTW</th><th class="a">BTW-bedrag</th></tr></thead><tbody>${d.vatRates.map(r=>`<tr><td class="d">Creditering · ${esc(C.label(r.key))}</td><td class="q">${esc(['21','9','0'].includes(r.key)?r.key+'%':C.label(r.key))}</td><td class="r">${negative(r.net)}</td><td class="a">${negative(r.vat)}</td></tr>`).join('')}</tbody></table><div class="ros-doc-summary"><div class="ros-doc-summary-row"><span class="label">Subtotaal excl. BTW</span><strong>${negative(d.net)}</strong></div><div class="ros-doc-summary-row"><span class="label">BTW</span><strong>${negative(d.vat)}</strong></div><div class="ros-doc-summary-row grand"><span class="label">Totaal credit incl. BTW</span><strong>${negative(d.gross)}</strong></div></div><div class="ros-invoice-terms"><p><strong>Dit is een creditfactuur. Dit bedrag hoeft u niet te betalen.</strong></p><p>Deze credit verlaagt de oorspronkelijke factuur. Een eventuele terugbetaling of verrekening wordt afzonderlijk verwerkt.</p></div></div><div class="ros-invoice-footer"><span>${h('companyName')} · Credit op ${esc(d.originalNumber)}</span><span>${esc(d.number)}</span></div></section></div>`;
 }
 function mount(host){
  let editor=null;
  const book=()=>host.getBook(),context=()=>host.context();
  const fingerprint=id=>{const b=book(),r=C.invoice(b,id);return JSON.stringify([r,A.creditsFor(r,b.creditNotes),A.paymentsFor(r,b.payments)])};
  const findCredit=id=>book().creditNotes.find(c=>C.key(c)===id);
  function close(){document.getElementById('creditDocumentModal')?.remove();editor=null}
  function modal(title,body,button){
   document.getElementById('creditDocumentModal')?.remove();
   const el=document.createElement('div');el.id='creditDocumentModal';el.className='modal open';
   el.innerHTML=`<div class="modal-card" style="max-width:680px"><div class="modal-head"><h3>${esc(title)}</h3><button class="secondary" data-credit-close>Close</button></div><form id="creditDocumentForm"><div class="modal-body"><div class="v44-modal-grid">${body}</div><p id="creditDocumentError" class="v44-alert error" role="alert" hidden></p></div><div class="modal-foot"><button class="green" type="submit">${esc(button)}</button></div></form></div>`;
   el.querySelector('[data-credit-close]').onclick=close;document.body.append(el);
   el.querySelector('form').onsubmit=ev=>{ev.preventDefault();save().catch(error=>{const n=el.querySelector('#creditDocumentError');n.textContent=error.message;n.hidden=false})};
   el.querySelector('input,select,textarea')?.focus();
  }
  function open(id=''){
   const b=book(),r=id?C.invoice(b,id):b.invoices.find(r=>A.isIssued(r)&&A.invoiceTotals(r).gross>A.creditTotals(r,b.creditNotes).gross+.009);
   if(!r)throw Error('There are no issued invoices left to credit.');
   const active=context();editor={kind:'new',id:A.invoiceId(r),year:active.year,signature:fingerprint(A.invoiceId(r))};
   modal('Create credit invoice',`<div class="field wide"><label>Original invoice</label><select name="invoice">${b.invoices.filter(A.isIssued).map(x=>`<option value="${esc(A.invoiceId(x))}"${x===r?' selected':''}>${esc(x['Invoice #']+' · '+x.Customer)}</option>`).join('')}</select></div><div class="field"><label>Credit / settlement date</label><input name="date" type="date" required value="${new Date().toISOString().slice(0,10)}"></div><div class="field"><label>Amount to credit incl. BTW (€)</label><input name="amount" inputmode="decimal" required></div><div class="field wide"><label>VAT allocation</label><select name="selection"></select><small class="v44-note">Choose the affected original VAT group, or credit all groups proportionally. Earlier credits are deducted.</small></div><div class="field wide"><label>Settlement / cancellation / price-reduction reason</label><textarea name="reason" maxlength="2000" required></textarea></div><div id="creditDocumentEffect" class="v44-note field wide"></div>`,'Issue credit invoice');
   const form=document.getElementById('creditDocumentForm');
   const update=()=>{const inv=C.invoice(book(),form.elements.invoice.value),rows=C.remaining(book(),inv);editor.id=A.invoiceId(inv);editor.signature=fingerprint(editor.id);form.elements.selection.innerHTML='<option value="all">All remaining VAT groups proportionally</option>'+rows.map(x=>`<option value="${esc(x.key)}">${esc(C.label(x.key)+' · '+money(x.gross)+' remaining')}</option>`).join('');form.elements.amount.value=A.round2(rows.reduce((s,x)=>s+x.gross,0)).toFixed(2);showEffect()};
   function showEffect(){try{
    const inv=C.invoice(book(),form.elements.invoice.value),b=C.allocate(book(),inv,number(form.elements.amount.value),form.elements.selection.value);
    const due=Math.max(0,A.round2(A.invoiceTotals(inv).gross-A.creditTotals(inv,book().creditNotes).gross-b.gross)),paid=A.paymentTotal(inv,book().payments);
    document.getElementById('creditDocumentEffect').textContent=money(b.net)+' net + '+money(b.vat)+' BTW = '+money(b.gross)+' credit. After this credit: '+money(Math.max(0,A.round2(due-paid)))+' still owed by the customer; '+money(Math.max(0,A.round2(paid-due)))+' refund due. No payment or refund is recorded.';
   }catch(error){document.getElementById('creditDocumentEffect').textContent=error.message}}
   form.elements.invoice.onchange=()=>{try{update()}catch(error){document.getElementById('creditDocumentEffect').textContent=error.message}};
   form.elements.selection.onchange=()=>{const r=C.invoice(book(),form.elements.invoice.value),rows=C.remaining(book(),r).filter(x=>form.elements.selection.value==='all'||x.key===form.elements.selection.value);form.elements.amount.value=A.round2(rows.reduce((s,x)=>s+x.gross,0)).toFixed(2);showEffect()};form.elements.amount.oninput=showEffect;update();
  }
  function openExisting(id){
   const c=findCredit(id);if(!c)throw Error('This credit changed or was removed.');
   if(C.readDocument(c)){show(id);return}
   const r=C.linkedInvoice(book(),c);
   if(!r)throw Error('The original invoice is unavailable.');
   editor={kind:'existing',id:A.invoiceId(r),creditId:id,year:context().year,signature:fingerprint(A.invoiceId(r))};
   modal('Prepare existing credit invoice',`<div class="field wide"><p>This credit is already in bookkeeping. Preparing its document will not deduct it again.</p><p>${esc(r['Invoice #'])} · ${money(c.gross??c.Gross)} · ${esc(A.iso(c.date||c.Date))}</p></div><div class="field wide"><label>Credit number (leave blank to assign one)</label><input name="number" maxlength="80" value="${esc(c['Credit note #']||'')}"></div>`,'Prepare document');
  }
  function openRefund(id,paymentId=''){
   const c=findCredit(id);if(!c)throw Error('This credit changed or was removed.');
   const payment=paymentId?book().payments.find(p=>A.text(p.id||p['Payment ID'])===paymentId):null;
   const idInvoice=A.invoiceId(C.linkedInvoice(book(),c));
   editor={kind:'refund',id:idInvoice,creditId:id,paymentId,year:context().year,signature:fingerprint(idInvoice)};
   modal(payment?'Edit actual refund':'Record actual refund',`<div class="field wide"><p>Credit ${esc(c['Credit note #']||c['Invoice #'])}. Record only money actually returned to the customer.</p></div><div class="field"><label>Refund date</label><input name="date" type="date" required value="${esc(A.iso(payment?.date)||new Date().toISOString().slice(0,10))}"></div><div class="field"><label>Amount returned (€)</label><input name="amount" inputmode="decimal" required value="${esc(payment?-A.num(payment.amount):C.refundBalance(book(),c))}"></div><div class="field"><label>Method</label><select name="method">${['Bank','Card','Cash','Other'].map(m=>`<option${m===payment?.method?' selected':''}>${m}</option>`).join('')}</select></div><div class="field"><label>Bank reference</label><input name="reference" maxlength="500" value="${esc(payment?.reference||'')}"></div>`,'Save refund');
  }
  async function save(){
   const initial=editor,form=document.getElementById('creditDocumentForm');
   if(!initial||!form)return;
   const values=Object.fromEntries(new FormData(form)),c=initial.creditId?findCredit(initial.creditId):null;
   const date=initial.kind==='existing'?A.iso(c?.date||c?.Date):values.date;
   if(context().readOnly||context().year!==initial.year||Number(date?.slice(0,4))!==Number(context().year))throw Error('Switch to the editable year of the credit / refund date first.');
   const previous=initial.paymentId?book().payments.find(p=>A.text(p.id||p['Payment ID'])===initial.paymentId):null;
   if(!await host.editable([date,previous?.date],initial.kind==='refund'?'Record actual customer refund':'Issue credit invoice'))return;
   if(editor!==initial||fingerprint(initial.id)!==initial.signature)throw Error('The invoice, credit or payments changed. Close this form and reopen it before saving.');
   await host.companyReady?.();
   if(editor!==initial||context().readOnly||context().year!==initial.year||fingerprint(initial.id)!==initial.signature)throw Error('The invoice or active year changed. Reopen the form.');
   if(initial.kind==='new'){
    const row=C.create(book(),initial.id,{...values,amount:number(values.amount)},host.company());
    book().creditNotes.push(row);close();host.persist();show(C.key(row));
   }else if(initial.kind==='existing'){
    const row=C.prepareExisting(book(),initial.creditId,host.company(),values.number),i=book().creditNotes.findIndex(x=>C.key(x)===initial.creditId);
    book().creditNotes[i]=row;close();host.persist();show(initial.creditId);
   }else{
    const row=C.refund(book(),initial.creditId,{...values,amount:number(values.amount)},initial.paymentId);
    if(initial.paymentId){const i=book().payments.findIndex(p=>A.text(p.id||p['Payment ID'])===initial.paymentId);book().payments[i]=row}else book().payments.push(row);
    close();host.persist();
   }
  }
  function show(id){
   const c=findCredit(id),d=c&&C.readDocument(c);if(!d)throw Error('Prepare the credit document first.');
   host.preview(renderDocument(d,host.logo()),{'Invoice #':d.number,Customer:d.customer,Contact:d.contact,_creditDocument:true,_originalInvoice:d.originalNumber,'Gross incl. VAT':-d.gross,Date:d.date});
  }
  async function removeRefund(id){
   const b=book(),p=b.payments.find(p=>A.text(p.id||p['Payment ID'])===id&&p.creditNoteId&&A.num(p.amount)<0);
   if(!p)throw Error('This refund changed or was removed.');
   const year=context().year,signature=fingerprint(p.invoiceId);
   if(context().readOnly||Number(A.iso(p.date).slice(0,4))!==Number(year))throw Error('Switch to the editable year of the refund first.');
   if(!await host.editable([p.date],'Remove mistaken customer refund'))return;
   if(context().readOnly||context().year!==year||fingerprint(p.invoiceId)!==signature)throw Error('The payment ledger changed. Reopen the refund.');
   if(!confirm('Remove this actual refund entry? Do this only if it was recorded by mistake. The removal remains in the audit trail.'))return;
   const live=book(),row=live.payments.find(x=>A.text(x.id||x['Payment ID'])===id);
   live.payments.splice(live.payments.indexOf(row),1);
   live.deleted.push({'Deleted at':new Date().toISOString(),Type:'Customer refund','Record ID':id,Date:p.date,Gross:-p.amount,'Original record':p});
   host.persist();
  }
  function renderLedger(){
   const target=document.getElementById('invoices');if(!target)return;
   target.querySelector('#creditInvoiceRegister')?.remove();
   const p=host.period(),rows=book().creditNotes.filter(c=>A.inRange(c.date||c.Date,p)),section=document.createElement('section');
   section.id='creditInvoiceRegister';section.className='v44-section';
   section.innerHTML=`<div class="v44-section-head"><div><h3>Credit invoices · ${esc(p.label)}</h3><p class="v44-note">Credits reduce sales and the customer balance. The VAT effect follows the selected VAT basis; refunds are separate bank/cash transactions. Existing credits can be prepared for printing without recording them twice.</p></div><button class="green" data-credit-action="new">+ Credit invoice</button></div>${rows.length?`<div class="table-wrap"><table><thead><tr><th>Credit</th><th>Date</th><th>Original invoice</th><th>Total credit</th><th>Max. refundable</th><th></th></tr></thead><tbody>${rows.map(c=>{let refund=0;try{refund=C.refundBalance(book(),c)}catch{}return `<tr><td>${esc(c['Credit note #']||'Existing credit')}</td><td>${esc(A.iso(c.date||c.Date))}</td><td>${esc(c['Invoice #'])}</td><td>${money(c.gross??c.Gross)}</td><td>${money(refund)}</td><td><button class="secondary" data-credit-action="view" data-id="${esc(C.key(c))}">${C.readDocument(c)?'View / PDF':'Prepare document'}</button>${refund>.009?` <button class="secondary" data-credit-action="refund" data-id="${esc(C.key(c))}">Record refund</button>`:''}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="v44-note">No credits dated in this quarter.</p>'}`;
   target.append(section);
   section.onclick=ev=>{const n=ev.target.closest('[data-credit-action]');if(!n)return;try{if(n.dataset.creditAction==='new')open();else if(n.dataset.creditAction==='refund')openRefund(n.dataset.id);else openExisting(n.dataset.id)}catch(error){alert(error.message)}};
  }
  return {open,openExisting,openRefund,show,renderLedger,removeRefund,close};
 }
 root.RenoweetCreditNotesUI={mount,renderDocument};
})(globalThis);
