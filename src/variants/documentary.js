import { cue, play } from '../sound.js';
import { reduced } from '../deck.js';

/** Documentary: headings write themselves in from the left (the deck's "subtle writing cues"); the rest fades up
 * slowly. Chapter openers get a soft swell and a pale flash, like a projector catching. */
export default {
  name: 'Documentary',
  enter(tl, els, pos = 0.15) {
    const heads = els.filter((e) => e.matches('h1, h2'));
    const rest = els.filter((e) => !heads.includes(e));
    if (rest.length) tl.from(rest, { opacity: 0, y: 22, duration: 1.25, ease: 'power2.out', stagger: 0.09 }, pos);
    if (heads.length) tl.fromTo(heads, { clipPath: 'inset(-25% 100% -25% 0%)' }, { clipPath: 'inset(-25% 0% -25% 0%)', duration: 1.5, ease: 'power2.inOut' }, pos);
  },
  strike(tl) {
    if (reduced) return;
    cue(tl, () => play('swell'), 0.05);
    tl.fromTo('.flash', { opacity: 0 }, { opacity: 0.08, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 0.05);
  },
};
