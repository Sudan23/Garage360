import Link from "next/link";
import { 
  Terminal, 
  Wrench, 
  UserCircle, 
  ShieldCheck, 
  LayoutDashboard,
  Box
} from "lucide-react";
import { Button } from "@/components/ui/button";

const cards = [
  {
    title: "Workshop Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    description: "Manage workshop operations, track active job cards, and view key performance metrics.",
    color: "text-amber-500",
    bg: "bg-amber-500/10"
  },
  {
    title: "Spare Parts Inventory",
    href: "/inventory",
    icon: Box,
    description: "Real-time stock register with search, filters, and barcode scanning support.",
    color: "text-sky-500",
    bg: "bg-sky-500/10"
  },
  {
    title: "Customer Portal",
    href: "/portal",
    icon: UserCircle,
    description: "Client-facing portal to track vehicle service status, view photos, and chat with the workshop.",
    color: "text-indigo-500",
    bg: "bg-indigo-500/10"
  },
  {
    title: "Job Order Form",
    href: "/job-order",
    icon: Wrench,
    description: "Digital job card creation matching the Himalayan Motors JC-145 physical format.",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10"
  },
  {
    title: "Admin Console",
    href: "/admin",
    icon: ShieldCheck,
    description: "Manage system users, staff roles, and view workshop-wide analytics and reports.",
    color: "text-rose-500",
    bg: "bg-rose-500/10"
  },
];

export default function Home() {
  return (
    <div className="space-y-12 py-4">
      <section className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
          <Terminal className="h-3 w-3" />
          Powered by Himalayan Motors Cloud
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Workshop <span className="text-primary">Management</span>
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          The ultimate digital companion for Himalayan Motors workshop dealers. 
          Manage inventory, track jobs, and WOW your customers with real-time updates.
        </p>
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link href="/dashboard">
             <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-12 px-8 shadow-lg">
                Go to Dashboard
             </Button>
          </Link>
          <Link href="/portal">
             <Button size="lg" variant="outline" className="border-border bg-background h-12 px-8">
                Customer View
             </Button>
          </Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5"
          >
            <div className="space-y-4">
              <div className={`inline-flex p-3 rounded-xl ${card.bg}`}>
                <card.icon className={`h-6 w-6 ${card.color}`} />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {card.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
              </div>
            </div>
            <div className="mt-8 flex items-center text-xs font-bold uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity">
              Explore Module
              <span className="ml-2">→</span>
            </div>
          </Link>
        ))}
      </section>

      <footer className="pt-12 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
        <div>© 2026 Himalayan Motors Pvt. Ltd. | Hetauda, Nepal</div>
        <div className="flex gap-6">
           <Link href="/about" className="hover:text-primary">About App</Link>
           <a href="#" className="hover:text-primary">Documentation</a>
           <a href="#" className="hover:text-primary">Support</a>
        </div>
      </footer>
    </div>
  );
}
