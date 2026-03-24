import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(coupons);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch coupons' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || ((session.user as any).role !== "ADMIN" && (session.user as any).role !== "OWNER" && (session.user as any).role !== "MANAGER")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { code, type, value, conditions, expiry } = body;

    const coupon = await prisma.coupon.create({
      data: {
        code,
        type, // PERCENT, FLAT
        value: parseFloat(value),
        conditions,
        expiry: expiry ? new Date(expiry) : null,
      }
    });

    return NextResponse.json(coupon);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create coupon' }, { status: 500 });
  }
}
