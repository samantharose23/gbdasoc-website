// One switch for visitors who ask their device for less motion.
// Read once at load. Every animated piece of the site checks it.
export const REDUCED = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
