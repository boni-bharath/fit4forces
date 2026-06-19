import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, Send, Quote, Sparkles } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getGuidanceReply } from "@/lib/guidance-knowledge";

const QUOTES = [
  "The pain you feel today will be the strength you feel tomorrow.",
  "A soldier's greatest weapon is discipline.",
  "Winners are not people who never fail, but people who never quit.",
  "Train insane or remain the same.",
  "The body achieves what the mind believes.",
  "Sweat now, shine later on the parade ground.",
];

const QUICK_PROMPTS = [
  "Army required height and PET",
  "Navy SSR age and physical test",
  "Air Force Agniveer standards",
  "SSC GD height and 5km run",
  "CISF constable eligibility",
  "CRPF and BSF PET standards",
];

interface Message {
  role: "user" | "bot";
  text: string;
}

function ChatText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-foreground">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

const WELCOME_MESSAGE =
  "I'm your Defence Guidance Bot. Ask anything about **Army, Navy, Air Force, CISF, CRPF, BSF, or SSC GD** — height, age, PET/PST, written exam, medical, documents, or preparation plans.";

const Guidance = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: WELCOME_MESSAGE },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [userName, setUserName] = useState<string | undefined>();
  const chatEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getCurrentUser()
      .then((u) => {
        if (u?.name) setUserName(u.name);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const send = (prefill?: string) => {
    const value = (prefill ?? input).trim();
    if (!value || isTyping) return;

    setMessages((prev) => [...prev, { role: "user", text: value }]);
    setInput("");
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = getGuidanceReply(value, userName ? { name: userName } : null);
      setIsTyping(false);
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    }, 350);
  };

  const dailyQuote = QUOTES[new Date().getDate() % QUOTES.length];

  return (
    <div className="space-y-8 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h2 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Guidance & Motivation</h2>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="bg-card border border-border rounded-xl p-6 flex gap-4 items-start">
        <Quote className="h-6 w-6 text-primary shrink-0 mt-1" />
        <p className="text-2xl font-serif italic text-muted-foreground leading-relaxed">"{dailyQuote}"</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border flex items-center gap-2">
          <MessageCircle className="h-4 w-4 text-primary" />
          <span className="text-xs uppercase tracking-widest text-muted-foreground">Drill Instructor Bot</span>
        </div>
        <div className="px-4 py-3 border-b border-border/70 flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((prompt) => (
            <Button
              key={prompt}
              type="button"
              variant="outline"
              size="sm"
              className="h-auto min-h-7 py-1 text-[11px]"
              disabled={isTyping}
              onClick={() => send(prompt)}
            >
              <Sparkles className="h-3 w-3 mr-1 shrink-0" />
              {prompt}
            </Button>
          ))}
        </div>
        <div className="h-80 overflow-y-auto p-4 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[90%] px-4 py-2 rounded-lg text-sm whitespace-pre-wrap leading-relaxed ${
                  m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"
                }`}
              >
                <ChatText text={m.text} />
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="max-w-[80%] px-4 py-2 rounded-lg text-sm bg-secondary text-muted-foreground animate-pulse">
                Thinking...
              </div>
            </div>
          )}
          <div ref={chatEnd} />
        </div>
        <div className="p-4 border-t border-border flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
            placeholder="e.g. Army height requirement, SSC GD PET..."
            className="bg-secondary border-border"
            disabled={isTyping}
          />
          <Button onClick={() => send()} size="icon" disabled={isTyping || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default Guidance;
