"use client";
import Header from "../../components/Header";
import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";
import { API_URL, api } from "../../lib/api";
import { useAppSelector } from "../../store/hooks";
import { useSearchParams } from "next/navigation";

export default function ChatPage() {
  const [messages, setMessages] = useState<Array<{ from: string | number; text: string; ts?: number }>>([]);
  const [input, setInput] = useState("");
  const [receiverId, setReceiverId] = useState<string>("");
  const [receiverInfo, setReceiverInfo] = useState<{ id: number; name?: string; profilePicture?: string } | null>(null);
  const [attachment, setAttachment] = useState<File | null>(null);
  const token = useAppSelector((s) => s.auth.token);
  const [socket, setSocket] = useState<Socket | null>(null);
  const params = useSearchParams();
  const [conversations, setConversations] = useState<Array<{ userId: number; name?: string; unread: number }>>([]);
  const [userQuery, setUserQuery] = useState("");
  const [userResults, setUserResults] = useState<Array<{ id: number; name: string; profilePicture?: string }>>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!token) return;
    const s = io(API_URL, { auth: { token } });
    s.on("chat:message", (msg) => setMessages((prev) => [...prev, msg]));
    setSocket(s);
    return () => { s.disconnect(); };
  }, [token]);

  // Load conversation from query param ?with=<userId>
  useEffect(() => {
    const withId = params.get("with");
    if (withId) {
      setReceiverId(withId);
      // fetch history
      api.get(`/chat/history/${withId}`).then((res) => {
        const history = (res.data || []).map((m: any) => ({ from: m.senderId, text: m.message, ts: new Date(m.timestamp).getTime() }));
        setMessages(history);
      }).catch(() => {});
    }
  // params intentionally omitted from deps to avoid double fetch
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  useEffect(() => {
    if (!token) return;
    api.get('/chat/conversations').then((res) => setConversations(res.data)).catch(()=>{});
  }, [token, receiverId, messages.length]);

  async function searchPeople(q: string) {
    setUserQuery(q);
    if (!q.trim()) { setUserResults([]); return; }
    try {
      const res = await api.get('/users/search', { params: { q } });
      setUserResults(res.data);
    } catch { setUserResults([]); }
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-6">
        <h1 className="text-xl font-semibold mb-4">Messages</h1>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="card p-3 md:col-span-1">
            <div className="font-semibold mb-2">Conversations</div>
            <input value={userQuery} onChange={(e)=>searchPeople(e.target.value)} placeholder="Search people..." className="w-full mb-2 bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" />
            {userResults.length > 0 && (
              <div className="mb-2 space-y-1">
                {userResults.map(u => (
                  <button key={u.id} className="w-full text-left rounded-md px-2 py-1 hover:bg-white/5 flex items-center gap-2" onClick={()=>{ setReceiverId(String(u.id)); setUserResults([]); setUserQuery(""); }}>
                    <span className="w-6 h-6 rounded-full overflow-hidden bg-[#2a2a2a] inline-block">
                      {u.profilePicture ? <img className="w-full h-full object-cover" src={u.profilePicture.startsWith('/') ? `http://localhost:4000${u.profilePicture}` : u.profilePicture} /> : null}
                    </span>
                    <span>{u.name}</span>
                  </button>
                ))}
              </div>
            )}
            <div className="space-y-1">
              {conversations.map(c => (
                <button key={c.userId} className="w-full text-left rounded-md px-2 py-1 hover:bg-white/5 flex items-center justify-between" onClick={async ()=> {
                  setReceiverId(String(c.userId));
                  setReceiverInfo({ id: c.userId, name: c.name });
                  try {
                    const hist = await api.get(`/chat/history/${c.userId}`);
                    setMessages((hist.data || []).map((m: any) => ({ from: m.senderId, text: m.message, ts: new Date(m.timestamp).getTime() })));
                    await api.post(`/chat/conversations/${c.userId}/read`);
                  } catch {}
                }}>
                  <span>{c.name || `User ${c.userId}`}</span>
                  {c.unread > 0 && <span className="text-[10px] bg-red-500 text-white px-1 rounded-full">{c.unread}</span>}
                </button>
              ))}
            </div>
          </div>
          <div className="card p-4 min-h-64 flex flex-col gap-3 md:col-span-2">
            <div className="flex items-center gap-3 border-b border-white/10 pb-2">
              <div className="w-8 h-8 rounded-full overflow-hidden bg-[#2a2a2a]"/>
              <div className="font-medium">{receiverInfo?.name || (receiverId ? `User ${receiverId}` : 'Select a conversation')}</div>
            </div>
            <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto">
              {messages.length === 0 && <div className="text-white/60">No messages yet.</div>}
              {messages.map((m, i) => (
                <div key={i} className={`text-sm max-w-[70%] px-3 py-2 rounded-lg ${String(m.from)==='me' ? 'bg-primary text-black self-end ml-auto' : 'bg-white/10 text-white'}`}>
                  {m.text}
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input type="file" onChange={(e)=>setAttachment(e.target.files?.[0] || null)} className="hidden" id="chat-attach" />
              <label htmlFor="chat-attach" className="rounded-md border border-white/10 px-3 py-2 cursor-pointer">Attach</label>
              <input value={input} onChange={(e)=>setInput(e.target.value)} className="flex-1 bg-[#1E1E1E] border border-white/10 rounded-md px-3 py-2" placeholder={receiverId ? "Type a message..." : "Select a user or search on the left..."} />
              <button className="btn-primary" disabled={!receiverId || (!input.trim() && !attachment)} onClick={async ()=>{
                if (!receiverId) return;
                if (attachment) {
                  const form = new FormData();
                  form.append('receiverId', receiverId);
                  form.append('message', input || '');
                  form.append('attachment', attachment);
                  await api.post('/chat/send', form, { headers: { 'Content-Type': 'multipart/form-data' } });
                  setAttachment(null);
                  setInput('');
                } else if (socket && input.trim()) {
                  socket.emit('chat:send', { receiverId: Number(receiverId), message: input.trim() });
                  setMessages(prev=>[...prev,{ from: 'me', text: input.trim(), ts: Date.now()}]);
                  setInput('');
                }
                // Refresh conversations
                api.get('/chat/conversations').then((res) => setConversations(res.data)).catch(()=>{});
                // Scroll to bottom
                setTimeout(()=>{ scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight }); }, 50);
              }}>Send</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


