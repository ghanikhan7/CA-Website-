import { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Building2, Clock, RotateCw, ShieldCheck } from 'lucide-react';
import { FIRM_INFO } from '../../data/firmInfo';
import { FirmMonogram } from '../ui/FirmMonogram';

/**
 * Interactive 3D Visiting Card for RK & Associates (About page only).
 * - Restrained hover tilt (±7 deg max), disabled under prefers-reduced-motion.
 * - Realistic layered depth shadows and subtle specular sheen.
 * - Explicit toggle button to inspect front and back faces.
 */
export function VisitingCard3D() {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="w-full max-w-[440px] relative select-none"
        style={{ perspective: 1100 }}
      >
        <div
          className="absolute -bottom-5 left-8 right-8 h-8 rounded-full bg-navy/25 blur-xl pointer-events-none"
          aria-hidden="true"
        />

        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX: tiltRotateX,
                  rotateY: tiltRotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative w-full aspect-[1.75/1]"
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={
              shouldReduceMotion
                ? { duration: 0.01 }
                : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
            }
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full h-full"
          >
            {/* FRONT FACE */}
            <div
              onClick={() => setIsFlipped(true)}
              className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#0F2640] via-[#0C1E33] to-[#081524] text-ivory p-6 sm:p-8 flex flex-col justify-between cursor-pointer border border-gold/50 overflow-hidden"
              style={{
                backfaceVisibility: 'hidden',
                boxShadow:
                  '0 22px 42px -15px rgba(12, 30, 51, 0.5), inset 0 1px 0 rgba(255,255,255,0.12)',
              }}
            >
              <div
                className="absolute inset-3 border border-gold/30 rounded-[4px] pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative flex items-start justify-between">
                <FirmMonogram className="w-10 h-10 text-ivory" />
                <span className="text-[10px] uppercase tracking-[0.22em] text-gold-light font-semibold">
                  Chartered Accountants
                </span>
              </div>

              <div className="relative my-auto pt-2">
                <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-ivory tracking-wide leading-tight">
                  {FIRM_INFO.name}
                </h3>
                <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-gold-light/90 font-medium">
                  Audit · Taxation · Advisory
                </p>
              </div>

              <div className="relative pt-3 border-t border-gold/25 flex items-center justify-between gap-3">
                <p className="text-[11px] tracking-[0.06em] text-ivory/85 font-medium">
                  Financial Clarity &amp; Governance
                </p>
                <span className="text-[10px] uppercase tracking-[0.16em] text-gold-light/80 shrink-0">
                  Official Card
                </span>
              </div>
            </div>

            {/* BACK FACE */}
            <div
              onClick={() => setIsFlipped(false)}
              className="absolute inset-0 rounded-lg bg-ivory text-navy p-6 sm:p-8 flex flex-col justify-between cursor-pointer border border-gold/60 overflow-hidden"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                boxShadow:
                  '0 22px 42px -15px rgba(12, 30, 51, 0.32), inset 0 1px 0 rgba(255,255,255,0.7)',
              }}
            >
              <div
                className="absolute inset-3 border border-gold/35 rounded-[4px] pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative flex items-center justify-between border-b border-rule pb-2.5">
                <p className="font-serif text-base font-semibold text-navy">
                  {FIRM_INFO.name}
                </p>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gold-dark font-semibold">
                  {FIRM_INFO.subtitle}
                </span>
              </div>

              <div className="relative space-y-2.5 text-xs sm:text-[13px] text-ink my-auto py-2">
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-snug">
                    Audit &amp; Assurance, Direct &amp; Indirect Tax, Corporate Advisory, Accounting &amp; Compliance
                  </p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <p className="font-medium text-navy">{FIRM_INFO.officeHours}</p>
                </div>
                <div className="flex items-start gap-2.5">
                  <Building2 className="h-4 w-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-muted leading-snug">{FIRM_INFO.locationNote}</p>
                </div>
              </div>

              <p className="relative text-[10px] text-muted border-t border-rule pt-2">
                {FIRM_INFO.appointmentNotice}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => setIsFlipped((prev) => !prev)}
        className="mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-[0.15em] text-navy border border-gold/55 bg-white hover:border-gold hover:text-gold-dark transition-colors cursor-pointer depth-card"
      >
        <RotateCw className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
        <span>{isFlipped ? 'View Card Front' : 'Flip Card for Details'}</span>
      </button>
    </div>
  );
}
