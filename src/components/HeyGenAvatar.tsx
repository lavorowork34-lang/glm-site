"use client";

import { useEffect, useRef, useState } from "react";
import StreamingAvatar, {
  AvatarQuality,
  StreamingEvents,
} from "@heygen/streaming-avatar";
import { Button } from "@/components/ui/button";
import { Mic, MicOff, MessageSquare, Play, X, Loader2 } from "lucide-react";

export default function HeyGenAvatar() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [debug, setDebug] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [isMicOn, setIsMicOn] = useState(false);
  const mediaStream = useRef<HTMLVideoElement>(null);
  const avatar = useRef<StreamingAvatar | null>(null);

  async function fetchAccessToken() {
    try {
      // In a real app, this would be a server-side call to get a trial or enterprise token
      // For now, we'll provide a placeholder or instructions if the token is missing
      const res = await fetch("/api/heygen-token", { method: "POST" });
      const data = await res.json();
      return data.token;
    } catch (error) {
      console.error("Error fetching token:", error);
      return "";
    }
  }

  async function startSession() {
    setIsLoading(true);
    setDebug("Inizializzazione...");
    
    try {
      const token = await fetchAccessToken();
      if (!token) {
        setDebug("Errore: Token non configurato. Controlla le impostazioni API.");
        setIsLoading(false);
        return;
      }

      avatar.current = new StreamingAvatar({ token });

      avatar.current.on(StreamingEvents.STREAM_READY, (event) => {
        setStream(event.detail);
        setDebug("Streaming pronto!");
      });

      avatar.current.on(StreamingEvents.STREAM_DISCONNECTED, () => {
        setDebug("Streaming interrotto.");
        setStream(null);
        setIsStarted(false);
      });

      await avatar.current.createStartAvatar({
        quality: AvatarQuality.High,
        avatarName: "josh_lite3_20230714", // Default avatar
      });

      setIsStarted(true);
      setDebug("Sessione avviata con successo.");
    } catch (error) {
      setDebug("Errore durante l'avvio della sessione.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  async function endSession() {
    if (avatar.current) {
      await avatar.current.stopAvatar();
      avatar.current = null;
    }
    setStream(null);
    setIsStarted(false);
  }

  const handleSpeak = async (text: string) => {
    if (avatar.current) {
      await avatar.current.speak({ text, task_type: "repeat" });
    }
  };

  useEffect(() => {
    if (stream && mediaStream.current) {
      mediaStream.current.srcObject = stream;
      mediaStream.current.onloadedmetadata = () => {
        mediaStream.current?.play();
      };
    }
  }, [stream]);

  return (
    <div className="relative w-full aspect-video bg-black/95 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
      {!isStarted ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-slate-900/50 to-black">
          <div className="mb-8 relative group">
            <div className="absolute inset-0 bg-sky-500/20 blur-3xl rounded-full group-hover:bg-sky-500/30 transition-all" />
            <div className="w-32 h-32 rounded-full border-2 border-sky-500/30 flex items-center justify-center relative z-10 bg-black/40 backdrop-blur-sm">
              <Play className="w-12 h-12 text-sky-400 fill-current ml-1" />
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-3">Connessione Avatar IA</h3>
          <p className="text-slate-400 max-w-sm mb-8 text-sm leading-relaxed">
            Avvia l'integrazione HeyGen per parlare in tempo reale con il tuo assistente virtuale.
          </p>

          <Button 
            onClick={startSession}
            disabled={isLoading}
            className="bg-sky-500 hover:bg-sky-600 text-white px-10 py-6 rounded-2xl text-lg font-bold transition-all active:scale-95 shadow-lg shadow-sky-500/20 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                Connessione...
              </>
            ) : (
              "Inizia Sessione"
            )}
          </Button>
          
          {debug && <p className="mt-4 text-[10px] font-mono text-slate-500 uppercase tracking-widest">{debug}</p>}
        </div>
      ) : (
        <>
          <video
            ref={mediaStream}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
          
          {/* Controls Overlay */}
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-20">
            <div className="flex gap-3">
              <Button
                size="icon"
                onClick={() => setIsMicOn(!isMicOn)}
                className={`w-12 h-12 rounded-full backdrop-blur-xl border border-white/10 transition-all ${
                  isMicOn ? "bg-sky-500/20 text-sky-400" : "bg-white/5 text-white/60"
                }`}
              >
                {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
              </Button>
              <Button
                size="icon"
                className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white/60 hover:text-white transition-all"
              >
                <MessageSquare className="w-5 h-5" />
              </Button>
            </div>

            <div className="flex items-center gap-4 bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter leading-none">Status</span>
                <span className="text-xs text-sky-400 font-bold">Online</span>
              </div>
              <div className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
            </div>

            <Button
              variant="destructive"
              onClick={endSession}
              className="bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white backdrop-blur-xl border border-red-500/20 rounded-2xl px-6 font-bold transition-all"
            >
              Termina
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
