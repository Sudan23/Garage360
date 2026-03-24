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
    const regNo = searchParams.get('regNo');

    let whereClause: any = {};
    if (customerId) whereClause.customerId = customerId;
    if (regNo) whereClause.regNo = { contains: regNo, mode: 'insensitive' };

    const vehicles = await prisma.vehicle.findMany({
      where: whereClause,
      include: {
        customer: {
          include: {
            user: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    
    return NextResponse.json(vehicles);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch vehicles' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role === "CUSTOMER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { regNo, vin, make, model, year, engine, customerId } = body;

    const vehicle = await prisma.vehicle.create({
      data: {
        regNo,
        vin,
        make,
        model,
        year: parseInt(year),
        engine,
        customerId,
      }
    });

    return NextResponse.json(vehicle);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create vehicle' }, { status: 500 });
  }
}
