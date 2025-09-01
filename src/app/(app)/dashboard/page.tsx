import Nav from "@/components/Nav";
import { OrderTable } from "@/components/OrderTable";
import Link from "next/link";

export default async function Dashboard() {
  return (
    <div>
      <Nav />
      <main className="max-w-6xl mx-auto p-4 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Дашборд</h1>
          <Link href="/orders/new" className="px-4 py-2 rounded-xl bg-brand-600 text-white hover:bg-brand-700">Нове замовлення</Link>
        </div>
        <OrderTable />
      </main>
    </div>
  );
}
