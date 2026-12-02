import type { ProgressMetric } from '../../data/clientDashboard'

interface ConcentricProgressChartProps {
  metrics: readonly ProgressMetric[]
}

const CENTER = 96
const RING_RADII = [72, 56, 40] as const

function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.min(100, Math.max(0, Math.round(value)))
}

function buildCounterClockwiseArcPath(radius: number): string {
  const startX = CENTER
  const startY = CENTER - radius
  const endX = CENTER + radius
  const endY = CENTER
  return `M ${startX} ${startY} A ${radius} ${radius} 0 1 0 ${endX} ${endY}`
}

/**
 * Three-ring counter-clockwise radial gauge with top-right legend.
 * Renders empty tracks cleanly when percentages are 0 and scales smoothly to 100%.
 */
export function ConcentricProgressChart({
  metrics,
}: ConcentricProgressChartProps) {
  return (
    <div className="relative mx-auto aspect-[200/176] w-full max-w-[196px]">
      <svg
        viewBox="0 0 192 192"
        className="h-full w-full overflow-visible"
        role="img"
        aria-label={metrics
          .map((item) => `${item.label} ${clampPercentage(item.percentage)}%`)
          .join(', ')}
      >
        {metrics.map((metric, index) => {
          const radius = RING_RADII[index] ?? 40
          const pathData = buildCounterClockwiseArcPath(radius)
          const pct = clampPercentage(metric.percentage)

          return (
            <g key={metric.label}>
              <path
                d={pathData}
                fill="none"
                stroke="#F1F5F9"
                strokeWidth={7}
                strokeLinecap="round"
              />
              {pct > 0 && (
                <path
                  d={pathData}
                  fill="none"
                  stroke={metric.color}
                  strokeWidth={7}
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="100"
                  strokeDashoffset={100 - pct}
                  className="transition-all duration-500 ease-out"
                />
              )}
            </g>
          )
        })}
      </svg>

      <ul className="absolute top-3 right-0 space-y-1 bg-white/85 pl-1 sm:top-3.5 sm:space-y-1.5">
        {metrics.map((metric) => {
          const pct = clampPercentage(metric.percentage)
          return (
            <li
              key={metric.label}
              className="flex items-center gap-1.5 text-[10px] leading-none text-slate-600 sm:text-[10.5px]"
            >
              <span
                className="inline-block h-2 w-2 shrink-0 rounded-[2px]"
                style={{ backgroundColor: metric.color }}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">
                {metric.label} {pct}%
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
