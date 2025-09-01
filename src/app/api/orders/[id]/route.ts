import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

type Params = { params: { id: string } };

export async function GET(_: Request, { params }: Params) {
  const order = await prisma.order.findUnique({ where: { id: params.id }, include: { owner: true, parts: true } });
  if (!order) return new NextResponse("Not found", { status: 404 });
  return NextResponse.json(order);
}

export async function PATCH(req: Request, { params }: Params) {
  const session = await auth();
  if (!session?.user?.id) return new NextResponse("Unauthorized", { status: 401 });

  const body = await req.json();
  // Allow updating parts quantities only
  if (!Array.isArray(body.parts)) return new NextResponse("Invalid", { status: 400 });

  const order = await prisma.order.findUnique({ where: { id: params.id } });
  if (!order) return new NextResponse("Not found", { status: 404 });

  // (optional) permission: allow owner or admin
  // @ts-ignore
  if (session.user.role !== "ADMIN" && order.ownerId !== session.user.id) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  for (const p of body.parts) {
    if (!p.id) continue;
    await prisma.orderPart.update({
      where: { id: p.id },
      data: {
        qtyRequired: Number(p.qtyRequired ?? undefined),
        qtyPrinting: Number(p.qtyPrinting ?? undefined),
        qtyDone: Number(p.qtyDone ?? undefined)
      }
    });
  }

  return NextResponse.json({ ok: true });
}
