import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || ((session.user as any).role !== "OWNER" && (session.user as any).role !== "ADMIN" && (session.user as any).role !== "MANAGER")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const totalRevenueDb = await prisma.bill.aggregate({ _sum: { total: true }, where: { status: "PAID" } });
    const totalJobs = await prisma.jobCard.count();
    const completedJobs = await prisma.jobCard.count({ where: { status: "COMPLETED" } });
    const totalCustomers = await prisma.customerProfile.count();
    
    // Simplistic KPIs
    const dashboardData = {
      revenue: totalRevenueDb._sum.total || 0,
      totalJobs,
      completedJobs,
      totalCustomers,
      completionRate: totalJobs > 0 ? (completedJobs / totalJobs) * 100 : 0
    };

    return NextResponse.json(dashboardData);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 });
  }
}
