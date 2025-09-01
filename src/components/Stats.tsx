import { prisma } from "@/lib/prisma";
import dynamic from "next/dynamic";

const ResponsiveContainer = dynamic(() => import("recharts").then(m => m.ResponsiveContainer), { ssr: false });
const BarChart = dynamic(() => import("recharts").then(m => m.BarChart), { ssr: false });
const Bar = dynamic(() => import("recharts").then(m => m.Bar), { ssr: false });
const XAxis = dynamic(() => import("recharts").then(m => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import("recharts").then(m => m.YAxis), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then(m => m.Tooltip), { ssr: false });
const Legend = dynamic(() => import("recharts").then(m => m.Legend), { ssr: false });

export async function Stats() {
  const orders = await prisma.order.findMany({ include: { parts: true } });
  const data = orders.map(o => {
    const totals = o.parts.reduce((acc, p) => {
      acc.required += p.qtyRequired;
      acc.printing += p.qtyPrinting;
      acc.done += p.qtyDone;
      return acc;
    }, { required: 0, printing: 0, done: 0 });
    return {
      name: o.number,
      Потрібно: totals.required,
      "В процесі": totals.printing,
      Готово: totals.done
    };
  });

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold mb-4">Зведення по замовленнях</h3>
      <div className="w-full h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="Потрібно" />
            <Bar dataKey="В процесі" />
            <Bar dataKey="Готово" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
