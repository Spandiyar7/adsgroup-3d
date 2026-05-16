import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { CornerBrackets } from "@/components/ui/GlassPanel";

interface MapPanelProps {
  className?: string;
}

/** Стилизованная техническая «карта» расположения компании (без внешних карт). */
export function MapPanel({ className }: MapPanelProps) {
  return (
    <div
      className={cn(
        "glass relative min-h-[340px] overflow-hidden",
        className,
      )}
    >
      <CornerBrackets className="border-cyan/45" />
      <div className="absolute inset-0 blueprint-fine" />
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <g stroke="#22344340" strokeWidth="14" fill="none">
          <path d="M-20 96H420M-20 214H420M132 -20V340M286 -20V340" />
        </g>
        <g stroke="#2b6f86" strokeWidth="2" fill="none" opacity="0.5">
          <path d="M-20 96H420M-20 214H420M132 -20V340M286 -20V340" />
        </g>
        <path
          d="M44 300C44 244 132 232 132 214C132 172 286 196 286 132"
          stroke="#22d3ee"
          strokeWidth="2.4"
          fill="none"
          className="anim-flow"
        />
        <g>
          <circle
            cx="286"
            cy="132"
            r="22"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1.4"
            className="anim-pulse-soft"
          />
          <circle
            cx="286"
            cy="132"
            r="11"
            fill="#0d1822"
            stroke="#22d3ee"
            strokeWidth="1.6"
          />
          <circle cx="286" cy="132" r="3.4" fill="#22d3ee" />
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 border-t border-steel/10 bg-ink/75 p-4 backdrop-blur-sm">
        <MapPin size={16} className="shrink-0 text-cyan" />
        <div>
          <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-steel">
            {siteConfig.city}, Казахстан
          </p>
          <p className="text-sm text-silver">{siteConfig.address}</p>
        </div>
      </div>
    </div>
  );
}
