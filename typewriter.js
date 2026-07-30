/* ── js/typewriter.js ── Typewriter effect for hero role ── */
(function () {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    'full stack web apps',
    'fast REST APIs',
    'responsive UIs',
    'scalable systems',
    'clean, readable code',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let deleting    = false;
  const TYPING_SPEED  = 75;
  const DELETING_SPEED = 40;
  const PAUSE_END     = 1800;
  const PAUSE_START   = 300;

  function tick() {
    const phrase = phrases[phraseIndex];

    if (!deleting) {
      el.textContent = phrase.slice(0, ++charIndex);
      if (charIndex === phrase.length) {
        deleting = true;
        setTimeout(tick, PAUSE_END);
        return;
      }
    } else {
      el.textContent = phrase.slice(0, --charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(tick, PAUSE_START);
        return;
      }
    }
    setTimeout(tick, deleting ? DELETING_SPEED : TYPING_SPEED);
  }

  setTimeout(tick, 1200);
})();
