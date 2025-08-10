"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { clearCredentials } from "../store";
import { useEffect } from "react";
import { io } from "socket.io-client";
import { API_URL } from "../lib/api";

export default function Header() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!user) { setUnread(0); return; }
    const s = io(API_URL, { auth: { token: (window as any).__token || '' } });
    s.on('chat:notify', () => setUnread((u) => u + 1));
    return () => { s.disconnect(); };
  }, [user]);

  function onSearch(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    router.push(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  }

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#121212]/90 backdrop-blur supports-[backdrop-filter]:bg-[#121212]/70">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-4">
        <Link href="/" className="text-lg font-bold text-primary">AGRINK</Link>
        <form onSubmit={onSearch} className="flex-1">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-md bg-[#1E1E1E] border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-primary/60"
          />
        </form>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/markets" className="hover:text-primary">Markets</Link>
          {user ? (
            <>
              {(user.role === 'buyer' || user.role === 'seller') && (
                <Link href="/chat" className="hover:text-primary relative">
                  Chat
                  {unread > 0 && <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] px-1 rounded-full">{unread}</span>}
                </Link>
              )}
              {(user.role === 'seller' || user.role === 'admin') && (
                <Link href="/products/new" className="btn-primary">Post</Link>
              )}
              <Link href="/profile" className="flex items-center gap-2 hover:text-primary">
                <span className="w-8 h-8 rounded-full overflow-hidden bg-[#2a2a2a] inline-block">
                  {user.profilePicture ? (
                    <img className="w-full h-full object-cover" src={user.profilePicture.startsWith('/') ? `http://localhost:4000${user.profilePicture}` : user.profilePicture} alt={user.name} />
                  ) : null}
                </span>
                <span>{user.name.split(' ')[0]}</span>
              </Link>
              <button
                onClick={() => { dispatch(clearCredentials()); router.push('/'); }}
                className="rounded-md border border-white/10 px-3 py-1 hover:text-primary"
              >
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="hover:text-primary">Login</Link>
          )}
        </nav>
      </div>
    </header>
  );
}


