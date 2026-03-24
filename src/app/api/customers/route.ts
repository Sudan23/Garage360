import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role === "CUSTOMER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const customers = await prisma.customerProfile.findMany({
      include: {
        user: true,
        vehicles: true,
      },
      orderBy: { createdAt: 'desc' }
    });
    
    return NextResponse.json(customers);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch customers' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role === "CUSTOMER") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { email, name, phone, address } = body;

    // First check if user exists
    let user = await prisma.user.findUnique({
      where: { email }
    });

    if (user) {
      // User exists, just create/update profile
      const profile = await prisma.customerProfile.upsert({
        where: { userId: user.id },
        update: { phone, address },
        create: { userId: user.id, phone, address }
      });
      return NextResponse.json({ user, profile });
    }

    user = await prisma.user.create({
      data: {
        email,
        name,
        role: "CUSTOMER",
        customerProfile: {
          create: {
            phone,
            address,
          }
        }
      },
      include: {
        customerProfile: true,
      }
    });

    return NextResponse.json(user);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create customer' }, { status: 500 });
  }
}
