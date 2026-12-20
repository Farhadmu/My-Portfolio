import { useState, useEffect, lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { ScrollStackWheel } from "@/components/ScrollStackWheel";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Credibility } from "@/components/Credibility";
import { Guestbook } from "@/components/Guestbook";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

const CommandPalette = lazy(() =>
  import("@/components/CommandPalette").then((m) => ({ default: m.CommandPalette })),
);
const AskFarhadAI = lazy(() =>
  import("@/components/AskFarhadAI").then((m) => ({ default: m.AskFarhadAI })),
);
const ResumeModal = lazy(() =>
  import("@/components/ResumeModal").then((m) => ({ default: m.ResumeModal })),
);
const MessageModal = lazy(() =>
  import("@/components/MessageModal").then((m) => ({ default: m.MessageModal })),
);
const RoamingRobot = lazy(() =>
  import("@/components/RoamingRobot").then((m) => ({ default: m.RoamingRobot })),
);

const title = "Md. Farhadul Islam — Software Engineer & Full-Stack Builder";
const description =
  "Portfolio of Md. Farhadul Islam, Computer Science & Engineering student at BAIUST — Full-stack React, Next.js, and Node.js systems, competitive hackathon wins, and production engineering.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: `${profile.siteUrl}/og-image.png` },
      { property: "og:url", content: profile.siteUrl },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { property: "twitter:image", content: `${profile.siteUrl}/og-image.png` },
    ],
    links: [{ rel: "canonical", href: profile.siteUrl }],
  }),
  component: Index,
});

function Index() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isMessageOpen, setIsMessageOpen] = useState(false);

  useEffect(() => {
    const handleOpenResume = () => setIsResumeOpen(true);
    const handleOpenMessage = () => setIsMessageOpen(true);

    window.addEventListener("open_resume_modal", handleOpenResume);
    window.addEventListener("open_message_modal", handleOpenMessage);

    return () => {
      window.removeEventListener("open_resume_modal", handleOpenResume);
      window.removeEventListener("open_message_modal", handleOpenMessage);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ArchitectureFlow />
        <ScrollStackWheel />
        <About />
        <Projects />
        <Education />
        <Experience />
        <Skills />
        <Credibility />
        <Guestbook />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />

      <Suspense fallback={null}>
        <RoamingRobot />
        <CommandPalette />
        <AskFarhadAI />
        {isResumeOpen && (
          <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
        )}
        {isMessageOpen && (
          <MessageModal isOpen={isMessageOpen} onClose={() => setIsMessageOpen(false)} />
        )}
      </Suspense>
    </div>
  );
}
