"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PhoneMockup } from "./PhoneMockup";

interface HeroProps {
  onOpenQrModal: () => void;
  onOpenListenerModal: () => void;
  onDownloadApk: () => void;
  onDownloadWindows: () => void;
}

export function Hero({
  onOpenQrModal,
  onOpenListenerModal,
  onDownloadApk,
  onDownloadWindows,
}: HeroProps) {
  const reduce = useReducedMotion();

  return (
    <section className="overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <motion.div
          className="lg:col-span-7"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h1 className="max-w-[11em] font-serif text-[2.65rem] leading-[1.08] font-semibold tracking-tight text-ink sm:text-6xl lg:text-[4.15rem]">
            Someone to talk to, without giving your name.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            SafeTalk matches you with a listener for a chat, a voice call, or a video call.
            You never share a phone number or an email. When you hang up, the conversation is erased.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={onDownloadApk}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-pine px-6 text-base font-medium text-white hover:bg-pine-deep"
            >
              Get the Android app
            </button>
            <button
              type="button"
              onClick={onDownloadWindows}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-paper px-6 text-base text-ink hover:border-ink"
            >
              Download for Windows
            </button>
            <button
              type="button"
              onClick={onOpenQrModal}
              className="inline-flex min-h-12 items-center justify-center px-2 text-base text-pine hover:text-pine-deep sm:px-3"
            >
              Scan to install
            </button>
          </div>

          <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">
            Usually matched in under a minute. ₹150 for the session, paid once.
            If you would rather be the person who listens,{" "}
            <button type="button" onClick={onOpenListenerModal} className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
              apply to listen
            </button>
            .
          </p>
        </motion.div>

        <motion.div
          className="flex justify-center lg:col-span-5 lg:justify-end"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
        >
          <PhoneMockup />
        </motion.div>
      </div>
    </section>
  );
}
