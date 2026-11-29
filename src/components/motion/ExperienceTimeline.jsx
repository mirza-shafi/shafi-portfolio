import { useRef } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'motion/react';
import { MOTION_EASE, MOTION_VIEWPORT } from './variants';

export default function ExperienceTimeline({ experiences }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div ref={containerRef} className="timeline-wrap">
        <div className="timeline-rail" aria-hidden="true">
          <motion.div className="timeline-rail-fill" style={{ scaleY }} />
        </div>

        <div className="timeline-items">
          {experiences.map((exp, idx) => (
            <motion.article
              key={exp.id}
              className="timeline-entry"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: MOTION_EASE }}
            >
              <span
                className={`timeline-node ${exp.current ? 'timeline-node-active' : ''}`}
                aria-hidden="true"
              />

              <div className="exp-row timeline-exp-row">
                <div className="exp-meta">
                  <span className="exp-duration">{exp.duration}</span>
                  <span className="exp-location">{exp.location}</span>
                  {exp.current && (
                    <span className="exp-current-badge">
                      <span className="status-dot status-dot-pulse" aria-hidden="true" />
                      Current
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <p className="exp-company">{exp.company}</p>
                  <ul className="bullet-list">
                    {exp.responsibilities.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="meta-inline exp-stack">{exp.stack.join(' · ')}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}
