import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const orders = await prisma.order.findMany({ include: { owner: true, parts: true } });
  return NextResponse.json(orders);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });

  const body = await req.json();
  const { number, title, description, destination, parts } = body;

  if (!number || !title || !destination || !Array.isArray(parts) || parts.length === 0) {
    return new NextResponse("Invalid", { status: 400 });
  }

  const order = await prisma.order.create({
    data: {
      number, title, description: description || "", destination,
      ownerId: session.user.id,
      parts: { create: parts.map((p: any) => ({
        partName: p.partName,
        qtyRequired: Number(p.qtyRequired || 0),
        qtyPrinting: Number(p.qtyPrinting || 0),
        qtyDone: Number(p.qtyDone || 0)
      })) }
    }
  });

  return NextResponse.json({ id: order.id });
}
