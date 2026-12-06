"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MonitorSmartphone, Send, Phone, ShieldCheck, Bot, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { supabase } from "@/lib/supabase";

interface ChatMessage {
  id?: string;
  sender: string;
  content: string;
  created_at?: string;
}

const quickPrompts = [
  "Come funziona il percorso nutrizionale?",
  "Ho un problema con l'app mobile",
  "Non riesco ad accedere all'area riservata",
  "Come prenoto un controllo posturale?",
];

function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let sid = localStorage.getItem("support_session_id");
  if (!sid) {
    sid = crypto.randomUUID();
    localStorage.setItem("support_session_id", sid);
  }
  return sid;
}

export default function Support3D() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const sessionIdRef = useRef<string>("");

  const scrollToBottom = useCallback(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // Load chat history on mount
  useEffect(() => {
    const sid = getSessionId();
    sessionIdRef.current = sid;

    async function loadHistory() {
      try {
        const res = await fetch(`/api/support-chat?sessionId=${sid}`);
        const data = await res.json();
        if (data.messages && data.messages.length > 0) {
          setChat(data.messages);
        } else {
          // Show welcome message (not persisted until first real interaction)
          setChat([
            {
              sender: "bot",
              content:
                "Ciao, sono l'assistente di supporto del Dott. Malvasi. Posso aiutarti con visite, app, accesso, pagamenti e molto altro. Scrivi il tuo problema!",
            },
          ]);
        }
      } catch {
        setChat([
          {
            sender: "bot",
            content: "Ciao, sono l'assistente di supporto. Scrivi il tuo problema e ti aiuto subito.",
          },
        ]);
      } finally {
        setLoading(false);
      }
    }

    loadHistory();
  }, []);

  // Subscribe to realtime updates for new bot messages
  useEffect(() => {
    const channel = supabase
      .channel("support_messages_realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "support_messages",
        },
        (payload) => {
          const newMsg = payload.new as ChatMessage;
          // Only add if not already in chat (avoid duplicates from our own POST response)
          setChat((prev) => {
            if (prev.some((m) => m.id === newMsg.id)) return prev;
            return [...prev, newMsg];
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Auto-scroll on new messages
  useEffect(() => {
    scrollToBottom();
  }, [chat, scrollToBottom]);

  const handleSend = async (text?: string) => {
    const userText = (text || message).trim();
    if (!userText || sending) return;

    // Optimistically add user message
    setChat((prev) => [...prev, { sender: "user", content: userText }]);
    setMessage("");
    setSending(true);

    try {
      const res = await fetch("/api/support-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: sessionIdRef.current,
          message: userText,
        }),
      });

      const data = await res.json();

      if (data.error) {
        setChat((prev) => [
          ...prev,
          { sender: "bot", content: "Si e' verificato un errore. Riprova tra poco." },
        ]);
      }
      // Bot message will arrive via Realtime subscription or we add it from the response
      if (data.botMessage) {
        setChat((prev) => {
          if (prev.some((m) => m.id === data.botMessage.id)) return prev;
          return [...prev, data.botMessage];
        });
      }
    } catch {
      setChat((prev) => [
        ...prev,
        { sender: "bot", content: "Errore di connessione. Controlla la tua rete e riprova." },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="supporto"
      className="py-24 px-4 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white relative overflow-hidden"
    >
      <motion.div
        className="absolute -top-10 -right-10 w-72 h-72 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.4) 0%, rgba(15,23,42,0.1) 70%)",
        }}
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(14,165,233,0.35) 0%, rgba(15,23,42,0.1) 70%)",
        }}
        animate={{ x: [0, 60, 0], y: [0, -20, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-10"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 text-sm">
              <ShieldCheck className="w-4 h-4" />
              Supporto rapido
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Supporto app e sito
            </h2>
            <p
              className="text-lg text-slate-200"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Un canale unico per segnalare malfunzionamenti, problemi di accesso o dubbi
              sull'app. L'assistente conosce i contenuti del sito e ti guida in pochi
              scambi.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Card className="bg-white/10 border-white/10 text-white">
                <CardContent className="p-4 flex items-start gap-3">
                  <Phone className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">Risposte operative</p>
                    <p className="text-sm text-slate-200">
                      Indicazioni step-by-step su login, app e visite.
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-white/10 border-white/10 text-white">
                <CardContent className="p-4 flex items-start gap-3">
                  <Bot className="w-6 h-6" />
                  <div>
                    <p className="font-semibold">Assistente IA</p>
                    <p className="text-sm text-slate-200">
                      Contestuale ai contenuti del sito, senza attese.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSend(prompt)}
                  className="px-3 py-2 rounded-full bg-white/10 border border-white/10 text-sm hover:bg-white/20 transition"
                  type="button"
                  disabled={sending}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <Card className="bg-white/5 border-white/10 text-white backdrop-blur-xl">
            <CardHeader>
              <CardTitle
                className="flex items-center gap-2"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                <MonitorSmartphone className="w-5 h-5" />
                Chat di supporto
                <span className="ml-auto flex items-center gap-1 text-xs font-normal text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Online
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-72 overflow-y-auto space-y-3 pr-1">
                {loading ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader2 className="w-6 h-6 animate-spin text-sky-400" />
                  </div>
                ) : (
                  <>
                    {chat.map((item, idx) => (
                      <div
                        key={item.id || idx}
                        className={`w-fit max-w-[90%] px-4 py-3 rounded-2xl text-sm ${
                          item.sender === "bot"
                            ? "bg-white/10 text-white"
                            : "bg-white text-slate-900 ml-auto"
                        }`}
                      >
                        {item.content}
                      </div>
                    ))}
                    {sending && (
                      <div className="w-fit px-4 py-3 rounded-2xl bg-white/10 text-white text-sm flex items-center gap-2">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        Sto scrivendo...
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Scrivi il problema..."
                  className="bg-white text-slate-900"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  disabled={sending || loading}
                />
                <Button
                  onClick={() => handleSend()}
                  className="bg-gradient-to-r from-sky-500 to-indigo-700 text-white"
                  disabled={sending || loading || !message.trim()}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
