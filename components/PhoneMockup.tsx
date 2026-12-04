"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mic, MicOff, PhoneOff, Send, Volume2, VolumeX } from "lucide-react";
import { useToast } from "./Toast";

const NAMES = ["Mist Pebble", "Silver Cedar", "Quiet Horizon", "Velvet Fern", "Amber Willow"];

const KEYS = ["C", "+/-", "%", "÷", "7", "8", "9", "×", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "="];

function evaluateDisplay(value: string): string {
  const source = value.replace(/×/g, "*").replace(/÷/g, "/");
  if (!/^[-+*/.\d]+$/.test(source)) return "Error";
  const tokens = source.match(/\d+\.?\d*|\.\d+|[+\-*/]/g);
  if (!tokens?.length) return "Error";

  const numbers: number[] = [];
  const operators: string[] = [];
  const rank: Record<string, number> = { "+": 1, "-": 1, "*": 2, "/": 2 };
  const apply = () => {
    const operator = operators.pop();
    const right = numbers.pop();
    const left = numbers.pop();
    if (!operator || right === undefined || left === undefined) throw new Error("bad");
    if (operator === "+") numbers.push(left + right);
    else if (operator === "-") numbers.push(left - right);
    else if (operator === "*") numbers.push(left * right);
    else numbers.push(right === 0 ? Number.NaN : left / right);
  };

  try {
    for (const token of tokens) {
      if (token in rank) {
        while (operators.length && rank[operators[operators.length - 1]] >= rank[token]) apply();
        operators.push(token);
      } else {
        numbers.push(Number.parseFloat(token));
      }
    }
    while (operators.length) apply();
    const total = numbers[0];
    if (numbers.length !== 1 || total === undefined || !Number.isFinite(total)) return "Error";
    return String(Number(total.toFixed(4)));
  } catch {
    return "Error";
  }
}

export function PhoneMockup() {
  const { toast } = useToast();
  const [tab, setTab] = useState<"voice" | "chat">("voice");
  const [nameIndex, setNameIndex] = useState(0);
  const [seconds, setSeconds] = useState(258);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(true);
  const [stealth, setStealth] = useState(false);
  const [ended, setEnded] = useState(false);
  const [calc, setCalc] = useState("4812");
  const [messages, setMessages] = useState([
    { sender: "them", text: "I'm here. Take your time." },
    { sender: "me", text: "Work has felt heavy all week." },
    { sender: "them", text: "That is a lot to carry quietly. Do you want to start with today?" },
  ]);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (ended) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [ended]);

  const name = NAMES[nameIndex];
  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  const pressCalc = (key: string) => {
    if (key === "C") {
      setCalc("0");
      return;
    }
    if (key === "+/-") {
      setCalc((value) => (value.startsWith("-") ? value.slice(1) : `-${value}`));
      return;
    }
    if (key === "=") {
      setCalc((value) => evaluateDisplay(value));
      return;
    }
    setCalc((value) => (value === "0" || value === "Error" ? key : `${value}${key}`.slice(0, 12)));
  };

  return (
    <div className="w-full max-w-[320px]">
      <div className="rounded-[2.1rem] bg-night p-3 shadow-[0_28px_50px_-28px_rgba(20,36,33,0.55)] ring-1 ring-black/10">
        <div className="flex min-h-[560px] flex-col overflow-hidden rounded-[1.6rem] bg-[#163028] text-[#f4f7f5]">
          <div className="flex items-center justify-between px-5 pt-3 text-[11px] text-[#c5d5ce]">
            <span>9:41</span>
            <span>{ended ? "Ended" : "Private"}</span>
          </div>

          <AnimatePresence mode="wait">
            {stealth ? (
              <motion.div
                key="stealth"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-1 flex-col px-4 pb-4"
              >
                <p className="pt-6 text-right font-serif text-4xl text-[#f4f7f5]">{calc}</p>
                <div className="mt-auto grid grid-cols-4 gap-2 pt-6 text-sm">
                  {KEYS.map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => pressCalc(key)}
                      className={`rounded-xl py-3 ${
                        key === "=" ? "col-span-2 bg-[#2a8a6b] text-white" : "bg-white/10 text-[#f4f7f5]"
                      }`}
                    >
                      {key}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setStealth(false)}
                  className="mt-3 text-center text-xs text-[#c5d5ce]"
                >
                  Return to the call
                </button>
              </motion.div>
            ) : ended ? (
              <motion.div
                key="ended"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-1 flex-col items-start justify-center px-6"
              >
                <p className="font-serif text-3xl leading-tight">This call is gone.</p>
                <p className="mt-3 text-sm leading-relaxed text-[#c5d5ce]">
                  The messages and the keys were cleared. Nothing was saved on the phone.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEnded(false);
                    setSeconds(0);
                    setNameIndex((value) => (value + 1) % NAMES.length);
                  }}
                  className="mt-6 min-h-11 rounded-full bg-[#f4f7f5] px-4 text-sm text-[#10211c]"
                >
                  Start another session
                </button>
              </motion.div>
            ) : (
              <motion.div key="live" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-1 flex-col px-4 pb-4">
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#c5d5ce]">You are</p>
                    <p className="font-serif text-xl">{name}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setNameIndex((value) => (value + 1) % NAMES.length)}
                    className="text-xs text-[#d5e6df]"
                  >
                    New name
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-1 rounded-full bg-black/20 p-1 text-xs">
                  {(["voice", "chat"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setTab(item)}
                      className={`min-h-9 rounded-full ${tab === item ? "bg-[#f4f7f5] text-[#10211c]" : "text-[#c5d5ce]"}`}
                    >
                      {item === "voice" ? "Voice" : "Chat"}
                    </button>
                  ))}
                </div>

                {tab === "voice" ? (
                  <div className="flex flex-1 flex-col">
                    <div className="pt-8 text-center">
                      <p className="text-xs text-[#c5d5ce]">Listening</p>
                      <p className="mt-1 font-serif text-2xl">Sage Willow</p>
                      <p className="mt-3 font-serif text-4xl tabular-nums">{clock}</p>
                    </div>
                    <div className="mt-6 flex h-10 items-end justify-center gap-1" aria-hidden="true">
                      {[14, 26, 18, 32, 22, 36, 16, 28, 20, 30, 15, 24].map((height, index) => (
                        <span
                          key={index}
                          className={`w-1 rounded-full bg-[#d7efe4] ${muted ? "h-1 opacity-40" : "motion-safe:animate-pulse"}`}
                          style={muted ? undefined : { height, animationDelay: `${index * 80}ms` }}
                        />
                      ))}
                    </div>
                    <div className="mt-auto flex items-center justify-center gap-3 pt-6">
                      <button
                        type="button"
                        aria-label={muted ? "Unmute" : "Mute"}
                        onClick={() => setMuted((value) => !value)}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10"
                      >
                        {muted ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                      </button>
                      <button
                        type="button"
                        aria-label="End the call and clear it"
                        onClick={() => {
                          setEnded(true);
                          toast({
                            title: "Session cleared",
                            description: "The call was removed from this phone.",
                            type: "success",
                          });
                        }}
                        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#9c4038]"
                      >
                        <PhoneOff className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        aria-label={speaker ? "Turn speaker off" : "Turn speaker on"}
                        onClick={() => setSpeaker((value) => !value)}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10"
                      >
                        {speaker ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex min-h-0 flex-1 flex-col">
                    <div className="flex-1 space-y-2 overflow-y-auto pr-1 text-sm">
                      {messages.map((message, index) => (
                        <p
                          key={`${message.sender}-${index}`}
                          className={`max-w-[85%] rounded-2xl px-3 py-2 leading-relaxed ${
                            message.sender === "me"
                              ? "ml-auto bg-[#f4f7f5] text-[#10211c]"
                              : "bg-black/20 text-[#f4f7f5]"
                          }`}
                        >
                          {message.text}
                        </p>
                      ))}
                    </div>
                    <form
                      className="mt-3 flex gap-2"
                      onSubmit={(event) => {
                        event.preventDefault();
                        const text = draft.trim();
                        if (!text) return;
                        setMessages((current) => [...current, { sender: "me", text }]);
                        setDraft("");
                      }}
                    >
                      <input
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        placeholder="Write a message"
                        aria-label="Message"
                        className="min-w-0 flex-1 rounded-full bg-black/20 px-3 py-2 text-sm text-[#f4f7f5] placeholder:text-[#9eb2ab]"
                      />
                      <button type="submit" aria-label="Send" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f4f7f5] text-[#10211c]">
                        <Send className="h-4 w-4" />
                      </button>
                    </form>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setStealth(true)}
                  className="mt-4 text-center text-xs text-[#c5d5ce]"
                >
                  Hide this screen
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-muted">A sample call. Nothing you type here is sent.</p>
    </div>
  );
}
