"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Wrench, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  Plus,
  Search,
  ArrowRight
} from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

const stats = [
  { title: "Jobs Today", value: "12", icon: Wrench, color: "text-primary", bg: "bg-primary/10" },
  { title: "In Progress", value: "08", icon: Clock, color: "text-amber-600 dark:text-amber-500", bg: "bg-amber-500/10" },
  { title: "Delivered", value: "04", icon: CheckCircle2, color: "text-emerald-600 dark:text-emerald-500", bg: "bg-emerald-500/10" },
  { title: "Revenue (Est.)", value: "रू 45K", icon: TrendingUp, color: "text-indigo-600 dark:text-indigo-500", bg: "bg-indigo-500/10" },
];

const activeJobs = [
  { id: "JC-145", customer: "Himalayan Motors", vehicle: "Toyota Hilux", status: "In Progress", variant: "warning", mechanic: "Suman K." },
  { id: "JC-146", customer: "Ram Prasad", vehicle: "Mahindra Scorpio", status: "Inspection", variant: "secondary", mechanic: "Rajesh M." },
  { id: "JC-147", customer: "Sita Devi", vehicle: "TATA Nexon", status: "Quality Check", variant: "default", mechanic: "Suman K." },
  { id: "JC-144", customer: "Gopal Thapa", vehicle: "Hyundai Venue", status: "Ready", variant: "success", mechanic: "Rajesh M." },
];

export default function WorkshopDashboardPage() {
  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/60">
            Workshop Operations
          </p>
          <h1 className="text-2xl font-bold text-foreground">Workshop Overview</h1>
        </div>
        <Link href="/job-order">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold gap-2 shadow-lg">
            <Plus className="h-4 w-4" />
            New Job Card
          </Button>
        </Link>
      </header>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`${stat.bg} p-2 rounded-lg`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Active Jobs Section */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
           <h2 className="text-lg font-bold">Active Job Cards</h2>
           <div className="relative w-full sm:w-72">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search jobs or vehicles..." className="pl-9 h-9 bg-muted/50 border-border" />
           </div>
        </div>

        <Card className="border-border bg-card overflow-hidden">
           <div className="overflow-x-auto">
              <Table>
                 <TableHeader>
                    <TableRow className="bg-muted/50 border-border">
                       <TableHead className="font-bold">JC ID</TableHead>
                       <TableHead className="font-bold">Customer</TableHead>
                       <TableHead className="font-bold">Vehicle</TableHead>
                       <TableHead className="font-bold">Status</TableHead>
                       <TableHead className="font-bold">Mechanic</TableHead>
                       <TableHead className="text-right"></TableHead>
                    </TableRow>
                 </TableHeader>
                 <TableBody>
                    {activeJobs.map((job) => (
                       <TableRow key={job.id} className="border-border hover:bg-muted/30">
                          <TableCell className="font-mono font-bold text-primary">{job.id}</TableCell>
                          <TableCell className="font-medium text-foreground">{job.customer}</TableCell>
                          <TableCell className="text-foreground/70">{job.vehicle}</TableCell>
                          <TableCell>
                             <Badge variant={job.variant as "warning" | "secondary" | "default" | "success"} className="font-bold">{job.status}</Badge>
                          </TableCell>
                          <TableCell className="text-sm">{job.mechanic}</TableCell>
                          <TableCell className="text-right">
                             <Link href={`/portal/job/${job.id}`}>
                                <Button variant="ghost" size="sm" className="h-8 gap-1 text-foreground/60 hover:text-primary">
                                   View
                                   <ArrowRight className="h-3.5 w-3.5" />
                                </Button>
                             </Link>
                          </TableCell>
                       </TableRow>
                    ))}
                 </TableBody>
              </Table>
           </div>
           <div className="p-4 border-t border-border bg-muted/20 text-center">
              <Button variant="link" className="text-primary text-xs h-auto p-0">
                 View All Workshop History
              </Button>
           </div>
        </Card>
      </div>
    </div>
  );
}
