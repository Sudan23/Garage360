import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { logAuditAction } from '@/lib/audit';

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || ((session.user as any).role !== "ADMIN" && (session.user as any).role !== "CASHIER" && (session.user as any).role !== "OWNER")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { jobCardId, couponCode } = body;

    const jobCard = await prisma.jobCard.findUnique({
      where: { id: jobCardId },
      include: { parts: true, labors: true }
    });

    if (!jobCard) return NextResponse.json({ error: "Job Card not found" }, { status: 404 });
    if (jobCard.status !== "BILL" && jobCard.status !== "COMPLETED") {
      // Typically, workflow requires moving to BILL status first, but we can generate anytime or auto-move
    }

    // 1. Calculate Parts & Labor totals
    const partsTotal = jobCard.parts.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    const laborTotal = jobCard.labors.reduce((sum, l) => sum + (l.rate * l.hours), 0);
    const subTotal = partsTotal + laborTotal;

    // 2. Validate and Apply Coupon
    let discountAmount = 0;
    let couponId = null;

    if (couponCode) {
      const coupon = await prisma.coupon.findUnique({ where: { code: couponCode } });
      if (coupon && (!coupon.expiry || new Date() < coupon.expiry)) {
        couponId = coupon.id;
        if (coupon.type === "PERCENT") {
          discountAmount = subTotal * (coupon.value / 100);
        } else if (coupon.type === "FLAT") {
          discountAmount = coupon.value;
        }
      }
    }

    // 3. Nepal VAT 13% Calculation (applied to discounted subtotal)
    const discountedTotal = subTotal - discountAmount;
    const taxRate = 13.0; // 13% standard
    const taxAmount = discountedTotal * (taxRate / 100);
    const total = discountedTotal + taxAmount;

    const bill = await prisma.bill.create({
      data: {
        jobCardId,
        subTotal,
        discount: discountAmount,
        taxRate,
        taxAmount,
        total,
        status: "UNPAID",
        couponId,
      }
    });

    await logAuditAction("GENERATE_BILL", "Bill", `Generated bill for JobCard ${jobCardId} for ${total} NPR`);

    return NextResponse.json(bill);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to generate bill' }, { status: 500 });
  }
}
