"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Info, Download, Smartphone, Globe, Shield } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <header className="text-center space-y-4">
        <div className="mx-auto h-20 w-20 rounded-2xl bg-sky-500 shadow-xl flex items-center justify-center">
           <Smartphone className="h-10 w-10 text-white" />
        </div>
        <div className="space-y-1">
          <h1 className="text-3xl font-bold">Himalayan Workshop</h1>
          <p className="text-muted-foreground font-mono text-sm">Version 1.2.0-beta</p>
        </div>
      </header>

      {/* PWA Banner Mock */}
      <Card className="border-sky-500/50 bg-sky-500/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2">
           <Badge className="bg-sky-500 text-white">Recommended</Badge>
        </div>
        <CardContent className="p-6 flex flex-col sm:flex-row items-center gap-6">
           <div className="bg-sky-500/20 p-4 rounded-full">
              <Download className="h-8 w-8 text-sky-500" />
           </div>
           <div className="flex-1 text-center sm:text-left space-y-2">
              <h2 className="text-lg font-bold">Install as Web App</h2>
              <p className="text-sm text-muted-foreground">
                 Install this app on your device for a fast, offline-ready experience and push notifications.
              </p>
              <Button className="bg-sky-600 hover:bg-sky-500 text-white font-bold h-9">
                 Add to Home Screen
              </Button>
           </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
         <Card className="border-border bg-card">
            <CardHeader>
               <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Globe className="h-4 w-4 text-sky-500" />
                  Cloud Sync
               </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
               Your workshop data is automatically synced across all devices in real-time.
            </CardContent>
         </Card>
         <Card className="border-border bg-card">
            <CardHeader>
               <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Shield className="h-4 w-4 text-emerald-500" />
                  Secure Access
               </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
               Role-based access control for mechanics, admins, and customers.
            </CardContent>
         </Card>
      </div>

      <Card className="border-border bg-card">
         <CardHeader>
            <CardTitle className="text-sm font-bold flex items-center gap-2">
               <Info className="h-4 w-4 text-amber-500" />
               About Himalayan Motors
            </CardTitle>
         </CardHeader>
         <CardContent className="text-sm text-muted-foreground leading-relaxed">
            Himalayan Motors Pvt. Ltd. is a leading vehicle service center in Hetauda, Makwanpur. 
            This digital platform is part of our commitment to providing modern, transparent, and efficient 
            automotive services to our valued customers.
         </CardContent>
      </Card>

      <footer className="text-center text-xs text-muted-foreground py-8">
         Developed with ❤️ in Nepal
      </footer>
    </div>
  );
}
