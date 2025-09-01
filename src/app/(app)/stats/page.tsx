import Nav from "@/components/Nav";
import { Stats } from "@/components/Stats";

export default async function StatsPage() {
  return (
    <div>
      <Nav />
      <main className="max-w-6xl mx-auto p-4 space-y-6">
        <h1 className="text-2xl font-bold">Статистика</h1>
        <Stats />
      </main>
    </div>
  );
}
