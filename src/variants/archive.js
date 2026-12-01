import gsap from 'gsap';
import { cue, play } from '../sound.js';
import { reduced } from '../deck.js';

/** Archive: clippings slap onto the desk, a little crooked; chapter openers ring the typewriter's bell. */
export default {
  name: 'Archive',
  enter(tl, els, pos = 0.1) {
    tl.from(els, { opacity: 0, y: -14, scale: 1.05, rotation: () => gsap.utils.random(-2.5, 2.5), duration: 0.55, ease: 'back.out(2)', stagger: 0.08 }, pos);
  },
  strike(tl) {
    if (reduced) return;
    cue(tl, () => play('bell'), 0.05);
    tl.fromTo('.flash', { opacity: 0 }, { opacity: 0.35, duration: 0.12, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.05);
  },
};
