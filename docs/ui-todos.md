## UI TODOs – Himalayan Motors

### Global shell & design

- [x] Set up base app shell (header, sidebar, mobile nav) using Tailwind and shadcn/ui.
- [x] Add dark/light theme toggle and persist preference.
- [x] Define typography, spacing, and color tokens suitable for workshop UI.

### Inventory UI (Workshop Dashboard)

- [x] Build `InventoryTable` component matching the Excel screenshot with columns: S.N., Spare Part Name, Model, Service Part Code, OP Quantity Set, OP Rate, Sale Quantity, SP Rate, Profit, OP Quantity Stock, Remarks, Job Card link.
- [x] Implement header band styling (background color, borders) approximating the screenshot.
- [x] Ensure horizontal scroll and good readability on small screens.
- [x] Add simple filters (search by part name, service part code) – UI only.
- [x] Add placeholder entry point for barcode/QR scan (button or icon).

### Job Order UI

- [x] Create `JobOrderLayout` with Himalayan Motors header, address text, and JOB ORDER badge.
- [x] Implement customer/vehicle information section using the HILUX JC-145 example (customer, contact, vehicle model, check-in/out time, job card number).
- [x] Build `ProblemsDescriptionTable` with columns: Problems Description, S.N., Description, Qty., Rate, Amount, plus a TOTAL row.
- [x] Add signature section with lines and labels for Customer and Received.
- [x] Make layout printable (A4-style, minimal color) for future PDF export.

### Customer Portal UI

- [x] Design customer dashboard listing job cards with JC-style status chips.
- [x] Create job detail page showing status timeline, job summary, and items table.
- [x] Implement photo upload UI with preview (no backend wiring yet).
- [x] Implement simple chat thread UI per job (message bubbles, timestamps).
- [x] Build invoices and payments list views (table + mobile cards).

### Workshop Dashboard UI

- [x] Dashboard overview with key metrics cards (jobs today, in progress, delivered).
- [x] Jobs list table with filters by status and date.
- [x] Job detail view that reuses Job Order components in editable form.

### Admin & Analytics UI

- [x] Admin users/roles table (UI only).
- [x] Reports page listing export options (PDF, Excel) with disabled buttons for now.
- [x] Analytics page skeleton with sections for Monthly Jobs, Part Usage, and AI Forecast placeholder.

### PWA & polish

- [x] Design PWA install banner component.
- [x] Add app info page showing logo, app name, and version.