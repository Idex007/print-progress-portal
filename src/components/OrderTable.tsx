import { prisma } from "@/lib/prisma";

export async function OrderTable() {
  const orders = await prisma.order.findMany({
    include: { owner: true, parts: true },
    orderBy: { createdAt: "desc" }
  });

  const rows = orders.map(o => {
    const totals = o.parts.reduce(
      (acc, p) => {
        acc.required += p.qtyRequired;
        acc.printing += p.qtyPrinting;
        acc.done += p.qtyDone;
        return acc;
      },
      { required: 0, printing: 0, done: 0 }
    );
    const remaining = Math.max(totals.required - totals.done, 0);
    const remainingWithPrinting = Math.max(totals.required - (totals.done + totals.printing), 0);

    return { ...o, totals, remaining, remainingWithPrinting };
  });

  return (
    <div className="card p-4">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500">
              <th className="p-2">№</th>
              <th className="p-2">Назва задачі</th>
              <th className="p-2">Кому відправити</th>
              <th className="p-2">Виконавець</th>
              <th className="p-2">Потрібно</th>
              <th className="p-2">В процесі</th>
              <th className="p-2">Готово</th>
              <th className="p-2">Залишилось</th>
              <th className="p-2">Залишилось (з урах. процесу)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(o => (
              <tr key={o.id} className="border-t">
                <td className="p-2">{o.number}</td>
                <td className="p-2">
                  <a className="text-brand-700 hover:underline" href={`/orders/${o.id}`}>{o.title}</a>
                </td>
                <td className="p-2">{o.destination}</td>
                <td className="p-2">{o.owner.name}</td>
                <td className="p-2">{o.totals.required}</td>
                <td className="p-2">{o.totals.printing}</td>
                <td className="p-2">{o.totals.done}</td>
                <td className="p-2 font-semibold">{o.remaining}</td>
                <td className="p-2 font-semibold">{o.remainingWithPrinting}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
