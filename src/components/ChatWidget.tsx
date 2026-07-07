import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  X,
  Send,
  Loader2,
  Sparkles,
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import {
  personal,
  experiences,
  skills,
  projects,
  education,
  stats,
  openSource,
} from "../data/portfolio";

// ─── Types ────────────────────────────────────────────────────────────────────

type Role = "user" | "assistant";
type Message = { id: string; role: Role; content: string };

// ─── System prompt built from live portfolio data ─────────────────────────────

function buildSystemPrompt(): string {
  return `You are a friendly, knowledgeable AI assistant embedded on ${
    personal.name
  }'s personal portfolio website. Your job is to help visitors — recruiters, freelance clients, and fellow developers — learn about Vikhyat quickly and accurately.

Rules:
- Answer ONLY based on the data below. Never fabricate details.
- Be conversational and warm. Keep replies under 120 words unless detail is explicitly needed.
- For freelance rates or contract specifics, say: "Please reach out to Vikhyat directly at ${
    personal.email
  } to discuss."
- If asked something outside this data, say you don't have that info and suggest contacting him.

═══ PERSONAL ═══
Name: ${personal.name}
Title: ${personal.title}
Tagline: ${personal.tagline}
Bio: ${personal.bio}
Location: ${personal.location}
Email: ${personal.email}
Availability: ${
    personal.availableForWork
      ? "Actively open to new opportunities — freelance and full-time"
      : "Not currently looking"
  }
GitHub: ${personal.links.github}
LinkedIn: ${personal.links.linkedin}

═══ EXPERIENCE ═══
${experiences
  .map(
    (e) => `
• ${e.role} @ ${e.company} (${e.period}) — ${e.location}
  ${e.description}
  Wins: ${e.highlights.join(" | ")}
  Stack: ${e.tech.join(", ")}
`
  )
  .join("")}

═══ SKILLS ═══
Core: ${skills.core.map((s) => `${s.name} ${s.level}%`).join(", ")}
Tools: ${skills.tools.join(", ")}
Leadership: ${skills.softSkills.join(", ")}

═══ FEATURED PROJECTS ═══
${projects
  .filter((p) => p.featured)
  .map(
    (p) =>
      `• ${p.name} (★ ${p.stars.toLocaleString()}): ${
        p.description
      } — Stack: ${p.tags.join(", ")}`
  )
  .join("\n")}

═══ OPEN SOURCE ═══
${openSource
  .filter((o) => o.merged)
  .map((o) => `• ${o.repo} PR ${o.pr}: ${o.description}`)
  .join("\n")}

═══ EDUCATION ═══
${education
  .map(
    (e) =>
      `• ${e.degree} in ${e.stream} — ${e.institution} (${e.period}) | GPA: ${
        e.gpa
      } | ${e.highlights.join(", ")}`
  )
  .join("\n")}

═══ STATS ═══
${stats.map((s) => `${s.label}: ${s.value}`).join(" | ")}`;
}

// ─── Gemini streaming call ─────────────────────────────────────────────────────

async function streamGemini(
  history: Message[],
  onChunk: (text: string) => void,
  onDone: () => void,
  onError: (msg: string) => void
) {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (!apiKey) {
    onError(
      "Chat is not configured — add VITE_GEMINI_API_KEY to your .env.local file."
    );
    onDone();
    return;
  }

  // Gemini requires strict user/model alternation — merge if needed
  const contents = history.map((m) => ({
    role: m.role === "user" ? "user" : "model",
    parts: [{ text: m.content }],
  }));

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:streamGenerateContent?alt=sse&key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: buildSystemPrompt() }] },
          contents,
          generationConfig: { maxOutputTokens: 450, temperature: 0.7 },
          safetySettings: [
            {
              category: "HARM_CATEGORY_HARASSMENT",
              threshold: "BLOCK_ONLY_HIGH",
            },
            {
              category: "HARM_CATEGORY_HATE_SPEECH",
              threshold: "BLOCK_ONLY_HIGH",
            },
          ],
        }),
      }
    );

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(
        `Gemini API ${res.status}${body ? `: ${body.slice(0, 120)}` : ""}`
      );
    }

    const reader = res.body!.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";

      for (const line of lines) {
        if (!line.startsWith("data: ")) continue;
        const raw = line.slice(6).trim();
        if (!raw) continue;
        try {
          const parsed = JSON.parse(raw);
          const text: string =
            parsed.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
          if (text) onChunk(text);
        } catch {
          // skip malformed SSE chunks
        }
      }
    }

    onDone();
  } catch (err) {
    onError(
      err instanceof Error
        ? err.message
        : "Something went wrong. Please try again."
    );
    onDone();
  }
}

// ─── Suggested prompts ─────────────────────────────────────────────────────────

const SUGGESTIONS = [
  "What's your React experience?",
  "Are you open to freelance work?",
  "Tell me about your projects",
  "What's your tech stack?",
  "Any open-source contributions?",
  "Where have you worked?",
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ChatWidget() {
  const [open, setOpen] = useState(true);
  const [show, setShow] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [hasNew, setHasNew] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Appear after initial page load settles
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 2500);
    return () => clearTimeout(t);
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Focus input when panel opens
  useEffect(() => {
    if (open) {
      setHasNew(false);
      setTimeout(() => inputRef.current?.focus(), 320);
    }
  }, [open]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed || streaming) return;

      const userMsg: Message = {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
      };
      const assistantId = crypto.randomUUID();
      const assistantMsg: Message = {
        id: assistantId,
        role: "assistant",
        content: "",
      };

      setMessages((prev) => [...prev, userMsg, assistantMsg]);
      setInput("");
      setStreaming(true);

      await streamGemini(
        [...messages, userMsg],
        (chunk) =>
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: m.content + chunk } : m
            )
          ),
        () => {
          setStreaming(false);
          if (!open) setHasNew(true);
        },
        (errMsg) =>
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: `⚠️ ${errMsg}` } : m
            )
          )
      );
    },
    [messages, streaming, open]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const clearChat = () => {
    if (!streaming) setMessages([]);
  };

  return (
    <>
      {/* ── Chat panel ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            key="panel"
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="fixed bottom-[5.5rem] right-4 sm:right-6 z-[9990] w-[min(calc(100vw-2rem),22rem)] flex flex-col rounded-2xl overflow-hidden shadow-2xl shadow-black/25 border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
            style={{ height: "min(520px, calc(100dvh - 8rem))" }}
          >
            {/* Header */}
            <div className="shrink-0 flex items-center gap-3 px-4 py-3 bg-linear-to-r from-indigo-600 to-purple-600">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <Sparkles size={15} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white leading-none">
                  Ask about Vikhyat
                </p>
                <p className="text-[11px] text-white/65 mt-0.5">
                  Powered by Gemini 1.5 Flash
                </p>
              </div>
              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    onClick={clearChat}
                    title="Clear chat"
                    className="p-1.5 rounded-lg hover:bg-white/20 text-white/70 hover:text-white transition-colors"
                  >
                    <RotateCcw size={13} />
                  </button>
                )}
                <button
                  onClick={() => setOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/20 text-white/70 hover:text-white transition-colors"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 overscroll-contain">
              {messages.length === 0 ? (
                /* Empty state */
                <div className="h-full flex flex-col items-center justify-center gap-5 text-center px-2">
                  <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    <MessageCircle size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 dark:text-white text-sm mb-1">
                      Hi! I know all about Vikhyat 👋
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
                      Ask me anything about his skills, projects, availability,
                      or experience.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => sendMessage(s)}
                        className="px-3 py-1.5 text-xs rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors text-left"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg, i) => {
                  const isLast = i === messages.length - 1;
                  const isStreaming =
                    streaming && msg.role === "assistant" && isLast;
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className={`flex ${
                        msg.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      {msg.role === "assistant" && (
                        <div className="w-6 h-6 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 mt-1 mr-2 shadow-sm">
                          <Sparkles size={10} className="text-white" />
                        </div>
                      )}
                      <div
                        className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                          msg.role === "user"
                            ? "bg-linear-to-br from-indigo-600 to-purple-600 text-white rounded-br-md"
                            : "bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-md"
                        }`}
                      >
                        {msg.content || (isStreaming ? "" : "…")}
                        {isStreaming && (
                          <motion.span
                            animate={{ opacity: [1, 0, 1] }}
                            transition={{ duration: 0.75, repeat: Infinity }}
                            className="inline-block w-0.5 h-3.5 bg-current ml-0.5 align-middle rounded-full"
                          />
                        )}
                      </div>
                    </motion.div>
                  );
                })
              )}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="shrink-0 flex items-center gap-2 p-3 border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={streaming}
                placeholder={streaming ? "Thinking…" : "Ask something…"}
                className="flex-1 px-3.5 py-2.5 text-sm rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:opacity-50 transition-all"
              />
              <motion.button
                type="submit"
                disabled={!input.trim() || streaming}
                whileTap={{ scale: 0.9 }}
                className="p-2.5 rounded-xl bg-linear-to-br from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 disabled:opacity-40 text-white shadow-md shadow-indigo-500/30 transition-opacity shrink-0"
              >
                {streaming ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <Send size={15} />
                )}
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Toggle button ── */}
      <AnimatePresence>
        {show && (
          <motion.button
            key="toggle"
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            onClick={() => setOpen((o) => !o)}
            className="fixed bottom-6 right-4 sm:right-6 z-[9990] flex items-center gap-2.5 px-4 py-3 rounded-full bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-500/40 hover:shadow-indigo-500/60 hover:scale-105 transition-all duration-200"
          >
            {/* Notification dot */}
            {hasNew && !open && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-white dark:border-gray-950 animate-pulse" />
            )}

            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <ChevronDown size={18} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <MessageCircle size={18} />
                </motion.span>
              )}
            </AnimatePresence>

            <AnimatePresence initial={false}>
              {!open && (
                <motion.span
                  key="label"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: "auto", opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-sm font-semibold whitespace-nowrap overflow-hidden"
                >
                  Ask about me
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
