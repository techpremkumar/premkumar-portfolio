import type { Project } from "@/data/projects";

interface ProjectArtProps {
  project: Project;
  compact?: boolean;
}

const accentMap = {
  cyan: { line: "#38bdf8", soft: "#7dd3fc", glow: "rgba(56,189,248,0.35)" },
  violet: { line: "#a78bfa", soft: "#c4b5fd", glow: "rgba(139,92,246,0.35)" },
  blue: { line: "#60a5fa", soft: "#93c5fd", glow: "rgba(96,165,250,0.35)" },
};

interface ArtColors {
  line: string;
  soft: string;
  glow: string;
}

const InfosysArt = ({ colors }: { colors: ArtColors }) => (
  <svg viewBox="0 0 480 300" className="h-full w-full" role="img" aria-label="RAG pipeline illustration">
    <defs>
      <linearGradient id="infosys-line" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={colors.line} stopOpacity="0.15" />
        <stop offset="0.5" stopColor={colors.line} stopOpacity="0.9" />
        <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.5" />
      </linearGradient>
    </defs>

    <path
      d="M118 150 H 178 M 246 150 H 300 M 372 150 H 420"
      stroke="url(#infosys-line)"
      strokeWidth="1.5"
      strokeDasharray="5 6"
      className="motion-safe:animate-dash"
    />

    {/* PDF */}
    <g>
      <rect x="46" y="82" width="76" height="112" rx="8" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.16)" />
      <rect x="58" y="96" width="30" height="6" rx="3" fill={colors.line} opacity="0.75" />
      {[112, 124, 136, 148].map((y) => (
        <rect key={y} x="58" y={y} width="50" height="3" rx="1.5" fill="rgba(255,255,255,0.16)" />
      ))}
      <text x="84" y="180" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">PDF</text>
    </g>

    {/* Chunks */}
    <g>
      {[0, 1, 2].map((row) => (
        <rect
          key={row}
          x="186"
          y={112 + row * 26}
          width="52"
          height="16"
          rx="4"
          fill="rgba(56,189,248,0.08)"
          stroke="rgba(56,189,248,0.35)"
        />
      ))}
      <text x="212" y="196" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">CHUNKS</text>
    </g>

    {/* Vectors */}
    <g>
      {Array.from({ length: 16 }).map((_, index) => {
        const col = index % 4;
        const row = Math.floor(index / 4);
        return (
          <circle
            key={index}
            cx={306 + col * 16}
            cy={112 + row * 16}
            r={index % 5 === 0 ? 3 : 1.8}
            fill={index % 5 === 0 ? colors.line : "rgba(255,255,255,0.28)"}
          />
        );
      })}
      <text x="330" y="196" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">VECTORS</text>
    </g>

    {/* Answer */}
    <g>
      <rect x="416" y="116" width="34" height="44" rx="10" fill="rgba(139,92,246,0.12)" stroke="rgba(139,92,246,0.4)" />
      <path d="M424 132 h18 M424 140 h14 M424 148 h10" stroke="rgba(196,181,253,0.65)" strokeWidth="2" strokeLinecap="round" />
      <text x="433" y="184" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">ANSWER</text>
    </g>

    <circle cx="420" cy="138" r="34" fill={colors.glow} opacity="0.14" />
  </svg>
);

const PayFlowArt = ({ colors }: { colors: ArtColors }) => (
  <svg viewBox="0 0 480 300" className="h-full w-full" role="img" aria-label="Payment engine illustration">
    <defs>
      <linearGradient id="pay-card" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="rgba(139,92,246,0.22)" />
        <stop offset="1" stopColor="rgba(56,189,248,0.06)" />
      </linearGradient>
    </defs>

    <path
      d="M74 150 H 130 M 300 150 H 352 M 424 118 V 92 H 300"
      stroke="rgba(196,181,253,0.35)"
      strokeWidth="1.5"
      strokeDasharray="5 6"
      className="motion-safe:animate-dash"
    />

    {/* Client */}
    <g>
      <rect x="30" y="126" width="44" height="48" rx="10" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.14)" />
      <circle cx="52" cy="143" r="5" fill="rgba(255,255,255,0.25)" />
      <rect x="40" y="154" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.18)" />
      <rect x="40" y="161" width="16" height="3" rx="1.5" fill="rgba(255,255,255,0.12)" />
      <text x="52" y="196" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">CLIENT</text>
    </g>

    {/* Shield */}
    <g>
      <path d="M158 120 L182 128 V150 C182 166 170 176 158 182 C146 176 134 166 134 150 V128 Z" fill="rgba(52,211,153,0.07)" stroke="rgba(52,211,153,0.35)" />
      <path d="M150 149 L156 155 L168 142" stroke="rgba(52,211,153,0.8)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="158" y="204" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">SECURITY</text>
    </g>

    {/* Payment card */}
    <g>
      <rect x="206" y="96" width="94" height="108" rx="12" fill="url(#pay-card)" stroke="rgba(167,139,250,0.45)" />
      <rect x="220" y="112" width="18" height="13" rx="3" fill="rgba(251,191,36,0.45)" />
      <text x="220" y="150" className="fill-white/70 font-mono" fontSize="10" letterSpacing="3">PAYFLOW</text>
      <text x="220" y="176" className="fill-white/35 font-mono" fontSize="8" letterSpacing="2">IDEMPOTENT</text>
      <circle cx="286" cy="188" r="4" fill={colors.line} />
    </g>

    {/* Ledger */}
    <g>
      <rect x="352" y="98" width="72" height="104" rx="8" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.13)" />
      <line x1="388" y1="112" x2="388" y2="188" stroke="rgba(255,255,255,0.1)" />
      {[118, 132, 146, 160, 174].map((y) => (
        <g key={y}>
          <rect x="360" y={y} width="20" height="3" rx="1.5" fill={colors.line} opacity="0.5" />
          <rect x="396" y={y} width="18" height="3" rx="1.5" fill="rgba(255,255,255,0.16)" />
        </g>
      ))}
      <text x="388" y="218" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">LEDGER</text>
    </g>

    {/* Outbox node */}
    <g>
      <rect x="250" y="238" width="94" height="30" rx="8" fill="rgba(56,189,248,0.05)" stroke="rgba(56,189,248,0.25)" strokeDasharray="4 4" />
      <text x="297" y="258" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">OUTBOX · EVENTS</text>
    </g>
  </svg>
);

const CloudPilotArt = ({ colors }: { colors: ArtColors }) => (
  <svg viewBox="0 0 480 300" className="h-full w-full" role="img" aria-label="AI cloud operations illustration">
    <defs>
      <linearGradient id="cloud-line" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#60a5fa" stopOpacity="0.15" />
        <stop offset="0.6" stopColor="#60a5fa" stopOpacity="0.8" />
        <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.4" />
      </linearGradient>
    </defs>

    <circle cx="238" cy="150" r="92" fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 7" />
    <circle cx="238" cy="150" r="58" fill="none" stroke="rgba(255,255,255,0.05)" />

    <path
      d="M108 150 H 150 M 238 88 V 66 M 326 150 H 368 M 238 212 V 238"
      stroke="url(#cloud-line)"
      strokeWidth="1.5"
      strokeDasharray="5 6"
      className="motion-safe:animate-dash"
    />

    {/* Cloud */}
    <g>
      <path
        d="M176 168 C160 168 150 156 150 143 C150 129 161 118 175 118 C180 101 195 90 213 90 C231 90 246 102 250 119 C266 117 280 128 280 144 C280 158 269 168 254 168 Z"
        fill="rgba(96,165,250,0.1)"
        stroke="rgba(96,165,250,0.45)"
      />
      <circle cx="213" cy="132" r="6" fill={colors.line} opacity="0.85" />
      <circle cx="238" cy="148" r="4" fill={colors.soft} opacity="0.6" />
      <circle cx="192" cy="150" r="4" fill={colors.soft} opacity="0.6" />
      <text x="215" y="196" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">AI AGENT</text>
    </g>

    {/* MCP server */}
    <g>
      <rect x="314" y="118" width="64" height="64" rx="10" fill="rgba(139,92,246,0.07)" stroke="rgba(139,92,246,0.35)" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <circle cx="330" cy={134 + row * 16} r="3" fill="rgba(196,181,253,0.7)" />
          <rect x="340" y={132 + row * 16} width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.2)" />
        </g>
      ))}
      <text x="346" y="200" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">MCP SERVER</text>
    </g>

    {/* Tool pins */}
    <g>
      <rect x="40" y="120" width="66" height="60" rx="10" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" />
      <rect x="52" y="134" width="42" height="3" rx="1.5" fill="rgba(255,255,255,0.22)" />
      <rect x="52" y="144" width="30" height="3" rx="1.5" fill="rgba(255,255,255,0.14)" />
      <rect x="52" y="160" width="26" height="8" rx="4" fill="rgba(52,211,153,0.15)" />
      <text x="73" y="200" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">TOOLS</text>
    </g>

    {/* Bottom nodes */}
    <g>
      <rect x="196" y="238" width="40" height="24" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" />
      <rect x="244" y="238" width="40" height="24" rx="6" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" />
      <text x="264" y="282" textAnchor="middle" className="fill-white/40 font-mono" fontSize="9" letterSpacing="2">CLOUD APIS</text>
    </g>
  </svg>
);

export const ProjectArt = ({ project, compact = false }: ProjectArtProps) => {
  const colors = accentMap[project.accent];
  const isVerified = project.status === "verified";

  return (
    <div className="relative h-full min-h-[240px] w-full overflow-hidden bg-[radial-gradient(ellipse_at_30%_20%,rgba(56,189,248,0.07),transparent_60%),radial-gradient(ellipse_at_80%_90%,rgba(139,92,246,0.07),transparent_55%)]">
      <div className="absolute inset-0 grid-lines opacity-40" aria-hidden="true" />
      <div
        className="absolute -right-10 -top-10 h-48 w-48 rounded-full blur-[70px]"
        style={{ backgroundColor: colors.glow, opacity: 0.25 }}
        aria-hidden="true"
      />
      <span
        className="absolute right-4 top-3 font-display text-[64px] font-bold leading-none text-white/[0.035]"
        aria-hidden="true"
      >
        {project.index}
      </span>

      <div className={`relative h-full w-full ${compact ? "p-2" : "p-5 sm:p-7"}`}>
        {project.slug === "infosys-springboard" ? <InfosysArt colors={colors} /> : null}
        {project.slug === "payflow" ? <PayFlowArt colors={colors} /> : null}
        {project.slug === "cloudpilot" ? <CloudPilotArt colors={colors} /> : null}
      </div>

      <div className="absolute bottom-4 left-4 flex items-center gap-2">
        <span
          className={`h-1.5 w-1.5 rounded-full ${isVerified ? "bg-success" : "bg-warning"}`}
          aria-hidden="true"
        />
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
          {isVerified ? "Verified pipeline" : "Design intent"}
        </span>
      </div>
    </div>
  );
};
