import { useEffect } from 'react';

/**
 * GSAP ScrollTrigger scrub choreography for Featured Projects (Stage 5)
 * and Contact editorial headline (Stage 7).
 * Cleanly marks GSAP-scrubbed elements with `.is-gsap-scrub` so CSS
 * transform transitions never fight GSAP's 60fps scroll updates.
 */
export default function ScrollChoreography() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (prefersReduced || !isDesktop) return;

    let ctx;
    let disposed = false;
    const markedCards = [];

    (async () => {
      const gsapModule = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.default || gsapModule.gsap;
      gsap.registerPlugin(ScrollTrigger);

      if (disposed) return;

      ctx = gsap.context(() => {
        // Stage 5: Featured Projects — smooth 3D perspective & depth scrub
        // (CSS owns hover image zoom; GSAP owns card 3D entrance with zero transform collision)
        const cards = gsap.utils.toArray('#projects .project-card');
        cards.forEach((card) => {
          card.classList.remove('reveal-pending');
          card.classList.add('is-gsap-scrub');
          markedCards.push(card);

          gsap.fromTo(
            card,
            {
              rotateX: 5,
              y: 34,
              scale: 0.975,
              transformPerspective: 1100,
              transformOrigin: 'center top',
            },
            {
              rotateX: 0,
              y: 0,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 56%',
                scrub: 0.75,
              },
            }
          );
        });

        // Stage 7: Contact editorial headline scrub entrance (no [data-reveal] collision)
        const contactHeading = document.querySelector('#contact .section-title');
        if (contactHeading) {
          gsap.fromTo(
            contactHeading,
            { y: 24, opacity: 0.3 },
            {
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: '#contact',
                start: 'top 88%',
                end: 'top 52%',
                scrub: 0.8,
              },
            }
          );
        }
      });

      // Subtle cursor-following monochrome sheen on project cards (desktop fine pointer only)
      if (window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.project-card').forEach((card) => {
          const onMove = (e) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--sheen-x', `${e.clientX - rect.left}px`);
            card.style.setProperty('--sheen-y', `${e.clientY - rect.top}px`);
          };
          card.addEventListener('pointermove', onMove, { passive: true });
        });
      }
    })();

    return () => {
      disposed = true;
      markedCards.forEach((el) => el.classList.remove('is-gsap-scrub'));
      if (ctx) ctx.revert();
    };
  }, []);

  return null;
}
