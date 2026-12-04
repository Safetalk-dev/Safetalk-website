"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { sectionHref } from "@/lib/nav";

interface FooterProps {
  onOpenWhitepaper?: () => void;
  onOpenListenerModal?: () => void;
}

const EXPLORE = [
  { name: "How it works", hash: "how-it-works" },
  { name: "Security", hash: "privacy" },
  { name: "Who it's for", hash: "roles" },
  { name: "Download", hash: "download" },
  { name: "Questions", hash: "faqs" },
  { name: "Crisis lines", hash: "crisis" },
];

const LEGAL = [
  { name: "Pricing", href: "/pricing" },
  { name: "Privacy policy", href: "/privacy" },
  { name: "Terms of service", href: "/tos" },
];

export function Footer({ onOpenWhitepaper, onOpenListenerModal }: FooterProps) {
  const pathname = usePathname();

  return (
    <footer className="border-t border-line bg-mist py-14 text-sm text-muted">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-serif text-2xl text-ink">SafeTalk</p>
          <p className="mt-3 max-w-xs leading-relaxed">
            A private conversation with someone who is there to listen, and nothing kept after you hang up.
          </p>
        </div>

        <div className="md:col-span-2">
          <p className="font-serif text-lg text-ink">Explore</p>
          <ul className="mt-3 space-y-2">
            {EXPLORE.map((link) => (
              <li key={link.hash}>
                <a className="hover:text-ink" href={sectionHref(pathname, link.hash)}>
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="font-serif text-lg text-ink">Talk to us</p>
          <ul className="mt-3 space-y-2">
            <li>
              {onOpenWhitepaper ? (
                <button type="button" onClick={onOpenWhitepaper} className="hover:text-ink">
                  How sessions are encrypted
                </button>
              ) : (
                <a className="hover:text-ink" href={sectionHref(pathname, "privacy")}>
                  How sessions are encrypted
                </a>
              )}
            </li>
            <li>
              {onOpenListenerModal ? (
                <button type="button" onClick={onOpenListenerModal} className="hover:text-ink">
                  Apply to listen
                </button>
              ) : (
                <a className="hover:text-ink" href={sectionHref(pathname, "roles")}>
                  Apply to listen
                </a>
              )}
            </li>
            <li>
              <a className="hover:text-ink" href="mailto:support@safetalk.app">
                support@safetalk.app
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="font-serif text-lg text-ink">Legal</p>
          <ul className="mt-3 space-y-2">
            {LEGAL.map((link) => (
              <li key={link.href}>
                <a className="hover:text-ink" href={link.href}>
                  {link.name}
                </a>
              </li>
            ))}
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
