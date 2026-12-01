import React, { useState } from 'react';
import { TrendPoint } from '../types/research';

interface TrendAreaChartProps {
  data: TrendPoint[];
  height?: number;
  unitLabel?: string;
}

export const TrendAreaChart: React.FC<TrendAreaChartProps> = ({
  data,
  height = 175,
  unitLabel = 'responden',
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (data.length === 0) {
    return (
      <div className="h-[175px] flex items-center justify-center text-sm text-[#8A7156]">
        Belum ada data tren yang tercatat.
      </div>
    );
  }

  const width = 520;
  const padLeft = 38;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 30;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const rawMax = Math.max(...data.map((d) => d.value), 10);
  const niceMax = Math.ceil(rawMax / 250) * 250 || 250;
  const yTicks = [0, Math.round(niceMax / 3), Math.round((niceMax * 2) / 3), niceMax];

  const points = data.map((d, i) => {
    const x =
      data.length === 1
        ? padLeft + chartW / 2
        : padLeft + (i / (data.length - 1)) * chartW;
    const y = padTop + chartH - (d.value / niceMax) * chartH;
    return { x, y, ...d };
  });

  // Smooth cubic bezier path
  const linePath = points.reduce((acc, p, idx, arr) => {
    if (idx === 0) return `M ${p.x} ${p.y}`;
    const prev = arr[idx - 1];
    const cx1 = prev.x + (p.x - prev.x) * 0.42;
    const cx2 = prev.x + (p.x - prev.x) * 0.58;
    return `${acc} C ${cx1} ${prev.y}, ${cx2} ${p.y}, ${p.x} ${p.y}`;
  }, '');

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${
    padTop + chartH
  } L ${points[0].x} ${padTop + chartH} Z`;

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;

  return (
    <div className="relative w-full select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label="Grafik tren pengumpulan data responden"
      >
        <defs>
          <linearGradient id="methodicaAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFC146" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#FFEECD" stopOpacity="0.04" />
          </linearGradient>
        </defs>

        {/* Horizontal gridlines & Y ticks */}
        {yTicks.map((tick) => {
          const y = padTop + chartH - (tick / niceMax) * chartH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E8C98F"
                strokeOpacity="0.38"
                strokeDasharray="3 4"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-[#8A7156] text-[10px] tabular-nums"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Area & curve */}
        <path d={areaPath} fill="url(#methodicaAreaGrad)" />
        <path
          d={linePath}
          fill="none"
          stroke="#FFB41D"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Interactive guide line */}
        {activePoint && (
          <line
            x1={activePoint.x}
            y1={padTop}
            x2={activePoint.x}
            y2={padTop + chartH}
            stroke="#FFB41D"
            strokeOpacity="0.4"
            strokeDasharray="3 3"
          />
        )}

        {/* Data points & X labels */}
        {points.map((pt, i) => {
          const isHovered = hoveredIdx === i;
          return (
            <g key={pt.label}>
              <text
                x={pt.x}
                y={height - 8}
                textAnchor="middle"
                className="fill-[#614B35] text-[10.5px] font-medium"
              >
                {pt.label}
              </text>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 6 : 4}
                fill={isHovered ? '#FFB41D' : '#FFC146'}
                stroke="#FFFAF0"
                strokeWidth="2"
                className="transition-all duration-150"
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={16}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => setHoveredIdx(isHovered ? null : i)}
              />
            </g>
          );
        })}
      </svg>

      {/* Floating glass tooltip */}
      {activePoint && (
        <div
          className="pointer-events-none absolute -top-1 z-10 -translate-x-1/2 rounded-xl border border-white/80 bg-[#FFFAF0]/95 px-2.5 py-1.5 text-xs shadow-md backdrop-blur-md"
          style={{
            left: `${(activePoint.x / width) * 100}%`,
          }}
        >
          <span className="font-semibold text-[#2D2114] tabular-nums">
            {activePoint.value.toLocaleString('id-ID')}
          </span>{' '}
          <span className="text-[#8A7156]">{unitLabel}</span>
          <span className="ml-1.5 text-[#8A7156]">· {activePoint.label}</span>
        </div>
      )}
    </div>
  );
};

interface DonutSegment {
  label: string;
  pct: number;
  color: string;
}

interface DonutDistributionChartProps {
  segments: DonutSegment[];
  centerLabel?: string;
}

export const DonutDistributionChart: React.FC<DonutDistributionChartProps> = ({
  segments,
  centerLabel,
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const size = 128;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  return (
    <div className="flex items-center gap-5">
      <div className="relative w-28 h-28 shrink-0">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-full -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#FFEECD"
            strokeWidth={strokeWidth}
          />
          {segments.map((seg, idx) => {
            const dash = (seg.pct / 100) * circumference;
            const offset = -cumulativeOffset;
            cumulativeOffset += dash;
            const isHovered = activeIndex === idx;
            return (
              <circle
                key={seg.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isHovered ? strokeWidth + 3 : strokeWidth}
                strokeDasharray={`${dash} ${circumference}`}
                strokeDashoffset={offset}
                strokeLinecap="butt"
                className="cursor-pointer transition-all duration-150"
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-sm font-bold text-[#2D2114] tabular-nums">
            {activeIndex !== null
              ? `${segments[activeIndex].pct}%`
              : centerLabel || `${segments[0]?.pct ?? 0}%`}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2 min-w-0">
        {segments.map((seg, idx) => (
          <div
            key={seg.label}
            className="flex items-center justify-between gap-3 text-sm cursor-pointer rounded-lg px-1.5 py-0.5 transition-colors hover:bg-[#FFEECD]/60"
            onMouseEnter={() => setActiveIndex(idx)}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: seg.color }}
              />
              <span className="text-[#614B35] truncate">{seg.label}</span>
            </div>
            <span className="font-semibold text-[#2D2114] tabular-nums shrink-0">
              {seg.pct}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
