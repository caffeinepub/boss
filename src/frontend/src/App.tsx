import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Mic, Send, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SenderType } from "./backend.d.ts";
import {
  useGetAllMessages,
  useSaveAssistantMessage,
  useSaveUserMessage,
} from "./hooks/useQueries";
import { getTimeBasedGreeting, getZaraResponse } from "./utils/zaraEngine";

interface ChatMessage {
  id: string;
  text: string;
  sender: "user" | "assistant";
  timestamp: Date;
  isNew?: boolean;
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: backendMessages } = useGetAllMessages();
  const saveUserMsg = useSaveUserMessage();
  const saveAssistantMsg = useSaveAssistantMessage();

  // Load backend messages + greeting on init
  useEffect(() => {
    if (initialized) return;
    if (backendMessages === undefined) return;

    const loaded: ChatMessage[] = backendMessages.slice(-20).map((m) => ({
      id: String(m.id),
      text: m.text,
      sender:
        (m.sender as unknown as SenderType) ===
        ("assistant" as unknown as SenderType)
          ? "assistant"
          : "user",
      timestamp: new Date(Number(m.timestamp) / 1_000_000),
      isNew: false,
    }));

    const greeting: ChatMessage = {
      id: `greeting-${Date.now()}`,
      text: getTimeBasedGreeting(),
      sender: "assistant",
      timestamp: new Date(),
      isNew: true,
    };

    setMessages([...loaded, greeting]);
    setInitialized(true);
  }, [backendMessages, initialized]);

  // Auto-scroll to bottom whenever messages or typing changes
  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on message count changes
  useEffect(() => {
    scrollToBottom();
  }, [messages.length, isTyping, scrollToBottom]);

  const handleSend = useCallback(async () => {
    const text = inputValue.trim();
    if (!text) return;

    setInputValue("");

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      text,
      sender: "user",
      timestamp: new Date(),
      isNew: true,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Save to backend (fire and forget)
    saveUserMsg.mutate(text);

    // Simulate typing delay
    setTimeout(
      () => {
        const response = getZaraResponse(text);
        const assistantMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          text: response,
          sender: "assistant",
          timestamp: new Date(),
          isNew: true,
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setIsTyping(false);
        saveAssistantMsg.mutate(response);
      },
      800 + Math.random() * 600,
    );
  }, [inputValue, saveUserMsg, saveAssistantMsg]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background">
      {/* Phone frame */}
      <div className="relative flex h-dvh w-full max-w-[430px] flex-col overflow-hidden">
        {/* Background mesh */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.3 0.12 295 / 0.4) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 100%, oklch(0.25 0.1 310 / 0.3) 0%, transparent 70%)",
          }}
        />

        {/* Header */}
        <header className="holographic-border relative z-10 flex items-center gap-3 border-x-0 border-t-0 px-4 py-4">
          <div className="relative">
            <div className="glow-purple h-14 w-14 overflow-hidden rounded-full ring-2 ring-primary/40">
              <img
                src="/assets/generated/zara-avatar-transparent.dim_200x200.png"
                alt="Zara"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Online dot */}
            <span className="pulse-green absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-[oklch(0.75_0.2_145)] ring-2 ring-background" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="glow-text font-display text-xl font-bold tracking-widest text-primary">
                ZARA
              </h1>
              <Sparkles className="h-4 w-4 text-accent" />
            </div>
            <p className="text-xs text-muted-foreground">
              Your Personal AI Assistant
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="rounded-full bg-[oklch(0.75_0.2_145/0.15)] px-2.5 py-0.5 text-[10px] font-medium text-[oklch(0.75_0.2_145)]">
              ● Online
            </span>
            <span className="text-[10px] text-muted-foreground">Boss</span>
          </div>
        </header>

        {/* Messages */}
        <ScrollArea className="relative z-10 flex-1 px-4">
          <div data-ocid="chat.list" className="flex flex-col gap-3 py-4">
            <AnimatePresence initial={false}>
              {messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  data-ocid={`chat.item.${index + 1}`}
                  initial={
                    msg.isNew ? { opacity: 0, y: 12, scale: 0.97 } : false
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`flex gap-2 ${
                    msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Avatar for Zara */}
                  {msg.sender === "assistant" && (
                    <div className="mt-auto h-7 w-7 flex-shrink-0 overflow-hidden rounded-full ring-1 ring-primary/30">
                      <img
                        src="/assets/generated/zara-avatar-transparent.dim_200x200.png"
                        alt="Zara"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div
                    className={`max-w-[78%] ${
                      msg.sender === "user" ? "items-end" : "items-start"
                    } flex flex-col gap-1`}
                  >
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        msg.sender === "user"
                          ? "message-user rounded-tr-sm text-white"
                          : "message-zara rounded-tl-sm text-foreground"
                      }`}
                      style={{ whiteSpace: "pre-wrap" }}
                    >
                      {msg.text}
                    </div>
                    <span className="px-1 text-[10px] text-muted-foreground">
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  className="flex items-end gap-2"
                >
                  <div className="h-7 w-7 flex-shrink-0 overflow-hidden rounded-full ring-1 ring-primary/30">
                    <img
                      src="/assets/generated/zara-avatar-transparent.dim_200x200.png"
                      alt="Zara typing"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="message-zara flex items-center gap-1 rounded-2xl rounded-tl-sm px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-2 w-2 rounded-full bg-primary"
                        style={{
                          animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div ref={bottomRef} />
          </div>
        </ScrollArea>

        {/* Input bar */}
        <footer className="holographic-border relative z-10 border-x-0 border-b-0 px-4 pb-6 pt-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Input
                ref={inputRef}
                data-ocid="chat.input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Boss, कुछ भी पूछें..."
                className="rounded-full border-primary/30 bg-secondary/60 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/50"
              />
              <Mic className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            </div>
            <Button
              data-ocid="chat.submit_button"
              onClick={handleSend}
              disabled={!inputValue.trim()}
              size="icon"
              className="glow-purple h-10 w-10 flex-shrink-0 rounded-full bg-primary text-primary-foreground transition-all hover:scale-105 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="mt-2 text-center text-[10px] text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/70 hover:text-primary"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}
