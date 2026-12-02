import { useId, useState } from 'react'
import type { MonthlyChartPoint } from '../../data/clientDashboard'

interface MonthlyAreaChartProps {
  points: readonly MonthlyChartPoint[]
  defaultHighlightId?: string
}

interface Coord {
  x: number
  y: number
}

const CHART_WIDTH = 520
const CHART_HEIGHT = 210
const PAD_LEFT = 36
const PAD_RIGHT = 24
const PAD_TOP = 24
const PAD_BOTTOM = 28
const DEFAULT_MAX_VALUE = 800
const TICK_COUNT = 4

function computeYAxisScale(points: readonly MonthlyChartPoint[]): {
  maxValue: number
  ticks: number[]
} {
  const peak = points.reduce((max, p) => Math.max(max, p.value, 0), 0)
  if (peak <= 0) {
    return {
      maxValue: DEFAULT_MAX_VALUE,
      ticks: [0, 200, 400, 600, 800],
    }
  }

  const rawStep = peak / TICK_COUNT
  const magnitude = 10 ** Math.floor(Math.log10(rawStep))
  const normalized = rawStep / magnitude
  const niceUnit =
    normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10
  const step = Math.max(1, niceUnit * magnitude)
  const maxValue = step * TICK_COUNT

  const ticks = Array.from({ length: TICK_COUNT + 1 }, (_, idx) => idx * step)
  return { maxValue, ticks }
}

function buildCatmullRomPath(coords: readonly Coord[]): string {
  if (coords.length === 0) return ''
  if (coords.length === 1) return `M ${coords[0].x} ${coords[0].y}`

  let path = `M ${coords[0].x.toFixed(2)} ${coords[0].y.toFixed(2)}`
  for (let i = 0; i < coords.length - 1; i += 1) {
    const p0 = coords[i - 1] ?? coords[i]
    const p1 = coords[i]
    const p2 = coords[i + 1]
    const p3 = coords[i + 2] ?? p2

    const cp1x = p1.x + (p2.x - p0.x) / 6
    const cp1y = p1.y + (p2.y - p0.y) / 6
    const cp2x = p2.x - (p3.x - p1.x) / 6
    const cp2y = p2.y - (p3.y - p1.y) / 6

    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`
  }
  return path
}

/**
 * Dynamic smooth spline SVG area chart supporting zeroed datasets and live scaling.
 */
export function MonthlyAreaChart({
  points,
  defaultHighlightId,
}: MonthlyAreaChartProps) {
  const gradientId = useId()
  const [activeId, setActiveId] = useState<string | null>(
    defaultHighlightId ?? null,
  )

  const { maxValue, ticks } = computeYAxisScale(points)
  const plotWidth = CHART_WIDTH - PAD_LEFT - PAD_RIGHT
  const plotHeight = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM
  const baselineY = PAD_TOP + plotHeight

  const coords: Coord[] = points.map((point, index) => {
    const ratio = points.length > 1 ? index / (points.length - 1) : 0
    const safeValue = Math.max(0, point.value)
    const x = PAD_LEFT + ratio * plotWidth
    const y = baselineY - (safeValue / maxValue) * plotHeight
    return { x, y }
  })

  const linePath = buildCatmullRomPath(coords)
  const firstCoord = coords[0]
  const lastCoord = coords[coords.length - 1]
  const areaPath =
    firstCoord && lastCoord
      ? `${linePath} L ${lastCoord.x.toFixed(2)} ${baselineY} L ${firstCoord.x.toFixed(2)} ${baselineY} Z`
      : ''

  const activeIndex = activeId
    ? points.findIndex((point) => point.id === activeId)
    : -1
  const activePoint = activeIndex >= 0 ? points[activeIndex] : null
  const activeCoord = activeIndex >= 0 ? coords[activeIndex] : null

  return (
    <div
      className="relative w-full"
      onMouseLeave={() => setActiveId(defaultHighlightId ?? null)}
    >
      <svg
        viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
        className="h-[170px] w-full overflow-visible sm:h-[195px]"
        role="img"
        aria-label="Monthly trend area chart"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14C8E8" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#86EFAC" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {ticks.map((tick) => {
          const y = baselineY - (tick / maxValue) * plotHeight
          return (
            <g key={tick}>
              <line
                x1={PAD_LEFT}
                y1={y}
                x2={CHART_WIDTH - PAD_RIGHT}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <text
                x={PAD_LEFT - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-400 text-[9.5px]"
              >
                {tick}
              </text>
            </g>
          )
        })}

        {areaPath && <path d={areaPath} fill={`url(#${gradientId})`} />}

        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke="#22CBE6"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {points.map((point, index) => {
          const coord = coords[index]
          if (!coord) return null
          return (
            <g key={point.id}>
              {point.axisLabel && (
                <text
                  x={coord.x}
                  y={baselineY + 16}
                  textAnchor="middle"
                  className="fill-slate-400 text-[8.5px] sm:text-[9px]"
                >
                  {point.axisLabel}
                </text>
              )}
              <circle
                cx={coord.x}
                cy={coord.y}
                r={14}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setActiveId(point.id)}
                onClick={() => setActiveId(point.id)}
              />
            </g>
          )
        })}

        {activeCoord && activePoint && (
          <g className="pointer-events-none">
            <circle
              cx={activeCoord.x}
              cy={activeCoord.y}
              r={4}
              fill="#003860"
              stroke="#FFFFFF"
              strokeWidth={1.5}
            />
          </g>
        )}
      </svg>

      {activeCoord && activePoint && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-md border border-slate-100 bg-white px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-slate-700 shadow-sm"
          style={{
            left: `${(activeCoord.x / CHART_WIDTH) * 100}%`,
            top: `${Math.max((activeCoord.y / CHART_HEIGHT) * 100 - 5, 6)}%`,
          }}
        >
          {activePoint.label}: {activePoint.value}
        </div>
      )}
    </div>
  )
}
