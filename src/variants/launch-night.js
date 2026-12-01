import { cue, play } from '../sound.js';
import { reduced } from '../deck.js';

/** Launch Night: content rises into the light; chapter openers get a spotlight that swings across with a low thud. */
export default {
  name: 'Launch Night',
  enter(tl, els, pos = 0.15) {
    tl.from(els, { opacity: 0, y: 36, duration: 1.1, ease: 'expo.out', stagger: 0.09 }, pos);
  },
  strike(tl) {
    if (reduced) return;
    cue(tl, () => play('spot'), 0.05);
    tl.fromTo('.flash', { opacity: 0, '--sx': '15%' }, { opacity: 0.32, '--sx': '85%', duration: 1.1, ease: 'sine.inOut' }, 0.05)
      .to('.flash', { opacity: 0, duration: 0.5 }, '>-0.2');
  },
};
