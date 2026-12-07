'use strict';
(() => {
  // Die Hero-Zeichnung läuft in CSS. Ohne GSAP bleibt alles sichtbar und ruhig.
  if (!window.gsap || !window.ScrollTrigger) return;
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    // Trenner: Die Braue entsteht Härchen für Härchen, einmalig.
    gsap.utils.toArray('.brow').forEach((brow) => {
      gsap.from(brow.querySelectorAll('path'), {
        autoAlpha: 0, scale: 0.3, transformOrigin: '50% 100%',
        duration: 0.5, ease: 'power2.out', stagger: 0.012,
        scrollTrigger: { trigger: brow, start: 'top 85%', once: true }
      });
    });

    // Wimpernschwung: kleine Amplitude, an den Scrollfortschritt gekoppelt.
    gsap.utils.toArray('[data-sweep]').forEach((el) => {
      gsap.fromTo(el, { y: -24, rotation: -3 }, {
        y: 24, rotation: 4, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.8 }
      });
    });
  });

  // Nachgeladene Schriften ändern Höhen.
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
