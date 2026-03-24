import prisma from '@/lib/prisma';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { headers } from "next/headers";

export async function logAuditAction(action: string, resource: string, details?: string) {
  try {
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id;
    const headerList = await headers();
    const ipAddress = headerList.get("x-forwarded-for") || headerList.get("x-real-ip") || "Unknown";

    await prisma.auditLog.create({
      data: {
        userId: userId as string | undefined,
        action,
        resource,
        details,
        ipAddress,
      }
    });
  } catch (error) {
    console.error("Failed to write audit log:", error);
  }
}
