import { useRef } from 'react';
import { motion, MotionConfig, useScroll, useTransform } from 'motion/react';
import { MOTION_EASE, MOTION_VIEWPORT } from './variants';

export default function NairoChatReveal({ screenshot, alt }) {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'center center'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.965, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [16, 0]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        ref={frameRef}
        className="flagship-media flagship-media-motion"
        style={{ scale, y }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={MOTION_VIEWPORT}
        transition={{ duration: 0.6, ease: MOTION_EASE }}
      >
        <div className="flagship-media-bar" aria-hidden="true">
          <div className="window-dots">
            <span />
            <span />
            <span />
          </div>
          <span>app.nairochat.com / inbox</span>
          <span className="window-demo-label">Demo Data</span>
        </div>
        <div className="flagship-img-clip">
          <motion.img
            src={screenshot}
            alt={alt}
            width="1024"
            height="576"
            loading="lazy"
            decoding="async"
            whileHover={{ scale: 1.018 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
          />
        </div>
      </motion.div>
    </MotionConfig>
  );
}
