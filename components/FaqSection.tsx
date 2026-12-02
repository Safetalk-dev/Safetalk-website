"use client";

import React, { useState } from "react";

const QUESTIONS = [
  {
    question: "Can anyone find out who I am?",
    answer:
      "Not from a session. SafeTalk does not ask for your phone number, email, or a social account. The name you use is made on your phone and dropped when you leave.",
  },
  {
    question: "Is the Android file safe to install?",
    answer:
      "Install the package from the release we publish, and compare it with the checksum printed beside that release. Android still runs its own package check.",
  },
  {
    question: "Who is on the other side?",
    answer:
      "Listeners train in sitting with someone who is hurting, and they are reviewed before they go on duty. Counselors are added only after a license check. You can see which kind of person you are about to talk to.",
  },
  {
    question: "What happens to the conversation afterward?",
    answer:
      "It is not stored as a chat log. The session stays in memory, encrypted, and is cleared when either of you disconnects.",
  },
  {
    question: "What does a session cost?",
    answer:
      "₹150, once, for that session. There is no subscription. Most of the fee goes to the person who listened.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-serif text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
            Before you install.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            A security question can go to{" "}
            <a href="mailto:security@safetalk.app" className="text-ink underline decoration-line underline-offset-4">
              security@safetalk.app
            </a>
            .
          </p>
        </div>

        <div className="border-t border-line lg:col-span-8">
          {QUESTIONS.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.question} className="border-b border-line">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-serif text-xl text-ink sm:text-2xl">{item.question}</span>
                  <span className="text-muted" aria-hidden="true">
                    {open ? "–" : "+"}
                  </span>
                </button>
                {open && <p className="max-w-2xl pb-5 text-sm leading-relaxed text-muted">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
