import { Link } from "@tanstack/react-router";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CHAT_ENABLED, CONTACT_EMAIL, CONTACT_PHONE, LOGO_SRC } from "@/config";
import { CRISIS_NUMBERS } from "@/lib/chat-copy";
import { cn } from "@/lib/utils";
import { Picture } from "./Picture";

const CHAT_ERROR_REPLY = `Sorry, I am having trouble connecting right now. Please email ${CONTACT_EMAIL} or call ${CONTACT_PHONE}.`;

const WELCOME =
  "Hi, welcome to BGWYP. Ask me about the free workshops, our programs or how to get involved.";

const INTERNAL = [
  "/",
  "/about",
  "/programs",
  "/workshops",
  "/safety",
  "/get-involved",
  "/partner",
  "/donate",
  "/faq",
  "/contact",
  "/news",
  "/why-it-matters",
] as const;

type InternalPath = (typeof INTERNAL)[number];

function isInternal(href: string): href is InternalPath {
  return (INTERNAL as readonly string[]).includes(href);
}

type ChatMessage = { id: number; role: "bot" | "user"; text: string };

function MessageBody({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = re.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const label = match[1];
    const href = match[2];
    nodes.push(
      isInternal(href) ? (
        <Link key={match.index} to={href}>
          {label}
        </Link>
      ) : (
        <a key={match.index} href={href}>
          {label}
        </a>
      ),
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

const PHONE_LINKS: Record<string, string> = {
  "911": "tel:911",
  "988": "tel:988",
  "1-800-91-PREVENT (1-800-917-7383)": "tel:+18009177383",
};

function CrisisNumbers() {
  return (
    <p className="chat-crisis">
      {CRISIS_NUMBERS.split(/(\b911\b|\b988\b|1-800-91-PREVENT \(1-800-917-7383\))/).map((part) =>
        PHONE_LINKS[part] ? (
          <a key={part} href={PHONE_LINKS[part]}>
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </p>
  );
}

/** The answer stays in this page's memory. It is never stored or sent. */
type AgeAnswer = "unknown" | "13-plus" | "under-13";

export function ChatWidget() {
  const [available, setAvailable] = useState(false);
  const [open, setOpen] = useState(false);
  const [age, setAge] = useState<AgeAnswer>("unknown");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([{ id: 1, role: "bot", text: WELCOME }]);
  const nextId = useRef(2);
  const sending = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const ageRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!CHAT_ENABLED) return;
    let active = true;
    fetch("/api/chat")
      .then((response) => response.json())
      .then((data: { available?: unknown }) => {
        if (active) setAvailable(data.available === true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    (age === "13-plus" ? inputRef.current : ageRef.current)?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, age]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (scroller) scroller.scrollTop = scroller.scrollHeight;
  }, [messages, open]);

  if (!CHAT_ENABLED || !available) return null;

  function close() {
    setOpen(false);
    toggleRef.current?.focus();
  }

  async function send(event?: FormEvent) {
    event?.preventDefault();
    const text = draft.trim().slice(0, 500);
    if (!text || sending.current) return;
    sending.current = true;
    const userId = nextId.current++;
    const loadingId = nextId.current++;
    setDraft("");
    setMessages((current) => [
      ...current,
      { id: userId, role: "user", text },
      { id: loadingId, role: "bot", text: "Thinking..." },
    ]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages
            .filter(
              (message) =>
                message.text !== WELCOME && message.text !== "Thinking..." && message.text !== CHAT_ERROR_REPLY,
            )
            .slice(-8)
            .map((message) => ({
              role: message.role === "user" ? "user" : "assistant",
              text: message.text,
            })),
        }),
      });
      const data = (await response.json()) as { reply?: unknown };
      if (typeof data.reply !== "string" || !data.reply.trim()) throw new Error("Chat failed");
      setMessages((current) =>
        current.map((message) => (message.id === loadingId ? { ...message, text: data.reply as string } : message)),
      );
    } catch {
      setMessages((current) =>
        current.map((message) => (message.id === loadingId ? { ...message, text: CHAT_ERROR_REPLY } : message)),
      );
    } finally {
      sending.current = false;
    }
  }

  return (
    <div id="bgwyp-chat-container" className="chat-container">
      <button
        id="chat-toggle-btn"
        ref={toggleRef}
        type="button"
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        aria-controls="chat-window"
        onClick={() => (open ? close() : setOpen(true))}
      >
        💬
      </button>
      <div
        id="chat-window"
        role="dialog"
        aria-labelledby={titleId}
        className={cn("chat-window", !open && "hidden")}
      >
        <div className="chat-header">
          <div>
            <h3 id={titleId}>BGWYP Assistant</h3>
            <p className="chat-source">Answers from this website</p>
          </div>
          <div className="chat-header-end">
            <button id="chat-close-btn" type="button" onClick={close} aria-label="Close chat">
              &times;
            </button>
            <Picture
              className="chat-header-logo"
              src={LOGO_SRC}
              widths={[80, 160]}
              sizes="52px"
              alt=""
              width={52}
              height={52}
            />
          </div>
        </div>
        {age === "13-plus" ? (
          <>
            <p className="chat-tip">
              AI can be wrong, so check important answers with a BGWYP adult. Don't share your name,
              school or other personal information.
            </p>
            <div
              id="chat-messages"
              ref={scrollerRef}
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              className="chat-messages"
            >
              {messages.map((message) => (
                <div key={message.id} className={cn("message", message.role === "user" ? "user-message" : "bot-message")}>
                  <MessageBody text={message.text} />
                </div>
              ))}
            </div>
            <form className="chat-input-area" onSubmit={send}>
              <label htmlFor="chat-user-input" className="sr-only">
                Type your question
              </label>
              <input
                id="chat-user-input"
                aria-describedby="chat-note"
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") close();
                }}
                placeholder="Type your question..."
                maxLength={500}
              />
              <button id="chat-send-btn" type="submit">
                Send
              </button>
            </form>
            <p id="chat-note" className="chat-note">
              You're chatting with an AI assistant, not a person. Replies are generated by
              Anthropic's Claude. Please don't share personal information.
            </p>
          </>
        ) : (
          <div className="chat-age">
            <div ref={ageRef} tabIndex={-1} className="chat-age-text">
              {age === "unknown" ? (
                <p id="chat-age-question">Before we start: are you 13 or older?</p>
              ) : (
                <p>
                  Thanks for telling us! This chat is for people 13 and older. Please ask a parent
                  or guardian to send your question on our{" "}
                  <Link to="/contact" onClick={() => setOpen(false)}>
                    Contact page
                  </Link>
                  .
                </p>
              )}
            </div>
            {age === "unknown" ? (
              <div className="chat-age-choices" role="group" aria-labelledby="chat-age-question">
                <button type="button" onClick={() => setAge("13-plus")}>
                  Yes
                </button>
                <button type="button" onClick={() => setAge("under-13")}>
                  No
                </button>
              </div>
            ) : null}
            <CrisisNumbers />
          </div>
        )}
      </div>
    </div>
  );
}
