"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const ADJECTIVES = ["Quiet", "Silver", "Amber", "Velvet", "Gentle", "Calm", "Hidden", "Luminous"];
const NOUNS = ["Pebble", "Fern", "Harbor", "Willow", "Stream", "Cedar", "Breeze", "Meadow"];

const STEPS = [
  {
    id: 1,
    title: "Take a temporary name",
    line: "The app makes one on your phone. It is not tied to your number, your email, or your accounts.",
  },
  {
    id: 2,
    title: "A listener joins",
    line: "Choose chat, voice, or video. Someone who speaks your language is matched with you, usually within a minute.",
  },
  {
    id: 3,
    title: "Hang up, and it is gone",
    line: "Say what you need to say. When the session ends, the messages and the keys are cleared from the phone.",
  },
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(1);
  const [moniker, setMoniker] = useState("Velvet Harbor");
  const [medium, setMedium] = useState<"Chat" | "Voice" | "Video">("Voice");
  const reduce = useReducedMotion();

  const rollMoniker = () => {
    const adjective = ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)];
    const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
    setMoniker(`${adjective} ${noun}`);
  };

  return (
    <section id="how-it-works" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="font-serif text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
            Three steps, then it is over.
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
            You do not make an account. You do not stay in a history. You talk, and then the room closes.
          </p>
        </div>

        <div className="lg:col-span-8">
          <div className="flex flex-col border-t border-line">
            {STEPS.map((step) => {
              const open = activeStep === step.id;
              return (
                <div key={step.id} className="border-b border-line">
                  <button
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    aria-expanded={open}
                    className="flex w-full items-baseline gap-4 py-5 text-left"
                  >
                    <span className="font-serif text-2xl text-pine">{step.id}</span>
                    <span>
                      <span className="block font-serif text-2xl text-ink">{step.title}</span>
                      <span className="mt-1 block max-w-xl text-sm leading-relaxed text-muted">{step.line}</span>
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-10">
                          {step.id === 1 && (
                            <div className="max-w-md rounded-2xl bg-paper p-5">
                              <p className="text-sm text-muted">Your name for this session</p>
                              <p className="mt-2 font-serif text-3xl text-ink">{moniker}</p>
                              <button
                                type="button"
                                onClick={rollMoniker}
                                className="mt-4 text-sm text-pine hover:text-pine-deep"
                              >
                                Try another name
                              </button>
                            </div>
                          )}
                          {step.id === 2 && (
                            <div className="max-w-md">
                              <p className="text-sm text-muted">How do you want to talk?</p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {(["Chat", "Voice", "Video"] as const).map((item) => (
                                  <button
                                    key={item}
                                    type="button"
                                    onClick={() => setMedium(item)}
                                    className={`min-h-11 rounded-full px-4 text-sm ${
                                      medium === item
                                        ? "bg-pine text-white"
                                        : "bg-paper text-ink hover:bg-white"
                                    }`}
                                  >
                                    {item}
                                  </button>
                                ))}
                              </div>
                              <p className="mt-4 text-sm leading-relaxed text-muted">
                                {medium} stays on the call. The listener sees your temporary name and nothing else.
                              </p>
                            </div>
                          )}
                          {step.id === 3 && (
                            <p className="max-w-md text-sm leading-relaxed text-muted">
                              Nothing from the session is written into a chat history. If someone walks in, the screen
                              can switch to a calculator until you come back.
                            </p>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
