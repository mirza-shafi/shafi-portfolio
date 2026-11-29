import { useEffect, useRef } from 'react';

/**
 * Apple-inspired scroll-driven 3D product stage for NairoChat.
 * Scrubs from a dramatic angled perspective into a crisp front-facing view,
 * with realistic ground shadow tightening and subtle desktop hover tilt.
 */
export default function NairoChatStage3D({ screenshot, alt }) {
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const shadowRef = useRef(null);
  const leftCardRef = useRef(null);
  const rightCardRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    if (!stage || !frame) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (prefersReduced || !isDesktop) return;

    let ctx;
    let disposed = false;

    (async () => {
      const gsapModule = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      const gsap = gsapModule.default || gsapModule.gsap;
      gsap.registerPlugin(ScrollTrigger);

      if (disposed) return;

      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top 88%',
            end: 'center 46%',
            scrub: 0.85,
          },
        });

        tl.fromTo(
          frame,
          {
            rotateX: 15,
            rotateY: -9,
            scale: 0.88,
            y: 34,
          },
          {
            rotateX: 0,
            rotateY: 0,
            scale: 1,
            y: 0,
            ease: 'power2.out',
          },
          0
        );

        if (shadowRef.current) {
          tl.fromTo(
            shadowRef.current,
            { opacity: 0.25, scaleX: 0.82 },
            { opacity: 0.85, scaleX: 1, ease: 'power2.out' },
            0
          );
        }

        if (leftCardRef.current) {
          tl.fromTo(
            leftCardRef.current,
            { opacity: 0, y: 28, x: -18 },
            { opacity: 1, y: 0, x: 0, ease: 'power2.out' },
            0.22
          );
        }

        if (rightCardRef.current) {
          tl.fromTo(
            rightCardRef.current,
            { opacity: 0, y: 32, x: 18 },
            { opacity: 1, y: 0, x: 0, ease: 'power2.out' },
            0.3
          );
        }
      }, stage);
    })();

    // Subtle pointer tilt on desktop hover
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const handleMove = (e) => {
      const rect = frame.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      frame.style.setProperty('--tilt-x', `${(-ny * 3.5).toFixed(2)}deg`);
      frame.style.setProperty('--tilt-y', `${(nx * 4.5).toFixed(2)}deg`);
    };
    const handleLeave = () => {
      frame.style.setProperty('--tilt-x', '0deg');
      frame.style.setProperty('--tilt-y', '0deg');
    };

    if (isFine) {
      frame.addEventListener('pointermove', handleMove, { passive: true });
      frame.addEventListener('pointerleave', handleLeave);
    }

    return () => {
      disposed = true;
      if (ctx) ctx.revert();
      if (isFine) {
        frame.removeEventListener('pointermove', handleMove);
        frame.removeEventListener('pointerleave', handleLeave);
      }
    };
  }, []);

  return (
    <div ref={stageRef} className="nairochat-stage-3d">
      <div ref={frameRef} className="flagship-media nairochat-browser-3d">
        <div className="flagship-media-bar" aria-hidden="true">
          <div className="window-dots">
            <span />
            <span />
            <span />
          </div>
          <span>app.nairochat.com / inbox</span>
          <span className="window-demo-label">Anonymized Demo</span>
        </div>
        <div className="flagship-img-clip">
          <img
            src={screenshot}
            alt={alt}
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <div ref={shadowRef} className="nairochat-stage-shadow" aria-hidden="true" />

      <div className="nairochat-floating-panels" aria-hidden="true">
        <div ref={leftCardRef} className="nairochat-float-card">
          <span className="float-card-label">Omnichannel Inbox</span>
          <p>Messenger · Instagram · WhatsApp unified in real time</p>
        </div>
        <div ref={rightCardRef} className="nairochat-float-card">
          <span className="float-card-label">AI Sales &amp; Flows</span>
          <p>Grounded AI agents with visual automation &amp; CRM sync</p>
        </div>
      </div>
    </div>
  );
}
