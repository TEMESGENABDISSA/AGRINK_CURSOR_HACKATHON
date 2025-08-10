"use client";
import Header from "../../../components/Header";
import { useState } from "react";
import { api } from "../../../lib/api";
import { useRouter } from "next/navigation";

export default function NewCropPage() {
  const [cropName, setCropName] = useState("");
  const [expectedHarvestDate, setExpectedHarvestDate] = useState("");
  const [quantityAvailable, setQuantityAvailable] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await api.post('/farmer-crops', {
        cropName,
        expectedHarvestDate: expectedHarvestDate || undefined,
        quantityAvailable: quantityAvailable ? Number(quantityAvailable) : undefined,
      });
      router.push('/farmer-crops');
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to save');
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-md px-4 py-6">
        <h1 className="text-xl font-semibold mb-4">Add Crop</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <input value={cropName} onChange={(e)=>setCropName(e.target.value)} placeholder="Crop name" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input value={expectedHarvestDate} onChange={(e)=>setExpectedHarvestDate(e.target.value)} placeholder="Expected harvest date (YYYY-MM-DD)" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input value={quantityAvailable} onChange={(e)=>setQuantityAvailable(e.target.value)} placeholder="Quantity (optional)" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          {error && <div className="text-red-400 text-sm">{error}</div>}
          <button className="btn-primary">Save</button>
        </form>
      </main>
    </div>
  );
}


