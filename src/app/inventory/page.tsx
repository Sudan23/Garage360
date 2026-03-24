"use client"

import { useState } from "react";
import { Plus, ScanBarcode, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const initialRows = [
  {
    sn: 1,
    name: "Bushing Kit",
    model: "SCORPIO JEEP-VOLCON",
    code: "VR-5675",
    opQtySet: 4,
    opRate: 350,
    saleQty: 2,
    spRate: 550,
    profit: 200,
    opQtyStock: 2,
    remarks: "Job Card (JC-145)",
  },
  {
    sn: 2,
    name: "Bushing Kit",
    model: "SCORPIO JEEP-VOLCON",
    code: "VR-5674",
    opQtySet: 4,
    opRate: 800,
    saleQty: 3,
    spRate: 1400,
    profit: 600,
    opQtyStock: 1,
    remarks: "Job Card (JC-186)",
  },
];

export default function InventoryPage() {
  const [items, setItems] = useState(initialRows);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newItem, setNewItem] = useState({
    name: "",
    model: "",
    code: "",
    opQtySet: "",
    opRate: "",
    spRate: "",
    remarks: "",
  });

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const opQty = parseFloat(newItem.opQtySet) || 0;
    const opRate = parseFloat(newItem.opRate) || 0;
    const spRate = parseFloat(newItem.spRate) || 0;
    
    const itemToAdd = {
      sn: items.length + 1,
      name: newItem.name,
      model: newItem.model,
      code: newItem.code,
      opQtySet: opQty,
      opRate: opRate,
      saleQty: 0,
      spRate: spRate,
      profit: spRate - opRate,
      opQtyStock: opQty,
      remarks: newItem.remarks,
    };

    setItems([...items, itemToAdd]);
    setNewItem({
      name: "",
      model: "",
      code: "",
      opQtySet: "",
      opRate: "",
      spRate: "",
      remarks: "",
    });
    setIsDialogOpen(false);
  };

  const removeItem = (sn: number) => {
    setItems(items.filter(item => item.sn !== sn).map((item, idx) => ({...item, sn: idx + 1})));
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
            Workshop Dealer Inventory Management
          </p>
          <h1 className="text-xl font-bold text-foreground sm:text-2xl">
            Spare Parts Stock Register
          </h1>
          <p className="text-xs text-muted-foreground">
            Stock levels and movement for Himalayan Motors workshop.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 gap-2 border-border bg-background">
            <ScanBarcode className="h-4 w-4" />
            <span className="hidden sm:inline">Scan</span>
          </Button>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger render={
              <Button size="sm" className="h-9 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg">
                <Plus className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Add Part</span>
              </Button>
            } />
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Spare Part</DialogTitle>
                <DialogDescription>
                  Enter the details of the new spare part to add it to the inventory.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddItem} className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right text-xs text-foreground font-semibold">Name</Label>
                  <Input 
                    id="name" 
                    value={newItem.name}
                    onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                    className="col-span-3 h-8 text-xs border-border bg-background text-foreground" 
                    required 
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="model" className="text-right text-xs text-foreground font-semibold">Model</Label>
                  <Input 
                    id="model" 
                    value={newItem.model}
                    onChange={(e) => setNewItem({...newItem, model: e.target.value})}
                    className="col-span-3 h-8 text-xs border-border bg-background text-foreground" 
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="code" className="text-right text-xs text-foreground font-semibold">Code</Label>
                  <Input 
                    id="code" 
                    value={newItem.code}
                    onChange={(e) => setNewItem({...newItem, code: e.target.value})}
                    className="col-span-3 h-8 text-xs border-border bg-background text-foreground" 
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="qty" className="text-right text-xs text-foreground font-semibold">OP Qty</Label>
                  <Input 
                    id="qty" 
                    type="number"
                    value={newItem.opQtySet}
                    onChange={(e) => setNewItem({...newItem, opQtySet: e.target.value})}
                    className="col-span-3 h-8 text-xs border-border bg-background text-foreground" 
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="opRate" className="text-right text-xs text-foreground font-semibold">OP Rate</Label>
                  <Input 
                    id="opRate" 
                    type="number"
                    value={newItem.opRate}
                    onChange={(e) => setNewItem({...newItem, opRate: e.target.value})}
                    className="col-span-3 h-8 text-xs border-border bg-background text-foreground" 
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="spRate" className="text-right text-xs text-foreground font-semibold">SP Rate</Label>
                  <Input 
                    id="spRate" 
                    type="number"
                    value={newItem.spRate}
                    onChange={(e) => setNewItem({...newItem, spRate: e.target.value})}
                    className="col-span-3 h-8 text-xs border-border bg-background text-foreground" 
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="remarks" className="text-right text-xs text-foreground font-semibold">Remarks</Label>
                  <Input 
                    id="remarks" 
                    value={newItem.remarks}
                    onChange={(e) => setNewItem({...newItem, remarks: e.target.value})}
                    className="col-span-3 h-8 text-xs border-border bg-background text-foreground" 
                  />
                </div>
                <DialogFooter>
                  <Button type="submit" size="sm" className="h-8 text-xs">Save Part</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by part name or code..."
            className="pl-9 bg-background border-border focus-visible:ring-primary"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-9 border-border bg-background">
            Filters
          </Button>
          <Button variant="outline" size="sm" className="h-9 border-border bg-background">
            Export
          </Button>
        </div>
      </div>

      <section className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border bg-muted/50 px-4 py-2 text-center text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          Workshop Dealer Inventory Management
        </div>
        <div className="overflow-x-auto">
          <Table className="min-w-full text-[11px]">
            <TableHeader>
              <TableRow className="bg-muted hover:bg-muted border-border">
                <TableHead className="h-9 border-r border-border font-bold text-foreground px-2">S.N.</TableHead>
                <TableHead className="h-9 border-r border-border font-bold text-foreground px-2">Spare Part Name</TableHead>
                <TableHead className="h-9 border-r border-border font-bold text-foreground px-2">Model</TableHead>
                <TableHead className="h-9 border-r border-border font-bold text-foreground px-2">Service Part Code</TableHead>
                <TableHead className="h-9 border-r border-border font-bold text-foreground px-2 text-center">OP Qty Set</TableHead>
                <TableHead className="h-9 border-r border-border font-bold text-foreground px-2 text-center">OP Rate</TableHead>
                <TableHead className="h-9 border-r border-border font-bold text-foreground px-2 text-center">Sale Qty</TableHead>
                <TableHead className="h-9 border-r border-border font-bold text-foreground px-2 text-center">SP Rate</TableHead>
                <TableHead className="h-9 border-r border-border font-bold text-foreground px-2 text-center text-emerald-500">Profit</TableHead>
                <TableHead className="h-9 border-r border-border font-bold text-foreground px-2 text-center">Stock</TableHead>
                <TableHead className="h-9 font-bold text-foreground px-2">Remarks</TableHead>
                <TableHead className="h-9 px-2 w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="bg-background">
              {items.map((row) => (
                <TableRow key={row.sn} className="hover:bg-muted/50 border-border group transition-colors">
                  <TableCell className="border-r border-border px-2 py-2 font-medium">{row.sn}</TableCell>
                  <TableCell className="border-r border-border px-2 py-2">{row.name}</TableCell>
                  <TableCell className="border-r border-border px-2 py-2 text-muted-foreground">{row.model}</TableCell>
                  <TableCell className="border-r border-border px-2 py-2 font-mono">{row.code}</TableCell>
                  <TableCell className="border-r border-border px-2 py-2 text-center">{row.opQtySet}</TableCell>
                  <TableCell className="border-r border-border px-2 py-2 text-center">रू {row.opRate}</TableCell>
                  <TableCell className="border-r border-border px-2 py-2 text-center">{row.saleQty}</TableCell>
                  <TableCell className="border-r border-border px-2 py-2 text-center">रू {row.spRate}</TableCell>
                  <TableCell className="border-r border-border px-2 py-2 text-center font-bold text-emerald-600 dark:text-emerald-500">+रू {row.profit}</TableCell>
                  <TableCell className="border-r border-border px-2 py-2 text-center">
                    <span className={`rounded-full px-1.5 py-0.5 font-bold ${row.opQtyStock < 2 ? 'bg-destructive/10 text-destructive' : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-500'}`}>
                      {row.opQtyStock}
                    </span>
                  </TableCell>
                  <TableCell className="px-2 py-2 text-primary hover:underline cursor-pointer">
                    {row.remarks}
                  </TableCell>
                  <TableCell className="px-2 py-2">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => removeItem(row.sn)}
                      className="h-7 w-7 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="border-t border-border bg-muted/30 px-4 py-2 text-[10px] text-muted-foreground flex justify-between items-center">
          <span>Showing {items.length} spare parts</span>
          <span className="flex items-center gap-1 italic">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Stock data synced from Himalayan Motors cloud
          </span>
        </div>
      </section>
    </div>
  );
}