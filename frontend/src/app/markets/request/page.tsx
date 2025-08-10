"use client";
import Header from "../../../components/Header";
import { useState } from "react";
import { api } from "../../../lib/api";

export default function MarketRequestPage() {
  const [marketName, setMarketName] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    try {
      await api.post('/markets-extra/request', {
        marketName,
        latitude: latitude ? Number(latitude) : undefined,
        longitude: longitude ? Number(longitude) : undefined,
      });
      setMsg('Request submitted');
    } catch {
      setMsg('Failed to submit');
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-md px-4 py-6">
        <h1 className="text-xl font-semibold mb-4">Request New Market</h1>
        <form onSubmit={onSubmit} className="space-y-3">
          <input value={marketName} onChange={(e)=>setMarketName(e.target.value)} placeholder="Market name" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input value={latitude} onChange={(e)=>setLatitude(e.target.value)} placeholder="Latitude (optional)" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <input value={longitude} onChange={(e)=>setLongitude(e.target.value)} placeholder="Longitude (optional)" className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
          <button className="btn-primary">Submit</button>
          {msg && <div className="text-white/80 text-sm">{msg}</div>}
        </form>
      </main>
    </div>
  );
}


