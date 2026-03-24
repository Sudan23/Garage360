import Link from "next/link";

const roles = [
  { id: "customer", label: "Customer", description: "Track your vehicle and view invoices." },
  { id: "mechanic", label: "Mechanic", description: "Access assigned job cards and time logs." },
  { id: "admin", label: "Admin / Accounts", description: "Manage inventory, jobs, and payments." },
];

export default function PortalLoginPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center">
      <div className="grid w-full max-w-4xl gap-6 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 shadow-lg sm:grid-cols-[1.2fr,1fr] sm:p-6">
        <section className="space-y-4 border-b border-slate-800 pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
            Customer Portal Login
          </p>
          <h1 className="text-xl font-semibold text-slate-50 sm:text-2xl">
            Sign in to track your job card
          </h1>
          <p className="text-xs leading-relaxed text-slate-400">
            This is the UI shell for Clerk login. For now, it behaves like a
            clean email / OTP form so we can design the screens before wiring
            real authentication.
          </p>

          <form className="mt-4 space-y-3 text-sm">
            <div className="space-y-1.5">
              <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none ring-0 transition focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400">
                Job Card Number
              </label>
              <input
                type="text"
                placeholder="e.g. JC-145"
                className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 outline-none ring-0 transition focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
              />
            </div>
            <Link href="/portal/dashboard" className="block w-full">
              <button
                type="button"
                className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-sky-500 px-3 py-2 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-sky-400"
              >
                Continue
              </button>
            </Link>
            <p className="text-[11px] text-slate-500">
              By continuing you agree to receive status updates about your
              vehicle at this email address.
            </p>
          </form>
        </section>

        <aside className="space-y-4 text-xs text-slate-300">
          <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-3">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Access Roles
            </div>
            <div className="mt-2 space-y-2">
              {roles.map((role) => (
                <div
                  key={role.id}
                  className="rounded-md border border-slate-800 bg-slate-900/60 px-3 py-2"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-200">
                    {role.label}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {role.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-dashed border-slate-700 bg-slate-950/40 p-3 text-[11px] text-slate-400">
            In the full build, this screen will be replaced by Clerk&apos;s
            hosted login components while preserving this layout and copy.
          </div>
        </aside>
      </div>
    </div>
  );
}

