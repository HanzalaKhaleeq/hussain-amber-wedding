
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import type { Key } from "react";
import Sparkles from "./Sparkles";
import ringsBg from "../assets/rings.png";

interface CoverProps {
  key?: Key;
  onOpen: () => void;
}

/* =====================================================
   WEDDING DETAILS
===================================================== */

const GROOM = "Hussain Ahmed";
const BRIDE = "Amber";
const DATE_LINE = "20 December 2026";
const TIME_VENUE = "7:00 PM · Ali Royal Marquee";

const SERIF = "'Cormorant Garamond', 'Playfair Display', Georgia, serif";

const GOLD_TEXT =
  "linear-gradient(180deg,#fff5d6 0%,#e6c36a 48%,#b8893a 100%)";

const GOLD_BORDER =
  "linear-gradient(180deg,#f7e3a8,#b8893a,#f5dfa4,#80551e)";

const DOOR_EASE = [0.7, 0, 0.22, 1] as const;

/* =====================================================
   DOOR BOTANICAL DECORATION
===================================================== */

const SPRIGS = [
  { x: 40, y: 120, r: 18, s: 1.15 },
  { x: 150, y: 60, r: -22, s: 0.8 },
  { x: 120, y: 260, r: -14, s: 1.25 },
  { x: 36, y: 380, r: 24, s: 1.05 },
  { x: 140, y: 480, r: -28, s: 1.1 },
  { x: 55, y: 610, r: 14, s: 1.2 },
  { x: 150, y: 720, r: -12, s: 0.95 },
  { x: 40, y: 780, r: 30, s: 0.8 },
];

function Sprigs({ uid }: { uid: string }) {
  const leaf =
    "M0 0 C7 -9,20 -9,30 0 C20 9,7 9,0 0 Z";

  return (
    <svg
      viewBox="0 0 200 800"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full pointer-events-none"
    >
      <defs>
        <g id={`sprig-${uid}`}>
          <path
            d="M0 0 C3 -34,5 -68,0 -108"
            fill="none"
            stroke="#d4af37"
            strokeWidth="1.6"
          />

          {[-20, -40, -60, -80].map((y) => (
            <g key={y}>
              <g transform={`translate(0 ${y}) rotate(-48)`}>
                <path
                  d={leaf}
                  fill="#b8923f"
                  stroke="#f0d58a"
                  strokeWidth="0.7"
                />
              </g>

              <g transform={`translate(0 ${y}) rotate(-132)`}>
                <path
                  d={leaf}
                  fill="#b8923f"
                  stroke="#f0d58a"
                  strokeWidth="0.7"
                />
              </g>
            </g>
          ))}
        </g>
      </defs>

      <g opacity="0.48">
        {SPRIGS.map((p, i) => (
          <use
            key={i}
            href={`#sprig-${uid}`}
            transform={`translate(${p.x} ${p.y}) rotate(${p.r}) scale(${p.s})`}
          />
        ))}
      </g>
    </svg>
  );
}

/* =====================================================
   ROYAL DOOR CENTER EMBLEM
===================================================== */

function Cartouche({ uid }: { uid: string }) {
  return (
    <motion.div
      animate={{ scale: [1, 1.025, 1] }}
      transition={{
        duration: 3.5,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg
        viewBox="0 0 240 290"
        className="w-[145px] sm:w-52 h-auto drop-shadow-[0_18px_30px_rgba(0,0,0,0.8)]"
      >
        <defs>
          <linearGradient
            id={`cartouche-bg-${uid}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#292216" />
            <stop offset="55%" stopColor="#14110a" />
            <stop offset="100%" stopColor="#050505" />
          </linearGradient>

          <linearGradient
            id={`cartouche-gold-${uid}`}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#855a20" />
            <stop offset="35%" stopColor="#f3d68b" />
            <stop offset="65%" stopColor="#fff2c9" />
            <stop offset="100%" stopColor="#8e6426" />
          </linearGradient>
        </defs>

        <path
          d="M120 14 C140 14,151 31,171 38 C193 45,210 62,206 86 C201 106,217 125,217 148 C217 171,201 190,206 210 C210 234,193 251,171 258 C151 265,140 282,120 282 C100 282,89 265,69 258 C47 251,30 234,34 210 C39 190,23 171,23 148 C23 125,39 106,34 86 C30 62,47 45,69 38 C89 31,100 14,120 14 Z"
          fill={`url(#cartouche-bg-${uid})`}
          stroke={`url(#cartouche-gold-${uid})`}
          strokeWidth="6"
        />

        <path
          d="M120 29 C136 29,146 43,163 49 C181 55,195 69,191 89 C188 106,201 123,201 148 C201 173,188 190,191 207 C195 227,181 241,163 247 C146 253,136 267,120 267 C104 267,94 253,77 247 C59 241,45 227,49 207 C52 190,39 173,39 148 C39 123,52 106,49 89 C45 69,59 55,77 49 C94 43,104 29,120 29 Z"
          fill="none"
          stroke="#d4af37"
          strokeWidth="1.2"
          opacity="0.8"
        />

        <g fill="#d4af37">
          <path d="M120 74 L120 102" stroke="#d4af37" />
          <ellipse cx="110" cy="86" rx="7" ry="3" />
          <ellipse cx="130" cy="86" rx="7" ry="3" />

          <path d="M120 188 L120 216" stroke="#d4af37" />
          <ellipse cx="110" cy="202" rx="7" ry="3" />
          <ellipse cx="130" cy="202" rx="7" ry="3" />
        </g>

        <line
          x1="76"
          y1="126"
          x2="164"
          y2="126"
          stroke="#d4af37"
          opacity="0.6"
        />

        <line
          x1="76"
          y1="170"
          x2="164"
          y2="170"
          stroke="#d4af37"
          opacity="0.6"
        />

        <text
          x="120"
          y="153"
          textAnchor="middle"
          fill="#f3d68b"
          fontSize="14"
          fontFamily={SERIF}
          letterSpacing="3"
          fontWeight="600"
        >
          TAP TO OPEN
        </text>
      </svg>
    </motion.div>
  );
}

/* =====================================================
   ROYAL DOOR
===================================================== */

function Door({
  side,
  open,
}: {
  side: "left" | "right";
  open: boolean;
}) {
  const isLeft = side === "left";

  return (
    <motion.div
      className="relative h-full w-1/2 overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at ${
          isLeft ? "100%" : "0%"
        } 40%,#302d25 0%,#17140e 48%,#050505 100%)`,

        boxShadow: isLeft
          ? "inset -18px 0 34px rgba(0,0,0,0.7), 10px 0 28px rgba(0,0,0,0.6)"
          : "inset 18px 0 34px rgba(0,0,0,0.7), -10px 0 28px rgba(0,0,0,0.6)",
      }}
      animate={{
        x: open ? (isLeft ? "-105%" : "105%") : "0%",
      }}
      transition={{
        duration: 1.5,
        ease: DOOR_EASE,
        delay: open ? 0.1 : 0,
      }}
    >
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg,rgba(212,175,55,0.10) 0,transparent 1px,transparent 3px),repeating-linear-gradient(90deg,rgba(0,0,0,0.35) 0,transparent 1px,transparent 3px)",
        }}
      />

      <div className={`absolute inset-0 ${isLeft ? "" : "-scale-x-100"}`}>
        <Sprigs uid={side} />
      </div>

      <div
        className={`absolute top-5 bottom-5 ${
          isLeft ? "left-4 right-2 sm:left-5 sm:right-3" : "left-2 right-4 sm:left-3 sm:right-5"
        } border border-[#d4af37]/50 rounded-sm pointer-events-none`}
      />

      <motion.div
        className="absolute inset-y-0 w-1/2 pointer-events-none"
        style={{
          background:
            "linear-gradient(100deg,transparent 0%,rgba(255,225,150,0.16) 50%,transparent 100%)",
        }}
        initial={{ x: "-120%" }}
        animate={{ x: "320%" }}
        transition={{
          duration: 2.2,
          delay: 0.6,
          ease: "easeInOut",
        }}
      />

      <div
        className="absolute top-1/2 z-10 pointer-events-none"
        style={
          isLeft
            ? { right: 0, transform: "translate(50%,-50%)" }
            : { left: 0, transform: "translate(-50%,-50%)" }
        }
      >
        <Cartouche uid={side} />
      </div>

      <div
        className={`absolute top-0 bottom-0 w-[3px] ${
          isLeft ? "right-0" : "left-0"
        }`}
        style={{ background: GOLD_BORDER }}
      />
    </motion.div>
  );
}

/* =====================================================
   VELVET CURTAINS

   IMPORTANT:
   Curtains move completely outside the screen.
   This avoids the mobile clipping problem.
===================================================== */

function Curtain({
  side,
  open,
}: {
  side: "left" | "right";
  open: boolean;
}) {
  const isLeft = side === "left";

  return (
    <motion.div
      className="absolute top-0 h-full w-1/2 overflow-hidden"
      style={{
        left: isLeft ? 0 : "50%",
        transformOrigin: isLeft ? "left center" : "right center",

        background: `
          repeating-linear-gradient(
            90deg,
            rgba(0,0,0,0.65) 0px,
            rgba(212,175,55,0.04) 12px,
            rgba(212,175,55,0.17) 24px,
            rgba(0,0,0,0.55) 40px,
            rgba(212,175,55,0.02) 55px
          ),
          linear-gradient(
            90deg,
            #080706,
            #211b10 45%,
            #090806
          )
        `,

        boxShadow: isLeft
          ? "inset -14px 0 28px rgba(0,0,0,0.7)"
          : "inset 14px 0 28px rgba(0,0,0,0.7)",
      }}
      initial={{ x: "0%" }}
      animate={{
        x: open ? (isLeft ? "-110%" : "110%") : "0%",
      }}
      transition={{
        duration: 2.1,
        ease: [0.65, 0, 0.22, 1],
      }}
    >
      {/* Velvet folds */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(90deg,transparent 0px,rgba(0,0,0,0.55) 12px,rgba(245,223,164,0.10) 25px,transparent 43px)",
        }}
      />

      {/* Golden top valance */}
      <div
        className="absolute top-0 inset-x-0 h-[7%]"
        style={{
          background:
            "repeating-linear-gradient(90deg,#17120a 0px,#8a6a28 7px,#0e0b06 14px)",
          boxShadow: "0 6px 14px rgba(0,0,0,0.6)",
        }}
      />

      {/* Warm light */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 14%,rgba(212,175,55,0.22) 0%,transparent 60%),linear-gradient(180deg,transparent 70%,rgba(0,0,0,0.7) 100%)",
        }}
      />

      {/* Decorative golden flower arrangement */}
      <svg
        viewBox="0 0 260 300"
        className={`absolute bottom-0 ${
          isLeft ? "left-0" : "right-0"
        } w-32 sm:w-52 h-auto pointer-events-none`}
      >
        <rect
          x="20"
          y="232"
          width="155"
          height="14"
          rx="2"
          fill="#1a1610"
          stroke="#d4af37"
          strokeWidth="1.5"
        />

        <rect
          x="40"
          y="182"
          width="100"
          height="98"
          rx="4"
          fill="#14110a"
          stroke="#d4af37"
          strokeWidth="2"
        />

        <rect
          x="30"
          y="172"
          width="120"
          height="12"
          rx="2"
          fill="#241d10"
          stroke="#d4af37"
          strokeWidth="1.8"
        />

        <path
          d="M65 172 Q45 82 95 30 Q125 82 105 172 Z"
          fill="#2b2412"
        />

        <path
          d="M112 182 Q125 112 155 84 Q166 124 140 182 Z"
          fill="#3a2f16"
        />

        {[
          [46, 160, 18, "#e6c36a"],
          [74, 152, 20, "#fff1c4"],
          [98, 164, 17, "#c69748"],
          [128, 178, 15, "#f5dfa4"],
          [24, 180, 14, "#d4af37"],
        ].map(([cx, cy, r, color], i) => (
          <g key={i}>
            <circle
              cx={cx as number}
              cy={cy as number}
              r={r as number}
              fill={color as string}
              stroke="#8e6424"
              strokeWidth="1.3"
            />

            <circle
              cx={cx as number}
              cy={cy as number}
              r={(r as number) * 0.5}
              fill="none"
              stroke="#8e6424"
              opacity="0.7"
            />
          </g>
        ))}
      </svg>

      {/* Gold curtain edge */}
      <div
        className={`absolute top-0 bottom-0 w-[2px] ${
          isLeft ? "right-0" : "left-0"
        }`}
        style={{ background: GOLD_BORDER }}
      />
    </motion.div>
  );
}

/* =====================================================
   COURTYARD BACKGROUND
===================================================== */

function Courtyard() {
  const bulbs = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;

    return {
      x: 20 + t * 280,
      y: 14 + Math.sin(t * Math.PI) * 18,
    };
  });

  return (
    <>
      {/* Fairy lights */}
      <svg
        viewBox="0 0 320 40"
        className="absolute top-[3%] left-1/2 -translate-x-1/2 w-[92%] max-w-md pointer-events-none"
      >
        <path
          d="M20 14 Q160 50 300 14"
          fill="none"
          stroke="#8e6d2b"
          strokeWidth="0.8"
        />

        {bulbs.map((b, i) => (
          <motion.circle
            key={i}
            cx={b.x}
            cy={b.y}
            r="2.4"
            fill="#ffe9a8"
            style={{
              filter: "drop-shadow(0 0 4px #f5c84c)",
            }}
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: i * 0.22,
            }}
          />
        ))}
      </svg>

      {/* Fountain */}
      <svg
        viewBox="0 0 320 230"
        className="absolute bottom-[2%] left-1/2 -translate-x-1/2 w-[94%] max-w-md h-auto pointer-events-none"
      >
        <defs>
          <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3a2f16" />
            <stop offset="100%" stopColor="#0d0a05" />
          </linearGradient>
        </defs>

        <ellipse
          cx="160"
          cy="190"
          rx="150"
          ry="36"
          fill="#14110a"
          stroke="#d4af37"
          strokeWidth="2"
        />

        <ellipse
          cx="160"
          cy="186"
          rx="130"
          ry="27"
          fill="url(#water)"
          stroke="#b8923f"
          strokeWidth="1.5"
        />

        <rect
          x="148"
          y="124"
          width="24"
          height="62"
          rx="4"
          fill="#1d1810"
          stroke="#d4af37"
          strokeWidth="1.5"
        />

        <ellipse
          cx="160"
          cy="124"
          rx="40"
          ry="9"
          fill="#241d10"
          stroke="#d4af37"
          strokeWidth="1.5"
        />

        <rect
          x="156"
          y="84"
          width="8"
          height="40"
          rx="3"
          fill="#1d1810"
          stroke="#d4af37"
          strokeWidth="1.2"
        />

        <ellipse
          cx="160"
          cy="84"
          rx="14"
          ry="4"
          fill="#241d10"
          stroke="#d4af37"
          strokeWidth="1.2"
        />

        {[-14, 0, 14].map((dx, i) => (
          <motion.circle
            key={dx}
            cx={160 + dx}
            r="2.2"
            fill="#f5dfa4"
            initial={{ cy: 76, opacity: 0 }}
            animate={{
              cy: [76, 120],
              opacity: [0.95, 0],
            }}
            transition={{
              duration: 1.7,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeIn",
            }}
          />
        ))}
      </svg>
    </>
  );
}

/* =====================================================
   ELEGANT FLOWER PETALS + FIREWORKS

   These appear when the curtains open.
===================================================== */

function Celebration() {
  const petals = Array.from({ length: 18 }, (_, i) => ({
    left: `${5 + ((i * 17) % 90)}%`,
    delay: (i % 6) * 0.35,
    duration: 5 + (i % 4),
    size: 5 + (i % 4) * 2,
    rotate: i * 47,
  }));

  const bursts = [
    { left: "13%", top: "24%", delay: 0.2 },
    { left: "85%", top: "20%", delay: 0.8 },
    { left: "22%", top: "62%", delay: 1.4 },
    { left: "78%", top: "58%", delay: 1.9 },
  ];

  return (
    <div className="absolute inset-0 z-[15] overflow-hidden pointer-events-none">
      {/* Falling flower petals */}
      {petals.map((petal, i) => (
        <motion.span
          key={`petal-${i}`}
          className="absolute top-[-5%] block rounded-full"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size * 1.45,
            background:
              i % 3 === 0
                ? "#f5dfa4"
                : i % 3 === 1
                ? "#d4af37"
                : "#fff0c5",
            boxShadow: "0 0 9px rgba(212,175,55,0.45)",
          }}
          initial={{
            y: -30,
            x: 0,
            rotate: petal.rotate,
            opacity: 0,
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, 25, -20, 35, -10],
            rotate: [
              petal.rotate,
              petal.rotate + 180,
              petal.rotate + 360,
            ],
            opacity: [0, 0.85, 0.8, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      {/* Firework bursts */}
      {bursts.map((burst, burstIndex) => (
        <div
          key={`burst-${burstIndex}`}
          className="absolute"
          style={{
            left: burst.left,
            top: burst.top,
          }}
        >
          {Array.from({ length: 12 }, (_, i) => {
            const angle = (i * 360) / 12;
            const radians = (angle * Math.PI) / 180;
            const distance = 35 + (i % 3) * 9;

            return (
              <motion.span
                key={i}
                className="absolute block rounded-full"
                style={{
                  width: 3,
                  height: 3,
                  background: i % 2 === 0 ? "#fff0c5" : "#d4af37",
                  boxShadow: "0 0 8px #f5dfa4",
                }}
                initial={{
                  x: 0,
                  y: 0,
                  opacity: 0,
                  scale: 0.2,
                }}
                animate={{
                  x: Math.cos(radians) * distance,
                  y: Math.sin(radians) * distance,
                  opacity: [0, 1, 0],
                  scale: [0.3, 1.3, 0],
                }}
                transition={{
                  duration: 1.4,
                  delay: burst.delay + burstIndex * 0.1,
                  repeat: Infinity,
                  repeatDelay: 2.4,
                  ease: "easeOut",
                }}
              />
            );
          })}
        </div>
      ))}

      {/* Subtle glowing flower ornaments */}
      {[0, 1, 2, 3].map((item) => (
        <motion.div
          key={`flower-${item}`}
          className="absolute text-[#e8cf8f] text-xl sm:text-2xl"
          style={{
            left: item % 2 === 0 ? "8%" : "88%",
            top: item < 2 ? "38%" : "72%",
          }}
          animate={{
            opacity: [0.25, 0.85, 0.25],
            scale: [0.8, 1.15, 0.8],
            rotate: [0, 25, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: item * 0.5,
          }}
        >
          ✿
        </motion.div>
      ))}
    </div>
  );
}

/* =====================================================
   MAIN COVER
===================================================== */

export default function Cover({ onOpen }: CoverProps) {
  const [stage, setStage] = useState<
    "closed" | "doors" | "curtains"
  >("closed");

  const startedRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const handleOpen = () => {
    if (startedRef.current) return;

    startedRef.current = true;

    // First open the royal doors
    setStage("doors");

    // Then reveal the velvet curtains
    timersRef.current.push(
      setTimeout(() => {
        setStage("curtains");
      }, 1600),

      // Give the reveal and celebration time to finish
      setTimeout(() => {
        onOpen();
      }, 7000)
    );
  };

  useEffect(() => {
    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, []);

  const doorsOpen = stage !== "closed";
  const curtainsOpen = stage === "curtains";

  return (
    <motion.main
      className="fixed inset-0 z-50 overflow-hidden bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.7 },
      }}
    >
      {/* =========================================
          LAYER 0: BACKGROUND AND COURTYARD
      ========================================= */}

      <div
        className="absolute inset-0 z-0 overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at 50% 38%,#2a2216 0%,#0f0d09 62%,#000 100%)",
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.08] mix-blend-screen"
          style={{
            backgroundImage: `url(${ringsBg})`,
          }}
        />

        <Sparkles />
        <Courtyard />

        {/* =====================================
            NAMES AND WEDDING DETAILS

            Responsive positioning and font sizes
            prevent the groom's name being cut off.
        ===================================== */}

        <motion.div
          className="absolute inset-x-0 top-[9%] sm:top-[14%] z-10 flex flex-col items-center text-center px-3 sm:px-8"
          style={{
            fontFamily: SERIF,
          }}
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={
            curtainsOpen
              ? {
                  opacity: 1,
                  y: 0,
                }
              : {
                  opacity: 0,
                  y: 20,
                }
          }
          transition={{
            duration: 1.5,
            delay: curtainsOpen ? 0.8 : 0,
          }}
        >
          <p className="text-[#d4af37] tracking-[0.22em] sm:tracking-[0.4em] text-[9px] sm:text-[10px] uppercase mb-3 sm:mb-5">
            Together with their families
          </p>

          <h1
            className="w-full font-medium leading-[1.08] flex flex-col items-center"
            style={{
              backgroundImage: GOLD_TEXT,
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            <span
              className="block whitespace-nowrap"
              style={{
                fontSize: "clamp(25px, 8.2vw, 66px)",
                maxWidth: "100%",
              }}
            >
              {GROOM}
            </span>

            <span
              className="block italic font-normal my-1"
              style={{
                fontSize: "clamp(22px, 5vw, 36px)",
                color: "#d4af37",
              }}
            >
              &amp;
            </span>

            <span
              className="block whitespace-nowrap"
              style={{
                fontSize: "clamp(29px, 9vw, 66px)",
                maxWidth: "100%",
              }}
            >
              {BRIDE}
            </span>
          </h1>

          <div className="flex items-center justify-center gap-3 my-4 sm:my-6">
            <span className="w-10 sm:w-16 h-px bg-gradient-to-r from-transparent to-[#d4af37]" />
            <span className="text-[#d4af37] text-xs">✦</span>
            <span className="w-10 sm:w-16 h-px bg-gradient-to-l from-transparent to-[#d4af37]" />
          </div>

          <p className="text-[#e8cf8f] tracking-[0.18em] sm:tracking-[0.28em] text-[10px] sm:text-xs uppercase">
            {DATE_LINE}
          </p>

          <p className="text-[#c9a45a] tracking-[0.08em] sm:tracking-[0.18em] text-[10px] sm:text-[11px] mt-2">
            {TIME_VENUE}
          </p>
        </motion.div>
      </div>

      {/* =========================================
          LAYER 1: CELEBRATION EFFECTS
      ========================================= */}

      {curtainsOpen && <Celebration />}

      {/* =========================================
          LAYER 2: CURTAINS

          These slide fully outside the viewport.
      ========================================= */}

      <div className="absolute inset-0 z-20 pointer-events-none">
        <Curtain side="left" open={curtainsOpen} />
        <Curtain side="right" open={curtainsOpen} />
      </div>

      {/* =========================================
          LAYER 3: ROYAL DOORS
      ========================================= */}

      <div className="absolute inset-0 z-30 flex pointer-events-none">
        <Door side="left" open={doorsOpen} />
        <Door side="right" open={doorsOpen} />
      </div>

      {/* =========================================
          OPEN INVITATION BUTTON
      ========================================= */}

      {stage === "closed" && (
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Tap to open wedding invitation"
          className="absolute inset-0 z-40 cursor-pointer focus:outline-none"
        />
      )}
    </motion.main>
  );
}
