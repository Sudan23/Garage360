import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const jobCards = await prisma.jobCard.findMany({
      include: {
        vehicle: true,
        customer: true,
        parts: true,
        labors: true
      },
      orderBy: { createdAt: 'desc' }
    });
    
    return NextResponse.json(jobCards);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch Job Cards' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role === "CUSTOMER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { vehicleId, customerId, locationId, notes } = body;

    const jobCard = await prisma.jobCard.create({
      data: {
        vehicleId,
        customerId,
        locationId,
        status: "AUDIT", // Initial workflow stage
        notes,
      }
    });

    return NextResponse.json(jobCard);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create Job Card' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role === "CUSTOMER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { id, status } = body;

    const updatedJobCard = await prisma.jobCard.update({
      where: { id },
      data: { status }
    });

    return NextResponse.json(updatedJobCard);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to update Job Card status' }, { status: 500 });
  }
}
