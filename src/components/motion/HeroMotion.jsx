import { useEffect, useRef } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { MOTION_EASE, blurFadeUp, fadeUp, staggerContainer } from './variants';

function InteractiveDotGrid() {
  const containerRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const handleMove = (e) => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        el.style.setProperty('--dot-hover', '1');
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(rafRef.current);
      el.style.setProperty('--dot-hover', '0');
    };

    const parent = el.parentElement;
    if (!parent) return;

    parent.addEventListener('pointermove', handleMove, { passive: true });
    parent.addEventListener('pointerleave', handleLeave);

    return () => {
      cancelAnimationFrame(rafRef.current);
      parent.removeEventListener('pointermove', handleMove);
      parent.removeEventListener('pointerleave', handleLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="hero-dot-grid" aria-hidden="true">
      <div className="hero-dot-grid-base" />
      <div className="hero-dot-grid-highlight" />
    </div>
  );
}

export default function HeroMotion({ siteConfig, defaultResume, heroAchievements }) {
  return (
    <MotionConfig reducedMotion="user">
      <section className="hero-section hero-with-dots" id="home">
        <InteractiveDotGrid />

        <div className="container hero-content-layer">
          <div className="hero-grid">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={fadeUp} className="hero-meta-row">
                {siteConfig.availability.active && (
                  <span className="availability-pill">
                    <span className="status-dot status-dot-pulse" aria-hidden="true" />
                    <span>{siteConfig.availability.statusLabel}</span>
                  </span>
                )}
                <span className="location-pill">{siteConfig.location}</span>
              </motion.div>

              <motion.p variants={fadeUp} className="hero-identity-name">
                {siteConfig.name}
              </motion.p>

              <motion.h1 variants={blurFadeUp} className="hero-display-title">
                {siteConfig.primaryTitle}
              </motion.h1>

              <motion.p variants={fadeUp} className="hero-specialties">
                {siteConfig.specialties.join(' · ')}
              </motion.p>

              <motion.p variants={fadeUp} className="hero-description">
                {siteConfig.heroDescription}
              </motion.p>

              <motion.div variants={fadeUp} className="hero-cta-row">
                <motion.a
                  href={defaultResume.url}
                  download={defaultResume.filename}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  data-track="resume_download"
                  data-track-label="hero"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: MOTION_EASE }}
                >
                  Download Resume
                </motion.a>
                <motion.a
                  href="#nairochat"
                  className="btn btn-secondary"
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: MOTION_EASE }}
                >
                  Explore Projects
                </motion.a>
              </motion.div>

              <motion.div variants={fadeUp} className="hero-social-row">
                <a
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link link-arrow"
                  data-track="github_click"
                  data-track-label="hero"
                >
                  GitHub <span className="arrow-ext" aria-hidden="true">↗</span>
                </a>
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link link-arrow"
                  data-track="linkedin_click"
                  data-track-label="hero"
                >
                  LinkedIn <span className="arrow-ext" aria-hidden="true">↗</span>
                </a>
                <a href={`mailto:${siteConfig.email}`} className="social-link">
                  {siteConfig.email}
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-portrait-wrap"
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.14, ease: MOTION_EASE }}
            >
              <div className="hero-portrait-blend">
                <img
                  src={siteConfig.profileImage}
                  alt="Mirza Md. Shafi Uddin — AI and Software Engineer"
                  className="hero-portrait-img"
                  width="495"
                  height="639"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </motion.div>
          </div>

          <motion.div
            className="hero-metrics"
            aria-label="Verified engineering highlights"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {heroAchievements.map((item) => (
              <motion.div key={item.label} variants={fadeUp} className="metric-item">
                <span className="metric-value">{item.value}</span>
                <span className="metric-label">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
