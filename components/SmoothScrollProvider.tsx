"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollVelocityListener = (velocity: number) => void;

const velocityListeners = new Set<ScrollVelocityListener>();

export function useLenisVelocity(listener: ScrollVelocityListener) {
  const listenerRef = useRef(listener);

  useEffect(() => {
    listenerRef.current = listener;
  });

  useEffect(() => {
    const handler: ScrollVelocityListener = (v) => listenerRef.current(v);
    velocityListeners.add(handler);
    return () => {
      velocityListeners.delete(handler);
    };
  }, []);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    lenis.on("scroll", ({ velocity }: { velocity: number }) => {
      ScrollTrigger.update();
      velocityListeners.forEach((fn) => fn(velocity));
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
