"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Role = "seekers" | "helpers" | "therapists";

const TABS: { id: Role; label: string }[] = [
  { id: "seekers", label: "I need to talk" },
  { id: "helpers", label: "I can listen" },
  { id: "therapists", label: "I am a counselor" },
];

export function RoleTabs({ onOpenListenerModal }: { onOpenListenerModal: () => void }) {
  const [active, setActive] = useState<Role>("seekers");
  const [onDuty, setOnDuty] = useState(true);
  const [vaultOpen, setVaultOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section id="roles" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-xl font-serif text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
          Three ways to be here.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          The same app is a quiet room for you, a shift for a listener, and a private practice for a counselor.
        </p>

        <div className="mt-10 flex flex-col gap-2 sm:flex-row" role="tablist" aria-label="Who SafeTalk is for">
          {TABS.map((tab) => {
            const selected = active === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(tab.id)}
                className={`min-h-11 rounded-full px-4 text-left text-sm sm:text-center ${
                  selected ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-surface"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            role="tabpanel"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mt-8 grid gap-10 lg:grid-cols-12"
          >
            {active === "seekers" && (
              <>
                <div className="lg:col-span-7">
                  <h3 className="font-serif text-3xl text-ink">A place to say the thing you have been holding.</h3>
                  <ul className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                    <li>Chat, voice, or a blurred video. You pick what feels possible.</li>
                    <li>₹150 for a timed session. No subscription, no renewal.</li>
                    <li>A panic switch turns the screen into a calculator.</li>
                    <li>You can rate the listener without attaching the rating to your name.</li>
                  </ul>
                  <a href="#download" className="mt-8 inline-flex min-h-11 items-center text-pine hover:text-pine-deep">
                    Get the app
                  </a>
                </div>
                <aside className="rounded-2xl bg-paper p-6 lg:col-span-5">
                  <p className="text-sm text-muted">Example session</p>
                  <p className="mt-3 font-serif text-2xl text-ink">Amber Drift</p>
                  <p className="mt-1 text-sm text-muted">Talking with Sage Birch</p>
                  <dl className="mt-6 space-y-3 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">Saved on the phone</dt>
                      <dd>Nothing</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-muted">If someone walks in</dt>
                      <dd>Calculator</dd>
                    </div>
                  </dl>
                </aside>
              </>
            )}

            {active === "helpers" && (
              <>
                <div className="lg:col-span-7">
                  <h3 className="font-serif text-3xl text-ink">Listen when you have the quiet for it.</h3>
                  <ul className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                    <li>Go on duty when you are free, and off duty the moment you are not.</li>
                    <li>See the language and the medium before you accept.</li>
                    <li>Private notes stay on your phone, behind a PIN.</li>
                    <li>You receive most of the session fee, paid to the account you add.</li>
                  </ul>
                  <button
                    type="button"
                    onClick={onOpenListenerModal}
                    className="mt-8 inline-flex min-h-11 items-center text-pine hover:text-pine-deep"
                  >
                    Apply to listen
                  </button>
                </div>
                <aside className="rounded-2xl bg-paper p-6 lg:col-span-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-sm text-muted">Your shift</p>
                    <button
                      type="button"
                      onClick={() => setOnDuty((value) => !value)}
                      className="text-sm text-ink underline decoration-line underline-offset-4"
                    >
                      {onDuty ? "On duty" : "Off duty"}
                    </button>
                  </div>
                  <p className="mt-4 font-serif text-2xl text-ink">
                    {onDuty ? "People can reach you." : "You will not be matched."}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {onDuty
                      ? "New requests show the language and whether they want chat, voice, or video."
                      : "Turn duty back on when you have time to stay for a full session."}
                  </p>
                </aside>
              </>
            )}

            {active === "therapists" && (
              <>
                <div className="lg:col-span-7">
                  <h3 className="font-serif text-3xl text-ink">Clinical work, without a file on our servers.</h3>
                  <ul className="mt-6 space-y-4 text-base leading-relaxed text-muted">
                    <li>Your license is checked before a counselor badge appears.</li>
                    <li>Case notes stay in a PIN vault on your own device.</li>
                    <li>You set your hours and your fee.</li>
                    <li>Voice can run at a higher quality when the connection allows it.</li>
                  </ul>
                  <button
                    type="button"
                    onClick={onOpenListenerModal}
                    className="mt-8 inline-flex min-h-11 items-center text-pine hover:text-pine-deep"
                  >
                    Register as a counselor
                  </button>
                </div>
                <aside className="rounded-2xl bg-paper p-6 lg:col-span-5">
                  <p className="text-sm text-muted">Example profile</p>
                  <p className="mt-3 font-serif text-2xl text-ink">Counselor</p>
                  <p className="mt-1 text-sm text-muted">Shown to seekers only after a license check.</p>
                  <button
                    type="button"
                    onClick={() => setVaultOpen((value) => !value)}
                    className="mt-6 text-sm text-ink underline decoration-line underline-offset-4"
                  >
                    {vaultOpen ? "Notes are open on this phone" : "Notes are locked on this phone"}
                  </button>
                </aside>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
