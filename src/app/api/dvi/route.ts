import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || ((session.user as any).role === "CUSTOMER" || (session.user as any).role === "CASHIER")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { jobCardId, vehicleId, notes, items, media } = body;
    // items: { category, name, status, notes }[]
    // media: { url, type, caption }[]

    const inspection = await prisma.inspection.create({
      data: {
        jobCardId,
        vehicleId,
        notes,
        items: {
          create: items.map((item: any) => ({
            category: item.category,
            name: item.name,
            status: item.status,
            notes: item.notes,
          }))
        },
        media: {
          create: media.map((m: any) => ({
            url: m.url,
            type: m.type,
            caption: m.caption,
          }))
        }
      },
      include: {
        items: true,
        media: true
      }
    });

    return NextResponse.json(inspection);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to save DVI' }, { status: 500 });
  }
}
