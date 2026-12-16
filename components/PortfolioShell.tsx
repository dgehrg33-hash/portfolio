'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import WebGLUniverse from './WebGLUniverse';
import CustomCursor from './CustomCursor';
import Preloader from './Preloader';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ProjectsSection from './ProjectsSection';
import CapabilitiesSection from './CapabilitiesSection';
import SkillsUniverseSection from './SkillsUniverseSection';
import CollaborationSection from './CollaborationSection';
import ContactFooterSection from './ContactFooterSection';

gsap.registerPlugin(ScrollTrigger);

export default function PortfolioShell() {
  const [introDone, setIntroDone] = useState(false);
  const [activeChapter, setActiveChapter] = useState(1);
  const [scrollProgress, setScrollProgress] = useState(0);

  const scrollProgressRef = useRef(0);
  const activeChapterRef = useRef(1);
  const lastUiProgressRef = useRef(0);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on('scroll', ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    // Track scroll progress & active chapter via ScrollTrigger
    const chapters = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'));
    const triggers = chapters.map((sectionEl) => {
      const chNum = Number(sectionEl.dataset.chapter || '1');
      return ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top 48%',
        end: 'bottom 48%',
        onEnter: () => {
          activeChapterRef.current = chNum;
          setActiveChapter(chNum);
        },
        onEnterBack: () => {
          activeChapterRef.current = chNum;
          setActiveChapter(chNum);
        },
      });
    });

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
      scrollProgressRef.current = ratio;
      if (Math.abs(ratio - lastUiProgressRef.current) >= 0.02 || ratio === 0 || ratio === 1) {
        lastUiProgressRef.current = ratio;
        setScrollProgress(ratio);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      triggers.forEach((tr) => tr.kill());
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      lenis?.destroy();
    };
  }, []);

  return (
    <div
      data-intro-state={introDone ? 'ready' : 'loading'}
      className="relative min-h-screen bg-[#07080b] text-[#e8ecf2]"
    >
      <CustomCursor />
      <WebGLUniverse
        scrollProgressRef={scrollProgressRef}
        activeChapterRef={activeChapterRef}
      />
      {!introDone && <Preloader onComplete={handleIntroComplete} />}

      <Navbar activeChapter={activeChapter} scrollProgress={scrollProgress} />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <CapabilitiesSection />
        <SkillsUniverseSection />
        <CollaborationSection />
        <ContactFooterSection />
      </main>
    </div>
  );
}
