"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { apkDownloadPath } from "@/lib/release";
import { sectionHref } from "@/lib/nav";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onOpenListenerModal?: () => void;
}

const LINKS: { name: string; target: string; section?: boolean }[] = [
  { name: "How it works", target: "how-it-works", section: true },
  { name: "Security", target: "privacy", section: true },
  { name: "Pricing", target: "/pricing" },
  { name: "Who it's for", target: "roles", section: true },
  { name: "Download", target: "download", section: true },
  { name: "Help", target: "crisis", section: true },
];

export function Navbar({ onOpenListenerModal }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hrefFor = (link: (typeof LINKS)[number]) =>
    link.section ? sectionHref(pathname, link.target) : link.target;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 ${
        scrolled ? "border-b border-line bg-paper/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href={pathname === "/" ? "#content" : "/"}
          className="font-serif text-xl tracking-tight text-ink"
        >
          SafeTalk
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <a key={link.target} href={hrefFor(link)} className="text-sm text-muted hover:text-ink">
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <ThemeToggle />
          {onOpenListenerModal ? (
            <button
              type="button"
              onClick={onOpenListenerModal}
              className="text-sm text-ink hover:text-pine"
            >
              Apply to listen
            </button>
          ) : (
            <a href={sectionHref(pathname, "roles")} className="text-sm text-ink hover:text-pine">
              Apply to listen
            </a>
          )}
          <a
            href={apkDownloadPath}
            download
            className="inline-flex min-h-11 items-center rounded-full bg-pine px-4 text-sm font-medium text-on-pine hover:bg-pine-deep"
          >
            Get the app
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="border-t border-line bg-paper px-5 py-4 md:hidden"
        >
          <div className="flex flex-col">
            {LINKS.map((link) => (
              <a
                key={link.target}
                href={hrefFor(link)}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-base text-ink"
              >
                {link.name}
              </a>
            ))}
            {onOpenListenerModal ? (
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
            ) : (
              <a
                href={sectionHref(pathname, "roles")}
                onClick={() => setOpen(false)}
                className="py-3 text-base text-ink"
              >
                Apply to listen
              </a>
            )}
            <a
              href={apkDownloadPath}
              download
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-full bg-pine px-4 text-sm font-medium text-on-pine"
            >
              Get the app
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
