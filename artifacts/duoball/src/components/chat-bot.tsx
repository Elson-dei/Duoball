import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

type Role = "user" | "assistant";
interface ChatMessage {
  role: Role;
  content: string;
}

const STORAGE_KEY = "duoball_chat_history_v1";

const INITIAL_GREETING: ChatMessage = {
  role: "assistant",
  content:
    "Hi! I'm Mësuese Antonela, your football tutor here at DuoBall. Ask me anything about football — players, clubs, World Cups, tactics, history. What's on your mind?",
};

const API_BASE = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/api`;

function loadHistory(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [INITIAL_GREETING];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    /* ignore */
  }
  return [INITIAL_GREETING];
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadHistory());
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-50)));
    } catch {
      /* ignore */
    }
  }, [messages]);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [open, messages, sending]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 200);
      return () => clearTimeout(t);
    }
  }, [open]);

  const send = async () => {
    const text = input.trim();
    if (!text || sending) return;

    const next: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setSending(true);
    setError(null);

    try {
      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(data?.error ?? "Something went wrong.");
      }

      const data = (await res.json()) as { reply: string };
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch (e) {
      const msg =
        e instanceof Error
          ? e.message
          : "I couldn't reach the server. Try again in a moment.";
      setError(msg);
    } finally {
      setSending(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void send();
    }
  };

  const reset = () => {
    setMessages([INITIAL_GREETING]);
    setError(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  return (
    <>
      {/* Floating launcher */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Chat with Mësuese Antonela"
        className="fixed bottom-6 right-6 z-[60] w-16 h-16 rounded-full bg-primary text-primary-foreground shadow-[0_6px_0_0_#15803d] hover:shadow-[0_3px_0_0_#15803d] hover:translate-y-[3px] transition-all flex items-center justify-center"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-7 h-7" />
            </motion.span>
          ) : (
            <motion.span
              key="msg"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle className="w-7 h-7" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            className="fixed bottom-26 right-4 sm:right-6 z-[59] w-[calc(100vw-2rem)] sm:w-[400px] h-[min(640px,calc(100vh-8rem))] rounded-3xl bg-card border-2 border-border shadow-2xl flex flex-col overflow-hidden"
            style={{ bottom: "6.5rem" }}
          >
            {/* Header */}
            <div className="bg-primary text-primary-foreground px-5 py-4 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center text-lg font-display font-bold border-2 border-white/40">
                A
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-lg leading-tight">
                  Mësuese Antonela
                </p>
                <p className="text-xs opacity-90 leading-tight">
                  Your AI football tutor
                </p>
              </div>
              <button
                onClick={reset}
                className="text-xs font-bold opacity-80 hover:opacity-100 underline underline-offset-2"
                title="Start a new conversation"
              >
                Reset
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-background"
            >
              {messages.map((m, i) => (
                <MessageBubble key={i} role={m.role} content={m.content} />
              ))}
              {sending && (
                <div className="flex items-center gap-2 text-muted-foreground text-sm pl-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Mësuese Antonela is thinking…</span>
                </div>
              )}
              {error && (
                <div className="text-sm text-destructive font-medium px-3 py-2 rounded-xl bg-destructive/10 border border-destructive/30">
                  {error}
                </div>
              )}
            </div>

            {/* Input */}
            <div className="border-t-2 border-border bg-card p-3">
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKey}
                  placeholder="Ask about football…"
                  rows={1}
                  className="flex-1 resize-none rounded-2xl border-2 border-border bg-background px-4 py-3 text-sm font-medium focus:outline-none focus:border-primary max-h-32"
                />
                <Button
                  onClick={() => void send()}
                  disabled={!input.trim() || sending}
                  size="icon"
                  className="h-12 w-12 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_4px_0_0_#15803d] hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50 disabled:shadow-none flex-shrink-0"
                  aria-label="Send"
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MessageBubble({ role, content }: { role: Role; content: string }) {
  const isUser = role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words font-medium ${
          isUser
            ? "bg-primary text-primary-foreground rounded-br-sm"
            : "bg-muted text-foreground rounded-bl-sm"
        }`}
      >
        {content}
      </div>
    </motion.div>
  );
}
