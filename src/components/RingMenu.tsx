"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { templates } from "@/lib/templates";

type NodeDef = {
  id: string;
  angle: number; // degrees, 0 = right, y-down (CSS cos/sin)
  rot: number; // indicator-arm rotation for this node
  label: string;
  desc: string;
  icon: ReactNode;
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  className: "w-6 h-6",
} as const;

// Angular order matches the sample: TL, TR, BR, BL
const nodes: NodeDef[] = [
  {
    id: "blank",
    angle: 225,
    rot: -45,
    label: "Blank site",
    desc: "Pure canvas with zero clutter",
    icon: (
      <svg {...iconProps}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    ),
  },
  {
    id: "blog",
    angle: 315,
    rot: 45,
    label: "Blog",
    desc: "Editorial layout for essays & notes",
    icon: (
      <svg {...iconProps}>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </svg>
    ),
  },
  {
    id: "portfolio",
    angle: 45,
    rot: 135,
    label: "Portfolio",
    desc: "Structured grid for selected works",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    id: "business",
    angle: 135,
    rot: 225,
    label: "Business",
    desc: "Clean presence for teams & services",
    icon: (
      <svg {...iconProps}>
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
  },
];

const STAGE_CSS = `
.ring-stage {
  --radius: 128px;
  position: relative;
  width: 340px;
  height: 340px;
}
@media (min-width: 640px) {
  .ring-stage {
    --radius: 148px;
    width: 390px;
    height: 390px;
  }
}
.ring-track {
  transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1),
              opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.ring-stage.is-collapsed .ring-track {
  transform: scale(0.32);
  opacity: 0;
}
.indicator-arm {
  position: absolute;
  inset: 0;
  pointer-events: none;
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
              opacity 0.2s ease;
}
.ring-stage.is-collapsed .indicator-arm {
  opacity: 0;
}
@keyframes trackPulse {
  0% { transform: scale(1); opacity: 0.7; }
  100% { transform: scale(1.12); opacity: 0; }
}
.pulse-active {
  animation: trackPulse 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
.orbital-node {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 84px;
  margin-left: -42px;
  margin-top: -42px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transform: translate(
    calc(cos(var(--angle)) * var(--radius)),
    calc(sin(var(--angle)) * var(--radius))
  ) scale(1);
  opacity: 1;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
              opacity 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 10;
}
.ring-stage.is-collapsed .orbital-node {
  transform: translate(0px, 0px) scale(0.25);
  opacity: 0;
  pointer-events: none;
}
.node-btn {
  color: #0A0A0A;
  background-color: #FFFFFF;
  border: 1px solid #D4D4D8;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
  transition: background-color 0.25s ease,
              border-color 0.25s ease,
              color 0.25s ease,
              transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 0.25s ease;
}
.node-btn:hover {
  transform: translateY(-2px) scale(1.04);
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.09);
  background-color: #0A0A0A;
  border-color: #0A0A0A;
  color: #FFFFFF;
}
.node-btn:active {
  transform: scale(0.95);
}
.node-btn.is-active {
  background-color: #0A0A0A;
  border-color: #0A0A0A;
  color: #FFFFFF;
  box-shadow: 0 0 0 4px #FAFAFA, 0 0 0 5.5px #0A0A0A, 0 12px 26px rgba(0, 0, 0, 0.14);
}
.node-label {
  position: absolute;
  top: 100%;
  margin-top: 8px;
  white-space: nowrap;
  font-family: ui-monospace, 'SF Mono', Menlo, monospace;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transition: color 0.25s ease, font-weight 0.25s ease;
}
.center-hub {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 68px;
  height: 68px;
  margin-left: -34px;
  margin-top: -34px;
  z-index: 20;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.12);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
              background-color 0.25s ease,
              box-shadow 0.25s ease;
}
.center-hub:hover {
  transform: scale(1.06);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
}
.center-hub:active {
  transform: scale(0.94);
}
.hub-icon {
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
  transform: rotate(45deg);
}
.ring-stage.is-collapsed .hub-icon {
  transform: rotate(0deg);
}
`;

export default function RingMenu({
  open,
  busy,
  onToggle,
  onSelect,
}: {
  open: boolean;
  busy: boolean;
  onToggle: () => void;
  onSelect: (templateId: string) => void;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [pulseKey, setPulseKey] = useState(0);

  const collapsed = !open;
  const activeNode = active === null ? null : nodes[active];

  useEffect(() => {
    if (open) setPulseKey((k) => k + 1);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onToggle();
      if (e.key === "ArrowRight") {
        setActive((i) => (i === null ? 0 : (i + 1) % nodes.length));
        setPulseKey((k) => k + 1);
      }
      if (e.key === "ArrowLeft") {
        setActive((i) =>
          i === null ? nodes.length - 1 : (i - 1 + nodes.length) % nodes.length
        );
        setPulseKey((k) => k + 1);
      }
      if (e.key === "Enter" && active !== null) onSelect(nodes[active].id);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, active, onToggle, onSelect]);

  function handleNodeClick(i: number) {
    setActive(i);
    setPulseKey((k) => k + 1);
    onSelect(nodes[i].id);
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-40 flex flex-col items-center justify-center">
      <style>{STAGE_CSS}</style>

      <div
        className={`ring-stage pointer-events-auto flex items-center justify-center ${collapsed ? "is-collapsed" : ""}`}
        aria-label="Circular site-type selector"
      >
        {/* outer track */}
        <div
          className="ring-track absolute inset-[42px] rounded-full border bg-white/40 backdrop-blur-[2px] sm:inset-[47px]"
          style={{ borderColor: "#E4E4E7" }}
          aria-hidden="true"
        >
          <div
            className="absolute inset-3 rounded-full border border-dashed"
            style={{ borderColor: "#E4E4E7" }}
          />
          <div
            key={pulseKey}
            className="pulse-active absolute -inset-px rounded-full border opacity-0"
            style={{ borderColor: "#D71921" }}
          />
        </div>

        {/* red indicator arm */}
        <div
          className="indicator-arm"
          aria-hidden="true"
          style={{
            transform: `rotate(${activeNode ? activeNode.rot : 0}deg)`,
            opacity: activeNode ? 1 : 0,
          }}
        >
          <div
            className="absolute left-1/2 top-[37px] h-3 w-3 -ml-1.5 rounded-full border-2 sm:top-[42px]"
            style={{
              backgroundColor: "#D71921",
              borderColor: "#FAFAFA",
            }}
          />
        </div>

        {/* orbiting nodes */}
        {nodes.map((n, i) => {
          const isActive = i === active;
          return (
            <div
              key={n.id}
              className="orbital-node"
              style={{ "--angle": `${n.angle}deg` } as CSSProperties}
            >
              <button
                type="button"
                onClick={() => handleNodeClick(i)}
                onMouseEnter={() => {
                  setActive(i);
                  setPulseKey((k) => k + 1);
                }}
                aria-label={n.label}
                aria-pressed={isActive}
                className={`node-btn w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center focus:outline-none cursor-pointer ${isActive ? "is-active" : ""}`}
              >
                {n.icon}
              </button>
              <span
                className="node-label"
                style={{
                  color: isActive ? "#0A0A0A" : "#71717A",
                  fontWeight: isActive ? 500 : 400,
                }}
              >
                {n.label}
              </span>
            </div>
          );
        })}

        {/* central hub */}
        <button
          type="button"
          onClick={onToggle}
          aria-label={open ? "Collapse menu" : "Expand menu"}
          aria-expanded={open}
          className="center-hub rounded-full bg-[#0A0A0A] text-white flex items-center justify-center focus:outline-none cursor-pointer border border-[#0A0A0A]"
        >
          {busy ? (
            <span className="h-6 w-6 animate-spin rounded-full border-[3px] border-white/30 border-t-white" />
          ) : (
            <svg
              className="hub-icon w-7 h-7"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          )}
        </button>
      </div>

      {/* status readout */}
      <div
        className="pointer-events-none mt-6 flex flex-col items-center gap-1 font-mono"
        aria-live="polite"
      >
        <div className="flex items-center gap-2.5">
          <span
            className="inline-block h-2 w-2 shrink-0 rounded-full"
            style={{
              backgroundColor:
                open && activeNode ? "#D71921" : "#D4D4D8",
            }}
          />
          <span
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: open ? "#0A0A0A" : "#0A0A0A" }}
          >
            {open
              ? activeNode
                ? activeNode.label
                : "No selection"
              : "Not Me Customize"}
          </span>
          {open && activeNode && (
            <>
              <span style={{ color: "#D4D4D8" }}>·</span>
              <span className="hidden text-xs sm:inline" style={{ color: "#71717A" }}>
                {activeNode.desc}
              </span>
            </>
          )}
          {!open && (
            <>
              <span style={{ color: "#D4D4D8" }}>·</span>
              <span className="hidden text-xs sm:inline" style={{ color: "#71717A" }}>
                Create your website
              </span>
            </>
          )}
        </div>
        <span
          className="text-[11px] uppercase tracking-widest"
          style={{ color: "#A1A1AA" }}
        >
          {open
            ? activeNode
              ? "Click to create · Esc to collapse"
              : "Hover a node · Click to create · Esc to collapse"
            : "Tap + to expand"}
        </span>
      </div>
    </div>
  );
}
