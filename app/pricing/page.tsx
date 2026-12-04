import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { PageShell } from "@/components/PageShell";
import { apkChecksumPath, apkDownloadPath, apkRelease, formatBytes } from "@/lib/release";

export const metadata: Metadata = {
  title: "Pricing — SafeTalk",
  description:
    "₹150 for a standard SafeTalk session. No subscription, no automatic renewal, and a clear breakdown of what listeners earn.",
};

const INCLUDED = [
  {
    title: "A temporary name",
    text: "Your real identity is not shown to the listener. The name on the call is made for that session.",
  },
  {
    title: "A timed room",
    text: "Messaging and voice run for 10 minutes. Video runs for 7. You choose the mode before you pay.",
  },
  {
    title: "Encrypted transport",
    text: "Voice and video travel over Agora’s encrypted media service. Counselor notes stay locked on the counselor’s device.",
  },
  {
    title: "No permanent log",
    text: "The conversation is not kept as a chat history. It is cleared when the session ends.",
  },
];

const FAQS = [
  {
    question: "Is there a subscription?",
    answer:
      "No. You pay once for the session you book. There is no recurring charge, no auto-renewal, and no minimum term.",
  },
  {
    question: "Does the price change by mode?",
    answer:
      "No. Messaging, voice, and video all cost ₹150. The difference is the length: 10 minutes for messaging and voice, 7 minutes for video.",
  },
  {
    question: "What if the session ends early?",
    answer:
      "The price is for the booked session, not a per-minute meter, so it is not reduced if either person leaves early.",
  },
  {
    question: "How do listeners get paid?",
    answer:
      "Completed sessions are credited to the listener’s ledger at ₹5 per minute. Payouts are requested from the listener dashboard and settled through RazorpayX.",
  },
];

export default function PricingPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-pine uppercase">Pricing</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
            One session. One payment. Nothing recurring.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Every standard session is ₹150. You see the amount before Razorpay opens, and you are
            never signed up for a subscription.
          </p>
        </header>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          <article className="flex flex-col rounded-3xl bg-[#142421] p-7 text-[#f4f7f5] shadow-[0_24px_50px_-30px_rgba(20,36,33,0.6)]">
            <p className="text-sm text-[#c5d5ce]">For seekers</p>
            <p className="mt-4 font-serif text-5xl leading-none">
              ₹150
              <span className="ml-1 font-sans text-base font-normal text-[#c5d5ce]">/ session</span>
            </p>
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-[#dbe7e1]">
              <li>10 minutes of messaging or voice</li>
              <li>7 minutes of video</li>
              <li>Matching, anonymous name, and payment included</li>
              <li>No subscription or renewal</li>
            </ul>
            <a
              href={apkDownloadPath}
              download
              className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-[#f4f7f5] px-5 text-sm font-medium text-[#10211c] hover:bg-white"
            >
              Download the APK
            </a>
            <p className="mt-3 text-xs text-[#9eb2ab]">
              Version {apkRelease.version} · {formatBytes(apkRelease.sizeBytes)}
            </p>
          </article>

          <article className="flex flex-col rounded-3xl border border-line bg-surface p-7">
            <p className="text-sm text-muted">For listeners</p>
            <p className="mt-4 font-serif text-5xl leading-none text-ink">
              ₹5
              <span className="ml-1 font-sans text-base font-normal text-muted">/ minute</span>
            </p>
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-muted">
              <li>Earn from each completed session</li>
              <li>Up to ₹50 for a standard 10-minute session</li>
              <li>Requests and balance live in the listener dashboard</li>
              <li>Payouts are settled through RazorpayX</li>
            </ul>
            <Link
              href="/#roles"
              className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-line px-5 text-sm font-medium text-ink hover:border-ink"
            >
              Apply to listen
            </Link>
          </article>

          <article className="flex flex-col rounded-3xl border border-line bg-mist p-7">
            <p className="text-sm text-muted">The rest of the fee</p>
            <p className="mt-4 font-serif text-5xl leading-none text-ink">
              ₹100
              <span className="ml-1 font-sans text-base font-normal text-muted">/ full session</span>
            </p>
            <ul className="mt-6 space-y-2 text-sm leading-relaxed text-muted">
              <li>Agora media servers for voice and video</li>
              <li>Firebase authentication, database, and functions</li>
              <li>Push notification delivery</li>
              <li>Razorpay payment processing</li>
            </ul>
            <a
              href="/tos"
              className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full border border-line px-5 text-sm font-medium text-ink hover:border-ink"
            >
              Read the terms
            </a>
          </article>
        </div>

        <section className="mt-16 grid gap-8 border-t border-line pt-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-3xl leading-tight font-semibold text-ink">
              Every session includes
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              The fee covers the room, the person on the other side, and the infrastructure that
              keeps both private.
            </p>
          </div>
          <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {INCLUDED.map((item) => (
              <div key={item.title}>
                <dt className="font-serif text-xl text-ink">{item.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16 rounded-3xl border border-line bg-surface p-7 sm:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-serif text-3xl font-semibold text-ink">Where the ₹150 goes</h2>
            <p className="text-sm text-muted">At a full 10-minute session</p>
          </div>
          <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-line" aria-hidden="true">
            <div className="w-1/3 bg-pine" />
            <div className="w-2/3 bg-line" />
          </div>
          <div className="mt-4 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:justify-between">
            <p>
              <span className="font-medium text-ink">₹50</span> to the listener
            </p>
            <p>
              <span className="font-medium text-ink">₹100</span> for media, infrastructure, and
              payment fees
            </p>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
            Listener pay is metered at ₹5 per minute, with a one-minute minimum and a 10-minute
            standard ceiling. Rates may change with 30 days’ written notice.
          </p>
        </section>

        <section className="mt-16 grid gap-10 border-t border-line pt-10 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-ink">Paying for a session</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              <li>Checkout opens inside the app through Razorpay.</li>
              <li>The ₹150 is shown before you confirm.</li>
              <li>SafeTalk does not receive or store your card, UPI, or bank details.</li>
              <li>A paid session is activated only after the payment is verified.</li>
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold text-ink">Refunds and early endings</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
              <li>Transactions are final.</li>
              <li>
                If a technical failure stops a paid session from being established, write to{" "}
                <a
                  className="text-ink underline decoration-line underline-offset-4"
                  href="mailto:support@safetalk.app"
                >
                  support@safetalk.app
                </a>{" "}
                with the payment reference. We review these case by case.
              </li>
              <li>The fee is for the booked session, so ending early does not reduce it.</li>
              <li>
                The full rules are in the{" "}
                <a className="text-ink underline decoration-line underline-offset-4" href="/tos">
                  Terms of Service
                </a>
                .
              </li>
            </ul>
          </div>
        </section>

        <section className="mt-16 border-t border-line pt-10">
          <h2 className="font-serif text-3xl font-semibold text-ink">Common questions</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {FAQS.map((item) => (
              <div key={item.question}>
                <dt className="font-serif text-xl text-ink">{item.question}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16 rounded-3xl bg-mist p-7 sm:p-10">
          <h2 className="max-w-xl font-serif text-3xl leading-tight font-semibold text-ink sm:text-4xl">
            Start with one session.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            Install the signed Android build, choose a mode, and pay only for the conversation you
            open.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={apkDownloadPath}
              download
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-pine px-6 text-sm font-medium text-on-pine hover:bg-pine-deep"
            >
              Download the APK
            </a>
            <a
              href={apkChecksumPath}
              download
              className="inline-flex min-h-12 items-center justify-center px-2 text-sm text-pine hover:text-pine-deep"
            >
              Compare the checksum
            </a>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
