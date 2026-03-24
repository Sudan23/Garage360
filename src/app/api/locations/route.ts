import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const locations = await prisma.location.findMany({
      orderBy: { name: 'asc' }
    });
    return NextResponse.json(locations);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch locations' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "OWNER") {
      return NextResponse.json({ error: "Unauthorized. Owners only." }, { status: 401 });
    }

    const body = await req.json();
    const { name, address } = body;

    const location = await prisma.location.create({
      data: { name, address }
    });

    return NextResponse.json(location);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to create location' }, { status: 500 });
  }
}
