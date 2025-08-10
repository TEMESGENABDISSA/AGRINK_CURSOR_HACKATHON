"use client";
import Header from "../../components/Header";
import { useState } from "react";
import { api } from "../../lib/api";
import { useAppDispatch } from "../../store/hooks";
import { setCredentials } from "../../store";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("buyer");
  const [error, setError] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      const res = await api.post("/auth/register", { name, email, password, role });
      dispatch(setCredentials(res.data));
      router.push("/");
    } catch (err) {
      setError("Registration failed");
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-md px-4 py-6">
        <h1 className="text-xl font-semibold mb-4">Create account</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" type="email" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <select value={role} onChange={(e)=>setRole(e.target.value)} className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2">
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
          </select>
          {error && <div className="text-red-400 text-sm">{error}</div>}
          <button className="btn-primary w-full">Sign up</button>
        </form>
      </main>
    </div>
  );
}


