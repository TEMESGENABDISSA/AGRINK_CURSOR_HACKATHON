"use client";
import Header from "../../components/Header";
import { useState } from "react";
import { api } from "../../lib/api";
import { useAppDispatch } from "../../store/hooks";
import { setCredentials } from "../../store";
import { useRouter } from "next/navigation";

type Mode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("buyer");
  const [avatar, setAvatar] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const dispatch = useAppDispatch();
  const router = useRouter();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      if (mode === "login") {
        const res = await api.post("/auth/login", { email, password });
        dispatch(setCredentials(res.data));
      } else {
        const form = new FormData();
        form.append('name', name);
        form.append('email', email);
        form.append('password', password);
        form.append('role', role);
        if (avatar) form.append('avatar', avatar);
        const res = await api.post("/auth/register", form, { headers: { 'Content-Type': 'multipart/form-data' } });
        dispatch(setCredentials(res.data));
      }
      router.push("/");
    } catch (err: any) {
      const serverMsg = err?.response?.data?.message as string | undefined;
      setError(serverMsg || (mode === "login" ? "Invalid credentials" : "Registration failed"));
    }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-md px-4 py-6">
        <div className="flex items-center mb-4 gap-2">
          <button
            className={`px-3 py-1 rounded-md ${mode === "login" ? "bg-primary text-black" : "bg-[#1E1E1E] border border-white/10"}`}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            className={`px-3 py-1 rounded-md ${mode === "register" ? "bg-primary text-black" : "bg-[#1E1E1E] border border-white/10"}`}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        <h1 className="text-xl font-semibold mb-4">{mode === "login" ? "Login" : "Create account"}</h1>

        <form onSubmit={onSubmit} className="space-y-3">
          {mode === "register" && (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2"
            />
          )}
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2"
          />
          {mode === "register" && (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2"
            >
              <option value="buyer">Buyer</option>
              <option value="seller">Seller</option>
            </select>
          )}
          {mode === "register" && (
            <div>
              <label className="block text-sm text-white/70">Profile image (required)</label>
              <input type="file" accept="image/*" onChange={(e)=>setAvatar(e.target.files?.[0] || null)} className="w-full bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
            </div>
          )}
          {error && <div className="text-red-400 text-sm">{error}</div>}
          <button className="btn-primary w-full">{mode === "login" ? "Sign in" : "Register"}</button>
        </form>
      </main>
    </div>
  );
}


