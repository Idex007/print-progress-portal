"use client";

import Nav from "@/components/Nav";
import { useState } from "react";

type PartRow = { partName: string; qtyRequired: number; qtyPrinting: number; qtyDone: number };

export default function NewOrder() {
  const [number, setNumber] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [destination, setDestination] = useState("");
  const [parts, setParts] = useState<PartRow[]>([{ partName: "", qtyRequired: 0, qtyPrinting: 0, qtyDone: 0 }]);

  function updateRow(i: number, key: keyof PartRow, value: string) {
    const copy = [...parts];
    // @ts-ignore
    copy[i][key] = key === "partName" ? value : Number(value || 0);
    setParts(copy);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = { number, title, description, destination, parts };
    const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (res.ok) {
      const data = await res.json();
      window.location.href = `/orders/${data.id}`;
    } else {
      alert("Помилка при створенні замовлення");
    }
  }

  return (
    <div>
      <Nav />
      <main className="max-w-4xl mx-auto p-4 space-y-6">
        <h1 className="text-2xl font-bold">Нове замовлення</h1>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="card p-4 space-y-3">
              <div>
                <label className="block text-sm mb-1">Номер замовлення</label>
                <input className="w-full border rounded-xl px-3 py-2" value={number} onChange={e=>setNumber(e.target.value)} required />
              </div>
              <div>
                <label className="block text-sm mb-1">Назва задачі</label>
                <input className="w-full border rounded-xl px-3 py-2" value={title} onChange={e=>setTitle(e.target.value)} required />
              </div>
              <div>
                <label className="block text-sm mb-1">Куди відправляти</label>
                <input className="w-full border rounded-xl px-3 py-2" value={destination} onChange={e=>setDestination(e.target.value)} required />
              </div>
            </div>

            <div className="card p-4">
              <label className="block text-sm mb-1">Опис задачі</label>
              <textarea className="w-full border rounded-xl px-3 py-2 min-h-[160px]" value={description} onChange={e=>setDescription(e.target.value)} />
            </div>
          </div>

          <div className="card p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Перелік деталей</h3>
              <button type="button" className="px-3 py-1.5 rounded-xl bg-gray-900 text-white"
                onClick={() => setParts([...parts, { partName: "", qtyRequired: 0, qtyPrinting: 0, qtyDone: 0 }])}>
                Додати рядок
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500">
                    <th className="p-2">Деталь</th>
                    <th className="p-2">Потрібно</th>
                    <th className="p-2">В процесі</th>
                    <th className="p-2">Готово</th>
                  </tr>
                </thead>
                <tbody>
                  {parts.map((p, i) => (
                    <tr key={i} className="border-t">
                      <td className="p-2">
                        <input className="border rounded px-2 py-1 w-64"
                          value={p.partName} onChange={e=>updateRow(i, "partName", e.target.value)} required />
                      </td>
                      <td className="p-2">
                        <input className="border rounded px-2 py-1 w-24" type="number" min={0}
                          value={p.qtyRequired} onChange={e=>updateRow(i, "qtyRequired", e.target.value)} required />
                      </td>
                      <td className="p-2">
                        <input className="border rounded px-2 py-1 w-24" type="number" min={0}
                          value={p.qtyPrinting} onChange={e=>updateRow(i, "qtyPrinting", e.target.value)} />
                      </td>
                      <td className="p-2">
                        <input className="border rounded px-2 py-1 w-24" type="number" min={0}
                          value={p.qtyDone} onChange={e=>updateRow(i, "qtyDone", e.target.value)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-end">
            <button className="px-5 py-2.5 rounded-xl bg-brand-600 text-white hover:bg-brand-700">Створити замовлення</button>
          </div>
        </form>
      </main>
    </div>
  );
}
