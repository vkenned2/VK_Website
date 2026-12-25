"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, X } from "lucide-react";

type Step = 1 | 2 | 3;

function OrangeHeartIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="#FF8200"
      className={className}
      aria-label="Orange heart hint"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function TennesseePowerT({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-label="Tennessee Power T logo hint"
    >
      <rect width="64" height="64" rx="12" fill="#FFFFFF" />
      <path
        d="M11 13h42v12H38.5v26h-13V25H11V13z"
        fill="#FF8200"
      />
    </svg>
  );
}

function BrachioTreadmillScene() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#161918] via-[#111312] to-[#0a0b0b]">
      <style>{`
        @keyframes brachioBob {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-4px) rotate(-1.2deg); }
        }
        @keyframes legFrontA {
          0%, 100% { transform: rotate(-22deg); }
          50% { transform: rotate(24deg); }
        }
        @keyframes legFrontB {
          0%, 100% { transform: rotate(24deg); }
          50% { transform: rotate(-22deg); }
        }
        @keyframes neckSway {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(3deg); }
        }
        @keyframes tailWag {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(6deg); }
        }
        @keyframes beltDash {
          from { stroke-dashoffset: 0; }
          to { stroke-dashoffset: 28; }
        }
        @keyframes rollerSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        @keyframes windZoom {
          0% { transform: translateX(6px); opacity: 0; }
          40% { opacity: 0.7; }
          100% { transform: translateX(-16px); opacity: 0; }
        }
        @keyframes sweatDrop {
          0% { transform: translate(0, 0) scale(0.8); opacity: 0; }
          35% { opacity: 0.95; }
          100% { transform: translate(-10px, 8px) scale(0.5); opacity: 0; }
        }
        .brachio-body {
          transform-origin: 155px 108px;
          animation: brachioBob 0.42s ease-in-out infinite;
        }
        .brachio-leg-fa {
          transform-origin: 170px 118px;
          animation: legFrontA 0.42s ease-in-out infinite;
        }
        .brachio-leg-fb {
          transform-origin: 162px 118px;
          animation: legFrontB 0.42s ease-in-out infinite;
        }
        .brachio-leg-ba {
          transform-origin: 124px 120px;
          animation: legFrontB 0.42s ease-in-out infinite;
        }
        .brachio-leg-bb {
          transform-origin: 132px 120px;
          animation: legFrontA 0.42s ease-in-out infinite;
        }
        .brachio-neck {
          transform-origin: 172px 100px;
          animation: neckSway 0.42s ease-in-out infinite;
        }
        .brachio-tail {
          transform-origin: 118px 110px;
          animation: tailWag 0.42s ease-in-out infinite;
        }
        .tread-belt {
          animation: beltDash 0.35s linear infinite;
        }
        .tread-roller-l {
          transform-origin: 86px 144px;
          animation: rollerSpin 0.55s linear infinite;
        }
        .tread-roller-r {
          transform-origin: 214px 144px;
          animation: rollerSpin 0.55s linear infinite;
        }
        .wind-1 {
          animation: windZoom 0.7s linear infinite;
        }
        .wind-2 {
          animation: windZoom 0.7s linear 0.32s infinite;
        }
        .sweat {
          animation: sweatDrop 0.9s ease-out infinite;
        }
      `}</style>

      {/* Subtle ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(52,211,153,0.12),transparent_60%)]" />

      <svg
        viewBox="0 0 320 180"
        className="w-full h-full max-w-[340px]"
        aria-label="Brachiosaurus running on a treadmill"
      >
        {/* Floor shadow */}
        <ellipse cx="156" cy="154" rx="88" ry="6" fill="rgba(0,0,0,0.55)" />

        {/* Motion / speed lines behind dino */}
        <line
          x1="76"
          y1="82"
          x2="96"
          y2="82"
          stroke="rgba(167,243,208,0.45)"
          strokeWidth="2"
          strokeLinecap="round"
          className="wind-1"
        />
        <line
          x1="64"
          y1="96"
          x2="88"
          y2="96"
          stroke="rgba(167,243,208,0.3)"
          strokeWidth="2"
          strokeLinecap="round"
          className="wind-2"
        />

        {/* Treadmill upright post & console (right side) */}
        <path
          d="M216 144 L236 68 L244 68 L224 144 Z"
          fill="#27272a"
          stroke="#3f3f46"
          strokeWidth="1.2"
        />
        {/* Handlebar */}
        <path
          d="M235 76 L210 82"
          stroke="#52525b"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Console head */}
        <g transform="translate(223, 52) rotate(-14)">
          <rect
            x="0"
            y="0"
            width="30"
            height="18"
            rx="4"
            fill="#18181b"
            stroke="#52525b"
            strokeWidth="1.4"
          />
          <rect x="4" y="4" width="22" height="7" rx="1.5" fill="#064e3b" />
          <path
            d="M6 8 L10 8 L12 5 L14 10 L16 7 L23 7"
            fill="none"
            stroke="#34d399"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Treadmill base & moving belt */}
        <rect
          x="80"
          y="137"
          width="142"
          height="14"
          rx="7"
          fill="#18181b"
          stroke="#3f3f46"
          strokeWidth="1.5"
        />
        <line
          x1="88"
          y1="140"
          x2="212"
          y2="140"
          stroke="#34d399"
          strokeOpacity="0.65"
          strokeWidth="2.5"
          strokeDasharray="6 8"
          className="tread-belt"
        />
        {/* Treadmill rollers */}
        <g className="tread-roller-l">
          <circle cx="86" cy="144" r="5.5" fill="#27272a" stroke="#71717a" strokeWidth="1.2" />
          <line x1="82" y1="144" x2="90" y2="144" stroke="#a1a1aa" strokeWidth="1.1" />
        </g>
        <g className="tread-roller-r">
          <circle cx="214" cy="144" r="5.5" fill="#27272a" stroke="#71717a" strokeWidth="1.2" />
          <line x1="210" y1="144" x2="218" y2="144" stroke="#a1a1aa" strokeWidth="1.1" />
        </g>

        {/* Running Brachiosaurus */}
        <g className="brachio-body">
          {/* Far legs (darker teal-green) */}
          <g className="brachio-leg-ba">
            <rect x="120" y="116" width="9" height="22" rx="4.5" fill="#0f766e" />
            <ellipse cx="126" cy="138" rx="6" ry="3" fill="#0f766e" />
          </g>
          <g className="brachio-leg-fb">
            <rect x="158" y="112" width="9" height="26" rx="4.5" fill="#0f766e" />
            <ellipse cx="164" cy="138" rx="6" ry="3" fill="#0f766e" />
          </g>

          {/* Tail */}
          <g className="brachio-tail">
            <path
              d="M122 108 C102 109, 86 116, 72 111 C84 121, 104 122, 124 117 Z"
              fill="#14b8a6"
            />
          </g>

          {/* Torso */}
          <path
            d="M118 110 C118 94, 144 86, 168 95 C177 98, 180 112, 173 120 C162 126, 130 126, 120 119 Z"
            fill="#2dd4bf"
          />
          {/* Belly highlight */}
          <path
            d="M130 118 C142 122, 158 122, 168 117 C160 124, 138 125, 127 120 Z"
            fill="#99f6e4"
            opacity="0.5"
          />
          {/* Cute Brachio spots */}
          <circle cx="136" cy="103" r="3.5" fill="#0d9488" opacity="0.55" />
          <circle cx="147" cy="99" r="2.4" fill="#0d9488" opacity="0.55" />
          <circle cx="144" cy="108" r="2" fill="#0d9488" opacity="0.45" />

          {/* Long Neck + Head */}
          <g className="brachio-neck">
            <path
              d="M161 103 C166 84, 174 56, 179 44 C181 39, 190 39, 191 45 C189 60, 182 88, 175 109 Z"
              fill="#2dd4bf"
            />
            {/* Head + Crest */}
            <path
              d="M177 44 C178 34, 190 31, 197 37 C204 40, 208 43, 207 47 C206 51, 194 52, 183 51 Z"
              fill="#2dd4bf"
            />
            {/* Signature orange sweatband */}
            <path
              d="M179 39 Q187 36 196 39"
              fill="none"
              stroke="#FF8200"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Eye */}
            <circle cx="193" cy="42" r="2.2" fill="#09090b" />
            <circle cx="193.7" cy="41.3" r="0.7" fill="#ffffff" />
            {/* Happy smile */}
            <path
              d="M196 47 Q201 49 205 46.5"
              fill="none"
              stroke="#0f766e"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Tiny flying sweat drop */}
            <path
              d="M174 37 C171 39, 171 42, 174 42 C176 42, 176 39, 174 37 Z"
              fill="#7dd3fc"
              className="sweat"
            />
          </g>

          {/* Near legs (brighter teal) */}
          <g className="brachio-leg-bb">
            <rect x="128" y="116" width="10" height="22" rx="5" fill="#2dd4bf" />
            <ellipse cx="134" cy="138" rx="6.5" ry="3.2" fill="#14b8a6" />
          </g>
          <g className="brachio-leg-fa">
            <rect x="165" y="112" width="10" height="26" rx="5" fill="#2dd4bf" />
            <ellipse cx="171" cy="138" rx="6.5" ry="3.2" fill="#14b8a6" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default function BrachioEasterEgg({ index = 8 }: { index?: number }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState<Step>(1);

  // Step 1 state
  const [tacoWrong, setTacoWrong] = useState(false);
  const [tacoShake, setTacoShake] = useState(0);

  // Step 2 state ("GO _ _ _ _")
  const [volsChars, setVolsChars] = useState(["", "", "", ""]);
  const [volsWrong, setVolsWrong] = useState(false);
  const [volsSolved, setVolsSolved] = useState(false);
  const [volsShake, setVolsShake] = useState(0);
  const volsRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Step 3 state ("0722")
  const [pinChars, setPinChars] = useState(["", "", "", ""]);
  const [pinWrong, setPinWrong] = useState(false);
  const [pinShake, setPinShake] = useState(0);
  const pinRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Final unlocked HTML view
  const [starOpen, setStarOpen] = useState(false);

  const resetChallenge = () => {
    setStep(1);
    setTacoWrong(false);
    setTacoShake(0);
    setVolsChars(["", "", "", ""]);
    setVolsWrong(false);
    setVolsSolved(false);
    setVolsShake(0);
    setPinChars(["", "", "", ""]);
    setPinWrong(false);
    setPinShake(0);
  };

  const openChallenge = () => {
    resetChallenge();
    setModalOpen(true);
  };

  const closeAll = () => {
    setModalOpen(false);
    setStarOpen(false);
  };

  useEffect(() => {
    if (!modalOpen && !starOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen, starOpen]);

  useEffect(() => {
    if (!modalOpen) return;
    if (step === 2) {
      setTimeout(() => volsRefs.current[0]?.focus(), 80);
    } else if (step === 3) {
      setTimeout(() => pinRefs.current[0]?.focus(), 80);
    }
  }, [modalOpen, step]);

  const handleTacoA = () => {
    setTacoWrong(true);
    setTacoShake((n) => n + 1);
  };

  const handleTacoB = () => {
    setTacoWrong(false);
    setStep(2);
  };

  const submitVols = (chars = volsChars) => {
    const attempt = chars.join("").trim().toUpperCase();
    if (attempt === "VOLS") {
      setVolsWrong(false);
      setVolsSolved(true);
      setTimeout(() => {
        setStep(3);
      }, 420);
      return;
    }
    setVolsWrong(true);
    setVolsShake((n) => n + 1);
  };

  const handleVolsChange = (idx: number, raw: string) => {
    const clean = raw.replace(/[^a-zA-Z]/g, "").toUpperCase();
    if (!clean) {
      const next = [...volsChars];
      next[idx] = "";
      setVolsChars(next);
      return;
    }

    const next = [...volsChars];
    if (clean.length > 1) {
      for (let k = 0; k < clean.length && idx + k < 4; k++) {
        next[idx + k] = clean[k];
      }
      setVolsChars(next);
      const focusIdx = Math.min(3, idx + clean.length);
      volsRefs.current[focusIdx]?.focus();
    } else {
      next[idx] = clean[0];
      setVolsChars(next);
      if (idx < 3) volsRefs.current[idx + 1]?.focus();
    }

    if (next.join("") === "VOLS") {
      submitVols(next);
    }
  };

  const handleVolsKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !volsChars[idx] && idx > 0) {
      const next = [...volsChars];
      next[idx - 1] = "";
      setVolsChars(next);
      volsRefs.current[idx - 1]?.focus();
    } else if (e.key === "Enter") {
      submitVols();
    }
  };

  const submitPin = (chars = pinChars) => {
    const attempt = chars.join("");
    if (attempt === "0722") {
      setPinWrong(false);
      setModalOpen(false);
      setStarOpen(true);
      return;
    }
    setPinWrong(true);
    setPinShake((n) => n + 1);
    setPinChars(["", "", "", ""]);
    setTimeout(() => pinRefs.current[0]?.focus(), 50);
  };

  const handlePinChange = (idx: number, raw: string) => {
    const clean = raw.replace(/\D/g, "");
    if (!clean) {
      const next = [...pinChars];
      next[idx] = "";
      setPinChars(next);
      return;
    }

    const next = [...pinChars];
    if (clean.length > 1) {
      for (let k = 0; k < clean.length && idx + k < 4; k++) {
        next[idx + k] = clean[k];
      }
      setPinChars(next);
      const focusIdx = Math.min(3, idx + clean.length);
      pinRefs.current[focusIdx]?.focus();
    } else {
      next[idx] = clean[0];
      setPinChars(next);
      if (idx < 3) pinRefs.current[idx + 1]?.focus();
    }

    if (next.every((d) => d.length === 1)) {
      if (next.join("") === "0722") {
        setTimeout(() => submitPin(next), 180);
      }
    }
  };

  const handlePinKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !pinChars[idx] && idx > 0) {
      const next = [...pinChars];
      next[idx - 1] = "";
      setPinChars(next);
      pinRefs.current[idx - 1]?.focus();
    } else if (e.key === "Enter") {
      submitPin();
    }
  };

  return (
    <>
      {/* 9th Slot Easter Egg Tile — deliberately playful & distinct from case studies */}
      <motion.button
        type="button"
        onClick={openChallenge}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Open Brachiosaurus treadmill Easter egg"
        className="group relative flex flex-col h-full max-w-[360px] mx-auto w-full rounded-2xl overflow-hidden glass-card text-left cursor-pointer border border-white/10 hover:border-emerald-400/40 transition-colors duration-300"
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <BrachioTreadmillScene />
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/10 text-[9px] font-mono uppercase tracking-widest text-emerald-300/90">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            cardio.exe
          </div>
        </div>

        <div className="flex flex-col flex-grow items-center justify-center p-5 text-center">
          <span className="text-2xl mb-2 transition-transform duration-300 group-hover:scale-110">
            🦕
          </span>
          <p className="text-xs font-mono tracking-[0.25em] uppercase text-white/70 group-hover:text-emerald-300 transition-colors">
            ???
          </p>
          <p className="text-[11px] text-[#86868b] font-light mt-1.5">
            Wait… why is a brachiosaurus on a treadmill?
          </p>
        </div>
      </motion.button>

      {/* Interactive 3-Step Unlock Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeAll();
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#161718] p-6 md:p-8 shadow-2xl text-white"
            >
              <button
                type="button"
                onClick={closeAll}
                aria-label="Close Easter egg"
                className="absolute top-4 right-4 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Step progress bar */}
              <div className="flex items-center gap-2 mb-6">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      s === step
                        ? "w-8 bg-[#FF8200]"
                        : s < step
                          ? "w-4 bg-emerald-400"
                          : "w-4 bg-white/15"
                    }`}
                  />
                ))}
                <span className="ml-2 text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  {step} / 3
                </span>
              </div>

              {/* STEP 1: Taco Question */}
              {step === 1 && (
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
                    Security Check 01
                  </div>
                  <h3 className="text-2xl font-light tracking-tight mb-6">
                    i) Wanna get some Tacos?
                  </h3>

                  <div className="space-y-3">
                    <motion.button
                      key={`taco-a-${tacoShake}`}
                      type="button"
                      onClick={handleTacoA}
                      animate={
                        tacoWrong ? { x: [0, -8, 8, -6, 6, 0] } : undefined
                      }
                      transition={{ duration: 0.35 }}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between ${
                        tacoWrong
                          ? "border-rose-500/50 bg-rose-500/10 text-zinc-300"
                          : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-white"
                      }`}
                    >
                      <span>
                        <span className="font-mono text-zinc-400 mr-2">a)</span>
                        Yes
                      </span>
                      {tacoWrong && (
                        <span className="text-xs font-mono text-rose-300 flex items-center gap-1">
                          Try again! <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                        </span>
                      )}
                    </motion.button>

                    <div className="relative">
                      {tacoWrong && (
                        <motion.div
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: [0, 5, 0] }}
                          transition={{
                            opacity: { duration: 0.2 },
                            x: { duration: 0.8, repeat: Infinity },
                          }}
                          className="flex items-center gap-1.5 text-xs font-mono text-[#FF8200] mb-1.5 pl-1"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                          <span>Click this one — Try again!</span>
                        </motion.div>
                      )}
                      <button
                        type="button"
                        onClick={handleTacoB}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all ${
                          tacoWrong
                            ? "border-[#FF8200] bg-[#FF8200]/15 text-white ring-2 ring-[#FF8200]/40 shadow-[0_0_24px_rgba(255,130,0,0.22)]"
                            : "border-white/10 bg-white/[0.03] hover:bg-white/[0.07] text-white"
                        }`}
                      >
                        <span className="font-mono text-[#FF8200] mr-2">b)</span>
                        Is that even a question? Anytime! Anyday!
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: GO _ _ _ _ ("VOLS") */}
              {step === 2 && (
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#FF8200] mb-2">
                    Security Check 02
                  </div>
                  <h3 className="text-xl font-light tracking-tight mb-5">
                    Fill in the blanks:
                  </h3>

                  <motion.div
                    key={`vols-${volsShake}`}
                    animate={
                      volsShake > 0 && !volsSolved
                        ? { x: [0, -8, 8, -5, 5, 0] }
                        : undefined
                    }
                    transition={{ duration: 0.32 }}
                    className="flex items-center justify-center gap-3 py-4 mb-5 rounded-xl bg-white/[0.03] border border-white/10"
                  >
                    <span className="text-3xl font-bold tracking-widest text-white mr-1">
                      GO
                    </span>
                    <div className="flex items-center gap-2.5">
                      {volsChars.map((ch, i) => (
                        <input
                          key={i}
                          ref={(el) => {
                            volsRefs.current[i] = el;
                          }}
                          type="text"
                          inputMode="text"
                          maxLength={4}
                          value={ch}
                          aria-label={`Letter ${i + 1}`}
                          onChange={(e) => handleVolsChange(i, e.target.value)}
                          onKeyDown={(e) => handleVolsKeyDown(i, e)}
                          className={`w-10 h-12 text-center text-2xl font-mono font-bold uppercase bg-transparent border-b-2 focus:outline-none transition-colors ${
                            volsSolved
                              ? "border-emerald-400 text-emerald-300"
                              : volsWrong
                                ? "border-rose-400 text-white"
                                : "border-white/40 focus:border-[#FF8200] text-white"
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>

                  {/* Hints */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#FF8200]/10 border border-[#FF8200]/25 text-xs text-zinc-200">
                      <span className="font-mono uppercase tracking-wider text-[#FF8200] font-semibold">
                        Hint 1:
                      </span>
                      <OrangeHeartIcon className="w-5 h-5 shrink-0" />
                    </div>

                    {volsWrong && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-[#FF8200]/40 text-xs text-zinc-200"
                      >
                        <div>
                          <span className="font-mono uppercase tracking-wider text-[#FF8200] font-semibold mr-2">
                            Hint 2:
                          </span>
                          <span className="text-zinc-300">Try again!</span>
                        </div>
                        <TennesseePowerT className="w-9 h-9 shrink-0 shadow-sm rounded-lg" />
                      </motion.div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => submitVols()}
                    className="w-full py-3 rounded-xl bg-[#FF8200] hover:bg-[#ff9426] text-black font-semibold text-sm transition-colors"
                  >
                    Check Answer
                  </button>
                </div>
              )}

              {/* STEP 3: 4-Digit PIN ("0722") */}
              {step === 3 && (
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-emerald-400 mb-2">
                    Final Lock
                  </div>
                  <h3 className="text-2xl font-light tracking-tight mb-2">
                    If christ = 1225. What are you?
                  </h3>
                  <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider mb-6">
                    4 digit pin (****)
                  </p>

                  <motion.div
                    key={`pin-${pinShake}`}
                    animate={
                      pinShake > 0 ? { x: [0, -8, 8, -5, 5, 0] } : undefined
                    }
                    transition={{ duration: 0.32 }}
                    className="flex items-center justify-center gap-3 mb-5"
                  >
                    {pinChars.map((digit, i) => (
                      <input
                        key={i}
                        ref={(el) => {
                          pinRefs.current[i] = el;
                        }}
                        type="password"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={4}
                        placeholder="*"
                        value={digit}
                        aria-label={`PIN digit ${i + 1}`}
                        onChange={(e) => handlePinChange(i, e.target.value)}
                        onKeyDown={(e) => handlePinKeyDown(i, e)}
                        className={`w-12 h-14 text-center text-2xl font-mono font-bold rounded-xl bg-white/[0.04] border focus:outline-none transition-colors placeholder:text-zinc-500 ${
                          pinWrong
                            ? "border-rose-500/60 text-white"
                            : "border-white/20 focus:border-emerald-400 text-white"
                        }`}
                      />
                    ))}
                  </motion.div>

                  {pinWrong && (
                    <p className="text-center text-xs font-mono text-rose-300 mb-4">
                      Try again!
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={() => submitPin()}
                    className="w-full py-3 rounded-xl bg-white text-black hover:bg-zinc-200 font-semibold text-sm transition-colors"
                  >
                    Unlock
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unlocked Full-Screen Christmas Star HTML */}
      <AnimatePresence>
        {starOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#050304]"
          >
            <button
              type="button"
              onClick={closeAll}
              aria-label="Return to portfolio"
              className="fixed top-4 right-4 z-[110] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 text-xs text-white/70 hover:text-white backdrop-blur-md transition-all"
            >
              <X className="w-3.5 h-3.5" />
              Close
            </button>
            <iframe
              src="/interactive/secret-star.html"
              title="Brooklyn's Christmas star"
              className="w-full h-full border-0 block"
              allow="autoplay"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
