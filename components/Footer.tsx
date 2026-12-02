"use client";

import React from "react";

interface FooterProps {
  onOpenWhitepaper: () => void;
  onOpenListenerModal: () => void;
}

export function Footer({ onOpenWhitepaper, onOpenListenerModal }: FooterProps) {
  return (
    <footer className="border-t border-line bg-mist py-14 text-sm text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-2xl text-ink">SafeTalk</p>
          <p className="mt-3 max-w-xs leading-relaxed">
            A private conversation with someone who is there to listen, and nothing kept after you hang up.
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="font-serif text-lg text-ink">On this page</p>
          <ul className="mt-3 space-y-2">
            <li><a className="hover:text-ink" href="#how-it-works">How it works</a></li>
            <li><a className="hover:text-ink" href="#privacy">Privacy</a></li>
            <li><a className="hover:text-ink" href="#download">Download</a></li>
            <li><a className="hover:text-ink" href="#faqs">Questions</a></li>
            <li><a className="hover:text-ink" href="#crisis">Crisis lines</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="font-serif text-lg text-ink">Talk to us</p>
          <ul className="mt-3 space-y-2">
            <li>
              <button type="button" onClick={onOpenWhitepaper} className="hover:text-ink">
                How sessions are encrypted
              </button>
            </li>
            <li>
              <button type="button" onClick={onOpenListenerModal} className="hover:text-ink">
                Apply to listen
              </button>
            </li>
            <li>
              <a className="hover:text-ink" href="mailto:support@safetalk.app">
                support@safetalk.app
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col gap-3 px-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} SafeTalk</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-left hover:text-ink"
        >
          Back to the top
        </button>
      </div>
    </footer>
  );
}
