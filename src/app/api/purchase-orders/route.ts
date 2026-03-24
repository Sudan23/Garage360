import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { logAuditAction } from '@/lib/audit';

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || ((session.user as any).role !== "ADMIN" && (session.user as any).role !== "OWNER" && (session.user as any).role !== "MANAGER")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const purchaseOrders = await prisma.purchaseOrder.findMany({
      include: {
        supplier: true,
        items: {
          include: {
            inventoryItem: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    
    return NextResponse.json(purchaseOrders);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch POs' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || ((session.user as any).role !== "ADMIN" && (session.user as any).role !== "OWNER" && (session.user as any).role !== "MANAGER")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { supplierId, expectedDate, locationId, items } = body; // items: { inventoryItemId, quantity, cost }[]

    const po = await prisma.purchaseOrder.create({
      data: {
        supplierId,
        expectedDate: expectedDate ? new Date(expectedDate) : null,
        locationId,
        items: {
          create: items.map((item: any) => ({
            inventoryItemId: item.inventoryItemId,
            quantity: item.quantity,
            cost: item.cost,
          }))
        }
      },
      include: { items: true }
    });

    await logAuditAction("CREATE_PO", "PurchaseOrder", `Created PO for supplier ${supplierId}`);

    return NextResponse.json(po);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create PO' }, { status: 500 });
  }
}
