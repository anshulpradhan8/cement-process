import React from "react";

/* Shorthand for transform-box + transform-origin on SVG elements */
const spin = (dur = "5s", dir = "normal", delay = "0s") => ({
  transformBox: "fill-box",
  transformOrigin: "center",
  animation: `${dir === "reverse" ? "spinSlowReverse" : "spinSlow"} ${dur} linear ${delay} infinite`,
  willChange: "transform",
});

export default function StageIllustration({ stageId, color }) {
  const props = { color };
  const map = {
    1: <MiningScene {...props} />,
    2: <CrushingScene {...props} />,
    3: <GrindingScene {...props} />,
    4: <KilnScene {...props} />,
    5: <BallMillScene {...props} />,
    6: <PackingScene {...props} />,
  };
  return map[stageId] || null;
}

/* ─────────────────────────────────────────
   STAGE 1 · LIMESTONE MINING
───────────────────────────────────────── */
function MiningScene({ color }) {
  return (
    <svg viewBox="0 0 700 480" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="m-sky" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#1a2a4a" />
          <stop offset="100%" stopColor="#060d1f" />
        </radialGradient>
        <radialGradient id="m-exp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.5" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <filter id="m-glow">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <rect width="700" height="480" fill="url(#m-sky)" />

      {/* Stars — selected ones twinkle */}
      {[...Array(35)].map((_, i) => (
        <circle key={i} cx={(i * 193) % 700} cy={(i * 83) % 160}
          r={0.7 + (i % 3) * 0.4} fill="white"
          opacity={0.15 + (i % 6) * 0.08}
          style={i % 5 === 0 ? {
            animation: `starTwinkle ${1.2 + (i % 4) * 0.5}s ease-in-out ${(i * 0.3) % 2}s infinite`,
          } : undefined}
        />
      ))}

      <circle cx="620" cy="55" r="28" fill="#0a1428" />
      <circle cx="632" cy="48" r="23" fill="#060d1f" />

      <path d="M0 330 Q80 265 180 295 Q300 240 420 278 Q540 230 700 268 L700 480 L0 480Z" fill="#1e1008" />
      <path d="M0 365 Q140 335 280 350 Q430 320 700 345 L700 480 L0 480Z" fill="#160c06" />
      <path d="M0 400 Q200 378 400 388 Q560 370 700 382 L700 480 L0 480Z" fill="#0f0804" />
      <path d="M50 355 Q200 343 360 350 Q500 338 640 348" stroke="#3d2010" strokeWidth="1.5" opacity="0.45" fill="none" />
      <path d="M30 378 Q220 366 400 372 Q560 360 680 370" stroke="#3d2010" strokeWidth="1" opacity="0.35" fill="none" />

      {/* Explosion glow — pulses */}
      <circle cx="420" cy="305" r="70" fill="url(#m-exp)"
        style={{
          transformBox: "fill-box", transformOrigin: "center",
          animation: "explosionRing 1.8s ease-in-out infinite",
        }}
      />

      {/* Explosion burst — pulses */}
      <g transform="translate(420,305)" filter="url(#m-glow)">
        <circle r="16" fill={color} opacity="0.95"
          style={{
            transformBox: "fill-box", transformOrigin: "center",
            animation: "explosionPulse 1.6s ease-in-out infinite",
          }}
        />
        <circle r="28" fill={color} opacity="0.25"
          style={{
            transformBox: "fill-box", transformOrigin: "center",
            animation: "explosionPulse 1.6s ease-in-out 0.2s infinite",
          }}
        />
        {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a, i) => (
          <line key={i}
            x1={Math.cos((a * Math.PI) / 180) * 16}
            y1={Math.sin((a * Math.PI) / 180) * 16}
            x2={Math.cos((a * Math.PI) / 180) * (38 + (i % 3) * 12)}
            y2={Math.sin((a * Math.PI) / 180) * (38 + (i % 3) * 12)}
            stroke={color} strokeWidth="2" opacity="0.75"
            style={{ animation: `starTwinkle ${0.8 + (i % 3) * 0.25}s ease-in-out ${i * 0.15}s infinite` }}
          />
        ))}
      </g>

      {/* Drill Rig */}
      <g transform="translate(155, 168)">
        <polygon points="10,185 30,185 22,2 18,2" fill="#1c2e44" stroke={color} strokeWidth="1.5" />
        {[35, 75, 115, 155].map((y, i) => (
          <line key={i} x1="10" y1={y} x2="30" y2={y} stroke={color} strokeWidth="1.5" opacity="0.7" />
        ))}
        <line x1="20" y1="185" x2="20" y2="235" stroke="#7f8c8d" strokeWidth="4" />
        <polygon points="13,235 27,235 20,253" fill={color}
          style={{
            transformBox: "fill-box", transformOrigin: "center",
            animation: "particleDrift 1.4s ease-in-out infinite",
          }}
        />
        <rect x="-22" y="144" width="38" height="42" rx="4" fill="#1e3a5f" stroke={color} strokeWidth="1" />
        <rect x="-16" y="150" width="14" height="9" rx="1" fill="#48cae4" opacity="0.85"
          style={{ animation: "starTwinkle 1.1s ease-in-out infinite" }}
        />
        <rect x="2" y="150" width="9" height="9" rx="1" fill="#48cae4" opacity="0.55"
          style={{ animation: "starTwinkle 1.4s ease-in-out 0.3s infinite" }}
        />
        <rect x="-34" y="183" width="86" height="14" rx="7" fill="#152232" stroke={color} strokeWidth="1" />
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={-24 + i * 17} cy="190" r="5.5" fill="#0d1a2a" stroke={color} strokeWidth="0.5"
            style={spin("2s", i % 2 === 0 ? "normal" : "reverse", `${i * 0.1}s`)}
          />
        ))}
      </g>

      {/* Dump Truck */}
      <g transform="translate(470, 338)">
        <rect x="0" y="-30" width="95" height="30" rx="3" fill="#c0392b" />
        <rect x="62" y="-50" width="33" height="22" rx="3" fill="#a93226" />
        <rect x="65" y="-46" width="14" height="11" rx="1" fill="#48cae4" opacity="0.75"
          style={{ animation: "starTwinkle 2s ease-in-out infinite" }}
        />
        {[12, 32, 52, 72].map((x, i) => (
          <polygon key={i}
            points={`${x},-28 ${x + 11},-14 ${x - 4},-12`}
            fill="#9b7048" opacity="0.9" />
        ))}
        {[18, 50, 80].map((x) => (
          <g key={x}>
            <circle cx={x} cy="3" r="13" fill="#1a252f" stroke={color} strokeWidth="1"
              style={spin("1.8s", "normal", `${x * 0.01}s`)}
            />
            <circle cx={x} cy="3" r="6" fill="#2c3e50" />
          </g>
        ))}
      </g>

      {/* Conveyor belt — dashes move to simulate motion */}
      <path d="M218 328 L375 290" stroke="#2c3e50" strokeWidth="15" strokeLinecap="round" />
      <path d="M218 328 L375 290" stroke={color} strokeWidth="3"
        strokeLinecap="round" strokeDasharray="12,8" opacity="0.55"
        style={{ animation: "beltMove 0.9s linear infinite" }}
      />
      <circle cx="218" cy="328" r="11" fill="#1a252f" stroke={color} strokeWidth="1.5"
        style={spin("1.8s")}
      />
      <circle cx="375" cy="290" r="11" fill="#1a252f" stroke={color} strokeWidth="1.5"
        style={spin("1.8s")}
      />

      <line x1="28" y1="22" x2="28" y2="78" stroke={color} strokeWidth="2" opacity="0.5" />
      <line x1="28" y1="22" x2="84" y2="22" stroke={color} strokeWidth="2" opacity="0.5" />
      <text x="42" y="46" fontFamily="Inter,sans-serif" fontSize="10"
        fill={color} opacity="0.95" letterSpacing="4" fontWeight="600">QUARRY OPS</text>
      <text x="42" y="63" fontFamily="Inter,sans-serif" fontSize="8.5"
        fill="white" opacity="0.35" letterSpacing="2">NONEL SHOCK TUBE</text>
    </svg>
  );
}

/* ─────────────────────────────────────────
   STAGE 2 · LIMESTONE CRUSHING
───────────────────────────────────────── */
function CrushingScene({ color }) {
  return (
    <svg viewBox="0 0 700 480" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="c-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0808" />
          <stop offset="100%" stopColor="#060202" />
        </linearGradient>
        <filter id="c-glow">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <rect width="700" height="480" fill="url(#c-bg)" />

      {/* Floor grid */}
      {[...Array(9)].map((_, i) => (
        <line key={i} x1={i * 88} y1="420" x2={i * 88} y2="480" stroke="#1e0808" strokeWidth="1" />
      ))}

      {/* Wobbler feeder */}
      <g transform="translate(28, 190)">
        <rect x="0" y="0" width="140" height="75" rx="6" fill="#1a0f0f" stroke="#7f8c8d" strokeWidth="1.5" />
        {[...Array(7)].map((_, i) => (
          <ellipse key={i} cx={12 + i * 19} cy="37" rx="7" ry="32"
            fill="#0d0808" stroke={color} strokeWidth="1" opacity="0.7"
            style={spin(`${1.2 + i * 0.1}s`, i % 2 === 0 ? "normal" : "reverse", `${i * 0.08}s`)}
          />
        ))}
        <text x="70" y="92" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill="#7f8c8d" letterSpacing="2">WOBBLER</text>
      </g>

      {/* Main crusher */}
      <g transform="translate(210, 50)">
        <path d="M12,0 L238,0 L206,270 L44,270 Z" fill="#140a0a" stroke={color} strokeWidth="2" />
        {/* Top teeth */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={14 + i * 31} y="-15" width="23" height="17" rx="3"
            fill={color} opacity={0.88 - i * 0.01} />
        ))}
        {/* Bottom teeth */}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect key={i} x={22 + i * 27} y="270" width="19" height="15" rx="3"
            fill={color} opacity="0.62" />
        ))}

        {/* Impeller — entire group spins */}
        <g style={spin("3.5s")}>
          <circle cx="125" cy="135" r="78" fill="#0d0505" stroke="#2c1a1a" strokeWidth="2" />
          <circle cx="125" cy="135" r="57" fill="#100808" stroke={color} strokeWidth="1" opacity="0.35" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a, i) => (
            <rect key={i} x="119" y="79" width="12" height="32" rx="3"
              fill={color} opacity="0.72"
              transform={`rotate(${a},125,135)`} />
          ))}
          <circle cx="125" cy="135" r="19" fill={color} opacity="0.92" />
          <circle cx="125" cy="135" r="10" fill="#fff" opacity="0.12" />
        </g>

        {/* Falling rocks — drift down */}
        {[42, 85, 148, 192].map((x, i) => (
          <polygon key={i}
            points={`${x},${22 + i * 16} ${x + 13},${35 + i * 16} ${x - 6},${38 + i * 16}`}
            fill="#9b7048" opacity="0.88"
            style={{
              transformBox: "fill-box", transformOrigin: "center",
              animation: `particleDrift ${1.1 + i * 0.25}s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}

        {/* Sparks — flicker */}
        {[72, 124, 168].map((x, i) => (
          <g key={i} filter="url(#c-glow)"
            style={{ animation: `starTwinkle ${0.5 + i * 0.18}s ease-in-out ${i * 0.12}s infinite` }}
          >
            <line x1={x} y1="135" x2={x + 16 - i * 5} y2={112 + i * 9}
              stroke="#f39c12" strokeWidth="1.5" opacity="0.72" />
            <circle cx={x + 16 - i * 5} cy={112 + i * 9} r="2.5" fill="#f39c12" opacity="0.85" />
          </g>
        ))}
      </g>

      {/* Output belt — dashes move */}
      <g transform="translate(438, 285)">
        <rect x="0" y="-12" width="190" height="24" rx="12" fill="#1a0f0f" stroke="#7f8c8d" strokeWidth="1.5" />
        <rect x="8" y="-6" width="174" height="12" rx="6"
          fill="#0d0808" stroke={color} strokeWidth="1"
          strokeDasharray="14,6" opacity="0.55"
          style={{ animation: "beltMove 0.8s linear infinite" }}
        />
        <circle cx="12" cy="0" r="13" fill="#1a0f0f" stroke={color} strokeWidth="1.5"
          style={spin("1.5s")}
        />
        <circle cx="178" cy="0" r="13" fill="#1a0f0f" stroke={color} strokeWidth="1.5"
          style={spin("1.5s")}
        />
        <text x="95" y="28" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill="#7f8c8d" letterSpacing="2">BELT CONVEYOR</text>
      </g>

      {/* Vibrating screen */}
      <g transform="translate(490, 150)">
        <rect x="0" y="0" width="160" height="85" rx="6" fill="#140a0a" stroke="#7f8c8d" strokeWidth="1.5" />
        {[...Array(9)].map((_, i) => (
          <line key={i} x1="10" y1={12 + i * 7} x2="150" y2={12 + i * 7}
            stroke="#2c1a1a" strokeWidth="1"
            style={{ animation: `starTwinkle ${0.9 + i * 0.06}s ease-in-out ${i * 0.05}s infinite` }}
          />
        ))}
        <text x="80" y="102" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill="#7f8c8d" letterSpacing="2">VIBRATING SCREEN</text>
      </g>

      <ellipse cx="370" cy="405" rx="130" ry="22" fill="#9b7048" opacity="0.05" />

      <line x1="28" y1="22" x2="28" y2="78" stroke={color} strokeWidth="2" opacity="0.5" />
      <line x1="28" y1="22" x2="84" y2="22" stroke={color} strokeWidth="2" opacity="0.5" />
      <text x="42" y="46" fontFamily="Inter,sans-serif" fontSize="10"
        fill={color} opacity="0.95" letterSpacing="4" fontWeight="600">CRUSHING UNIT</text>
      <text x="42" y="63" fontFamily="Inter,sans-serif" fontSize="8.5"
        fill="white" opacity="0.35" letterSpacing="2">ROTARY IMPACT CRUSHER</text>
    </svg>
  );
}

/* ─────────────────────────────────────────
   STAGE 3 · LIMESTONE GRINDING
───────────────────────────────────────── */
function GrindingScene({ color }) {
  return (
    <svg viewBox="0 0 700 480" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}>
      <defs>
        <radialGradient id="g-bg" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#0d1f17" />
          <stop offset="100%" stopColor="#040c08" />
        </radialGradient>
        <radialGradient id="g-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="700" height="480" fill="url(#g-bg)" />
      <circle cx="340" cy="240" r="220" fill="url(#g-glow)" />

      <g transform="translate(230, 20)">
        {/* Cylinder body */}
        <rect x="38" y="0" width="164" height="350" rx="14" fill="#0a1a10" stroke={color} strokeWidth="2" />

        {/* Top separator — spins */}
        <g style={spin("4s", "reverse")}>
          <ellipse cx="120" cy="0" rx="102" ry="30" fill="#0f2418" stroke={color} strokeWidth="2" />
          <ellipse cx="120" cy="0" rx="66" ry="18" fill="#0a1a10" stroke={color} strokeWidth="1" opacity="0.8" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a, i) => (
            <line key={i}
              x1={120 + Math.cos((a * Math.PI) / 180) * 16}
              y1={Math.sin((a * Math.PI) / 180) * 16}
              x2={120 + Math.cos((a * Math.PI) / 180) * 62}
              y2={Math.sin((a * Math.PI) / 180) * 62}
              stroke={color} strokeWidth="1.5" opacity="0.45" />
          ))}
        </g>

        {/* Swirling particles — each drifts at a different phase */}
        {[...Array(18)].map((_, i) => {
          const a = i * 20;
          const r = 22 + (i % 5) * 20;
          return (
            <circle key={i}
              cx={120 + Math.cos((a * Math.PI) / 180) * r}
              cy={160 + Math.sin((a * Math.PI) / 180) * r * 0.32}
              r={2 + i % 3} fill={color} opacity={0.12 + (i % 5) * 0.06}
              style={{
                animation: `particleDrift ${1.2 + (i % 5) * 0.3}s ease-in-out ${(i * 0.18) % 2}s infinite`,
              }}
            />
          );
        })}

        {/* Airflow lines — stroke-dashoffset flows upward */}
        {[65, 95, 120, 150, 180].map((x, i) => (
          <path key={i}
            d={`M${x},330 Q${x + (i % 2 ? 22 : -22)},${200} ${x + (i % 2 ? -12 : 12)},70`}
            stroke={color} strokeWidth="0.8" opacity="0.18"
            fill="none" strokeDasharray="4,5"
            style={{ animation: `dashFlow ${1.4 + i * 0.2}s linear ${i * 0.15}s infinite` }}
          />
        ))}

        {/* Grinding table — spins */}
        <g style={spin("6s")}>
          <ellipse cx="120" cy="320" rx="88" ry="24" fill="#0f2418" stroke={color} strokeWidth="2" />
          <ellipse cx="120" cy="320" rx="52" ry="14" fill="#0a1a10" stroke={color} strokeWidth="1" opacity="0.6" />
          {/* Three rollers orbit the table */}
          {[0, 120, 240].map((angle, i) => {
            const cx2 = 120 + Math.cos((angle * Math.PI) / 180) * 60;
            const cy2 = 320 + Math.sin((angle * Math.PI) / 180) * 13;
            return (
              <g key={i}>
                <ellipse cx={cx2} cy={cy2} rx="23" ry="14" fill="#0f2418" stroke={color} strokeWidth="2" />
                <ellipse cx={cx2} cy={cy2} rx="13" ry="8" fill="#0a1a10" stroke={color} strokeWidth="1" opacity="0.7" />
              </g>
            );
          })}
        </g>

        {/* Legs */}
        {[62, 102, 142, 182].map((x) => (
          <rect key={x} x={x} y="350" width="8" height="55" rx="3" fill="#0f2418" stroke={color} strokeWidth="1" />
        ))}

        {/* Drive motor — spins */}
        <g style={spin("2.5s", "reverse")}>
          <ellipse cx="120" cy="372" rx="42" ry="14" fill="#0f2418" stroke={color} strokeWidth="1.5" />
          <rect x="88" y="366" width="64" height="18" rx="4" fill="#0a1a10" stroke={color} strokeWidth="1" />
        </g>
      </g>

      {/* Hot air duct */}
      <g transform="translate(85, 305)">
        <rect x="0" y="-22" width="145" height="32" rx="6" fill="#0f2418" stroke="#e74c3c" strokeWidth="1.5" />
        <text x="72" y="-30" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill="#e74c3c" letterSpacing="2">HOT AIR INLET</text>
        {[22, 52, 82, 112].map((x, i) => (
          <path key={x} d={`M${x},-22 L${x},-36`}
            stroke="#e74c3c" strokeWidth="1.5" opacity="0.6" fill="none"
            style={{ animation: `particleDrift ${0.7 + i * 0.15}s ease-in-out ${i * 0.1}s infinite` }}
          />
        ))}
      </g>

      {/* Fine powder outlet */}
      <g transform="translate(550, 70)">
        <rect x="0" y="-12" width="108" height="66" rx="6" fill="#0f2418" stroke={color} strokeWidth="1.5" />
        {[...Array(9)].map((_, i) => (
          <circle key={i}
            cx={16 + (i % 3) * 34}
            cy={8 + Math.floor(i / 3) * 18}
            r="3.5" fill={color} opacity="0.45"
            style={{ animation: `particleDrift ${0.9 + (i % 3) * 0.25}s ease-in-out ${i * 0.12}s infinite` }}
          />
        ))}
        <text x="54" y="65" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill={color} letterSpacing="1">FINE POWDER</text>
      </g>

      {/* Connecting pipe — flow */}
      <path d="M468 95 Q510 88 550 112" stroke={color} strokeWidth="3"
        fill="none" strokeDasharray="8,5" opacity="0.45"
        style={{ animation: "dashFlow 1s linear infinite" }}
      />

      <line x1="28" y1="22" x2="28" y2="78" stroke={color} strokeWidth="2" opacity="0.5" />
      <line x1="28" y1="22" x2="84" y2="22" stroke={color} strokeWidth="2" opacity="0.5" />
      <text x="42" y="46" fontFamily="Inter,sans-serif" fontSize="10"
        fill={color} opacity="0.95" letterSpacing="4" fontWeight="600">VERTICAL ROLLER MILL</text>
      <text x="42" y="63" fontFamily="Inter,sans-serif" fontSize="8.5"
        fill="white" opacity="0.35" letterSpacing="2">PFEIFFER · GERMANY</text>
    </svg>
  );
}

/* ─────────────────────────────────────────
   STAGE 4 · PRE-HEATING / CLINKERIZATION
───────────────────────────────────────── */
function KilnScene({ color }) {
  return (
    <svg viewBox="0 0 700 480" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="k-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#160a20" />
          <stop offset="100%" stopColor="#06020c" />
        </linearGradient>
        <radialGradient id="k-fire" cx="88%" cy="55%" r="35%">
          <stop offset="0%" stopColor="#ff4500" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#ff6b00" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#160a20" stopOpacity="0" />
        </radialGradient>
        <filter id="k-glow">
          <feGaussianBlur stdDeviation="8" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <rect width="700" height="480" fill="url(#k-bg)" />
      <rect width="700" height="480" fill="url(#k-fire)" />

      {/* Preheater tower */}
      <g transform="translate(18, 18)">
        <text x="68" y="-4" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill={color} letterSpacing="2" opacity="0.8">PREHEATER</text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <g key={i}>
            <rect x="12" y={i * 58} width="112" height="48" rx="6"
              fill="#1a0f2e" stroke={color} strokeWidth="1.5" opacity="0.92" />
            <ellipse cx="68" cy={i * 58 + 24} rx="36" ry="14"
              fill="#240f3a" stroke={color} strokeWidth="1" opacity="0.7"
              style={spin(`${3 + i * 0.4}s`, i % 2 === 0 ? "normal" : "reverse", `${i * 0.2}s`)}
            />
            <text x="68" y={i * 58 + 28} textAnchor="middle"
              fontFamily="Inter,sans-serif" fontSize="9" fill={color} opacity="0.9">
              STAGE {6 - i}
            </text>
          </g>
        ))}
        {/* Material flow between stages — dashes flow down */}
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i}
            d={`M${i % 2 === 0 ? 112 : 12},${i * 58 + 48} Q${i % 2 === 0 ? 135 : -12},${i * 58 + 62} ${i % 2 === 0 ? 12 : 112},${(i + 1) * 58}`}
            stroke={color} strokeWidth="1.8" fill="none" opacity="0.38"
            strokeDasharray="5,4"
            style={{ animation: `dashFlow ${0.9 + i * 0.1}s linear ${i * 0.1}s infinite` }}
          />
        ))}
      </g>

      {/* Rotary kiln */}
      <g transform="translate(158, 230)">
        <ellipse cx="242" cy="72" rx="252" ry="22" fill="#000" opacity="0.25" />
        {/* Kiln drum — slow rotation indicated by stripe movement */}
        <g style={spin("12s")}>
          <rect x="0" y="-44" width="498" height="88" rx="44" fill="#160a20" stroke={color} strokeWidth="2.5" />
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={420 - i * 85} cy="0" rx={32 + i * 10} ry="40"
              fill="none" stroke="#ff6b00" strokeWidth="1" opacity={0.05 + i * 0.03} />
          ))}
        </g>
        {/* Riding rings — static */}
        {[82, 238, 390].map((x) => (
          <ellipse key={x} cx={x} cy="0" rx="9" ry="46" fill="#1f1030" stroke={color} strokeWidth="2.5" />
        ))}
        {/* Support rollers */}
        {[82, 238, 390].map((x) => (
          <g key={x}>
            <ellipse cx={x - 20} cy="58" rx="15" ry="9" fill="#1f1030" stroke={color} strokeWidth="1.5"
              style={spin("2s")} />
            <ellipse cx={x + 20} cy="58" rx="15" ry="9" fill="#1f1030" stroke={color} strokeWidth="1.5"
              style={spin("2s", "reverse")} />
          </g>
        ))}
        {/* Drive gear — spins */}
        <g transform="translate(238,0)" style={spin("5s", "normal")}>
          {[...Array(24)].map((_, i) => (
            <rect key={i} x="-5" y="-54" width="10" height="13" rx="2"
              fill={color} opacity="0.6"
              transform={`rotate(${i * 15})`} />
          ))}
          <circle r="26" fill="#160a20" />
          <circle r="15" fill="#1f1030" stroke={color} strokeWidth="1" />
        </g>
        {/* Flame — pulses */}
        <g transform="translate(476, 0)" filter="url(#k-glow)">
          <ellipse cx="12" cy="0" rx="34" ry="82" fill="#ff4500" opacity="0.88"
            style={{
              transformBox: "fill-box", transformOrigin: "center bottom",
              animation: "flamePulse 0.9s ease-in-out infinite",
            }}
          />
          <ellipse cx="12" cy="0" rx="22" ry="58" fill="#ff6b00" opacity="0.72"
            style={{
              transformBox: "fill-box", transformOrigin: "center bottom",
              animation: "flamePulse 0.75s ease-in-out 0.15s infinite",
            }}
          />
          <ellipse cx="12" cy="0" rx="12" ry="36" fill="#ffcc00" opacity="0.8"
            style={{
              transformBox: "fill-box", transformOrigin: "center bottom",
              animation: "flamePulse 0.6s ease-in-out 0.08s infinite",
            }}
          />
        </g>
        {/* Temp badge — glows */}
        <g transform="translate(358, -82)"
          style={{ animation: "glowBadge 1.4s ease-in-out infinite" }}
        >
          <rect x="0" y="0" width="118" height="40" rx="8" fill="#0d0820" stroke="#ff4500" strokeWidth="1.5" />
          <text x="59" y="26" textAnchor="middle" fontFamily="Inter,sans-serif"
            fontSize="19" fontWeight="800" fill="#ff4500" filter="url(#k-glow)">1450°C</text>
        </g>
      </g>

      {/* Clinker output — particles drift */}
      <g transform="translate(568, 275)">
        <rect x="0" y="-32" width="105" height="85" rx="6" fill="#160a20" stroke={color} strokeWidth="1.5" />
        {[12, 35, 60, 82].map((y, i) => (
          <g key={i}>
            <circle cx="26" cy={y - 24} r="7" fill={color} opacity="0.72"
              style={{ animation: `particleDrift ${0.9 + i * 0.2}s ease-in-out ${i * 0.15}s infinite` }} />
            <circle cx="52" cy={y - 24} r="5.5" fill={color} opacity="0.52"
              style={{ animation: `particleDrift ${1.1 + i * 0.15}s ease-in-out ${i * 0.1}s infinite` }} />
            <circle cx="78" cy={y - 24} r="4.5" fill={color} opacity="0.62"
              style={{ animation: `particleDrift ${0.85 + i * 0.25}s ease-in-out ${i * 0.2}s infinite` }} />
          </g>
        ))}
        <text x="52" y="64" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill={color} letterSpacing="1">CLINKER OUT</text>
      </g>

      <line x1="168" y1="22" x2="168" y2="78" stroke={color} strokeWidth="2" opacity="0.5" />
      <line x1="168" y1="22" x2="224" y2="22" stroke={color} strokeWidth="2" opacity="0.5" />
      <text x="182" y="46" fontFamily="Inter,sans-serif" fontSize="10"
        fill={color} opacity="0.95" letterSpacing="4" fontWeight="600">ROTARY KILN</text>
      <text x="182" y="63" fontFamily="Inter,sans-serif" fontSize="8.5"
        fill="white" opacity="0.35" letterSpacing="2">POLYSIUS THYSSENKRUPP · 75M</text>
    </svg>
  );
}

/* ─────────────────────────────────────────
   STAGE 5 · CEMENT GRINDING (BALL MILL)
───────────────────────────────────────── */
function BallMillScene({ color }) {
  return (
    <svg viewBox="0 0 700 480" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="b-bg" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#060c1e" />
          <stop offset="100%" stopColor="#0d1428" />
        </linearGradient>
        <radialGradient id="b-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={color} stopOpacity="0.14" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="700" height="480" fill="url(#b-bg)" />
      <rect width="700" height="480" fill="url(#b-glow)" />

      {/* Roller Press */}
      <g transform="translate(28, 90)">
        <text x="95" y="-12" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill="#7f8c8d" letterSpacing="2">ROLLER PRESS</text>
        {/* Top roller — spins */}
        <g style={spin("3s", "reverse")}>
          <rect x="18" y="18" width="154" height="64" rx="32" fill="#0d1a2e" stroke={color} strokeWidth="2" />
          <rect x="36" y="28" width="118" height="44" rx="22" fill="#172233" stroke={color} strokeWidth="1" opacity="0.6" />
        </g>
        {/* Bottom roller — spins opposite */}
        <g style={spin("3s", "normal")}>
          <rect x="18" y="122" width="154" height="64" rx="32" fill="#0d1a2e" stroke={color} strokeWidth="2" />
          <rect x="36" y="132" width="118" height="44" rx="22" fill="#172233" stroke={color} strokeWidth="1" opacity="0.6" />
        </g>
        {/* Material in gap — pulses */}
        <rect x="28" y="84" width="134" height="38" fill={color} opacity="0.07"
          style={{ animation: "starTwinkle 0.8s ease-in-out infinite" }}
        />
        {[38, 68, 98, 128, 158].map((x, i) => (
          <circle key={i} cx={x} cy="103" r="3" fill={color} opacity="0.5"
            style={{ animation: `particleDrift ${0.6 + i * 0.12}s ease-in-out ${i * 0.1}s infinite` }}
          />
        ))}
        {/* Feed arrow — flows in */}
        <line x1="95" y1="0" x2="95" y2="18" stroke={color} strokeWidth="2" opacity="0.6" />
        <polygon points="89,18 101,18 95,26" fill={color} opacity="0.7"
          style={{ animation: "particleDrift 1s ease-in-out infinite" }}
        />
        {/* Drive shaft */}
        <rect x="170" y="46" width="14" height="90" rx="4" fill="#172233" stroke={color} strokeWidth="1" />
      </g>

      {/* Arrow — dashes flow right */}
      <path d="M218 225 Q260 215 298 222" stroke={color} strokeWidth="2"
        strokeDasharray="6,4" fill="none" opacity="0.5"
        style={{ animation: "dashFlow 0.8s linear infinite" }}
      />
      <polygon points="294,216 306,222 294,228" fill={color} opacity="0.6" />

      {/* Ball Mill cylinder */}
      <g transform="translate(298, 120)">
        <text x="185" y="-12" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill="#7f8c8d" letterSpacing="2">BALL MILL</text>
        <ellipse cx="0" cy="110" rx="32" ry="110" fill="#0d1a2e" stroke={color} strokeWidth="2" />

        {/* Cylinder — slow rotation */}
        <g style={spin("8s")}>
          <rect x="-28" y="0" width="420" height="220" fill="#0d1a2e" stroke={color} strokeWidth="2" />
          <ellipse cx="392" cy="110" rx="32" ry="110" fill="#0d1220" stroke={color} strokeWidth="2" />
          {/* Balls — float with staggered phases */}
          {[...Array(32)].map((_, i) => {
            const col = i % 8;
            const row = Math.floor(i / 8);
            return (
              <circle key={i}
                cx={28 + col * 46}
                cy={30 + row * 52}
                r={12 + (i % 3) * 3}
                fill="#172233"
                stroke={color}
                strokeWidth="1"
                opacity={0.5 + (i % 4) * 0.1}
                style={{
                  transformBox: "fill-box", transformOrigin: "center",
                  animation: `ballFloat ${1.0 + (i % 5) * 0.22}s ease-in-out ${(i * 0.13) % 2}s infinite`,
                }}
              />
            );
          })}
          {[60, 140, 220, 300].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="220"
              stroke={color} strokeWidth="0.8" opacity="0.18" />
          ))}
          <ellipse cx="196" cy="110" rx="8" ry="112" fill="#172233" stroke={color} strokeWidth="2" />
        </g>

        {/* Gypsum hopper */}
        <g transform="translate(60, -50)">
          <rect x="-20" y="0" width="40" height="50" rx="4" fill="#172233" stroke={color} strokeWidth="1.5" />
          <text x="0" y="-8" textAnchor="middle" fontFamily="Inter,sans-serif"
            fontSize="8" fill={color} opacity="0.7">GYPSUM</text>
          <line x1="0" y1="50" x2="0" y2="65" stroke={color} strokeWidth="2" opacity="0.5"
            style={{ animation: "particleDrift 1.2s ease-in-out infinite" }}
          />
        </g>
        <rect x="392" y="90" width="55" height="40" rx="6" fill="#172233" stroke={color} strokeWidth="1.5" />
        <text x="420" y="148" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="8" fill={color} opacity="0.7">OUTPUT</text>
      </g>

      {/* Multiclone separator */}
      <g transform="translate(580, 145)">
        <text x="55" y="-10" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill="#7f8c8d" letterSpacing="1">MULTICLONE</text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i * 36}, 0)`}>
            <rect x="0" y="0" width="28" height="80" rx="14" fill="#0d1a2e" stroke={color} strokeWidth="1.5" />
            <path d="M5,80 L14,120 L23,80" fill="#0d1a2e" stroke={color} strokeWidth="1.5" />
            <circle cx="14" cy="20" r="6" fill="#172233" stroke={color} strokeWidth="1"
              style={spin(`${2 + i * 0.3}s`)}
            />
          </g>
        ))}
      </g>

      {/* 155T badge — glows */}
      <g transform="translate(330, 380)"
        style={{ animation: "glowBadge 2s ease-in-out infinite" }}
      >
        <rect x="0" y="0" width="135" height="38" rx="8" fill="#0d1220" stroke={color} strokeWidth="1.5" />
        <text x="67" y="15" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="8" fill={color} opacity="0.6" letterSpacing="2">STEEL BALLS</text>
        <text x="67" y="32" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="16" fontWeight="800" fill={color}>155 TONNES</text>
      </g>

      <line x1="28" y1="22" x2="28" y2="78" stroke={color} strokeWidth="2" opacity="0.5" />
      <line x1="28" y1="22" x2="84" y2="22" stroke={color} strokeWidth="2" opacity="0.5" />
      <text x="42" y="46" fontFamily="Inter,sans-serif" fontSize="10"
        fill={color} opacity="0.95" letterSpacing="4" fontWeight="600">BALL MILL GRINDING</text>
      <text x="42" y="63" fontFamily="Inter,sans-serif" fontSize="8.5"
        fill="white" opacity="0.35" letterSpacing="2">COMBI-CIRCUIT · 2 MILLS</text>
    </svg>
  );
}

/* ─────────────────────────────────────────
   STAGE 6 · CEMENT PACKING
───────────────────────────────────────── */
function PackingScene({ color }) {
  return (
    <svg viewBox="0 0 700 480" fill="none" xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}>
      <defs>
        <linearGradient id="p-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a130a" />
          <stop offset="100%" stopColor="#080504" />
        </linearGradient>
        <radialGradient id="p-glow" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor={color} stopOpacity="0.12" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="700" height="480" fill="url(#p-bg)" />
      <rect width="700" height="480" fill="url(#p-glow)" />

      {/* Four storage silos */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${30 + i * 88}, 20)`}>
          <rect x="0" y="30" width="65" height="200" rx="6" fill="#1a1005" stroke={color} strokeWidth="1.5" />
          <ellipse cx="32" cy="30" rx="32" ry="14" fill="#241808" stroke={color} strokeWidth="1.5"
            style={spin(`${4 + i * 0.5}s`, i % 2 === 0 ? "normal" : "reverse", `${i * 0.3}s`)}
          />
          {/* Fill level — pulses to suggest material flowing */}
          <rect x="6" y={30 + 20 + i * 18} width="53" height={180 - i * 18} rx="3"
            fill={color} opacity="0.08"
            style={{ animation: `siloFill ${2 + i * 0.4}s ease-in-out ${i * 0.3}s infinite` }}
          />
          <line x1="6" y1={30 + 20 + i * 18} x2="59" y2={30 + 20 + i * 18}
            stroke={color} strokeWidth="1" opacity="0.4" />
          <rect x="24" y="230" width="16" height="35" rx="3" fill="#1a1005" stroke={color} strokeWidth="1" />
          <text x="32" y="276" textAnchor="middle" fontFamily="Inter,sans-serif"
            fontSize="8" fill={color} opacity="0.6">{`SILO ${i + 1}`}</text>
        </g>
      ))}

      {/* Collection pipe — dashes flow right */}
      <path d="M62 290 Q180 310 340 305 Q380 304 380 320"
        stroke={color} strokeWidth="3" fill="none" opacity="0.4"
        strokeDasharray="8,5"
        style={{ animation: "dashFlow 1.2s linear infinite" }}
      />

      {/* Roto packer */}
      <g transform="translate(295, 320)">
        {/* Outer rings — static */}
        <circle cx="80" cy="60" r="55" fill="#1a1005" stroke={color} strokeWidth="2" />
        <circle cx="80" cy="60" r="35" fill="#241808" stroke={color} strokeWidth="1.5" />
        {/* Nozzle arm — spins */}
        <g style={{
          transformBox: "fill-box", transformOrigin: "center",
          animation: "spinSlow 7s linear infinite",
          willChange: "transform",
        }}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
            const x = 80 + Math.cos((a * Math.PI) / 180) * 44;
            const y = 60 + Math.sin((a * Math.PI) / 180) * 44;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="9" fill="#241808" stroke={color} strokeWidth="1.5" />
                <circle cx={x} cy={y} r="4" fill={color} opacity={0.4 + (i % 3) * 0.2} />
              </g>
            );
          })}
        </g>
        {/* Center hub — counter-spins */}
        <circle cx="80" cy="60" r="18" fill="#1a1005" stroke={color} strokeWidth="1"
          style={spin("3.5s", "reverse")}
        />
        <text x="80" y="64" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="8" fontWeight="700" fill={color} opacity="0.8">ROTO</text>
        <text x="80" y="136" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="8" fill="#7f8c8d" letterSpacing="1">8× PACKERS</text>
      </g>

      {/* Cement bags — staggered float */}
      <g transform="translate(490, 330)">
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${i * 34}, ${i % 2 === 0 ? 0 : 8})`}
            style={{
              transformBox: "fill-box", transformOrigin: "center",
              animation: `ballFloat ${1.2 + i * 0.18}s ease-in-out ${i * 0.22}s infinite`,
            }}
          >
            <rect x="0" y="0" width="28" height="38" rx="3" fill="#241808" stroke={color} strokeWidth="1.5" />
            <line x1="4" y1="10" x2="24" y2="10" stroke={color} strokeWidth="0.8" opacity="0.4" />
            <line x1="4" y1="18" x2="24" y2="18" stroke={color} strokeWidth="0.8" opacity="0.4" />
            <text x="14" y="32" textAnchor="middle" fontFamily="Inter,sans-serif"
              fontSize="5.5" fill={color} opacity="0.5">50 KG</text>
          </g>
        ))}
        <text x="85" y="68" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="9" fill="#7f8c8d" letterSpacing="1">CEMENT BAGS</text>
      </g>

      {/* Dispatch truck */}
      <g transform="translate(490, 408)">
        <rect x="0" y="-18" width="140" height="18" rx="2" fill="#c0392b" />
        <rect x="95" y="-34" width="45" height="17" rx="2" fill="#a93226" />
        <rect x="98" y="-30" width="16" height="10" rx="1" fill="#48cae4" opacity="0.7"
          style={{ animation: "starTwinkle 1.8s ease-in-out infinite" }}
        />
        {[15, 45, 80, 115].map((x) => (
          <g key={x}>
            <circle cx={x} cy="3" r="10" fill="#1a252f" stroke={color} strokeWidth="1"
              style={spin("2s")}
            />
            <circle cx={x} cy="3" r="5" fill="#2c3e50" />
          </g>
        ))}
        <text x="70" y="22" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="8" fill="#7f8c8d" letterSpacing="1">DISPATCH TRUCK</text>
      </g>

      {/* POLAB badge — glows */}
      <g transform="translate(28, 355)"
        style={{ animation: "glowBadge 2.2s ease-in-out infinite" }}
      >
        <rect x="0" y="0" width="210" height="72" rx="10" fill="#0d0a05" stroke={color} strokeWidth="1.5" />
        <text x="105" y="20" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="8" fill={color} opacity="0.6" letterSpacing="3">QUALITY CONTROL</text>
        <text x="105" y="44" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="20" fontWeight="800" fill={color}>POLAB™</text>
        <text x="105" y="62" textAnchor="middle" fontFamily="Inter,sans-serif"
          fontSize="7.5" fill="white" opacity="0.3">ADVANCE MODULE TECHNOLOGY</text>
      </g>

      <line x1="28" y1="22" x2="28" y2="78" stroke={color} strokeWidth="2" opacity="0.5" />
      <line x1="28" y1="22" x2="84" y2="22" stroke={color} strokeWidth="2" opacity="0.5" />
      <text x="42" y="46" fontFamily="Inter,sans-serif" fontSize="10"
        fill={color} opacity="0.95" letterSpacing="4" fontWeight="600">CEMENT PACKING</text>
      <text x="42" y="63" fontFamily="Inter,sans-serif" fontSize="8.5"
        fill="white" opacity="0.35" letterSpacing="2">4 SILOS · 8 ROTO PACKERS</text>
    </svg>
  );
}
