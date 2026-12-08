import { motion, useReducedMotion } from 'framer-motion';

interface AnimatedGoldRuleProps {
  className?: string;
  origin?: 'left' | 'center';
}

/**
 * Fine muted-gold hairline rule that smoothly draws on scroll reveal.
 */
export function AnimatedGoldRule({ className = 'w-14', origin = 'left' }: AnimatedGoldRuleProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={`block h-[1.5px] bg-gold ${className}`} aria-hidden="true" />;
  }

  return (
    <motion.span
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: origin }}
      className={`block h-[1.5px] bg-gold ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Delicate sweeping architectural gold contour lines for selected sections.
 * Draws smoothly once on scroll reveal without continuous looping.
 */
export function GoldContourWaves({
  className = 'w-full h-full',
  opacity = 0.45,
}: {
  className?: string;
  opacity?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  const paths = [
    'M-40 160 C 180 40, 420 220, 720 110 C 980 20, 1220 160, 1480 60',
    'M-40 190 C 210 75, 450 245, 740 135 C 1000 45, 1240 185, 1480 90',
    'M-40 220 C 240 110, 480 270, 760 160 C 1020 70, 1260 210, 1480 120',
  ];

  return (
    <svg
      viewBox="0 0 1440 260"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      style={{ opacity }}
    >
      {paths.map((d, idx) =>
        shouldReduceMotion ? (
          <path key={d} d={d} stroke="#B89047" strokeWidth={1.1 - idx * 0.2} />
        ) : (
          <motion.path
            key={d}
            d={d}
            stroke="#B89047"
            strokeWidth={1.1 - idx * 0.2}
            initial={{ pathLength: 0, opacity: 0.2 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2 + idx * 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
        )
      )}
    </svg>
  );
}

/**
 * Ultra-subtle architectural skyline line-art watermark for the dark navy footer.
 */
export function SkylineWatermark({ className = 'w-64 h-40' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 180"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M10 175 H310 M40 175 V105 H76 V175 M84 175 V65 H132 V175 M108 65 V42 M142 175 V82 H186 V175 M196 175 V48 H246 V175 M221 48 V26 M256 175 V110 H290 V175"
        stroke="#D4B475"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      <path
        d="M94 82 H122 M94 98 H122 M94 114 H122 M206 66 H236 M206 84 H236 M206 102 H236 M206 120 H236"
        stroke="#D4B475"
        strokeOpacity="0.12"
        strokeWidth="1"
      />
    </svg>
  );
}
