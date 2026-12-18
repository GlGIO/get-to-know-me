"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Robot } from "./art";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  /** A question to send as soon as the pad opens (from "Ask the clerk about it"). */
  question: { text: string; id: number } | null;
  /** Lets the big robot in the scene talk while the answer streams. */
  onBusyChange?: (busy: boolean) => void;
  /** Screen position beside Bip, so the balloon points at him. Null = bottom-right corner. */
  anchor?: { right: number; top: number } | null;
}

const SUGGESTIONS = [
  "What is Giovanni working on now?",
  "Is he open to new roles?",
  "Which product here was hardest to build?",
];

const MAX_CHARS = 400;

function errorFor(status: number): string {
  if (status === 429) return "Bip is busy with other customers. Ask again in a minute.";
  if (status === 413) return "That question is too long. Keep it under 400 characters.";
  return "Bip stepped out for a moment. Email sandrini.dev@gmail.com and Giovanni will answer himself.";
}

export default function Clerk({ open, onClose, question, onBusyChange, anchor = null }: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastQuestion = useRef<number | null>(null);
  const padRef = useRef<HTMLElement>(null);

  useEffect(() => {
    onBusyChange?.(busy);
  }, [busy, onBusyChange]);

  useEffect(() => {
    // React 18 has no `inert` prop; keep the closed pad out of the tab order.
    padRef.current?.toggleAttribute("inert", !open);
  }, [open]);

  const send = useCallback(
    async (text: string) => {
      const trimmed = text.trim().slice(0, MAX_CHARS);
      if (!trimmed || busy) return;
      setError(null);
      setInput("");
      const history: Message[] = [...messages, { role: "user", content: trimmed }];
      setMessages([...history, { role: "assistant", content: "" }]);
      setBusy(true);
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history }),
        });
        if (!res.ok || !res.body) {
          setMessages(history);
          setError(errorFor(res.status));
          return;
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let reply = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          reply += decoder.decode(value, { stream: true });
          // The server reports failures mid-stream as "[error: …]" text.
          const failed = reply.indexOf("[error:");
          if (failed !== -1) {
            const partial = reply.slice(0, failed).trim();
            setMessages(partial ? [...history, { role: "assistant", content: partial }] : history);
            setError(errorFor(0));
            await reader.cancel();
            return;
          }
          setMessages([...history, { role: "assistant", content: reply }]);
        }
      } catch {
        setMessages(history);
        setError(errorFor(0));
      } finally {
        setBusy(false);
      }
    },
    [busy, messages],
  );

  useEffect(() => {
    if (open && question && lastQuestion.current !== question.id) {
      lastQuestion.current = question.id;
      void send(question.text);
    }
  }, [open, question, send]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [messages, error]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  return (
    <aside
      className={`pad ${open ? "pad--open" : ""} ${anchor ? "pad--beside" : ""}`}
      style={anchor ? { right: anchor.right, top: anchor.top, bottom: "auto" } : undefined}
      aria-label="Chat with Bip, the AI clerk"
      aria-hidden={!open}
      ref={padRef}
    >
      <header className="pad-head">
        <span className="pad-avatar">
          <Robot mood={busy ? "talking" : "listening"} small />
        </span>
        <div className="pad-head-copy">
          <span className="pad-eyebrow">Sandrini &amp; Cia. · AI clerk</span>
          <strong className="pad-title">Bip, the clerk</strong>
        </div>
        <button type="button" className="pad-close" onClick={onClose} aria-label="Close the chat">
          ×
        </button>
      </header>

      <div className="pad-log" ref={logRef} aria-live="polite">
        <p className="pad-line pad-line--clerk">
          Hi, I&apos;m Bip! I&apos;m an AI that knows Giovanni&apos;s work. Ask me about any product on the shelf, his
          experience or whether he&apos;s open to new roles.
        </p>
        {messages.map((m, i) => (
          <p key={i} className={`pad-line ${m.role === "user" ? "pad-line--you" : "pad-line--clerk"}`}>
            {m.content || <span className="pad-typing">writing</span>}
          </p>
        ))}
        {error && <p className="pad-error">{error}</p>}
        {messages.length === 0 && (
          <div className="pad-suggest">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => void send(s)}>
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <form className="pad-form" onSubmit={onSubmit}>
        <label htmlFor="clerk-input" className="sr-only">
          Your question
        </label>
        <input
          id="clerk-input"
          ref={inputRef}
          value={input}
          maxLength={MAX_CHARS}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about a product, the stack, availability…"
          autoComplete="off"
        />
        <button type="submit" disabled={busy || !input.trim()}>
          Ask
        </button>
      </form>
    </aside>
  );
}
