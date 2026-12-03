import { useEffect, useMemo, useState } from "react";
import { motion, animate, useReducedMotion } from "motion/react";

/* ---------- Edit details here ---------- */
const TARGET = new Date("2026-12-20T19:00:00+05:00").getTime();
const WEEKDAY = "Sunday";
const DAY = "20";
const MONTH_YEAR = "December 2026";
const TIME = "7:00 PM";
const VENUE = "Ali Royal Marquee";

const SERIF = "'Cormorant Garamond','Playfair Display',Georgia,serif";
const GOLD_TEXT = "linear-gradient(180deg,#a87a32 0%,#d9b56a 45%,#8d6224 100%)";
const EASE = [0.22, 1, 0.36, 1] as const;

/* Envelope geometry: width W, height = W * 2/3, 130px of headroom for the open flap */
const W = "min(90vw,360px)";
const HEAD = 130;
const ENV_H = `calc(${W} * 0.6667)`;
const ENV_STYLE = { top: HEAD, aspectRatio: "3 / 2" } as const;
const CLOSED_H = `calc(${ENV_H} + ${HEAD}px)`;
const OPEN_H = 590;

/* ================= Falling petals & blossoms ================= */
const PETAL_COLORS = ["#f4c9c0", "#f7dcd3", "#fbeee6", "#e9b4a8", "#f1d38a", "#ffffff"];

function Petals() {
  const petals = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 14 + Math.random() * 16,
        delay: Math.random() * 2.4,
        duration: 6 + Math.random() * 4,
        sway: 20 + Math.random() * 50,
        spin: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360),
        color: PETAL_COLORS[i % PETAL_COLORS.length],
        blossom: i % 6 === 0,
      })),
    []
  );

  return (
    <div className="fixed inset-0 z-[60] pointer-events-none overflow-hidden" aria-hidden>
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-0"
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 1.15 }}
          initial={{ y: "-10vh", opacity: 0, rotate: 0 }}
          animate={{
            y: "112vh",
            x: [0, p.sway, -p.sway, p.sway / 2],
            rotate: p.spin,
            opacity: [0, 1, 1, 0.85, 0],
          }}
          transition={{ duration: p.duration, delay: p.delay, ease: "easeIn" }}
        >
          {p.blossom ? (
            <svg viewBox="0 0 40 40" className="w-full h-full drop-shadow-sm">
              {[0, 72, 144, 216, 288].map((r) => (
                <ellipse
                  key={r}
                  cx="20"
                  cy="10"
                  rx="6.5"
                  ry="10"
                  fill={p.color}
                  stroke="#d9a79c"
                  strokeWidth="0.6"
                  transform={`rotate(${r} 20 20)`}
                />
              ))}
              <circle cx="20" cy="20" r="3.2" fill="#e8c26e" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 28" className="w-full h-full drop-shadow-sm">
              <path
                d="M12 0 C21 6,23 17,12 28 C1 17,3 6,12 0 Z"
                fill={p.color}
                stroke="#dcb0a5"
                strokeWidth="0.6"
              />
              <path d="M12 3 C12 10,12 18,12 25" stroke="#d9a79c" strokeWidth="0.5" fill="none" opacity="0.7" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}

/* ================= Countdown digits ================= */
function Digit({ value, label, flip }: { value: number; label: string; flip: boolean }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-[clamp(46px,14.5vw,62px)] h-[clamp(58px,18vw,76px)] rounded-xl border border-[#d9bf8c]/70 bg-gradient-to-b from-white to-[#f5ead6] shadow-[0_6px_16px_rgba(110,80,40,0.16)] overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-[#c9a96a]/35" />
        <motion.span
          key={flip ? value : "static"}
          initial={flip ? { rotateX: -80, opacity: 0 } : false}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="relative text-[clamp(24px,7.5vw,32px)] tabular-nums text-[#6b4c26]"
          style={{ fontFamily: SERIF, fontWeight: 600 }}
        >
          {value.toString().padStart(2, "0")}
        </motion.span>
      </div>
      <span className="mt-2 text-[8px] sm:text-[9px] uppercase tracking-[0.25em] font-semibold text-[#9b7946]">
        {label}
      </span>
    </div>
  );
}

function useCountdown(start: boolean) {
  const calc = () => {
    const d = Math.max(0, TARGET - Date.now());
    return {
      days: Math.floor(d / 86400000),
      hours: Math.floor((d % 86400000) / 3600000),
      minutes: Math.floor((d % 3600000) / 60000),
      seconds: Math.floor((d % 60000) / 1000),
    };
  };

  const [left, setLeft] = useState(calc);
  const [progress, setProgress] = useState(0);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setLeft(calc()), 1000);
    return () => clearInterval(id);
  }, []);

  /* count up from zero once the letter is read, then hand over to live ticking */
  useEffect(() => {
    if (!start) return;
    const controls = animate(0, 1, {
      duration: 2.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setProgress,
      onComplete: () => setLive(true),
    });
    return () => controls.stop();
  }, [start]);

  const f = (n: number) => (live ? n : Math.round(n * progress));
  return {
    live,
    units: [
      { value: f(left.days), label: "Days" },
      { value: f(left.hours), label: "Hours" },
      { value: f(left.minutes), label: "Minutes" },
      { value: f(left.seconds), label: "Seconds" },
    ],
  };
}

/* ================= Letter content ================= */
function Reveal({
  show,
  delay = 0,
  children,
  className = "",
}: {
  show: boolean;
  delay?: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
      animate={show ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function LetterContent({ showDate, startCount }: { showDate: boolean; startCount: boolean }) {
  const { live, units } = useCountdown(startCount);

  return (
    <div className="relative h-full px-5 sm:px-7 pt-9 pb-8 text-center" style={{ fontFamily: SERIF }}>
      {/* inner gold keyline */}
      <div className="absolute inset-2.5 border border-[#d7bd87]/70 rounded-[3px] pointer-events-none" />

      <div className="text-[#b28b4e] text-2xl leading-none">❧</div>
      <p className="mt-3 text-[#8d6a37] tracking-[0.42em] text-[10px] uppercase">Save the Date</p>

      <Reveal show={showDate} delay={0} className="mt-5">
        <p className="text-[#9b7946] tracking-[0.5em] text-xs uppercase">{WEEKDAY}</p>
      </Reveal>

      <motion.div
        className="mt-1"
        initial={{ clipPath: "inset(0 0 100% 0)", y: 18, opacity: 0 }}
        animate={showDate ? { clipPath: "inset(0 0 0% 0)", y: 0, opacity: 1 } : {}}
        transition={{ duration: 1.3, delay: 0.35, ease: EASE }}
      >
        <span
          className="block text-[92px] sm:text-[104px] leading-[0.95] font-medium bg-clip-text text-transparent"
          style={{ backgroundImage: GOLD_TEXT }}
        >
          {DAY}
        </span>
      </motion.div>

      <Reveal show={showDate} delay={0.8}>
        <p className="text-[#6e502b] tracking-[0.32em] text-sm uppercase">{MONTH_YEAR}</p>
      </Reveal>

      <motion.div
        className="mx-auto my-5 h-px w-40 origin-center bg-gradient-to-r from-transparent via-[#b28b4e] to-transparent"
        initial={{ scaleX: 0 }}
        animate={showDate ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, delay: 1.1, ease: EASE }}
      />

      <Reveal show={showDate} delay={1.3}>
        <p className="text-[#73552f] tracking-[0.2em] text-sm">{TIME}</p>
        <p className="text-[#5e4226] text-xl mt-1 italic">{VENUE}</p>
      </Reveal>

      <Reveal show={startCount} delay={0} className="mt-7">
        <p className="text-[#9b7946] tracking-[0.3em] text-[10px] uppercase mb-4">
          Counting down to our day
        </p>
        <div className="flex justify-center gap-2 sm:gap-3" dir="ltr">
          {units.map((u) => (
            <Digit key={u.label} {...u} flip={live} />
          ))}
        </div>
      </Reveal>
    </div>
  );
}

/* ================= Envelope + letter ================= */
type Phase = "closed" | "opening" | "rising" | "open";

export default function Countdown() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("closed");
  const [flapBehind, setFlapBehind] = useState(false);
  const [petals, setPetals] = useState(false);
  const [showDate, setShowDate] = useState(false);
  const [startCount, setStartCount] = useState(false);

  const handleOpen = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    setTimeout(() => setFlapBehind(true), 450);
    setTimeout(() => setPhase("rising"), 800);
    setTimeout(() => {
      setPhase("open");
      if (!reduce) setPetals(true);
    }, 1900);
    setTimeout(() => setShowDate(true), 2500);
    setTimeout(() => setStartCount(true), 4300);
    setTimeout(() => setPetals(false), 14000);
  };

  const gone = phase === "open";
  const fade = `transition-opacity duration-[900ms] ${gone ? "opacity-0 pointer-events-none" : "opacity-100"}`;

  const cardStyle =
    phase === "open"
      ? { top: 0, height: OPEN_H }
      : phase === "rising"
      ? { top: 28, height: 330 }
      : { top: HEAD + 14, height: `calc(${ENV_H} - 28px)` };

  return (
    <div className="relative flex justify-center w-full px-3 my-6">
      {petals && <Petals />}

      <div
        className="relative"
        style={{
          width: W,
          height: phase === "open" ? OPEN_H : CLOSED_H,
          transition: "height 1.5s cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {/* Hint above the envelope */}
        <div
          className={`absolute inset-x-0 top-6 text-center transition-opacity duration-500 ${
            phase === "closed" ? "opacity-100" : "opacity-0"
          }`}
          style={{ fontFamily: SERIF }}
        >
          <p className="text-[#8d6a37] tracking-[0.4em] text-[10px] uppercase">A letter for you</p>
          <p className="text-[#a8854f] italic text-sm mt-1">Tap the seal to open</p>
        </div>

        {/* Envelope interior (back) */}
        <div
          className={`absolute inset-x-0 z-0 rounded-md ${fade}`}
          style={{
            ...ENV_STYLE,
            background: "linear-gradient(160deg,#7d8f67 0%,#667851 60%,#566647 100%)",
            boxShadow: "0 22px 40px rgba(74,50,22,0.25)",
          }}
        />

        {/* The letter */}
        <div
          className="absolute left-3 right-3 z-20 overflow-hidden rounded-[4px] bg-[#fcf7ed] border border-[#e3cfa4] shadow-[0_10px_30px_rgba(74,50,22,0.22)]"
          style={{
            ...cardStyle,
            transition:
              "top 1.1s cubic-bezier(0.22,1,0.36,1), height 1.3s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <LetterContent showDate={showDate} startCount={startCount} />
        </div>

        {/* Envelope front pocket: three folded triangles */}
        {[
          { clip: "polygon(0 0,50% 54%,0 100%)", bg: "linear-gradient(90deg,#efdfc0,#f6ead3)" },
          { clip: "polygon(100% 0,50% 54%,100% 100%)", bg: "linear-gradient(270deg,#ecdbba,#f6ead3)" },
          { clip: "polygon(0 100%,50% 54%,100% 100%)", bg: "linear-gradient(180deg,#f7ecd6,#e9d6b1)" },
        ].map((p, i) => (
          <div
            key={i}
            className={`absolute inset-x-0 z-30 ${fade}`}
            style={{ ...ENV_STYLE, clipPath: p.clip, background: p.bg }}
          />
        ))}

        {/* Flap (3D) */}
        <div
          className={`absolute inset-x-0 ${fade}`}
          style={{
            top: HEAD,
            height: `calc(${ENV_H} * 0.56)`,
            perspective: 900,
            zIndex: flapBehind ? 1 : 40,
          }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
            animate={{ rotateX: phase === "closed" ? 0 : 180 }}
            transition={{ duration: 0.9, ease: [0.5, 0, 0.2, 1] }}
          >
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(0 0,100% 0,50% 100%)",
                background: "linear-gradient(180deg,#f8eedb 0%,#ecdab6 100%)",
                backfaceVisibility: "hidden",
                filter: "drop-shadow(0 3px 4px rgba(74,50,22,0.25))",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                clipPath: "polygon(0 0,100% 0,50% 100%)",
                background: "linear-gradient(180deg,#6d7f59 0%,#566647 100%)",
                transform: "rotateX(180deg)",
                backfaceVisibility: "hidden",
              }}
            />
          </motion.div>
        </div>

        {/* Wax seal */}
        <motion.div
          className="absolute left-1/2 -ml-7 z-50 pointer-events-none"
          style={{ top: `calc(${HEAD}px + ${ENV_H} * 0.56 - 30px)` }}
          animate={
            phase === "closed"
              ? { scale: [1, 1.07, 1], opacity: 1 }
              : { scale: 0.7, opacity: 0, y: -8 }
          }
          transition={
            phase === "closed"
              ? { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.35 }
          }
        >
          <svg viewBox="0 0 56 56" className="w-14 h-14 drop-shadow-[0_6px_10px_rgba(74,50,22,0.45)]">
            <defs>
              <radialGradient id="sealGold" cx="35%" cy="30%" r="80%">
                <stop offset="0%" stopColor="#fff1c4" />
                <stop offset="45%" stopColor="#d9b56a" />
                <stop offset="100%" stopColor="#8d6224" />
              </radialGradient>
            </defs>
            <circle cx="28" cy="28" r="26" fill="url(#sealGold)" />
            <circle cx="28" cy="28" r="20" fill="none" stroke="#fff1c4" strokeWidth="0.9" opacity="0.7" />
            <text
              x="28"
              y="33"
              textAnchor="middle"
              fill="#5e3f16"
              fontFamily={SERIF}
              fontSize="16"
              fontWeight="700"
              letterSpacing="1"
            >
              H&amp;A
            </text>
          </svg>
        </motion.div>

        {/* Tap target */}
        {phase === "closed" && (
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Open the letter"
            className="absolute inset-x-0 z-[60] cursor-pointer focus:outline-none"
            style={{ top: HEAD, height: ENV_H }}
          />
        )}
      </div>
    </div>
  );
}