"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, FileText, Wrench } from "lucide-react";
import Link from "next/link";

const mockJobs = [
  {
    id: "JC-145",
    vehicle: "Toyota Hilux (Ba 3 Pa 2087)",
    status: "In Progress",
    statusVariant: "warning",
    date: "2026-03-11",
    mechanic: "Suman K.",
  },
  {
    id: "JC-132",
    vehicle: "Mahindra Scorpio (Ba 2 Pa 5541)",
    status: "Delivered",
    statusVariant: "success",
    date: "2026-03-05",
    mechanic: "Rajesh M.",
  },
];

export default function CustomerDashboardPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-1">
        <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          Customer Portal
        </p>
        <h1 className="text-2xl font-bold text-foreground">My Vehicle Service History</h1>
        <p className="text-sm text-muted-foreground">
          Track active jobs and view past service records for Himalayan Motors.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {mockJobs.map((job) => (
          <Card key={job.id} className="border-border bg-card hover:border-sky-500/50 transition-colors">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant={job.statusVariant as "warning" | "success"} className="font-bold">
                  {job.status}
                </Badge>
                <span className="text-xs font-mono text-muted-foreground">{job.id}</span>
              </div>
              <CardTitle className="text-lg mt-2">{job.vehicle}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Clock className="h-3 w-3" />
                Service Date: {job.date}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Wrench className="h-4 w-4" />
                  <span>Mechanic: {job.mechanic}</span>
                </div>
                <Link href={`/portal/job/${job.id}`}>
                  <Button variant="ghost" size="sm" className="text-sky-400 hover:text-sky-300 hover:bg-sky-500/10 h-8 gap-1">
                    Details
                    <FileText className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-dashed border-border bg-muted/20">
        <CardContent className="py-8 text-center">
          <p className="text-sm text-muted-foreground">
            Don&apos;t see your job card? Contact us at 9865211850.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
