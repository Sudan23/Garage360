import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const customerId = searchParams.get('customerId');

    let whereClause: any = {};
    if (customerId) whereClause.customerId = customerId;

    const appointments = await prisma.appointment.findMany({
      where: whereClause,
      include: {
        customer: {
          include: {
            user: true
          }
        }
      },
      orderBy: { date: 'asc' }
    });
    
    return NextResponse.json(appointments);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch appointments' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { customerId, vehicleId, date, serviceType, notes } = body;

    const appointment = await prisma.appointment.create({
      data: {
        customerId,
        vehicleId,
        date: new Date(date),
        serviceType,
        notes,
      }
    });

    return NextResponse.json(appointment);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create appointment' }, { status: 500 });
  }
}
