"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.ok) {
      window.location.href = "/dashboard";
    } else {
      setError("Невірні дані для входу");
    }
  }

  return (
    <div className="min-h-screen grid place-items-center p-4">
      <div className="card p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-2">Вхід</h1>
        <p className="text-sm text-gray-500 mb-6">Використайте тестовий акаунт: <b>olena@example.com</b> / <b>changeme</b></p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input className="w-full border rounded-xl px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} type="email" required />
          </div>
          <div>
            <label className="block text-sm mb-1">Пароль</label>
            <input className="w-full border rounded-xl px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} type="password" required />
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <button className="w-full bg-brand-600 text-white rounded-xl py-2 hover:bg-brand-700">Увійти</button>
        </form>
      </div>
    </div>
  );
}
