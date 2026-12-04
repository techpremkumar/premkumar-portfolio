import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useDocumentMeta } from "@/hooks/useDocumentMeta";
import { About } from "@/sections/About";
import { Coding } from "@/sections/Coding";
import { Contact } from "@/sections/Contact";
import { Education } from "@/sections/Education";
import { Experience } from "@/sections/Experience";
import { FeaturedProjects } from "@/sections/FeaturedProjects";
import { Hero } from "@/sections/Hero";
import { Skills } from "@/sections/Skills";

export const HomePage = () => {
  const location = useLocation();

  useDocumentMeta({
    title: "Premkumar V — Java Full Stack Developer & AI Engineer",
    description:
      "Portfolio of Premkumar V — Java Full Stack Developer focused on backend engineering, distributed systems and practical AI. Explore verified projects, engineering skills and LeetCode progress.",
  });

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    const id = state?.scrollTo ?? (location.hash ? location.hash.replace("#", "") : "");
    if (!id) return;

    const timer = window.setTimeout(() => {
      const element = document.getElementById(id);
      if (!element) return;
      const top = element.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top, behavior: "smooth" });
    }, 90);

    return () => window.clearTimeout(timer);
  }, [location.state, location.hash]);

  return (
    <>
      <Hero />
      <About />
      <Experience />
      <FeaturedProjects />
      <Skills />
      <Coding />
      <Education />
      <Contact />
    </>
  );
};
