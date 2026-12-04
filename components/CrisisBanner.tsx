"use client";

import React from "react";

const LINES = [
  {
    name: "Tele-MANAS, India",
    number: "14416",
    href: "tel:14416",
    note: "Also 1800-891-4416. Free, 24 hours.",
  },
  {
    name: "KIRAN, India",
    number: "1800-599-0019",
    href: "tel:18005990019",
    note: "Mental health helpline, 24 hours.",
  },
  {
    name: "988, United States and Canada",
    number: "988",
    href: "tel:988",
    note: "Call or text. Suicide and crisis lifeline.",
  },
  {
    name: "Emergency services",
    number: "112 or 911",
    href: "tel:112",
    note: "If you or someone else is in immediate danger.",
  },
];

export function CrisisBanner() {
  return (
    <section id="crisis" className="bg-[#142421] py-16 text-[#f4f7f5] lg:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="max-w-2xl font-serif text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          If this is an emergency, call a crisis line.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#c5d5ce]">
          SafeTalk is peer listening and scheduled counseling. It is not emergency care.
          If you might hurt yourself or someone else, call one of these numbers now.
        </p>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-[#244039] sm:grid-cols-2">
          {LINES.map((line) => (
            <li key={line.name} className="bg-[#142421]">
              <a href={line.href} className="block p-5 hover:bg-[#18312b] sm:p-6">
                <span className="block text-sm text-[#c5d5ce]">{line.name}</span>
                <span className="mt-2 block font-serif text-3xl text-[#f4f7f5]">{line.number}</span>
                <span className="mt-2 block text-sm text-[#c5d5ce]">{line.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
