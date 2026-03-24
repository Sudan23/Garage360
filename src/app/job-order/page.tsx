"use client";

import { useState, useMemo } from "react";
import { Plus, Trash2, ChevronRight, Wrench, User, Car, Phone, Mail, Clock, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

interface JobItem {
  id: string;
  description: string;
  qty: number;
  rate: number;
}

interface ProblemItem {
  id: string;
  description: string;
}

export default function JobOrderPage() {
  const [customerInfo, setCustomerInfo] = useState({
    name: "Himalayan Motors",
    contact: "9865211850",
    email: "rohn.singh95@gmail.com",
    vehicleNumber: "Ba 3 Pa 2087",
    vehicleModel: "HILUX",
    checkIn: "11:30 AM",
    checkOut: "12:15 PM",
    jobCardId: "JC-145",
  });

  const [problems, setProblems] = useState<ProblemItem[]>([
    { id: "1", description: "Engine making unusual noise" },
    { id: "2", description: "Brake pads squeaking" },
  ]);

  const [mechanicFindings, setMechanicFindings] = useState("");

  const [items, setItems] = useState<JobItem[]>([
    { id: "1", description: "Engine Oil", qty: 4, rate: 850 },
    { id: "2", description: "Oil Filter", qty: 1, rate: 1200 },
  ]);

  const addProblem = () => {
    setProblems([...problems, { id: crypto.randomUUID(), description: "" }]);
  };

  const updateProblem = (id: string, description: string) => {
    setProblems(problems.map(p => p.id === id ? { ...p, description } : p));
  };

  const removeProblem = (id: string) => {
    setProblems(problems.filter(p => p.id !== id));
  };

  const addItem = () => {
    setItems([...items, { id: crypto.randomUUID(), description: "", qty: 1, rate: 0 }]);
  };

  const updateItem = (id: string, field: keyof JobItem, value: string | number) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const totalAmount = useMemo(() => {
    return items.reduce((sum, item) => sum + (item.qty * item.rate), 0);
  }, [items]);

  return (
    <div className="flex justify-center animate-in fade-in duration-700">
      <div className="w-full max-w-4xl rounded-2xl border border-border bg-card p-6 shadow-2xl backdrop-blur-xl sm:p-10">
        <header className="mb-8 flex flex-col items-center border-b border-border pb-8">
          <div className="mb-4 flex items-center justify-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/20 bg-primary/5 shadow-sm">
              <Wrench className="h-8 w-8 text-primary" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight text-foreground uppercase">
                Himalayan Motors <span className="text-primary">Pvt. Ltd.</span>
              </div>
              <div className="text-xs text-muted-foreground tracking-wider">
                Choukitol-2, Hetauda, Makwanpur
              </div>
            </div>
          </div>
          <div className="mt-2 rounded-full border border-primary/20 bg-primary/10 px-6 py-1 text-[11px] font-bold tracking-[0.3em] text-primary shadow-inner">
            JOB ORDER ({customerInfo.jobCardId})
          </div>
        </header>

        <section className="mb-8 grid gap-6 sm:grid-cols-2">
          <div className="space-y-4 rounded-xl border border-border/50 bg-accent/5 p-5">
            <div className="flex items-center gap-2 mb-2 text-primary font-semibold text-xs tracking-wider uppercase">
              <User className="h-4 w-4" /> Customer Details
            </div>
            <div className="grid gap-3">
              <div className="flex items-center gap-2">
                <Input 
                  value={customerInfo.name} 
                  onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                  className="h-8 bg-background border-border focus:ring-primary/50 text-xs"
                  placeholder="Customer Name"
                />
              </div>
              <div className="flex items-center gap-2">
                <Input 
                  value={customerInfo.contact} 
                  onChange={(e) => setCustomerInfo({...customerInfo, contact: e.target.value})}
                  className="h-8 bg-background border-border focus:ring-primary/50 text-xs"
                  placeholder="Contact Number"
                />
              </div>
              <div className="flex items-center gap-2">
                <Input 
                  value={customerInfo.email} 
                  onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                  className="h-8 bg-background border-border focus:ring-primary/50 text-xs"
                  placeholder="Email Address"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-border/50 bg-accent/5 p-5">
            <div className="flex items-center gap-2 mb-2 text-primary font-semibold text-xs tracking-wider uppercase">
              <Car className="h-4 w-4" /> Vehicle Details
            </div>
            <div className="grid gap-3">
              <div className="flex items-center gap-2">
                <Input 
                  value={customerInfo.vehicleNumber} 
                  onChange={(e) => setCustomerInfo({...customerInfo, vehicleNumber: e.target.value})}
                  className="h-8 bg-background border-border font-mono focus:ring-primary/50 text-xs"
                  placeholder="Vehicle Number"
                />
              </div>
              <div className="flex items-center gap-2">
                <Input 
                  value={customerInfo.vehicleModel} 
                  onChange={(e) => setCustomerInfo({...customerInfo, vehicleModel: e.target.value})}
                  className="h-8 bg-background border-border focus:ring-primary/50 text-xs"
                  placeholder="Vehicle Model"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Input 
                  value={customerInfo.checkIn} 
                  onChange={(e) => setCustomerInfo({...customerInfo, checkIn: e.target.value})}
                  className="h-8 bg-background border-border focus:ring-primary/50 text-xs"
                  placeholder="Check In"
                />
                <Input 
                  value={customerInfo.checkOut} 
                  onChange={(e) => setCustomerInfo({...customerInfo, checkOut: e.target.value})}
                  className="h-8 bg-background border-border focus:ring-primary/50 text-xs"
                  placeholder="Check Out"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold tracking-widest text-muted-foreground uppercase flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" /> Problems Description
            </h3>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={addProblem}
              className="h-7 border-border bg-background hover:bg-accent text-primary hover:text-primary/80 text-[10px]"
            >
              <Plus className="mr-1 h-3 w-3" /> Add Problem
            </Button>
          </div>
          <div className="space-y-2">
            {problems.map((problem) => (
              <div key={problem.id} className="group flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-accent/10 text-xs font-mono text-muted-foreground">
                  {problems.indexOf(problem) + 1}
                </div>
                <Input 
                  value={problem.description}
                  onChange={(e) => updateProblem(problem.id, e.target.value)}
                  placeholder="Describe the problem..."
                  className="h-8 flex-1 bg-background border-border focus:ring-primary/50 text-xs transition-all"
                />
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => removeProblem(problem.id)}
                  className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-8">
          <h3 className="text-xs font-bold tracking-widest text-muted-foreground uppercase flex items-center gap-2 mb-4">
            <Wrench className="h-4 w-4 text-primary" /> Mechanic Observation / Cause
          </h3>
          <textarea 
            value={mechanicFindings}
            onChange={(e) => setMechanicFindings(e.target.value)}
            className="w-full min-h-[100px] rounded-xl border border-border bg-background p-4 text-xs text-foreground focus:ring-1 focus:ring-primary/30 focus:outline-none placeholder:text-muted-foreground/50 transition-all font-sans"
            placeholder="Technical findings, root cause analysis, and suggested repairs..."
          />
        </section>

        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold tracking-widest text-muted-foreground uppercase flex items-center gap-2">
              Parts, Lubes & Services
            </h3>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={addItem}
              className="h-7 border-border bg-background hover:bg-accent text-primary hover:text-primary/80 text-[10px]"
            >
              <Plus className="mr-1 h-3 w-3" /> Add Item
            </Button>
          </div>
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <table className="w-full border-collapse text-[11px]">
              <thead>
                <tr className="bg-accent/10 text-muted-foreground font-semibold tracking-wider uppercase">
                  <th className="border-b border-r border-border px-4 py-3 text-left w-12 text-[9px]">S.N.</th>
                  <th className="border-b border-r border-border px-4 py-3 text-left">Description</th>
                  <th className="border-b border-r border-border px-4 py-3 text-center w-20">Qty.</th>
                  <th className="border-b border-r border-border px-4 py-3 text-right w-24">Rate (Rs.)</th>
                  <th className="border-b border-border px-4 py-3 text-right w-24">Amount</th>
                  <th className="border-b border-border px-2 py-3 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {items.map((item, index) => (
                  <tr key={item.id} className="group hover:bg-accent/5 transition-colors">
                    <td className="border-r border-border px-4 py-2 font-mono text-muted-foreground">{index + 1}</td>
                    <td className="border-r border-border px-2 py-1">
                      <Input 
                        value={item.description}
                        onChange={(e) => updateItem(item.id, "description", e.target.value)}
                        className="h-7 bg-transparent border-none shadow-none focus-visible:ring-1 focus-visible:ring-primary/30 text-xs px-2"
                        placeholder="Oil, Filters, Brake Pads..."
                      />
                    </td>
                    <td className="border-r border-border px-2 py-1">
                      <Input 
                        type="number"
                        value={item.qty}
                        onChange={(e) => updateItem(item.id, "qty", parseFloat(e.target.value) || 0)}
                        className="h-7 bg-transparent border-none shadow-none text-center focus-visible:ring-1 focus-visible:ring-primary/30 text-xs px-2"
                      />
                    </td>
                    <td className="border-r border-border px-2 py-1">
                      <Input 
                        type="number"
                        value={item.rate}
                        onChange={(e) => updateItem(item.id, "rate", parseFloat(e.target.value) || 0)}
                        className="h-7 bg-transparent border-none shadow-none text-right focus-visible:ring-1 focus-visible:ring-primary/30 text-xs px-2 font-mono"
                      />
                    </td>
                    <td className="px-4 py-2 text-right font-mono text-foreground">
                      {(item.qty * item.rate).toFixed(2)}
                    </td>
                    <td className="px-2 py-2">
                       <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => removeItem(item.id)}
                        className="h-6 w-6 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-accent/5 font-bold">
                  <td colSpan={4} className="border-t border-r border-border px-4 py-3 text-right text-muted-foreground text-xs tracking-widest uppercase">
                    Grand Total (NPR)
                  </td>
                  <td className="border-t border-border px-4 py-3 text-right font-mono text-emerald-600 dark:text-emerald-400 text-sm">
                    {totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td className="border-t border-border px-2 py-3"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        <section className="mt-12 flex flex-col sm:flex-row justify-between gap-12 sm:gap-0 pt-8 border-t border-border">
          <div className="flex flex-col items-center gap-3">
             <div className="h-10 w-48 border-b-2 border-dashed border-border" />
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Customer Signature</span>
              <span className="text-[9px] text-muted-foreground/60">Agreement to terms & costs</span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-3">
             <div className="h-10 w-48 border-b-2 border-dashed border-border" />
            <div className="flex flex-col items-center">
              <span className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">Authorized Workshop Rep</span>
              <span className="text-[9px] text-muted-foreground/60">Verification & Quality Control</span>
            </div>
          </div>
        </section>

        <div className="mt-12 flex justify-center gap-4">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-10 text-xs font-bold uppercase tracking-widest shadow-lg">
            Save Job Card
          </Button>
          <Button variant="outline" className="border-border bg-background hover:bg-accent text-muted-foreground px-8 h-10 text-xs font-bold uppercase tracking-widest">
            Print / PDF
          </Button>
        </div>
      </div>
    </div>
  );
}