import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { COMPANY } from '../../data/content';
import { EASE } from '../motion';
import { freshSession, leadAskEmail, leadAskName, respond, welcomeReply, type BotLink, type Session } from './engine';
import { saveChat } from '../../lib/api';

interface Msg {
  id: number;
  role: 'bot' | 'user';
  text: string;
  links?: BotLink[];
}

let nextId = 1;

const LEAD_STORAGE_KEY = 'dresbot-lead';

function loadStoredLead(): { name: string; email: string } {
  try {
    const raw = localStorage.getItem(LEAD_STORAGE_KEY);
    if (!raw) return { name: '', email: '' };
    const parsed = JSON.parse(raw) as { name?: string; email?: string };
    return { name: String(parsed.name ?? ''), email: String(parsed.email ?? '') };
  } catch {
    return { name: '', email: '' };
  }
}

function persistLead(lead: { name: string; email: string }) {
  if (!lead.name && !lead.email) return;
  try {
    localStorage.setItem(LEAD_STORAGE_KEY, JSON.stringify({ name: lead.name, email: lead.email }));
  } catch {
    /* storage unavailable — chat still works without memory */
  }
}

function initialSession(): Session {
  const session = freshSession();
  const stored = loadStoredLead();
  if (stored.name || stored.email) {
    session.lead.name = stored.name;
    session.lead.email = stored.email;
    if (stored.name && stored.email) session.lead.stage = 3;
  }
  return session;
}

/** Human-feeling pause before Dresbot answers. */
const typingDelay = (text: string) => Math.min(1500, 650 + text.length * 4);

export function Dresbot() {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [quick, setQuick] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const [leadGate, setLeadGate] = useState(false);
  const sessionRef = useRef<Session>(initialSession());
  const chatSessionIdRef = useRef<string>(`chat-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (messages.length === 0) return;
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      const lead = sessionRef.current.lead;
      saveChat(chatSessionIdRef.current, messages.map((m) => ({ role: m.role, text: m.text })), {
        name: lead.name,
        email: lead.email,
      });
    }, 2500);
  }, [messages]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, open]);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const pushBot = (reply: ReturnType<typeof welcomeReply>) => {
    setTyping(true);
    timerRef.current = setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: nextId++, role: 'bot', text: reply.text, links: reply.links }]);
      setQuick(reply.quick ?? []);
    }, typingDelay(reply.text));
  };

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      if (!started) {
        setStarted(true);
        const session = sessionRef.current;
        const welcome = welcomeReply(session.lead.name || undefined);
        pushBot(welcome);

        // Start-of-chat gate: new visitors give name + email (and see them
        // confirmed) before topic questions unlock. Returning visitors who
        // already shared both skip straight in.
        if (!(session.lead.name && session.lead.email)) {
          setLeadGate(true);
          leadPromptedRef.current = true;
          const prompt = session.lead.name
            ? leadAskEmail(session)
            : leadAskName(session, 'starting your chat');
          setTimeout(() => pushBot(prompt), typingDelay(welcome.text) + 500);
        }
      }
      setTimeout(() => inputRef.current?.focus(), 350);
    }
  };

  const userCountRef = useRef(0);
  const leadPromptedRef = useRef(false);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    userCountRef.current += 1;
    setMessages((m) => [...m, { id: nextId++, role: 'user', text }]);
    setDraft('');
    setQuick([]);
    const session = sessionRef.current;
    const reply = respond(session, text);
    persistLead(session.lead);
    if (leadGate && (session.lead.stage === 0 || session.lead.stage === 3)) {
      setLeadGate(false);
    }
    pushBot(reply);

    // Proactive lead capture: after the second answered question, politely
    // ask for name/email once per conversation if we don't have them yet.
    // (Without this, a plain Q&A never triggers the capture flow.)
    if (
      userCountRef.current >= 2 &&
      !leadPromptedRef.current &&
      session.lead.stage === 0 &&
      !session.lead.name &&
      !session.lead.email
    ) {
      leadPromptedRef.current = true;
      session.lead.stage = 1;
      session.lead.purpose = 'following up on your chat';
      const promptText =
        "Quick one before you go — so the Dresberg team can follow up with you properly, what's your name? Just type it, or tap Skip and we'll keep chatting here.";
      setTimeout(() => {
        pushBot({ text: promptText, quick: ['Skip'] });
      }, typingDelay(reply.text) + 500);
    }

    inputRef.current?.focus();
  };

  const linkList = (links?: BotLink[]) =>
    links?.map((l) =>
      l.external || l.href?.startsWith('http') ? (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:brightness-110"
        >
          {l.label}
        </a>
      ) : (
        <Link
          key={l.label}
          to={l.href ?? '/'}
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#3D5A99] hover:bg-[#344E85] px-3.5 py-1.5 text-xs font-bold text-white shadow-sm transition hover:brightness-110"
        >
          {l.label}
        </Link>
      ),
    );

  // Portal to <body>: a transformed/filtered ancestor would otherwise become the
  // containing block and anchor this "fixed" launcher to the document, not the screen.
  return createPortal(
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.35, ease: EASE }}
            aria-label="Dresbot chat assistant"
            className="flex h-[min(34rem,calc(100dvh-7rem))] w-80 max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-3xl glass shadow-card sm:w-96"
          >
            {/* header */}
            <div className="flex items-center gap-3 bg-[#3D5A99] hover:bg-[#344E85] px-5 py-4 text-white">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/20 ring-1 ring-white/40">
                <Bot className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-base font-bold leading-tight">Dresbot</p>
                <p className="flex items-center gap-1.5 text-xs text-white/90">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" aria-hidden />
                  Online · answers instantly
                </p>
              </div>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Talk to the Dresberg team on WhatsApp"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/20 transition hover:bg-white/30"
              >
                <MessageCircle className="h-4.5 w-4.5" />
              </a>
              <button
                onClick={toggle}
                aria-label="Close chat"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/20 transition hover:bg-white/30"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-white/95 p-4">
              {messages.map((m) =>
                m.role === 'user' ? (
                  <div key={m.id} className="flex justify-end">
                    <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-[#3D5A99] hover:bg-[#344E85] px-3.5 py-2.5 text-sm leading-relaxed text-white shadow-sm">
                      {m.text}
                    </p>
                  </div>
                ) : (
                  <div key={m.id} className="flex items-start gap-2">
                    <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-50 text-brand-deep ring-1 ring-black/5">
                      <Bot className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 max-w-[85%]">
                      <p className="whitespace-pre-wrap rounded-2xl rounded-bl-md bg-teal-50 px-3.5 py-2.5 text-sm leading-relaxed text-slate-700">
                        {m.text}
                      </p>
                      {m.links && m.links.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">{linkList(m.links)}</div>
                      )}
                    </div>
                  </div>
                ),
              )}

              {typing && (
                <div className="flex items-start gap-2" aria-label="Dresbot is typing">
                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-50 text-brand-deep ring-1 ring-black/5">
                    <Bot className="h-4 w-4" />
                  </span>
                  <span className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-teal-50 px-3.5 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-brand-deep/60"
                        animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </span>
                </div>
              )}

              {!typing && quick.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pl-9">
                  {quick.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="rounded-full border border-coral/30 bg-white px-3 py-1.5 text-xs font-semibold text-coral-deep transition hover:border-coral hover:bg-coral/5"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
              className="border-t border-black/[0.06] bg-white p-3"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    sessionRef.current.lead.stage === 1
                      ? 'Type your name…'
                      : sessionRef.current.lead.stage === 2
                        ? 'Type your email address…'
                        : 'Ask Dresbot anything…'
                  }
                  aria-label="Type your message to Dresbot"
                  className="min-w-0 flex-1 rounded-full border border-black/10 bg-slate-50 px-4 py-2.5 text-sm text-deep outline-none transition placeholder:text-slate-400 focus:border-coral/50 focus:bg-white focus:ring-2 focus:ring-coral/20"
                />
                <button
                  type="submit"
                  disabled={!draft.trim() || typing}
                  aria-label="Send message"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#3D5A99] hover:bg-[#344E85] text-white shadow-glow transition hover:brightness-110 disabled:opacity-40"
                >
                  <Send className="h-4.5 w-4.5" />
                </button>
              </div>
              <p className="mt-2 text-center text-[11px] leading-snug text-slate-400">
                Dresbot answers from Dresberg's official information. For personal advice, talk to the team on{' '}
                <a className="font-semibold text-brand-deep hover:underline" href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
                .
              </p>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* launcher */}
      <motion.button
        onClick={toggle}
        whileTap={{ scale: 0.92 }}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant — Dresbot'}
        aria-expanded={open}
        className="animate-pulse-ring grid h-14 w-14 place-items-center rounded-full bg-[#3D5A99] hover:bg-[#344E85] text-white shadow-glow"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </motion.button>
    </div>,
    document.body,
  );
}
