import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapReveal(containerRef: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heroItems = el.querySelectorAll('.gsap-hero');
      if (heroItems.length > 0) {
        gsap.fromTo(
          heroItems,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }

      const revealBlocks = el.querySelectorAll('.gsap-reveal');
      revealBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      const mediaFrames = el.querySelectorAll('.gsap-media');
      mediaFrames.forEach((frame) => {
        gsap.fromTo(
          frame,
          { scale: 1.03, opacity: 0.92 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: frame,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, el);

    return () => {
      ctx.revert();
    };
  }, [containerRef, key]);
}
