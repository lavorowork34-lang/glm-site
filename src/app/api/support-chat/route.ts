import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Site knowledge base for the bot
const knowledgeBase = [
  {
    keywords: ["app", "mobile", "scarica", "download", "installare"],
    answer:
      "L'app e' disponibile per iOS e Android. Puoi scaricarla dall'App Store o dal Google Play Store cercando 'Dott. Malvasi'. Se hai problemi con l'installazione, assicurati di avere l'ultima versione del sistema operativo.",
  },
  {
    keywords: ["login", "acced", "accesso", "password", "credenziali", "entra"],
    answer:
      "Per accedere, usa l'email con cui ti sei registrato. Se hai dimenticato la password, clicca su 'Password dimenticata' nella pagina di login. Riceverai un'email per reimpostarla. Controlla anche la cartella spam.",
  },
  {
    keywords: ["prenot", "visita", "appuntamento", "controllo", "disponib"],
    answer:
      "Puoi prenotare una visita direttamente dalla sezione 'Servizi' del sito o contattandoci via email. Indica il tipo di visita (posturale, nutrizionale, o integrata) e le tue preferenze di orario. Ti risponderemo entro 24 ore con le disponibilita'.",
  },
  {
    keywords: ["pagament", "pagar", "costo", "prezzo", "tariff", "stripe", "carta"],
    answer:
      "I pagamenti sono gestiti in modo sicuro tramite Stripe. Accettiamo carte di credito/debito e altri metodi di pagamento digitali. Puoi visualizzare le tariffe nella sezione Store. Per fatturazione, invia i tuoi dati fiscali via email.",
  },
  {
    keywords: ["nutri", "dieta", "alimenta", "percorso nutri"],
    answer:
      "Il percorso nutrizionale prevede una prima visita con anamnesi completa, analisi della composizione corporea e definizione degli obiettivi. Successivamente riceverai un piano alimentare personalizzato con controlli periodici tramite l'app.",
  },
  {
    keywords: ["postur", "chinesiolog", "dolore", "schiena", "cervical"],
    answer:
      "L'analisi posturale viene effettuata con strumenti clinici avanzati. Il Dott. Malvasi, in qualita' di Chinesiologo e Posturologo Clinico, valuta le catene muscolari e propone un programma di esercizi correttivi personalizzato.",
  },
  {
    keywords: ["corso", "formazione", "webinar", "gadget", "store", "acquist"],
    answer:
      "Nella sezione Store trovi corsi di formazione, webinar e gadget esclusivi. Tutti i prodotti digitali sono accessibili immediatamente dopo l'acquisto. Per problemi con un ordine, indica il numero d'ordine e verificheremo subito.",
  },
  {
    keywords: ["contatt", "email", "telefon", "orari"],
    answer:
      "Puoi contattarci tramite il form nella pagina Contatti, oppure scrivendo direttamente all'email presente sul sito. Gli orari di risposta sono dal lunedi' al venerdi', 9:00-18:00.",
  },
];

function generateBotResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  for (const entry of knowledgeBase) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.answer;
    }
  }

  return "Grazie per il tuo messaggio. Non ho trovato una risposta specifica, ma posso aiutarti su: visite e prenotazioni, app e accesso, pagamenti, percorsi nutrizionali e posturali, e store. Prova a descrivere meglio il tuo problema.";
}

// POST: send a message and get a bot response
export async function POST(req: NextRequest) {
  try {
    const { sessionId, message } = await req.json();

    if (!sessionId || !message?.trim()) {
      return NextResponse.json({ error: "sessionId and message required" }, { status: 400 });
    }

    // Get or create chat session
    let { data: chat } = await supabase
      .from("support_chats")
      .select("id")
      .eq("session_id", sessionId)
      .single();

    if (!chat) {
      const { data: newChat, error: chatError } = await supabase
        .from("support_chats")
        .insert({ session_id: sessionId })
        .select("id")
        .single();

      if (chatError) {
        return NextResponse.json({ error: chatError.message }, { status: 500 });
      }
      chat = newChat;
    }

    // Insert user message
    const { error: userMsgError } = await supabase
      .from("support_messages")
      .insert({ chat_id: chat!.id, sender: "user", content: message.trim() });

    if (userMsgError) {
      return NextResponse.json({ error: userMsgError.message }, { status: 500 });
    }

    // Generate and insert bot response
    const botResponse = generateBotResponse(message);
    const { data: botMsg, error: botMsgError } = await supabase
      .from("support_messages")
      .insert({ chat_id: chat!.id, sender: "bot", content: botResponse })
      .select()
      .single();

    if (botMsgError) {
      return NextResponse.json({ error: botMsgError.message }, { status: 500 });
    }

    return NextResponse.json({ botMessage: botMsg });
  } catch (e: unknown) {
    const errMsg = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: errMsg }, { status: 500 });
  }
}

// GET: fetch chat history for a session
export async function GET(req: NextRequest) {
  try {
    const sessionId = req.nextUrl.searchParams.get("sessionId");

    if (!sessionId) {
      return NextResponse.json({ error: "sessionId required" }, { status: 400 });
    }

    const { data: chat } = await supabase
      .from("support_chats")
      .select("id")
      .eq("session_id", sessionId)
      .single();

    if (!chat) {
      return NextResponse.json({ messages: [] });
    }

    const { data: messages, error } = await supabase
      .from("support_messages")
      .select("id, sender, content, created_at")
      .eq("chat_id", chat.id)
      .order("created_at", { ascending: true });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ messages });
  } catch (e: unknown) {
    const errMsg = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: errMsg }, { status: 500 });
  }
}
