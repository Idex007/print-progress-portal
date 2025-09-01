import Nav from "@/components/Nav";
import { OrderTable } from "@/components/OrderTable";

export default async function Orders() {
  return (
    <div>
      <Nav />
      <main className="max-w-6xl mx-auto p-4 space-y-6">
        <h1 className="text-2xl font-bold">Усі замовлення</h1>
        <OrderTable />
      </main>
    </div>
  );
}
