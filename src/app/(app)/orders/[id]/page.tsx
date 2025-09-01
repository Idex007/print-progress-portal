import Nav from "@/components/Nav";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

type Props = { params: { id: string } };

export default async function OrderDetails({ params }: Props) {
  const order = await prisma.order.findUnique({ where: { id: params.id }, include: { owner: true, parts: true } });
  if (!order) return notFound();

  return (
    <div>
      <Nav />
      <main className="max-w-5xl mx-auto p-4 space-y-6">
        <div className="card p-6">
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <div className="text-sm text-gray-500">Номер</div>
              <div className="font-semibold">{order.number}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Назва</div>
              <div className="font-semibold">{order.title}</div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Відправити</div>
              <div className="font-semibold">{order.destination}</div>
            </div>
            <div className="ml-auto">
              <div className="text-sm text-gray-500">Власник</div>
              <div className="font-semibold">{order.owner.name}</div>
            </div>
          </div>
          <div className="mt-4 text-gray-700">{order.description}</div>
        </div>

        <div className="card p-4">
          <h3 className="font-semibold mb-2">Деталі</h3>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500">
                <th className="p-2">Назва деталі</th>
                <th className="p-2">Потрібно</th>
                <th className="p-2">В процесі</th>
                <th className="p-2">Готово</th>
                <th className="p-2">Залишилось</th>
                <th className="p-2">Залишилось (з урах. процесу)</th>
              </tr>
            </thead>
            <tbody>
              {order.parts.map(p => {
                const remaining = Math.max(p.qtyRequired - p.qtyDone, 0);
                const remainingWithPrinting = Math.max(p.qtyRequired - (p.qtyDone + p.qtyPrinting), 0);
                return (
                  <tr key={p.id} className="border-t">
                    <td className="p-2">{p.partName}</td>
                    <td className="p-2">{p.qtyRequired}</td>
                    <td className="p-2">{p.qtyPrinting}</td>
                    <td className="p-2">{p.qtyDone}</td>
                    <td className="p-2 font-medium">{remaining}</td>
                    <td className="p-2 font-medium">{remainingWithPrinting}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
