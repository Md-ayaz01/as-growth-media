import { gsap } from "gsap";

// Fade in from bottom
export const fadeUp = (target, delay = 0, duration = 1) => {
  gsap.fromTo(
    target,
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: duration, delay: delay, ease: "power3.out" }
  );
};

// Fade in from left
export const fadeLeft = (target, delay = 0, duration = 1.2) => {
  gsap.fromTo(
    target,
    { opacity: 0, x: -50 },
    { opacity: 1, x: 0, duration: duration, delay: delay, ease: "power3.out" }
  );
};

// Fade in from right
export const fadeRight = (target, delay = 0, duration = 1.2) => {
  gsap.fromTo(
    target,
    { opacity: 0, x: 50 },
    { opacity: 1, x: 0, duration: duration, delay: delay, ease: "power3.out" }
  );
};

// Staggered animation for multiple elements
export const staggerFadeUp = (targets, duration = 1, stagger = 0.2) => {
  gsap.fromTo(
    targets,
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: duration, stagger: stagger, ease: "power3.out" }
  );
};
