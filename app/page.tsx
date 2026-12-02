"use client";

import React, { useState } from "react";
import { ToastProvider, useToast } from "@/components/Toast";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SecurityBento } from "@/components/SecurityBento";
import { HowItWorks } from "@/components/HowItWorks";
import { RoleTabs } from "@/components/RoleTabs";
import { DownloadHub } from "@/components/DownloadHub";
import { CrisisBanner } from "@/components/CrisisBanner";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { QrModal, WaitlistModal, ListenerModal, WhitepaperModal } from "@/components/Modals";

function LandingContent() {
  const { toast } = useToast();
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [isListenerOpen, setIsListenerOpen] = useState(false);
  const [isWhitepaperOpen, setIsWhitepaperOpen] = useState(false);

  const scrollToDownload = () => {
    document.getElementById("download")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleDownloadApk = () => {
    toast({
      title: "Android install",
      description: "The install steps are in the download section. The signed file is published with each release.",
      type: "info",
    });
    scrollToDownload();
  };

  const handleDownloadWindows = () => {
    toast({
      title: "Windows install",
      description: "The desktop app is listed beside the Android steps.",
      type: "info",
    });
    scrollToDownload();
  };

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar onOpenListenerModal={() => setIsListenerOpen(true)} />
      <main id="content">
        <Hero
          onOpenQrModal={() => setIsQrOpen(true)}
          onOpenListenerModal={() => setIsListenerOpen(true)}
          onDownloadApk={handleDownloadApk}
          onDownloadWindows={handleDownloadWindows}
        />
        <HowItWorks />
        <SecurityBento onOpenWhitepaper={() => setIsWhitepaperOpen(true)} />
        <RoleTabs onOpenListenerModal={() => setIsListenerOpen(true)} />
        <DownloadHub
          onOpenWaitlist={() => setIsWaitlistOpen(true)}
          onOpenQrModal={() => setIsQrOpen(true)}
          onDownloadWindows={handleDownloadWindows}
        />
        <CrisisBanner />
        <FaqSection />
      </main>
      <Footer
        onOpenWhitepaper={() => setIsWhitepaperOpen(true)}
        onOpenListenerModal={() => setIsListenerOpen(true)}
      />
      <QrModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />
      <WaitlistModal isOpen={isWaitlistOpen} onClose={() => setIsWaitlistOpen(false)} />
      <ListenerModal isOpen={isListenerOpen} onClose={() => setIsListenerOpen(false)} />
      <WhitepaperModal isOpen={isWhitepaperOpen} onClose={() => setIsWhitepaperOpen(false)} />
    </div>
  );
}

export default function Page() {
  return (
    <ToastProvider>
      <LandingContent />
    </ToastProvider>
  );
}
