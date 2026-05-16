"use client";

import { Component, type ReactNode } from "react";
import { CornerBrackets } from "@/components/ui/GlassPanel";

/**
 * Статичная техническая иллюстрация — показывается, когда WebGL недоступен
 * или 3D-сцена не загрузилась. Выглядит как намеренная CAD-схема.
 */
export function SceneFallback() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute inset-0 blueprint" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,color-mix(in_srgb,var(--color-cyan)_12%,transparent),transparent_60%)]" />
      <CornerBrackets className="border-cyan/45" size="h-5 w-5" />

      <svg
        viewBox="0 0 640 520"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Схема инженерной сборки: коллектор, трубы PEX-a, фитинги и краны"
      >
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* коллектор */}
          <rect
            x="170"
            y="150"
            width="300"
            height="40"
            rx="20"
            stroke="#c4cdd4"
            strokeWidth="2.4"
          />
          <path
            d="M210 150v-26M270 150v-26M330 150v-26M390 150v-26"
            stroke="#5a6b78"
            strokeWidth="1.6"
          />
          {/* подача в коллектор */}
          <path
            d="M120 70C150 96 168 120 200 150"
            stroke="#e3e9ee"
            strokeWidth="6"
          />
          <path
            d="M120 70C150 96 168 120 200 150"
            stroke="#22d3ee"
            strokeWidth="2"
            className="anim-flow"
          />
          {/* трубы вниз */}
          <path
            d="M210 190C206 250 188 300 150 360"
            stroke="#e3e9ee"
            strokeWidth="6"
          />
          <path
            d="M210 190C206 250 188 300 150 360"
            stroke="#22d3ee"
            strokeWidth="2"
            className="anim-flow"
          />
          <path
            d="M300 190C300 270 312 330 330 410"
            stroke="#e3e9ee"
            strokeWidth="6"
          />
          <path
            d="M300 190C300 270 312 330 330 410"
            stroke="#22d3ee"
            strokeWidth="2"
            className="anim-flow"
          />
          <path
            d="M420 190C432 250 470 300 520 350"
            stroke="#e3e9ee"
            strokeWidth="6"
          />
          <path
            d="M420 190C432 250 470 300 520 350"
            stroke="#22d3ee"
            strokeWidth="2"
            className="anim-flow"
          />
          {/* фитинг (шестигранник) */}
          <polygon
            points="120,52 138,62 138,82 120,92 102,82 102,62"
            stroke="#c9a878"
            strokeWidth="2.4"
          />
          {/* кран на конце трубы */}
          <circle cx="150" cy="372" r="20" stroke="#aeb8c0" strokeWidth="2.4" />
          <path d="M150 372l18-18M134 354h32" stroke="#e8732a" strokeWidth="3" />
          {/* узлы */}
          {[
            [210, 190],
            [300, 190],
            [420, 190],
          ].map(([cx, cy]) => (
            <circle
              key={`${cx}`}
              cx={cx}
              cy={cy}
              r="6"
              stroke="#22d3ee"
              strokeWidth="2"
            />
          ))}
        </g>

        {/* выноски */}
        <g fontFamily="monospace" fontSize="13" letterSpacing="1.5">
          <path d="M470 170h70" stroke="#3a4b58" strokeWidth="1" />
          <text x="546" y="174" fill="#9aa9b5">
            КОЛЛЕКТОР
          </text>
          <path d="M138 72h60" stroke="#3a4b58" strokeWidth="1" />
          <text x="204" y="76" fill="#9aa9b5">
            PEX-a
          </text>
          <path d="M170 372h-40" stroke="#3a4b58" strokeWidth="1" />
          <text x="40" y="376" fill="#9aa9b5">
            КРАН
          </text>
        </g>
      </svg>

      <span className="absolute bottom-4 left-4 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-steel/55">
        ADS · Инженерная схема
      </span>
    </div>
  );
}

interface BoundaryProps {
  children: ReactNode;
}
interface BoundaryState {
  hasError: boolean;
}

/** Перехватывает ошибки 3D-сцены и показывает статичную схему. */
export class SceneErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return <SceneFallback />;
    return this.props.children;
  }
}
