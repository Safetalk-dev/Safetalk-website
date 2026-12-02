"use client";

import React, { useEffect, useRef, useState } from "react";
import { useToast } from "./Toast";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RELEASE_URL = "https://safetalk.app/releases/SafeTalk-v1.0.0-release.apk";

function ModalShell({
  isOpen,
  onClose,
  label,
  wide = false,
  children,
}: ModalProps & { label: string; wide?: boolean; children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <button type="button" aria-label="Close dialog" className="absolute inset-0 bg-ink/50" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`relative z-10 max-h-[min(90vh,860px)] w-full overflow-y-auto rounded-2xl bg-paper p-6 text-ink shadow-xl outline-none sm:p-8 ${
          wide ? "max-w-2xl" : "max-w-lg"
        }`}
      >
        <button type="button" onClick={onClose} className="absolute top-4 right-4 text-sm text-muted hover:text-ink">
          Close
        </button>
        {children}
      </div>
    </div>
  );
}

export function QrModal({ isOpen, onClose }: ModalProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} label="Install with a QR code">
      <h3 className="font-serif text-3xl">Scan with your phone</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        The code opens the Android release link. You can also copy it and paste it into the phone’s browser.
      </p>
      <div className="mx-auto mt-6 w-fit rounded-2xl bg-white p-4 ring-1 ring-line">
        <svg viewBox="0 0 100 100" className="h-48 w-48" aria-hidden="true">
          <rect width="100" height="100" fill="white" />
          <path fill="#142421" d="M8 8h28v28H8zM14 14h16v16H14zM18 18h8v8h-8zM64 8h28v28H64zM70 14h16v16H70zM74 18h8v8h-8zM8 64h28v28H8zM14 70h16v16H14zM18 74h8v8h-8z" />
          <path fill="#1c6b52" d="M44 10h8v8h-8zM56 10h8v8h-8zM44 22h12v8H44zM60 26h6v6h-6zM44 44h8v14h-8zM56 48h8v8h-8zM70 44h10v8H70zM84 48h8v10h-8zM44 70h10v8H44zM58 68h8v12h-8zM72 64h8v8h-8zM84 70h8v8h-8zM70 80h8v12h-8zM82 84h10v8H82zM44 84h16v8H44z" />
        </svg>
      </div>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(RELEASE_URL);
          setCopied(true);
          toast({ title: "Link copied", description: "Paste it into your Android browser.", type: "success" });
          window.setTimeout(() => setCopied(false), 2000);
        }}
        className="mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-pine text-sm font-medium text-white hover:bg-pine-deep"
      >
        {copied ? "Copied" : "Copy the install link"}
      </button>
    </ModalShell>
  );
}

export function WaitlistModal({ isOpen, onClose }: ModalProps) {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState<"ios" | "web">("ios");
  const [sending, setSending] = useState(false);

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} label="Join the iPhone and web list">
      <h3 className="pr-12 font-serif text-3xl">Get a note when iPhone opens</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Leave an email. We will write once, when the TestFlight or the web app is ready.
      </p>
      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!email.includes("@")) {
            toast({ title: "Enter an email address", type: "warning" });
            return;
          }
          setSending(true);
          window.setTimeout(() => {
            setSending(false);
            toast({
              title: "You are on the list",
              description: `We will write to ${email}.`,
              type: "success",
            });
            setEmail("");
            onClose();
          }, 500);
        }}
      >
        <fieldset>
          <legend className="text-sm text-ink">Which one?</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {(
              [
                ["ios", "iPhone"],
                ["web", "Web"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setPlatform(id)}
                className={`min-h-11 rounded-full text-sm ${
                  platform === id ? "bg-ink text-paper" : "bg-mist text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block text-sm text-ink">
          Email
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-xl border border-line bg-white px-3 py-3 text-base"
          />
        </label>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-pine text-sm font-medium text-white hover:bg-pine-deep disabled:opacity-60"
        >
          {sending ? "Saving…" : "Join the list"}
        </button>
      </form>
    </ModalShell>
  );
}

export function ListenerModal({ isOpen, onClose }: ModalProps) {
  const { toast } = useToast();
  const [role, setRole] = useState<"peer" | "therapist">("peer");
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    experience: "1-3",
    languages: "English, Hindi",
    bio: "",
    license: "",
  });

  const set = (key: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }));

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} label="Apply to listen" wide>
      <h3 className="pr-12 font-serif text-3xl">Apply to listen</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Seekers never see your real name. This form is only for review.
      </p>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setRole("peer")}
          className={`rounded-2xl p-4 text-left ${role === "peer" ? "bg-ink text-paper" : "bg-mist text-ink"}`}
        >
          <span className="block font-serif text-xl">Peer listener</span>
          <span className={`mt-1 block text-sm ${role === "peer" ? "text-[#c5d5ce]" : "text-muted"}`}>
            You sit with people. You do not treat them.
          </span>
        </button>
        <button
          type="button"
          onClick={() => setRole("therapist")}
          className={`rounded-2xl p-4 text-left ${role === "therapist" ? "bg-ink text-paper" : "bg-mist text-ink"}`}
        >
          <span className="block font-serif text-xl">Counselor</span>
          <span className={`mt-1 block text-sm ${role === "therapist" ? "text-[#c5d5ce]" : "text-muted"}`}>
            You have a license we can check.
          </span>
        </button>
      </div>

      <form
        className="mt-5 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSending(true);
          window.setTimeout(() => {
            setSending(false);
            toast({
              title: "Application received",
              description: "We will write after the review, usually within two days.",
              type: "success",
            });
            onClose();
          }, 600);
        }}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            Name
            <input required value={form.name} onChange={set("name")} autoComplete="name" className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3" />
          </label>
          <label className="block text-sm">
            Email
            <input required type="email" value={form.email} onChange={set("email")} autoComplete="email" className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3" />
          </label>
        </div>
        {role === "therapist" && (
          <label className="block text-sm">
            License number
            <input required value={form.license} onChange={set("license")} className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3" />
          </label>
        )}
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            Experience
            <select value={form.experience} onChange={set("experience")} className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3">
              <option value="under-1">Under a year</option>
              <option value="1-3">1 to 3 years</option>
              <option value="3-5">3 to 5 years</option>
              <option value="5+">More than 5 years</option>
            </select>
          </label>
          <label className="block text-sm">
            Languages
            <input value={form.languages} onChange={set("languages")} className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-3" />
          </label>
        </div>
        <label className="block text-sm">
          Why do you want to listen here?
          <textarea value={form.bio} onChange={set("bio")} rows={4} className="mt-1 w-full resize-y rounded-xl border border-line bg-white px-3 py-3" />
        </label>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-pine text-sm font-medium text-white hover:bg-pine-deep disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send the application"}
        </button>
      </form>
    </ModalShell>
  );
}

export function WhitepaperModal({ isOpen, onClose }: ModalProps) {
  const sections = [
    {
      title: "A name that is not you",
      text: "Opening the app creates a temporary name on the device. The matching service uses it only to introduce two people. It does not store a profile, a phone number, or a login.",
    },
    {
      title: "Keys that exist for one call",
      text: "The two phones agree on encryption keys for that session. Messages and audio are encrypted before they leave the device. A new session does not reuse those keys.",
    },
    {
      title: "Nothing written down",
      text: "The client keeps the live conversation in memory, not in a database on the phone. Disconnecting clears that memory and drops the keys.",
    },
    {
      title: "A signed install file",
      text: "Android releases are signed, and each release is published with a checksum so you can confirm the file was not swapped on the way to your phone.",
    },
  ];

  return (
    <ModalShell isOpen={isOpen} onClose={onClose} label="How a session is encrypted" wide>
      <h3 className="pr-12 font-serif text-3xl">How a session is encrypted</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        A short account of what the app keeps, and what it throws away.
      </p>
      <div className="mt-6 space-y-5">
        {sections.map((section, index) => (
          <article key={section.title}>
            <h4 className="font-serif text-xl text-ink">
              {index + 1}. {section.title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-muted">{section.text}</p>
          </article>
        ))}
      </div>
    </ModalShell>
  );
}
