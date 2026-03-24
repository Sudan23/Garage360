"use client"

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, BarChart3, TrendingUp, DollarSign, Wrench, ShieldCheck, Mail, FileDown, Calendar, ArrowUpRight } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const data = [
  { name: 'Jan', revenue: 420000, jobs: 120 },
  { name: 'Feb', revenue: 530000, jobs: 145 },
  { name: 'Mar', revenue: 490000, jobs: 110 },
  { name: 'Apr', revenue: 678000, jobs: 180 },
  { name: 'May', revenue: 810000, jobs: 220 },
  { name: 'Jun', revenue: 950000, jobs: 250 },
];

const users = [
  { name: "Suman Kumar", email: "suman@himalayan.com", role: "Mechanic", status: "Active" },
  { name: "Rajesh Mahto", email: "rajesh@himalayan.com", role: "Mechanic", status: "Active" },
  { name: "Anisha Thari", email: "anisha@himalayan.com", role: "Manager", status: "Active" },
  { name: "Rohan Singh", email: "rohan@himalayan.com", role: "Admin", status: "Active" },
];

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [kpis, setKpis] = useState({ revenue: 3878000, jobs: 1025, activeUsers: 14, completion: 94 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="space-y-8 p-4 md:p-8">
      <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 to-indigo-500 text-transparent bg-clip-text">
            Himalayan Command Center
          </h1>
          <p className="text-muted-foreground mt-1">Real-time metrics, user management, and AI forecasting.</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex gap-3">
          <Button variant="outline" className="gap-2 border-indigo-500/30 hover:bg-indigo-500/10 transition-colors">
            <FileDown className="h-4 w-4 text-indigo-400" /> Export PDF
          </Button>
          <Button className="gap-2 bg-sky-600 hover:bg-sky-500 shadow-lg shadow-sky-600/20">
            <Users className="h-4 w-4" /> Add User
          </Button>
        </motion.div>
      </header>

      <div className="flex gap-4 border-b border-border/50 pb-2">
        {['overview', 'analytics', 'users'].map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={"px-4 py-2 font-medium text-sm transition-all relative " + (activeTab === tab ? 'text-sky-400' : 'text-muted-foreground hover:text-foreground')}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
            {activeTab === tab && (
              <motion.div layoutId="underline" className="absolute bottom-[-9px] left-0 w-full h-[2px] bg-sky-400" />
            )}
          </button>
        ))}
      </div>

      <motion.div 
        variants={containerVariants} 
        initial="hidden" 
        animate="visible"
        key={activeTab}
      >
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'Total Revenue', value: "NPR " + (kpis.revenue).toLocaleString(), icon: DollarSign, color: 'text-emerald-400', progress: '+14.5%' },
                { title: 'Completed Jobs', value: kpis.jobs, icon: Wrench, color: 'text-sky-400', progress: '+8.2%' },
                { title: 'Active Mechanics', value: kpis.activeUsers, icon: Users, color: 'text-indigo-400', progress: 'Steady' },
                { title: 'Completion Rate', value: kpis.completion + "%", icon: TrendingUp, color: 'text-rose-400', progress: '+2.1%' },
              ].map((kpi, idx) => (
                <motion.div key={idx} variants={itemVariants}>
                  <Card className="border-border/50 bg-card/40 backdrop-blur-xl hover:bg-card/60 transition-colors shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">{kpi.title}</CardTitle>
                      <kpi.icon className={"h-5 w-5 " + kpi.color} />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{kpi.value}</div>
                      <p className={"text-xs mt-1 flex items-center " + (kpi.progress.includes('+') ? 'text-emerald-400' : 'text-muted-foreground')}>
                        {kpi.progress} from last month <ArrowUpRight className="h-3 w-3 ml-1" />
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div variants={itemVariants} className="lg:col-span-2">
                <Card className="border-border/50 bg-card/40 backdrop-blur-xl h-[400px] flex flex-col">
                  <CardHeader>
                    <CardTitle>Revenue Overview (H1 2026)</CardTitle>
                    <CardDescription>Monthly service and parts revenue combined.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 min-h-0 pb-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => (value / 1000) + 'k'} />
                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }} itemStyle={{ color: '#e2e8f0' }} />
                        <Area type="monotone" dataKey="revenue" stroke="#38bdf8" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Card className="border-border/50 bg-card/40 backdrop-blur-xl h-[400px] flex flex-col">
                  <CardHeader>
                    <CardTitle>Job Volume</CardTitle>
                    <CardDescription>Processed DVI & Service Cards.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 min-h-0 pb-6">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip cursor={{ fill: '#1e293b' }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }} />
                        <Bar dataKey="jobs" fill="#6366f1" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <motion.div variants={itemVariants}>
             <Card className="border-border/50 bg-card/40 backdrop-blur-xl shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl">System Access Control</CardTitle>
                <CardDescription>Manage user roles, privileges and security logs.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.map((user, i) => (
                    <motion.div 
                      key={user.email}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-xl border border-border/40 bg-muted/20 hover:bg-muted/40 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-semibold text-foreground">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant="outline" className="border-sky-500/30 text-sky-400 bg-sky-500/10">
                          {user.role}
                        </Badge>
                        <Button variant="ghost" size="sm" className="hover:bg-indigo-500/20 hover:text-indigo-400">Manage</Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {activeTab === 'analytics' && (
          <motion.div variants={itemVariants} className="flex flex-col items-center justify-center p-20 text-center border border-dashed border-border/50 rounded-2xl bg-muted/5">
             <div className="p-4 rounded-full bg-indigo-500/10 mb-4 animate-pulse">
                <BarChart3 className="h-8 w-8 text-indigo-400" />
             </div>
             <h2 className="text-2xl font-bold mb-2">Predictive AI Engine</h2>
             <p className="text-muted-foreground max-w-lg">
               Our advanced ML models are analyzing historical parts usage and vehicle lookup data to generate predictive maintenance notifications. Data visualization will be ready shortly.
             </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
