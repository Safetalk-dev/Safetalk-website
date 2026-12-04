"use client";

import React from "react";
import {
  apkChecksumPath,
  apkDownloadPath,
  apkRelease,
  formatBytes,
  formatReleaseDate,
} from "@/lib/release";

interface DownloadHubProps {
  onOpenWaitlist: () => void;
  onOpenQrModal: () => void;
  onDownloadWindows: () => void;
}

const INSTALL_STEPS = [
  "Open the release link on your Android phone and download the signed package.",
  "Open the file from Downloads.",
  "If Android asks, allow install from this source. Play Protect still checks the signature.",
  "Open SafeTalk, take a temporary name, and wait for a listener.",
];

export function DownloadHub({ onOpenWaitlist, onOpenQrModal, onDownloadWindows }: DownloadHubProps) {
  return (
    <section id="download" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <h2 className="font-serif text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
            Install it on the phone you already have.
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
            Android is ready to install directly. Windows is a desktop app. iOS is still in review.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="border-t border-line">
            <article className="border-b border-line py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-serif text-3xl text-ink">Android</h3>
                <p className="text-sm text-muted">
                  Version {apkRelease.version}, {formatBytes(apkRelease.sizeBytes)}, for Android 7.0 and newer
                </p>
              </div>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
                The package is signed. Compare it with the checksum published next to that release before you install.
                {apkRelease.builtAt ? ` Published ${formatReleaseDate(apkRelease.builtAt)}.` : ""}
              </p>
              <div className="mt-5">
                <a
                  href={apkDownloadPath}
                  download
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-pine px-6 text-sm font-medium text-on-pine hover:bg-pine-deep"
                >
                  Download the APK
                </a>
                <button
                  type="button"
                  onClick={onOpenQrModal}
                  className="ml-4 inline-flex min-h-12 items-center text-sm text-pine hover:text-pine-deep"
                >
                  Scan to install
                </button>
              </div>
              {apkRelease.sha256 ? (
                <div className="mt-6 max-w-xl rounded-xl border border-line bg-mist/60 p-4">
                  <p className="text-sm font-medium text-ink">Verify the file</p>
                  <code className="mt-1 block break-all font-mono text-xs leading-relaxed text-muted">
                    {apkRelease.sha256}
                  </code>
                  <a
                    href={apkChecksumPath}
                    download
                    className="mt-2 inline-block text-xs text-pine hover:text-pine-deep"
                  >
                    Download the SHA-256 file
                  </a>
                </div>
              ) : null}
              <ol className="mt-6 max-w-xl list-decimal space-y-3 pl-5 text-sm leading-relaxed text-muted">
                {INSTALL_STEPS.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </article>


            <article className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-serif text-2xl text-ink">iPhone</h3>
                <p className="mt-1 text-sm text-muted">Still in review. Leave an email and we will write when TestFlight opens.</p>
              </div>
              <button
                type="button"
                onClick={onOpenWaitlist}
                className="inline-flex min-h-11 shrink-0 items-center text-sm text-pine hover:text-pine-deep"
              >
                Join the list
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
