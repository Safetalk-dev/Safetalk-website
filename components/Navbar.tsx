"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenListenerModal: () => void;
}

const LINKS = [
  { name: "How it works", href: "#how-it-works" },
  { name: "Privacy", href: "#privacy" },
  { name: "Who it's for", href: "#roles" },
  { name: "Download", href: "#download" },
  { name: "Help", href: "#crisis" },
];

export function Navbar({ onOpenListenerModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 ${
        scrolled ? "border-b border-line bg-paper/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#content" className="font-serif text-xl tracking-tight text-ink">
          SafeTalk
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted hover:text-ink">
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <button
            type="button"
            onClick={onOpenListenerModal}
            className="text-sm text-ink hover:text-pine"
          >
            Apply to listen
          </button>
          <a
            href="#download"
            className="inline-flex min-h-11 items-center rounded-full bg-pine px-4 text-sm font-medium text-white hover:bg-pine-deep"
          >
            Get the app
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-line bg-paper px-5 py-4 md:hidden"
        >
          <div className="flex flex-col">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-base text-ink"
              >
                {link.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenListenerModal();
              }}
              className="py-3 text-left text-base text-ink"
            >
              Apply to listen
            </button>
            <a
              href="#download"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-full bg-pine px-4 text-sm font-medium text-white"
            >
              Get the app
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
