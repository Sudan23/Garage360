## Backend TODOs – Himalayan Motors

### Database & Supabase

- [ ] Design and migrate core tables: users/profiles, customers, vehicles, job_cards, job_card_items, job_card_mechanics, mechanic_time_logs, inventory, inventory_movements, parts_consumption, invoices, payments, audit_log.
- [ ] Add enums for job status (check_in, in_progress, qc, delivered) and movement types (sale, return, adjustment, etc.).
- [ ] Create indexes on high-traffic fields (job status, dates, part codes).

### RLS & Auth Integration

- [ ] Decide on final strategy for mapping Clerk users to Supabase (direct mapping table vs custom JWT).
- [ ] Write RLS policies for each table based on user role (admin, mechanic, accountant, customer).
- [ ] Implement helper functions to enforce tenant/user scoping at the database layer.

### Seed Data

- [ ] Insert sample customer and vehicle records reflecting the HILUX JC-145 job order.
- [ ] Seed inventory rows matching the Excel inventory screenshot (Bushing Kit examples, etc.).
- [ ] Seed one or more job_cards and job_card_items mirroring the paper form layout.

### Business Logic

- [ ] Implement server actions or API routes for job card lifecycle (create, update, status transitions).
- [ ] Implement parts consumption logic and automatic stock deduction on job completion.
- [ ] Implement low-stock detection query or materialized view.
- [ ] Implement mechanic time logging operations (start/stop, adjustments).

### Realtime & Storage

- [ ] Enable Supabase Realtime on job_cards, inventory, and chat messages tables.
- [ ] Create storage buckets for job photos and PDF documents.
- [ ] Implement signed URL helpers for secure access to stored files.