import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "MECHANIC" && (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const mechanicId = (session.user as any).id;
    const body = await req.json();
    const { jobCardId } = body;

    // Check if already clocked into another job
    const existingActive = await prisma.timeClock.findFirst({
      where: { mechanicId, clockOut: null }
    });

    if (existingActive) {
      return NextResponse.json({ error: "Must clock out of current job first", activeId: existingActive.id }, { status: 400 });
    }

    const clockIn = await prisma.timeClock.create({
      data: {
        mechanicId,
        jobCardId,
      }
    });

    return NextResponse.json(clockIn);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to clock in' }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { clockId } = body;

    const clockOut = await prisma.timeClock.update({
      where: { id: clockId },
      data: {
        clockOut: new Date()
      }
    });

    return NextResponse.json(clockOut);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to clock out' }, { status: 500 });
  }
}
