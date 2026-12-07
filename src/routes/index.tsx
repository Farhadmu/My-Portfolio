import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { profile } from "@/data/portfolio";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress, CursorGlow } from "@/components/Chrome";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { GithubDash } from "@/components/GithubDash";
import { Services } from "@/components/Services";
import { Guestbook } from "@/components/Guestbook";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { ResumeModal } from "@/components/ResumeModal";

const title = "Md. Farhadul Islam — CSE Student & Frontend Developer";
const description =
  "Portfolio of Md. Farhadul Islam, Computer Science & Engineering student at BAIUST — React, Next.js and Node.js projects, hackathon wins and interactive 3D web experiences.";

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

  useEffect(() => {
    const handleOpenResume = () => setIsResumeOpen(true);

    window.addEventListener("open_resume_modal", handleOpenResume);

    return () => {
      window.removeEventListener("open_resume_modal", handleOpenResume);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Pro Engineering Dot-Matrix & Ambient Color Mesh */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="engineering-dots absolute inset-0 opacity-60" />
        <div className="absolute -top-40 -left-32 size-[36rem] rounded-full bg-cyan/10 blur-[130px] animate-pulse [animation-duration:8s]" />
        <div className="absolute top-1/3 -right-32 size-[32rem] rounded-full bg-violet/10 blur-[130px] animate-pulse [animation-duration:11s]" />
        <div className="absolute -bottom-40 left-1/3 size-[30rem] rounded-full bg-lime/8 blur-[130px] animate-pulse [animation-duration:13s]" />
      </div>

      <Loader />
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <GithubDash />
        <Services />
        <Guestbook />
        <Contact />
      </main>
      <Footer />
      <CommandPalette />
      <WhatsAppFloat />
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
