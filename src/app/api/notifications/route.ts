import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const notifications = await prisma.notification.findMany({
      where: { userId: (session.user as any).id },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(notifications);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch notifications' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    // Internal API or Admin used to dispatch notifications directly
    const session = await getServerSession(authOptions);
    if (!session || ((session.user as any).role !== "ADMIN" && (session.user as any).role !== "MANAGER")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { userId, title, message, type } = body;

    const notification = await prisma.notification.create({
      data: {
        userId,
        title,
        message,
        type: type || "IN_APP"
      }
    });

    // Assume SMS/WhatsApp integration here using external services
    if (type === "SMS") {
      console.log(`Sending SMS to user ${userId}: ${message}`);
    } else if (type === "WHATSAPP") {
      console.log(`Sending WHATSAPP to user ${userId}: ${message}`);
    }

    return NextResponse.json(notification);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to send notification' }, { status: 500 });
  }
}
