// GSAP is bundled now instead of loaded from script tags. The components still read it
// from window so that a missing plugin never breaks the page, so expose it there.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { REDUCED } from './motion.js';

gsap.registerPlugin(ScrollTrigger, SplitText);
// Visitors who ask for less motion get the site without GSAP. Every component already
// treats a missing window.gsap as "skip the animation", so nothing else has to change.
if (!REDUCED) Object.assign(window, { gsap, ScrollTrigger, SplitText });
