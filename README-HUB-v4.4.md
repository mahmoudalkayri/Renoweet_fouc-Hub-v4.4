# Credit invoices and actual refunds — 27 November 2026 · v4.4.4.72

In **Bookkeeping → Sales**, choose **Create credit** beside an original invoice or **+ Credit invoice** in the credit register. Enter the actual settlement/credit date, reason and amount including VAT. Choose all original VAT groups proportionally, or a specific affected group. The preview shows the resulting customer balance and refund due. Issuing creates a numbered credit such as **CR2026-001**, with the original invoice reference, negative document totals and original VAT allocation. The original invoice remains in the ledger.

**Existing credits:** use **View / prepare credit PDF** in the credit ledger, or **Prepare document** in the current-quarter credit register. This adds the document to the existing credit without deducting it again. Reopening a prepared credit does not assign another number or change its saved document details. Credit PDFs use **Creditfactuur-CR2026-001.pdf** and the established Print / PDF and Send workflow.

**Refunds:** a credit is not a cash payment. If the customer already paid, use **Record refund** only when money is actually returned. It creates a dated negative customer-payment entry linked to that credit, with bank reference and method. The cash report shows refunds as cash out; net customer receipts remain available. Edit or remove a mistaken refund from the cash ledger. Refunds are capped at the amount actually owed back and are never inferred from an unpaid invoice.

Fully credited unpaid invoices display **Credited** rather than **Paid**. The false missing-payment warning caused by full crediting is suppressed; genuine payment-ledger errors remain visible. A genuine overpayment caused by a credit displays **Refund due**. A later refund does not overwrite the original receipt date. Credits use their own period and respect closed-period and read-only guards. Sales and income decrease on the credit date; VAT follows the selected accounting basis, so an unpaid invoice under cash basis does not generate a VAT reclaim.

Validation: 34 regression suites and nine interface suites passed. Cases cover full and partial settlement, selected and mixed VAT groups, residual cents, original vs credit quarters, credit numbering and reserved numbers, archived receivables, existing-credit documents without duplication, refunds, stale editors, closed-period/read-only guards, and credit PDF/share routing. Full browser PDF rendering was unavailable.

---

# PDF photo proportions and home cleanup — 25 November 2026 · v4.4.4.71

**Download PDF** now fits each photo and company logo inside its existing frame using explicit proportional dimensions. Landscape, portrait, square and panoramic images stay centered with the full image visible. The PDF conversion works on a separate document: original photos, the preview and saved report data are not rewritten. An image that fails to load stops the export with a message rather than silently producing a broken page. Open a saved report and download it again to use the fix, provided its photos have not been cleared.

The home page no longer shows the fixed **Storage box · €124/month** reminder or the completed **2026 Q3 legacy migration** section. Today's focus uses the available width. Expense records and goals are unchanged; the legacy import tool stays in the package for recovery.

Validation: 33 regression suites and eight interface suites passed, including portrait/landscape containment, captions and logo, original-photo preservation, the Download PDF action, complete page count, A4 sizing and filenames. A synthetic image-fitting PDF was rendered and visually checked. Full browser rendering of the report export was unavailable.

---

# Material deliveries in the schedule — 15 November 2026 · v4.4.4.70

In **Progress Reports → Schedule**, click **Materials** next to an activity. Create a delivery with its expected on-site date or choose an existing milestone. This creates a finish-to-start relationship in the existing schedule. Zero lag allows work to start on the delivery workday, positive lag adds project workdays, and negative lag allows work to start before delivery. If only the finishing work needs the materials, link the finishing activity separately.

Reuse a delivery for several activities. Change its date once via **Open delivery** to update all linked forecasts, then record **Actual finish** on the milestone when materials reach the site. **Edit lag** changes the selected link. **Remove link** leaves the shared delivery available. Previously saved baselines and reports keep their dates. The feature does not create purchases or change BOQ values, invoices, or bookkeeping.

Validation: 33 regression suites and seven interface suites passed, including shared delivery dates, signed lag on a custom workweek, duplicate prevention, frozen reports and baselines, and schedule persistence.

---

# Compact progress-report layout — 15 November 2026 · v4.4.4.69

**Activity progress** shows the schedule ID beside each full BOQ description when an ID is assigned. The separate **Activity schedule** table no longer appears on PDFs. The schedule forecast summary stays, and the optional Gantt gives the timeline with short activity labels. The Schedule tab still shows the detailed dates and float. Previously downloaded PDFs stay as they were; re-exporting a saved report uses this layout with the original report data.

Validation: 33 regression suites and seven interface suites passed. The report preview was checked with and without a Gantt and against saved report data. Live browser PDF rendering was unavailable.

---

# Schedule forecasts and progress reports — 15 November 2026 · v4.4.4.68

In **Progress Reports → Schedule**, set the status date to the last day covered by your update. Record actual dates only for work already done. In **Activities**, enter physical progress. In **Schedule**, enter remaining workdays if you know them; otherwise the forecast estimates them and marks them as estimated. Use **Expected finish** for a date the forecast should not finish before, and **Agreed deadline** to measure lateness without rescheduling the work.

- Add a **calendar exception** for a holiday, site closure or extra working day. A saved baseline keeps the calendar that was used when you saved it.
- **Retain dependencies** keeps unfinished predecessor requirements for remaining work. **Progress override** lets work that has already started continue despite an unfinished predecessor. Neither setting moves recorded actual dates.
- Choose a **handover milestone** to see the activities and links driving handover. Without one, the path leads to overall finish. The Gantt shows these in red; the activity table shows float in working days against overall finish. The report distinguishes handover from overall finish when they differ.

New reports freeze the forecast, baseline comparison and schedule assumptions. The first page shows the key dates and flags; **Include Gantt chart in report** adds the chart pages. Existing reports retain what was originally saved. New PDFs keep the **Project#-PR##-date.pdf** format. The scheduler works at whole-day granularity and does not perform resource leveling or import/export P6 schedules.

Validation: 33 regression suites and seven interface suites passed, including independently checked early dates and float, calendar exceptions, overlapping dependencies, both out-of-sequence rules, and report snapshots. The Gantt SVG was visually checked. Direct comparison in Primavera P6 and live browser PDF export were not verified.

---

# Gantt review with invalid actual dates, and report filenames — 15 November 2026 · v4.4.4.67

When actual dates conflict with the status date or the activity's completion percentage, Schedule lists the affected fields and lets you jump to each one. The chart still shows the selected baseline (or working plan when available) and valid actuals. Forecast bars and finish dates return when the inputs are corrected. The app never changes the recorded dates or completion percentage automatically. If there are no usable dates and a chart is requested, report saving explains how to proceed instead of silently omitting it.

The report chart selection remains optional. Reports which already exist keep their original schedule data; save a new report to include a corrected schedule. New downloads and print-to-PDF suggestions use **Project#-PR##-date.pdf**, for example **P26-045-PR03-2026-11-15.pdf**. If the project reference is blank, the quotation number is used.

Validation: 32 regression suites and seven interface suites passed, including the future-actual-date and incomplete-activity cases, chart fallback, restored forecast, report option and filename. The fallback chart was visually checked as SVG. Live browser PDF export was not verified.

---

# Schedule review Gantt chart — 15 November 2026 · v4.4.4.66

In **Progress Reports → Schedule**, the **Schedule review · Gantt chart** compares the selected baseline and current schedule. Grey shows the baseline, green shows actual dates recorded through the status date, and blue shows the remaining forecast. The work-complete percentage is shown separately; it is not inferred from the length of the actual bar. Dashed amber marks estimated spans where actual dates are missing. The chart includes a date grid, status date, milestone diamonds, WBS labels and dependency arrows. Arrows can be hidden for a cleaner view. The chart can still be used without a baseline.

When saving a report, tick **Include Gantt chart in report** to add separate A4 chart pages. Use **Report details** to make this the default for the project; change the choice on each report before saving. Charts with more than 20 rows continue on a page with the same date scale. Dependency arrows appear on a printed page only when both endpoints are on that page. A saved report retains its own schedule, chart choice and dependency data.

Validation: 32 regression suites and seven interface suites passed. Coverage includes recorded vs estimated actuals, dependencies, work remaining, with and without a baseline, opt-in and opt-out reporting, multipage chart pagination, history and Drive persistence. The generated chart was visually checked as SVG. Live browser PDF rendering was unavailable.

---

# Custom workweeks, WBS and milestones — 14 November 2026 · v4.4.4.65

Each project can choose its own working weekdays in **Progress Reports → Schedule**. Tick any combination, from a one-day week to every day. Durations and relationship lags use those days. Existing baselines retain the workweek saved with them. If an old actual date falls outside the new workweek, the recorded date remains unchanged and the forecast flags it.

Scheduling is optional. Leave it unset, or use **Pause schedule** to keep the plan and baselines while omitting them from new reports. Use **Resume schedule** to continue. A schedule can forecast without a baseline; compare only after saving or selecting one.

- **WBS:** Add phases and subphases, then assign activities and milestones to them. WBS headings organize the project without adding cost or duration.
- **Activity:** Work with a duration and recorded progress.
- **Milestone:** A zero-duration event, such as handover. It can have dependencies and a recorded achievement date. It does not contribute to earned progress.
- **Payment:** Add payment terms even without a schedule. In **Payments**, optionally link a schedule milestone and/or activities to an agreed amount. The report can show the forecast or achieved date. Readiness follows all linked conditions; the agreed due date, amount and paid status remain independent.

WBS paths and milestone dates are frozen in new baseline and report snapshots. Calendars, schedules, milestones and links are included in browser storage, JSON backups and report Drive sync. The OS estimate, quotation and invoice records are not modified.

Validation: 31 regression suites and seven interface suites passed, including custom workweeks, nested WBS, milestone dependencies, linked payments, reports with no baseline or schedule, and Drive persistence. Live browser rendering was unavailable.

---

# Progress Reports scheduling, baselines and forecasts — 14 November 2026 · v4.4.4.64

Open a project in **Progress Reports → Schedule → Set up schedule**. Every active work activity gets an editable, unique schedule ID. Enter a project start, working calendar, and planned duration for each activity. Use **Earliest start** if work cannot begin before a particular date. Add relationships between activities using **FS** (finish to start), **SS** (start to start), **FF** (finish to finish), or **SF** (start to finish), with positive or negative working-day lag. Circular links are rejected. Dates calculate from the network; unlinked work can run in parallel.

1. **Save original baseline** before work starts. The baseline freezes dates, durations, relationships and the current report weights. You can save a named revised baseline later and choose which one to compare. View the baseline to see all of its original dates and dependencies.
2. Enter activity progress in **Activities**. In **Schedule**, set the status date (end of day), record actual starts and finishes, and override remaining workdays where you have better estimates. A blank status date uses the report date. A blank remaining duration uses planned days multiplied by the unfinished share and rounded up. Forecast dates honor finish and remaining-work constraints. For started tasks, actual starts are retained and the remaining work may be delayed by unmet dependencies.
3. **Show timeline** compares the selected baseline and current forecast. The schedule shows planned vs. actual progress on the baseline scope, a forecast finish, and variance in calendar days. Planned progress is spread evenly over each baseline task’s working days. Scope changes are flagged, and new activities are excluded from the baseline progress comparison until you select a baseline that includes them.
4. **Save new report** freezes the schedule forecast and comparison along with the rest of the report. Later date, progress and baseline changes do not rewrite past reports. Plans, baselines and report snapshots are kept in the browser and included in the existing Drive sync and JSON export.

The planner works at whole-day granularity. Monday–Friday is the default, with an every-day option. Start and finish dates in the table are inclusive calendar dates; relationship logic uses workday boundaries. It does not model resource availability, holiday calendars, or P6 file interchange. Missing actual dates and out-of-sequence work are flagged instead of presented as confirmed. Review the forecast before sharing; it does not alter OS, quotes, or invoices.

Validation: 31 regression suites and seven interface suites passed. The added checks cover all relationship types and lag, weekends, circular networks, actuals, revised baselines, archived report snapshots, and persistence with a simulated Drive connection. Live browser rendering was unavailable.

---

# Progress Reports Drive storage — 14 November 2026 · v4.4.4.63

In **Progress Reports → Report storage → Connect / Sync now**, choose the same Google account you use with OS. Your report workspaces, drafts, settings, and attached photos are backed up separately under **Renoweet Data → Progress Reports**. Saved report PDFs are regenerated from their report snapshots; standalone PDFs you downloaded are still separate files.

The browser saves first and works offline. While Drive is connected, edited reports sync after a short pause; when you open on another device, connect with the same account and sync. **Saved to Google Drive ✓** means the revision was read back and verified. If sync is pending, keep the browser copy and reconnect or use Sync now. Export JSON is still available as an independent backup.

Drive revisions are added rather than overwritten. Images are reused across revisions. Separate edits from two devices can merge; if the same draft field changed, review the conflict and choose the draft you want while keeping saved reports from both copies. Different reports created simultaneously can share a report number and remain separate snapshots. A browser deletion or photo cleanup does not permanently delete a verified Drive backup; synced copies may return on the next sync. Keep the Revisions and Images folders together so older records remain recoverable.

The OS and Bookkeeping files and their save paths are unchanged. Progress Reports still opens the invoice tab without creating an invoice or inferring payment amounts.

Validation: 30 regression suites and seven interface suites passed, including simulated Drive API traffic, new-device restore, parallel saves, failed uploads, photo verification and preserving edits made during sync. A live Google account and browser were not used for verification.

---

# Progress Reports and quotation item references — 13 November 2026 · v4.4.4.62

Open **Progress Reports** from the Hub or the shortcut in OS. The page unlocks with your existing OS PIN and lists every project marked **In progress** in the current OS data. It starts from the browser's saved OS copy; **Refresh from Drive** checks the current year's verified Drive file. Local changes still waiting to sync take priority and are labelled as such.

1. Choose an OS project. Its client details and estimate lines are copied into the reporting workspace. Update progress, notes, photos and any reporting milestones.
2. Choose **Save new report** to keep a dated snapshot. Open **Report history** to find earlier reports, reprint them or copy their exact saved percentages. The report workspace remains available when the OS project is completed.
3. Use **Copy draft %** or **Copy last saved %**, then **Open invoice tab in OS**. Review the agreed payment terms and earlier invoices before deciding the amount. The progress app does not issue invoices, change OS records, or infer payments.

Progress defaults to work-value weighting excluding BTW. Draft milestones and weights remain editable. Travel, parking and negative adjustments are excluded from work activities; the report shows the value of the work it describes. **Update estimate from OS** refreshes the draft explicitly and matches existing work by OS line ID, retaining recorded progress, notes, photos and history. Removed work is flagged and excluded from new totals and progress. The quotation table uses the same item references as imported work: for example **1. Begane grond**, **1.1**, **1.2**. The references sit in the description column and do not change estimate data or amounts.

Reports and photos are stored in this browser. **Export backup / Restore JSON** moves them to another device or restores them after browser data is cleared. Export a JSON backup from the standalone app to bring in older reports. The Hub's Drive backup does not contain progress reports. Report history is separate from OS's invoice history.

Validation: 29 regression suites and seven DOM interaction suites passed. The progress check covers OS PIN protection, current-year filtering and refresh, four active jobs, report snapshots and IndexedDB storage, safe estimate refresh, copy percentage and the invoice link. Live browser visual verification was unavailable.

---

# Quotation PDF and estimate groups — 12 November 2026 · v4.4.4.61

Send quotation and Print/PDF now lay out the document after its offscreen logo, photos, and fonts have settled. If the first page layout shifts, the renderer paginates again before capturing. Canvas rendering uses the same viewport as measurement while keeping fixed A4 page dimensions. It still refuses to return a clipped document if content cannot fit.

In **Estimate**, select work lines in the **Group** column, enter a heading such as **Begane grond**, and click **Group selected lines**. Reuse an existing name from the suggestions, or select lines and click **Ungroup selected**. Lines can be mixed with ungrouped work. The quotation prints each group heading once and repeats it with “(vervolg)” when the group continues on the next page. Matching prefixes, such as “Begane grond:”, are omitted from those printed descriptions while the stored descriptions are kept.

Groups are presentation labels on the estimate lines and are saved with the project and XLSX backups. Grouping does not change amounts, BTW, payment allocations, line IDs, or stored estimate order. Existing estimates do not need to be converted; ungrouped lines keep their normal appearance.

Validation: 29 regression suites and six DOM interaction suites passed. The quotation check covers the actual Send and Print/PDF paths with a long quote, delayed images and simulated late reflow, group continuation, prices and BTW, and both XLSX export routes. Live browser PDF rendering was unavailable in this environment.

Repeat the quotation interaction test with `DOM_TEST_MODULE=/path/to/happy-dom/lib/index.js XLSX_TEST_MODULE=/path/to/xlsx.full.min.js npm run test:quotation`.

---

# Saved-project exit warning fix — 31 October 2026 · v4.4.4.60

A queued 250 ms emergency-draft timer could fire while Save was waiting for storage or Drive verification, reactivating the unsaved flag after the project was saved. Save now cancels that timer; verified Drive saves clear the editor flag only when the visible project matches the verified record. Hiding a clean editor no longer creates another dirty draft. A stale flag with no active editor no longer triggers the browser's Leave app warning.

New edits entered while saving are preserved. Edits arriving during the final local-cache verification are captured and included in the next save; a failed sync, a new unsaved project, pending photos and unsaved customer form changes retain exit protection.

**Customers → Add a new project** now remembers the deliberate customer selection and skips the redundant existing-customer confirmation. Manual creation, or changing the selected customer's contact identity, still uses the duplicate-contact safeguard. A new job can have a different work address. Project numbering, customer address locks and financial calculations are retained.

Validation: 29 regression suites and five DOM interaction suites passed. The new race tests cover the pending draft timer, verified dashboard/open-editor exits, page hiding, genuine dirty drafts, both customer-creation routes, edits during Drive/final-cache verification and failed syncs. Live browser visual verification was unavailable because the managed preview service was not running.

Repeat the new check with `DOM_TEST_MODULE=/path/to/happy-dom/lib/index.js npm run test:save-leave`.

---

# Customer details window — 31 October 2026 · v4.4.4.59

In **OS → Customers**, click a customer row or card to open their details. You can edit the name, phone, email and BTW-id, fill missing information and save. Contact changes apply to the projects already grouped under that customer in the selected database. Existing Bookkeeping invoice records and saved invoice-document snapshots are not rewritten.

- Project count and total value remain calculated from the actual projects and cannot be edited here.
- If the customer has a completed project and an existing address, the address is read-only. Different existing project addresses are retained. A missing address can still be filled; it becomes locked once saved for a customer with completed work. Before completion, you can edit the address. An unchanged address is not copied over other existing project addresses.
- **Add a new project** saves the reviewed customer details, then opens a fresh Lead draft with the name, phone, email, address and BTW-id already filled. Change the new project's address in Intake if the new job is at a different location. Saving that project uses the existing Save workflow.
- Starting this draft consumes no project number. The P26-041 numbering policy remains unchanged: numbers are assigned when quotations are issued.
- Closing without saving discards changes only after confirmation. Historical years remain read-only. A customer changed by another device must be reopened before saving; unrelated Drive refreshes keep the form available. A failed local safety save leaves the form open for retry.

Validation: 29 regression suites and four DOM interaction suites passed, including desktop/mobile customer opening, address protection, missing details, prefilled new leads, unchanged project counts/value and financial history, cancelled edits, Drive replacement/stale data, archived years, and local-save retry. The accounting, BTW, partial-invoice, assets and monthly-payment financial engines are unchanged from the attached version. Live browser visual verification was unavailable because the managed preview service was not running.

For the customer interaction check, install Happy DOM or provide its absolute module path: `DOM_TEST_MODULE=/path/to/happy-dom/lib/index.js npm run test:customers`.

---

# Future-project numbers — 30 October 2026 · v4.4.4.58

New project numbers start at **P26-041**, using the existing 40 projects as the opening sequence. No numbers are backfilled onto existing quoted/bookkept projects. Their original project IDs, quotations, invoices, financial history, photos and links are retained.

- Creating or editing a lead does not consume a number. Draft quotations, draft previews and draft PDF downloads do not consume one either.
- **Send quotation** includes the proposed number in the first PDF, then records it when the quotation is successfully handed to WhatsApp/email/native sharing. Cancelling sharing, failing PDF generation or closing a blocked-popup fallback leaves the counter unchanged.
- **Mark sent** also assigns the number and moves the project to Quoted. If you send a PDF manually outside the app, use **Mark sent first**, then **Print / PDF** to obtain the numbered quotation.
- The same number is used on later quotation/invoice prints and the linked Notebook. New unquoted drafts do not expose their long internal IDs on client prints. Existing project prints retain their previous identification.
- Numbers are separate from quotation numbers, invoice numbers and the permanent internal project ID. No financial totals or BTW calculations were changed.
- The 2026 counter opens at 40; the first newly issued quotation receives P26-041. The 2027 sequence starts at P27-001. Sequences can grow beyond 999.
- Numbers remain reserved after project deletion. JSON backups and the XLSX Project Numbers / Project Number Counters sheets preserve the registry and counters; internal IDs still join every record.
- Complete Drive sync before issuing the next quotation from another device. Independently offline devices cannot share a live counter. During a merge, the reference already stored in Drive wins and a conflicting new local reference receives the next free number; internal IDs and invoice amounts stay unchanged. Review a pending number before reprinting after a conflict.

Validation: the complete 29-suite automated check passed, including real mixed-BTW quotation/invoice sharing, 40 unchanged legacy projects, P26-041 issuance, cancelled/failed sends, blocked-popup fallback, Drive object replacement, year rollover, duplicate-number reconciliation, deletion/recovery, and a real XLSX/canonical-checksum round trip. Three additional DOM interaction suites passed for assets and monthly payments/recovery. The accounting, VAT, partial-invoice, company-asset and monthly-payment financial engines remain byte-for-byte unchanged from the supplied working version. Live browser visual verification was unavailable because the managed preview service was not running.

---

# Renoweet Focus Hub v4.4.4

## Company assets and van finance lease — 23 October 2026 · v4.4.4.56

Open **Bookkeeping → Company assets**. One add/edit form stays above a compact, date-ordered monthly table. Asset purchases, their recoverable BTW, monthly depreciation, loan interest, principal and actual bank payments are separate. The asset register and monthly list use the existing yearly Drive data and are included in JSON/XLSX backups; no separate finance database or re-entry of earlier invoices is introduced.

### Set up the supplied van

1. Select bookkeeping year **2026**, open Company assets, and choose **Load van details**. This fills the form; it does not post an asset or confirm payments automatically.
2. Review the purchase and first-use dates, business-use percentage, prior depreciation and residual value. The purchase date initially uses the contract date, 15 August 2025; check it against the actual purchase invoice. September 2025 as the first-use month and €720 prior depreciation follow the supplied 2025 calculation.
3. Gross purchase €15,475.90, invoice BTW €2,685.90, asset cost €12,790, opening 2026 book value €12,070. **BTW already accounted for** prevents another purchase VAT claim. The suggested residual value **€1,990** reproduces the earlier **€180/month over the original five-year period**; it is a mathematical reconstruction, not an independent valuation. Review that estimate before Save.
4. The lender schedule has **52 regular €273.14 instalments**, beginning 16 September 2025. It leaves **€2,000 principal outstanding**, shown separately as the final balloon balance. Its final-payment date is not supplied in the schedule and stays blank until confirmed from the contract. This balance is separate from the depreciation residual value.
5. Save the asset, then review January onward in the monthly table. Check Paid or choose Edit, confirm the actual payment date, total and interest, and Save monthly entry. January 2026 is €100.85 interest + €172.29 principal = €273.14. No old lease payments are silently assumed paid.
6. If affected quarters are closed, the form offers **Reopen affected quarters** through the existing correction workflow. Review and save again after reopening. This keeps closed records protected; adding the old van does not itself create new purchase BTW.

### Monthly records and new assets

The table shows all assets in date order, with year/quarter and text filters. Clicking a checkbox opens that month in the one top editor. Depreciation is included automatically for elapsed months; future months are shown as projections and excluded from actual reports. A changed inclusion needs a reason. A missed lease payment does not switch depreciation off. Saving a payment updates its existing ID; unconfirming retains a recovery copy. Print complete year includes the full monthly schedule and recorded status.

For a new asset, enter its invoice total and BTW (0%, 9% or 21%), recoverable percentage, useful life and estimated residual value. Recoverable BTW is excluded from the asset cost. The ordinary 20%-of-cost annual depreciation ceiling and residual-value floor are enforced; real estate, goodwill and special accelerated-depreciation regimes are outside this ordinary equipment/vehicle workflow. A partial acquisition year starts in the chosen first-use month. Purchases below €450 are flagged for consideration as ordinary expenses.

If a purchase or lease bank payment already exists in Expenses, link that record instead of adding VAT/cash again. Its original invoice amounts, VAT and dates stay intact, and its cost is classified as an asset/payment rather than deducted twice. Existing linked sources cannot be silently detached while keeping a second financial record. VAT-bearing financial-lease payment expenses require review before linking.

For a new finance lease, the form calculates a level-payment schedule from principal, nominal annual interest, term, payment and optional balloon. Monthly confirmation permits the lender's actual interest/amount. The van always uses the supplied exact lender schedule. Confirmed instalments remain independent of later schedule edits.

Dashboard, quarterly profit, VAT, cash, annual planning, the Annual Income Tax Pack and BOD use the same calculations. Depreciation and interest reduce profit once; principal reduces debt; actual bank payments reduce cash. The additional manual-depreciation box in Reports is for other adjustments only. On entering a new year, **Carry assets from previous year** brings forward asset and loan opening values once without repeating purchase VAT or copying old payments.

Validation: **28 automated suites**, all three DOM interaction suites, and a real XLSX write/read round trip. Coverage includes the supplied van's exact schedule and final €2,000 balance, opening values, 0/9/21 BTW, partial/non-recoverable VAT, financial separation, duplicate/link/stale-record checks, month overrides, closed-period enforcement in both UI and Drive, no annual double deductions, year carry-forward, archive overflow, BOD imports and chart totals, printing, optional-upload cancellation, and the existing invoice/partial/final/WhatsApp/recovery tests. A live browser visual preview could not run because the environment's preview supervisor was unavailable; Google authorization and network responses are simulated in the interaction tests.


## Upload waiting, expense linking and recovery controls — 23 October 2026 · v4.4.4.55

**Monthly payments can save while an optional attachment is unfinished.** The old shared upload flag could block every save indefinitely after a stalled upload or Google sign-in popup. Uploads now have an inline status, Cancel upload and a 45-second limit. Google authorization has a separate 30-second limit and reports a closed or blocked popup. Concurrent uploads share authorization and folder creation. Saving without the attachment, closing its editor or replacing its entry card cancels that pending upload; a late result cannot modify another form. Retry the optional attachment later if needed. A file already accepted by Drive may remain there after cancellation, but no abandoned file reference is added to bookkeeping.

**Link existing expense** now opens a searchable table with 25 results per page. Search supplier, description, amount, invoice/payment date or attachment filename. The default includes expenses invoiced or paid in the scheduled month; **Entire selected year** also finds other months. General, Automobile and Fuel expenses are included. Linking adds only the subscription references: it keeps the existing record ID, amounts, BTW, deductions, invoice/payment dates, notes and attachment. Existing links, changed records, duplicate IDs and closed/read-only periods are guarded.

Under **Control → Cancelled and deleted records**, expand the recovery history. Search the year-wide list and use **Delete permanently**, or select multiple copies and **Delete selected permanently**. Confirm and type **DELETE**. These controls remove inactive recovery copies only; they do not change live invoices, payments, expenses or financial totals. Original invoice/payment quarter locks and read-only years are respected. Existing Drive history is retained.

Validation: all **26 automated suites** pass, plus both DOM interaction suites and a real XLSX round trip. New coverage includes stalled uploads, cancel/timeout/retry, late results, closed/blocked authorization, concurrent uploads, 61-result pagination, cross-month payments, stale links, atomic recovery deletion and unchanged live financial data. Existing invoice, partial/final invoice, VAT, quotation sharing, Drive, archive, checksum and year-boundary checks remain included. Live Google sign-in/network responses are simulated in these tests; no live customer data was changed.


## Compact recorded monthly payments — 23 October 2026

Confirmed monthly payments now leave the month's entry cards immediately. The quarterly **Recorded monthly payments** table shows each saved payment's month, invoice date, supplier, amount, BTW, paid status and payment date in compact rows. Existing confirmed payments use this table automatically; no data migration or re-entry is needed. **Edit** opens only that payment in a separate editor. Save updates the same Record ID, closes the editor and returns the entry to the table; Close discards unsaved form changes. Recorded unpaid expenses also move to the table and can be marked paid through Edit.

Each month's entry area contains scheduled or draft payments still to confirm. Skipped entries are under a collapsed section with a Restore action. **Manage subscriptions** keeps its existing controls for future defaults and stopping/resuming payments. The annual report still contains the complete twelve-month history. Optional attachments and deferred bank statements are retained. Closed/read-only payments offer View, with financial editing disabled. Switching year or quarter closes the old payment editor; stale editors cannot recreate removed records.

Validation: all 24 automated suites plus real DOM interaction checks. These include confirm-to-table transitions, reopening/editing without duplicates, cancelling edits, payment history, linking/undo, period locks, stale-record protection, optional uploads, annual printing and 60 completed subscriptions leaving zero October entry cards. Browser cache version: **4.4.4.54**.

## Monthly bank payments — optional attachments, 23 October 2026

Monthly payments no longer require an attachment before confirmation. Review the date, amount, BTW and Paid checkbox, then confirm. You can also edit the resulting monthly expense in the ordinary expense ledger without attaching a file. The attachment rule for other ordinary expenses is unchanged.

The monthly screen and subscription editor now show a real **Attach file (optional)** button and the selected file name, rather than a filename text box. Existing files are preserved, and an attachment can be removed from the form before saving. **Bank statements** at the bottom of Monthly payments accepts the year's statement whenever you are ready. It is saved with that year's bookkeeping and included in the annual printout and JSON/XLSX backups. Adding or removing a statement reference does not create, duplicate or recalculate expenses, BTW or payments; the file itself stays in Drive when removed from the list.

Validation: all 24 automated suites plus actual DOM interaction and real XLSX round-trip checks. New cases cover paid bank expenses with no attachment, retained record IDs on edit, later annual statements, optional file buttons and uploads during autosave. Browser cache version: **4.4.4.53**.

## Monthly payments — 23 October 2026

Open **Bookkeeping → Monthly payments**, next to Expenses (also linked from the expense toolbar). Add a subscription with its supplier, first month, usual day, amount including BTW, expense category and 21%, 9% or 0% BTW. VAT and income-tax deduction percentages remain separate choices. Optionally attach a supplier invoice, policy or contract to the subscription, or add individual files later.

The selected quarter displays its three months. Check the invoice date and gross amount, choose the actual BTW rate, check **Paid** and its payment date when the money has been debited, then choose **Confirm expense**. Confirmation records one ordinary General, Automobile or Fuel expense. An unchecked Paid box records an unpaid supplier invoice: it affects costs/input VAT according to the existing report logic, while cash reports wait for payment. **Save draft** keeps the row out of financial reports. Future schedules never create financial entries automatically. Attachments are optional and can be added later.

**Save changes** updates the same recorded expense, including its original Record ID, instead of adding a second charge. **Link existing expense** connects an expense already entered in that month without changing its financial values or recording it twice. Special VAT or insurance-settlement records should be edited in the normal expense ledger. **Skip month** omits an unneeded occurrence. **Undo recorded expense** removes that ledger entry and keeps its original in the recovery list. Closed quarters and historical read-only years remain protected, including the original invoice/payment dates when moving a payment between quarters.

**Edit subscription** applies new defaults from the chosen month; recorded monthly expenses retain their saved history. **Stop subscription** chooses the first month with no further payments, retaining recorded entries. Resume re-enables the schedule. Dates on the 29th–31st use the last available day of shorter months. **Print complete year** includes all twelve months, with separate recorded, paid, unpaid and scheduled/draft totals. Each line has its actual date, amount, BTW and status. Schedules and confirmed links are saved in the existing yearly Drive database and included in JSON/XLSX backups. In a new year, **Copy subscriptions from the previous year** imports active subscription defaults once, without copying expenses or payments.

Validation: all 24 automated suites pass. Additional real-DOM interaction checks cover creating and editing subscriptions, quarter rows, paid/unpaid confirmation, stops, skips, undo, linking, annual printing, text escaping, closed/read-only controls and refresh during proof upload. Monthly schedules and links also round-trip through the real XLSX writer/reader. Browser cache version: **4.4.4.52**.

## Revised quotations after an issued advance — 22 October 2026

An issued partial invoice no longer locks the project to its original quotation. Change the agreed work, quantities, prices or line VAT treatments in Estimate, then choose **Nieuwe deelfactuur** or **Eindfactuur / resterend bedrag**. New documents use the revised project amounts. The final invoice subtracts each earlier partial invoice's exact net, VAT and gross figures and shows the definitive project total.

The Hub keeps the original customer invoice snapshots, Bookkeeping records, payment entries, dates and original queue rows. When a matching posted Bookkeeping invoice is available, OS stores a separate historical snapshot for deductions; those historical figures do not replace the revised quotation. A changed, reduced or removed estimate line no longer forces the earlier Bookkeeping correction into the quote. Read-only historical rows explain any earlier amounts which no longer fit the current lines or VAT mix. Duplicate, inconsistent, cancelled or wrong-project records still require review; further advances remain capped by the revised overall balance. A revised project total below the amount already invoiced still requires a credit note.

The existing **Bookkeeping-correctie overnemen** action remains available for deliberately correcting an original invoice that was never sent to the client. It is not required for an ordinary quote revision.

Validation: 23 automated suites, including end-to-end OS invoice creation, actual Bookkeeping conversion and payment recording across Q3/Q4, unchanged earlier VAT periods, final net/VAT/gross reconciliation, invoice reopening, saving, Drive recovery, document sharing and quarter archives. Browser cache version: **4.4.4.51**.

## WhatsApp sharing during autosave — 18 October 2026, correction

The previous sharing safeguard treated a new in-memory project object as a changed document. A successful Drive autosave normally creates that new object, so an unchanged quotation could stop with **Het document is gewijzigd** before its PDF was created.

Sharing now checks the stable project ID, selected year, and document fields rather than object identity or sync metadata. Verified saves can finish before or during PDF creation. Actual changes to the document still stop sharing. The preview refreshes after company details load, and the prepared/sent status is applied to the current project record, preserving the result after autosave.

PDF creation no longer depends on animation frames arriving in the original tab after Chrome opens the preparation tab. The print renderer has a timed fallback for background tabs. If PDF creation fails, the preparation tab is closed where permitted and receives a clear stopped message if it remains open. Browser cache version: **4.4.4.50**.

Validation: all 22 automated suites pass. New integration cases run the actual OS Drive adapter while quotation and invoice PDFs are pending, covering object replacement, generated record IDs, property ordering, current-record status updates, and real price changes. Additional DOM checks complete PDF pagination with animation frames disabled. The quote totals, bank text, paid notices, archive fix and financial calculations from the working version are retained.

## Quotation sharing and paid invoice display — 18 October 2026

Quotation and invoice WhatsApp actions reserve their destination window during the button click, before preparing the PDF. This avoids losing the browser's permission to open a tab during asynchronous PDF generation. Desktop opens WhatsApp Web; mobile opens the client's WhatsApp chat through its standard link. Both include the prepared message. Downloaded PDFs must be attached manually in the chat. If pop-ups are blocked, an explicit **Open WhatsApp** link appears after the PDF download.

The quotation message includes its number, the complete quote total (including calculated VAT), and the configured IBAN and account holder as plain, copyable text. The quote total is independent of any partial invoice or remaining balance. The PDF preview is refreshed before generation, and a document edited during generation is stopped rather than shared with mismatching details. Email composition uses the same updated quotation message.

Paid invoice previews in OS and Bookkeeping now show **Deze factuur is volledig betaald.** in the Betaling section instead of bank and payment instructions. Paid invoice WhatsApp messages also show the paid notice. Matching Bookkeeping payment records take precedence over a stale OS status, and a paid partial invoice does not mark another instalment or the final invoice paid. Document totals and stored payment records remain unchanged.

Related fixes: cancelling a native share does not mark a quotation sent or an invoice shared; repeated clicks during PDF creation are ignored; failed PDFs close their empty destination tab; zero-percent quotation advances remain zero when reopening or sharing the quotation. The browser cache version is 4.4.4.49.

Validation: 22 automated suites pass, including new tests for desktop/mobile message links, exact quotation totals, plain bank details, popup blocking, PDF errors and edits, cancelled shares, paid/unpaid previews and separate instalments. Existing invoice, payment, VAT, Drive saving, recovery and archive tests are retained. Actual WhatsApp app delivery is not automated by the Hub and must be confirmed in WhatsApp by the user.

## Quarter archive export fix — 10 October 2026

Closing a quarter creates an XLSX archive before locking its financial records. Scope photo data, saved invoice documents, or long notes could exceed Excel's 32,767-character cell limit and stop that archive. The shared exporter now stores oversized fields as numbered chunks in a **Long Text** sheet and leaves a readable reference in the original cell. The **Canonical JSON** sheet continues to preserve every complete original record, including photos, exact financial amounts, and filing status. Unicode characters remain intact across chunk boundaries.

This fixes quarter-close archives, XLSX downloads, year-end archives, and complete backups. It does not alter the live database or recalculate VAT. If the old error appeared, the archive failed before the quarter lock; the saved filing status and previously verified bookkeeping save remain separate from closing the quarter. After installing this update, reconnect to the same Drive database and retry **Close quarter**. Do not file the government return again for this Hub archive error.

The historical parking review is filtered by the selected year. Viewing 2027 hides the 2026 invoice list; selecting 2026 again restores that review. The correction window remains 1 January through 6 October 2026.

## Nextgenhome doorlopende-post exceptions — 6 October 2026

The owner confirmed that parking on invoices **2026-0101001** (1 January 2026) and **2026-0402003** (4 February 2026) is a genuine doorlopende post. Only untaxed parking on these exact invoice numbers is excluded from the historical 21% parking calculation. Other invoices, including other Nextgenhome invoices, retain their existing treatment.

The parking review lists the two configured exceptions and any matching amounts found in the loaded year. The VAT rate table shows them separately as **Doorlopende posten — niet in 1a / 1b / 1e**, excluding them from that table's turnover total. Work VAT remains included. Original invoice subtotal/gross, payments, receipts and expense records are preserved; this does not migrate supplier expenses or change sent invoice documents. The original revenue/expense ledger is preserved, while the return's turnover display separates these disbursements.

Reload the updated Hub and load the full 2026 year from Drive before using the recalculated Q1 VAT position. Previously quoted Q1 differences and combined payment estimates must be recalculated after this exception.


## Historical parking calculation — 6 October 2026

In Bookkeeping → VAT, **Historical parking correction** reviews all loaded 2026 invoices from 1 January through 6 October, including Q1 and Q2. Load the full 2026 year from Drive so the review can include every invoice. Use the invoice list to compare original and calculated net / VAT figures; the quarter table shows the VAT differences after identifiable proportional credits.

Untaxed parking reimbursements are treated as VAT-inclusive at 21%, preserving the customer's invoice total. Example: €100 work + €21 VAT + €30 parking becomes €124.79 net + €26.21 VAT = €151. A €732 parking reimbursement becomes €604.96 net + €127.04 VAT. The split applies only to parking, leaving work rates and other costs intact.

The engine calculates on copies. Original issued invoice records and previews, OS snapshots, payments, supplier parking expenses, receipt VAT, saving and invoice-opening workflows remain intact. Sales, VAT, profit, annual planning and BOD use the calculated net / VAT figures. This calculation does not create an extra expense for output VAT or invent input VAT on parking receipts.

Already taxed parking is not retaxed. Unknown invoice status, inconsistent original totals, special treatments including reverse charge, and ambiguous old final-invoice deductions / credits appear for individual review. Identified source parking lines on partial and final invoices retain their signed deductions. Old XLSX work lines that omitted separate parking fields are reconciled against the stored invoice total before those recharges are included.

The correction is a historical calculation overlay, not a change to invoices already sent or a filed tax return. Past-quarter differences are shown in their original periods, not automatically added to the current quarter. Cash-basis reports continue using dated payments; the parking review's quarter comparison uses invoice VAT dates. Future invoices after 6 October are outside this historical adjustment.

Validation: all 18 regression suites pass, including the original navigation/reopening and save-protection suites. New coverage checks fixed grand totals, original-record preservation, expenses, mixed rates, partial/final deductions, credits, period boundaries, cash-basis recognition, actual VAT/preview rendering and BOD calculations. Browser engine loading also works without a separately loaded parking asset because the engine is bundled in the accounting script.


## Correcting an unissued partial draft — 1 October 2026

- Print/PDF validates a partial draft without marking it issued or locking it.
- For a draft locked by an earlier Print/PDF action, use Concept heropenen. Confirm that it was never sent or booked. The old snapshot is archived and its number, amount and payment details are preserved. Sent/shared/queued invoices and invoices already in Bookkeeping cannot use this draft action.
- Use BTW wijzigen in Estimate to open the original work lines. Set the painting line to 9% and the flooring line to 21%, then return to Invoice. The partial allocation will use those source rates.
- Legacy lines containing a stored 9% rate retain it even when their treatment field is missing.
- Partial invoice rows describe each work line separately; an optional extra description appears once in the document note.


## BTW allocation for partial invoices — 1 October 2026

- In OS, open Invoice, choose Nieuwe deelfactuur, and enter the amount actually received using Inclusief BTW.
- The estimate lines show their BTW rate, total, previously invoiced amount, remaining balance and allocation to this instalment.
- Laagste BTW eerst is the default: it clears the lowest-rate remaining lines before allocating to the next rate. You can choose Hoogste BTW eerst, Naar verhouding, or Zelf verdelen per regel. Custom line amounts must add up to the instalment and cannot exceed a line balance.
- Each instalment retains its exact source lines, net amount and BTW. Further instalments use only the remaining balances; the final invoice deducts the recorded amounts. Already issued invoices retain their original snapshots.
- Example: €1,120 at 9% plus €2,430 at 21% totals €4,161.10. A €2,080.55 advance clears €1,220.80 at 9% and applies €859.75 to the 21% line. Its BTW is €100.80 + €149.21 = €250.01.


## Additional review fixes — 1 October 2026

- New partial and final invoice drafts use their new fields and invoice numbers immediately.
- An unchanged open editor no longer manufactures repeated saves. Genuine edits made during saving are captured and verified.
- Failed reverse-charge validation leaves the invoice editable; duplicate numbers already in Bookkeeping are blocked.
- Cent allocation across mixed VAT groups cannot create a negative partial line through rounding.

## Invoice and save fixes — 1 October 2026

- Invoice opens even when a partial-invoice draft has no amount yet or has an amount that needs correction. Enter a valid amount before issuing it.
- Edits and payments entered while a Drive save is running remain protected locally and are queued for the next verified save.
- Saves reuse folder/database checks within each operation and skip uploads when the data is unchanged. Fresh identity/revision checks, uploaded checksum verification, closed-period protection and recovery snapshots remain enabled.
- To issue an advance invoice: open the OS project, select Invoice, choose a new partial invoice, enter the amount and issue it. The first partial uses the base invoice number followed by .01. Send that issued invoice to Bookkeeping.


## Mixed BTW rates in OS quotations

- Every Estimate work line now has its own 21%, 9%, BTW verlegd (21% or 9% reference rate), or 0%/vrijgesteld choice.
- Quotation and invoice previews show the BTW treatment beside every line and split the BTW summary by treatment.
- The project-wide BTW selector is now a default for new or legacy lines and for travel; it no longer replaces explicit line choices.
- Line-level BTW data is stored in the OS XLSX, retained in backups, and transferred to Bookkeeping through Line items JSON.
- Mixed documents keep their 21%, 9%, reverse-charge and zero-rated portions separate in Bookkeeping and reports.
- A customer BTW ID is required before a quotation or invoice containing a BTW-verlegd line can be issued, printed, or sent.

## Annual Income Tax Pack

The Reports tab now includes a year-end workspace that keeps the annual tax-preparation records beside the quarterly bookkeeping:

- fixed assets with annual depreciation and closing book value;
- finance leases with cash payment, interest expense, principal repayment and closing debt separated;
- owner deposits and private withdrawals outside business costs;
- 31 December bank, cash, VAT, other assets/liabilities and opening-equity inputs;
- a bank reconciliation and balance-sheet difference check;
- vehicle-use kilometres and a no-private-use evidence confirmation;
- a Dutch-return mapping for revenue, materials, outsourced work, vehicle costs, other costs, assets, liquid funds, receivables, lease debt and private movements.

These records are included in the verified Drive JSON, browser/XLSX backups, year archives, checksums and audit counts. The pack is a preparation and control aid, not an official tax assessment.

Compatibility fix: existing checksummed yearly databases are now authenticated in their original stored shape before the new Tax Pack collections are added. This allows a valid pre-Tax-Pack Drive database to open safely while genuine checksum changes remain blocked.

## Accounting improvements

- Select invoice-basis (`factuurstelsel`) or cash-basis (`kasstelsel`) VAT reporting; invoice-basis remains the safe default.
- Received `BTW verlegd` expenses now show the reverse-charge VAT due and deductible input VAT separately instead of behaving like ordinary 0% expenses.
- Credit notes preserve mixed VAT-category proportions, including taxable, reverse-charge, and 0% lines.
- Q4 supports a reviewed private-use vehicle VAT correction, and Reports supports period depreciation and signed profit adjustments.
- Cash reporting now labels supplier cash paid and net movement clearly, and explains that the result is not a bank balance or free-cash figure.
- Reports now include a year-wide income-tax planning card that combines all four quarters, totals depreciation and adjustments, and tracks a configurable tax reserve against provisional tax already paid.
- The report tables reserve separate space for descriptions and euro amounts so long labels no longer collide with values on narrower screens.
- This tailored build opens on cash-basis VAT reporting unless the user explicitly saves invoice basis.

v4.4.4 keeps the selected quarter authoritative across the Bookkeeping dashboard, Sales, Expenses, Reports, VAT, Control and printed registers. It also separates supplier invoices, insurance contributions, actual Renoweet cash paid, deductible VAT and net business cost.

## Auto & Fuel quarter consistency

- Auto & Fuel now follows the selected quarter and sorts the newest expenses first.
- Fuel and Automobile chosen from the main Expenses form are saved to their matching ledgers and appear in Auto & Fuel immediately.
- Older Fuel/Vehicle entries accidentally stored under General remain visible in the correct Auto & Fuel section and move safely to the matching ledger when edited.

## Project Notebook integration

- The Hub now includes **Project Notebook**, a bilingual site-survey and scope-confirmation tool with filled-report and blank-paper printing.
- Creating or duplicating a notebook project creates one linked Renoweet OS project with a permanent OS Project ID.
- Project Notebook also lists open OS projects whose stage is **Lead** and that have not been queued to Bookkeeping. Select **Work in notebook** to open an existing OS lead without creating a second OS project.
- Duplicate protection uses the permanent OS Project ID first. Manual notebook creation also reuses an exact open OS lead match on project title plus customer or address instead of creating a duplicate.
- Notebook scope, survey checks, measurements, notes, planning and confirmation metadata are stored under the linked OS project's `siteSurvey` contract-basis snapshot. Later notebook saves update that survey/scope data while preserving OS estimates, materials, payments, invoice data and the OS execution checklist.
- The link writes through the existing OS browser safety database and queue. When Renoweet OS is open it accepts updates immediately; otherwise it accepts them on the next OS load and then follows the normal Drive save path.
- OS keeps its existing Google Drive merge, verification, retry and recovery behavior. The notebook does not replace or bypass those safeguards.
- Notebook photos remain local, are included in its JSON backup and are limited to 10 per project. Adding beyond the limit requires confirmation before the oldest photos are removed.
- Deleting a notebook does not delete the linked OS project.

## Focus Hub database

- Focus Hub goals, metrics, reminders, today’s focus and expense-optimizer records save automatically to the private hosted database.
- Existing browser data is migrated into the database the first time the upgraded Hub loads.
- A browser copy remains available for offline work and synchronizes after reconnecting.
- JSON export/import remains available as a user-controlled backup.
- OS, Bookkeeping and BOD business records continue to use their existing Google Drive database.

## Accounting core

- Issued revenue, customer cash, receivables, deductible costs and VAT are calculated independently.
- Dashboard, VAT, Reports and Control use the same canonical formulas.
- Invoices use line items with quantity, net unit price and VAT rate.
- Draft invoices have no permanent number. Issuing allocates the number; issued numbers are immutable.
- Customer payments are separate records and support partial payment.
- Cash received comes only from dated customer-payment records. Older Paid invoices with a paid date are migrated once into the payment ledger.
- Paid invoices with an incorrect existing payment are flagged with the exact difference and an audited repair action instead of being silently changed.
- Credit notes reduce revenue, output VAT and receivables without deleting the issued invoice.
- General, fuel and vehicle entries appear in one expense ledger and calculation path.
- Expenses store invoice VAT, deductible VAT percentage, deductible VAT, income-tax deductible percentage and deductible cost separately.
- Insured expenses store the insurer contribution, payment route, actual business payment, insurer and claim reference without reducing the supplier invoice VAT.
- The selected quarter filters on-screen invoices, payments, expenses, receivables, health controls and reports, not only printed output.
- Permanent Record IDs link invoices, expenses, payments, credit notes and proofs.
- The Accounting Health score checks missing proof, VAT mismatches, duplicate invoice numbers, overdue/partial invoices and unallocated payments.

## Compatibility

Existing v4.3 records are read without a destructive conversion. A legacy Paid invoice with a real paid date receives one explicit, idempotent payment record; a conflicting payment remains untouched until it is reviewed. Legacy Parking and Other values are presented as separate invoice lines while keeping the stored invoice total and VAT intact. New v4.4 fields are saved into the same yearly Google Drive JSON and included in JSON/XLSX archives.

Open `index.html`, then choose **Bookkeeping**. Connect Google Drive as before.

## Project-save and Drive identity recovery update

- The manifest's exact `activeFileId` is authoritative for each yearly database.
- Only `Renoweet-YYYY.json` inside `Renoweet Data/Active` is treated as live; same-named files elsewhere are reported and ignored.
- Duplicate live databases, manifests, or Renoweet data folders stop safely instead of selecting the newest-looking copy.
- Project forms write a protected local draft on every input/change and whenever the page is refreshed, hidden, or closed.
- The Save button verifies the exact Project ID in the browser safety database before closing the editor.
- Google Drive synchronization runs after the local save, shows a separate verified/pending state, and retries interrupted saves after reconnecting.
- Existing Google authorization is reused after a refresh when the browser session still holds a valid token.
- Every invoice renderer shows `Rekeninghouder: Mahmoud Idris` with IBAN `NL45INGB0111929547`.
- OS > Database can install a verified merged recovery JSON. It checks the exact source checksum, creates a Drive Recovery snapshot, and refuses to overwrite a live database that changed after the merge was prepared.
- OS > Database includes a quarter-controlled Legacy XLSX Import workflow. It previews invoices, projects and expenses, creates deterministic internal IDs, treats invoice numbers as duplicate controls, skips records already present, and creates Drive recovery snapshots before importing OS or bookkeeping data.
- Single-project JSON restore remains available under Advanced recovery for isolated lost-project cases; it is no longer the primary migration workflow.


## v4.4.4 payment-timing reconciliation

The dashboard now separates **Paid against Qx invoices** from **Cash received in Qx**. A green Paid invoice can legitimately have zero outstanding while its customer payment is dated in a later quarter; previously that difference was mathematically correct but visually confusing. Sales now shows any portion of an invoice paid outside the selected quarter, adds a Payment timing section with those rows, and lets you edit the payment date through the controlled closed-quarter correction workflow. The dashboard calculation also shows payments applied inside/outside the selected quarter so the cash figure can be traced directly to the dated cash ledger.

## v4.4.2 closed-quarter payment correction fix

- The header **Reopen Qx** button now calls the quarter action without accidentally passing the browser click event as the quarter number. This fixes the no-op reopen/close button behavior.
- Imported invoices marked Paid are no longer auto-migrated into a closed quarter and left only in the browser. Closed-period payment mismatches stay visible until they are deliberately repaired.
- Payment repair, payment edit/removal, and saving a Paid imported invoice can reopen only the affected quarter(s), including a correction that crosses Q1 and Q2. Each reopen is written to the existing audit trail and old quarter archives remain unchanged.
- After a correction, closing the quarter creates a replacement archive while retaining prior archive metadata in history.
- Closed-period protection now checks both the old and new record dates, so moving a record out of a closed quarter cannot bypass the lock.

## Year-first Drive organization and BOD reading update

Open **OS → Database → Organize year** to preview and confirm moving the verified live JSON and existing expense proof folders into `Renoweet Data/YYYY`. The action writes and verifies a Recovery copy of the exact live JSON first, preserves all Drive file IDs, checks the live checksum after moving, and leaves old folders in place. Until this action runs, OS and Bookkeeping continue to read the authoritative file in the legacy `Active` folder. New receipts upload directly to `Renoweet Data/YYYY/Proofs/Q#`.

BOD now separates issued net sales by invoice date, net value of fully settled invoices, and gross customer cash by payment date. Its monthly graphs include zero-activity calendar months. `company-details.txt` controls the company identity and payment details displayed by new quotes, invoices and reports after deployment.

## Bookkeeping-only advance corrections

For a partial invoice sent only to Bookkeeping, save its corrected line items there. In OS, update the actual work-line rates under Estimate, open the original partial invoice and choose **Bookkeeping-correctie overnemen**. The action reads the latest verified Drive database and previews the net, VAT and gross amounts. Confirm that the invoice was never sent to the customer. It archives the old OS document and queue, preserves the invoice number and all existing payment entries, and updates the OS advance from Bookkeeping without sending or reimporting another payment. It requires the same gross amount and matching work-line VAT balances; sent/shared invoices, credits, changed projects and dependent later documents are blocked. Corrections in a closed quarter must first be saved through Bookkeeping's existing correction/reopen workflow.

Do this before another instalment. For a quote of 1120 net at 9% plus 2430 net at 21%, the first gross advance of 2080.55 has line nets 1120 and 710.54, with VAT 100.80 and 149.21 (250.01 total). The next gross instalment of 2000 has VAT 347.11. A final gross balance of 80.55 has VAT 13.98. The whole project reconciles to gross 4161.10 and VAT 611.10.

Create the next instalment with **Nieuwe deelfactuur (.01, .02…)**, enter its amount including VAT and record its received date/method if already paid. Send it to Bookkeeping and import it there once; the payment importer is idempotent. If a payment settles an invoice already in Bookkeeping, use that invoice's **Payment** action instead of creating an additional invoice. Do not enter an already-imported advance payment again.

## Definitive final invoices

**Eindfactuur / resterend bedrag** now produces an **EINDFACTUUR** with a definitive closing statement in OS and Bookkeeping previews and PDFs. Its separate summary shows the indicative estimate captured with the first instalment (when available), final actual project total, each earlier invoiced instalment, and the amount on the final invoice. Invoiced instalments are not labelled paid; unsettled instalments remain separate payment obligations. Only the final invoice's remaining amount and VAT enter Bookkeeping.

Before issuing, update quantities and amounts in **Estimate** to the actual work/materials. Use **Definitieve werkzaamheden / materialen** to edit the final invoice's line descriptions without rewriting the earlier partial invoices or the estimate descriptions. The closing statement is frozen when issued. Existing final snapshots display their stored totals and deductions; a missing historic estimate is omitted rather than guessed. Partial invoices label the project total as estimated, with the definitive total to follow on the final invoice.

## Invoice reopening reliability fix

The closing renderer is bundled into both invoice UI scripts instead of requiring a separate display-script download. This fixes the reproduced final-invoice crash when that asset is unavailable. The relevant scripts and offline cache now use matching release URLs, avoiding an old invoice engine being combined with a new invoice UI. Read-only invoice previews tolerate a previous engine version; issuing stops with a reload instruction when versions differ. Legacy projects without invoice settings are initialized safely when their invoice screen is opened.

The new navigation test executes the actual OS intake/save/tab/history functions with a DOM test surface. It checks repeated close/reopen cycles, partial and frozen final history, missing display assets, mixed cached scripts, absent legacy invoice settings and reopening after payment. All 16 suites, including 1,000 mixed-VAT instalment/final reconciliations, pass. No live financial records are changed by this source update.
