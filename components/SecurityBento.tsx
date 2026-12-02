"use client";

import React, { useCallback, useEffect, useState } from "react";

function toHex(buffer: Uint8Array): string {
  return Array.from(buffer)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const FACTS = [
  {
    title: "No account",
    text: "The temporary name is made on your phone. SafeTalk does not ask for a phone number, an email, or a social login.",
  },
  {
    title: "Encrypted here first",
    text: "Messages are encrypted on the device before they travel. The matching service only introduces the two phones.",
  },
  {
    title: "Cleared when you leave",
    text: "The session lives in memory. Disconnect, and the messages and keys are wiped. They are not kept as a log.",
  },
];

export function SecurityBento({ onOpenWhitepaper }: { onOpenWhitepaper: () => void }) {
  const [sentence, setSentence] = useState("I need someone to talk to.");
  const [cipher, setCipher] = useState("");
  const [epoch, setEpoch] = useState(1);

  const encryptPreview = useCallback(async (message: string) => {
    const text = message || " ";
    if (typeof window !== "undefined" && window.crypto?.subtle) {
      try {
        const iv = window.crypto.getRandomValues(new Uint8Array(12));
        const key = await window.crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, ["encrypt"]);
        const encrypted = await window.crypto.subtle.encrypt(
          { name: "AES-GCM", iv },
          key,
          new TextEncoder().encode(text)
        );
        const bytes = new Uint8Array(encrypted);
        setCipher(toHex(bytes).slice(0, 64));
        return;
      } catch {
        // Fall through to a local stand-in if WebCrypto is unavailable.
      }
    }
    const seed = text.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    setCipher(
      Array.from({ length: 64 }, (_, index) => ((seed * (index + 3) + 7) % 16).toString(16)).join("")
    );
  }, []);

  useEffect(() => {
    encryptPreview(sentence);
  }, [sentence, epoch, encryptPreview]);

  return (
    <section id="privacy" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="font-serif text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
            What we cannot see.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            SafeTalk is built so the people running it cannot read your conversation or attach it to your real name.
          </p>
          <button
            type="button"
            onClick={onOpenWhitepaper}
            className="mt-6 text-sm text-pine hover:text-pine-deep"
          >
            Read how a session is encrypted
          </button>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-mist p-5 sm:p-7">
            <label htmlFor="cipher-demo" className="text-sm text-ink">
              Type a sentence. It is encrypted in this browser and never sent.
            </label>
            <input
              id="cipher-demo"
              value={sentence}
              onChange={(event) => setSentence(event.target.value)}
              className="mt-3 w-full rounded-xl border border-line bg-paper px-3 py-3 text-base text-ink"
            />
            <p className="mt-4 break-all font-mono text-xs leading-relaxed text-muted">{cipher}</p>
            <button
              type="button"
              onClick={() => setEpoch((value) => value + 1)}
              className="mt-3 text-sm text-pine hover:text-pine-deep"
            >
              Encrypt it again
            </button>
          </div>

          <dl className="mt-8 divide-y divide-line border-y border-line">
            {FACTS.map((fact) => (
              <div key={fact.title} className="grid gap-1 py-5 sm:grid-cols-12 sm:gap-6">
                <dt className="font-serif text-xl text-ink sm:col-span-4">{fact.title}</dt>
                <dd className="text-sm leading-relaxed text-muted sm:col-span-8">{fact.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
