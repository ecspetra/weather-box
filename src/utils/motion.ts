export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const scrollToTop = () => window.scrollTo({top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth'});
