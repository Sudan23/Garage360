import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { logAuditAction } from '@/lib/audit';

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || ((session.user as any).role !== "ADMIN" && (session.user as any).role !== "MANAGER")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const resolvedParams = await params;
    const { id } = resolvedParams;

    const po = await prisma.purchaseOrder.findUnique({
      where: { id },
      include: { items: true }
    });

    if (!po) return NextResponse.json({ error: "PO not found" }, { status: 404 });
    if (po.status === "RECEIVED") return NextResponse.json({ error: "Already received" }, { status: 400 });

    const updatedPo = await prisma.$transaction(async (tx) => {
      const updated = await tx.purchaseOrder.update({
        where: { id },
        data: { status: "RECEIVED" }
      });

      for (const item of po.items) {
        // Also compute minMarginAlert later or leave it as a static property
        // For now, we update stock and cost
        await tx.inventoryItem.update({
          where: { id: item.inventoryItemId },
          data: {
            stock: { increment: item.quantity },
            cost: item.cost 
          }
        });
      }

      return updated;
    });

    await logAuditAction("RECEIVE_PO", "PurchaseOrder", `Received PO ${id} and updated stock`);

    return NextResponse.json(updatedPo);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to receive PO' }, { status: 500 });
  }
}
