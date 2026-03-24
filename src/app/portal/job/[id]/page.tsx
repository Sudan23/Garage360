"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { 
  CheckCircle2, 
  Circle, 
  MessageSquare, 
  Camera, 
  ChevronLeft,
  Wrench,
  User,
  MapPin
} from "lucide-react";
import Link from "next/link";

const steps = [
  { id: 1, title: "Vehicle Received", status: "complete", time: "11:30 AM" },
  { id: 2, title: "Inspection & Quote", status: "complete", time: "11:45 AM" },
  { id: 3, title: "Service in Progress", status: "current", time: "In Progress" },
  { id: 4, title: "Quality Check", status: "upcoming", time: "Pending" },
  { id: 5, title: "Ready for Delivery", status: "upcoming", time: "Pending" },
];

export default function JobDetailPage({ params: _params }: { params: { id: string } }) {
  // In a real app, params is an async search param in Next.js 15+, but for UI mock we'll just use the ID
  const id = "JC-145"; 

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Link href="/portal/dashboard">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
        </Link>
        <h1 className="text-xl font-bold">Job Status: {id}</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          {/* Timeline */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Service Timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {steps.map((step, index) => (
                <div key={step.id} className="relative flex gap-4">
                  {index !== steps.length - 1 && (
                    <div className="absolute left-[11px] top-[24px] h-[calc(100%-12px)] w-[2px] bg-border" />
                  )}
                  <div className="z-10 mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-background ring-4 ring-background">
                    {step.status === "complete" ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : step.status === "current" ? (
                      <div className="h-3 w-3 animate-pulse rounded-full bg-sky-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground/30" />
                    )}
                  </div>
                  <div className="flex flex-1 items-center justify-between pb-4">
                    <div>
                      <h3 className={`font-semibold ${step.status === "upcoming" ? "text-muted-foreground" : "text-foreground"}`}>
                        {step.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">{step.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Photos */}
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Vehicle Photos</CardTitle>
              <Button variant="outline" size="sm" className="h-8 gap-2 border-slate-800 bg-slate-900/50">
                <Camera className="h-3.5 w-3.5" />
                Upload
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-video rounded-lg bg-muted flex items-center justify-center border border-border overflow-hidden group relative">
                    <span className="text-[10px] text-muted-foreground">Vehicle Image {i}</span>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <Button size="sm" variant="secondary" className="scale-75">View</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Chat */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground text-center">Workshop Chat</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-[200px] overflow-y-auto rounded-lg border border-border bg-muted/10 p-4 space-y-3">
                <div className="flex flex-col gap-1 items-end">
                   <div className="rounded-2xl rounded-tr-none bg-sky-600 px-3 py-2 text-sm text-white max-w-[80%]">
                      Can I get an update on the brake pads?
                   </div>
                   <span className="text-[10px] text-muted-foreground">11:50 AM</span>
                </div>
                <div className="flex flex-col gap-1 items-start">
                   <div className="rounded-2xl rounded-tl-none bg-muted px-3 py-2 text-sm text-foreground max-w-[80%]">
                      Yes, we are currently replacing them. Should be ready by 1:00 PM.
                   </div>
                   <span className="text-[10px] text-muted-foreground">11:55 AM</span>
                </div>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-muted-foreground">
                  Type a message...
                </div>
                <Button size="icon" className="bg-sky-600 hover:bg-sky-500">
                  <MessageSquare className="h-4 w-4 text-white" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <aside className="space-y-6">
          {/* Job Info */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Job Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <User className="h-4 w-4 text-sky-500 mt-1" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Customer</p>
                  <p className="text-sm font-medium">Himalayan Motors</p>
                </div>
              </div>
              <Separator className="bg-border" />
              <div className="flex items-start gap-3">
                <Wrench className="h-4 w-4 text-sky-500 mt-1" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Vehicle</p>
                  <p className="text-sm font-medium">Toyota Hilux</p>
                  <p className="text-xs text-muted-foreground font-mono">Ba 3 Pa 2087</p>
                </div>
              </div>
              <Separator className="bg-border" />
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-sky-500 mt-1" />
                <div>
                  <p className="text-[10px] uppercase font-bold text-muted-foreground">Location</p>
                  <p className="text-sm font-medium">Hetauda Workshop</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Estimated Cost */}
          <Card className="border-border bg-card overflow-hidden">
            <div className="bg-emerald-500/10 px-4 py-2 border-b border-emerald-500/20">
               <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">Estimated Cost</span>
            </div>
            <CardContent className="py-4">
               <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground font-medium">Total Balance</span>
                  <span className="text-lg font-bold text-emerald-500">रू 4,500.00</span>
               </div>
               <Button className="w-full mt-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-9">
                  View Invoice
               </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
