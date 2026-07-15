"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"

const GROUND_Y = 260
const BRIDGE_W = 270

interface Tier {
  w: number
  h: number
}

interface Building {
  x: number
  tiers: Tier[] // bottom → top, each centered on the tier below it
  spire?: boolean
  windows?: boolean
  bays?: boolean // thin vertical divider lines for wide facades
}

interface BuildingSpec {
  tiers: Tier[]
  gapAfter: number
  spire?: boolean
  windows?: boolean
  bays?: boolean
}

interface Rect {
  x: number
  y: number
  w: number
  h: number
}

function buildingRects(b: Building): Rect[] {
  let y = GROUND_Y
  const centerX = b.x + b.tiers[0].w / 2
  return b.tiers.map((t) => {
    const ry = y - t.h
    const rx = centerX - t.w / 2
    y = ry
    return { x: rx, y: ry, w: t.w, h: t.h }
  })
}

function layoutBuildings(specs: BuildingSpec[], startX: number): Building[] {
  let cursor = startX
  return specs.map((s) => {
    const b: Building = { x: cursor, tiers: s.tiers, spire: s.spire, windows: s.windows, bays: s.bays }
    cursor += s.tiers[0].w + s.gapAfter
    return b
  })
}

// Hand-authored skyline rhythm. Real skyline silhouettes read as slender
// vertical towers (height:width mostly 3:1–6:1) with visible gaps between
// clusters — wide/short rects read as blocky rather than "chic Manhattan."
// Widths stay in the 16–34px band; only the rare wide low-rise podium (with
// bay dividers to break up the facade) goes past that.
const buildingSpecs: BuildingSpec[] = [
  { tiers: [{ w: 22, h: 68 }], gapAfter: 10 },
  { tiers: [{ w: 18, h: 118 }], gapAfter: 8, windows: true },
  { tiers: [{ w: 30, h: 52 }], gapAfter: 14 },
  { tiers: [{ w: 16, h: 150 }, { w: 9, h: 34 }], gapAfter: 10, spire: true, windows: true },
  { tiers: [{ w: 34, h: 64 }], gapAfter: 8, windows: true, bays: true },
  { tiers: [{ w: 20, h: 92 }], gapAfter: 14 },
  { tiers: [{ w: 24, h: 130 }, { w: 14, h: 26 }], gapAfter: 10, windows: true },
  { tiers: [{ w: 18, h: 56 }], gapAfter: 16 },
  { tiers: [{ w: 32, h: 78 }, { w: 18, h: 20 }], gapAfter: 10, windows: true, bays: true },
  { tiers: [{ w: 20, h: 108 }], gapAfter: 8 },
  { tiers: [{ w: 16, h: 172 }, { w: 9, h: 38 }], gapAfter: 12, spire: true, windows: true },
  { tiers: [{ w: 28, h: 60 }], gapAfter: 10, windows: true },
  { tiers: [{ w: 18, h: 92 }], gapAfter: 14 },
  { tiers: [{ w: 22, h: 50 }], gapAfter: 8 },
  { tiers: [{ w: 32, h: 116 }, { w: 18, h: 26 }], gapAfter: 12, windows: true, bays: true },
  { tiers: [{ w: 16, h: 70 }], gapAfter: 10 },
  { tiers: [{ w: 26, h: 148 }, { w: 15, h: 30 }], gapAfter: 8, spire: true, windows: true },
  { tiers: [{ w: 20, h: 54 }], gapAfter: 14 },
  { tiers: [{ w: 30, h: 88 }], gapAfter: 10, windows: true },
  { tiers: [{ w: 18, h: 66 }], gapAfter: 8 },
  { tiers: [{ w: 24, h: 122 }], gapAfter: 12, windows: true },
  { tiers: [{ w: 14, h: 48 }], gapAfter: 10 },
  { tiers: [{ w: 34, h: 100 }, { w: 20, h: 20 }], gapAfter: 10, bays: true, windows: true },
  { tiers: [{ w: 18, h: 142 }, { w: 10, h: 28 }], gapAfter: 8, spire: true },
  { tiers: [{ w: 26, h: 62 }], gapAfter: 14 },
  { tiers: [{ w: 16, h: 96 }], gapAfter: 10, windows: true },
  { tiers: [{ w: 30, h: 54 }], gapAfter: 8 },
  { tiers: [{ w: 20, h: 80 }], gapAfter: 12 },
  { tiers: [{ w: 18, h: 60 }], gapAfter: 10 },
]

const buildings: Building[] = layoutBuildings(buildingSpecs, 280)

function WindowTicks({ rects }: { rects: Rect[] }) {
  const ticks: React.ReactNode[] = []
  rects.forEach((r, ri) => {
    const cols = Math.max(2, Math.floor(r.w / 13))
    const rows = Math.max(2, Math.floor(r.h / 15))
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const tx = r.x + 5 + col * ((r.w - 10) / Math.max(1, cols - 1))
        const ty = r.y + 7 + row * ((r.h - 14) / Math.max(1, rows - 1))
        ticks.push(<rect key={`${ri}-${row}-${col}`} x={tx} y={ty} width={1.6} height={3} fill="currentColor" opacity={0.45} />)
      }
    }
  })
  return <>{ticks}</>
}

function BuildingShape({ b }: { b: Building }) {
  const rects = buildingRects(b)
  const top = rects[rects.length - 1]
  const centerX = top.x + top.w / 2

  return (
    <g>
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill="currentColor" />
      ))}
      {b.bays &&
        rects.map((r, i) =>
          r.w > 44 ? (
            <line
              key={`bay-${i}`}
              x1={r.x + r.w / 2}
              y1={r.y}
              x2={r.x + r.w / 2}
              y2={r.y + r.h}
              stroke="currentColor"
              strokeWidth={1}
              opacity={0.35}
            />
          ) : null
        )}
      {b.spire && (
        <>
          <polygon
            points={`${centerX - top.w * 0.32},${top.y} ${centerX + top.w * 0.32},${top.y} ${centerX},${top.y - 30}`}
            fill="currentColor"
          />
          <line x1={centerX} y1={top.y - 30} x2={centerX} y2={top.y - 56} stroke="currentColor" strokeWidth={2.5} />
        </>
      )}
      {b.windows && <WindowTicks rects={rects} />}
    </g>
  )
}

function Skyline() {
  return (
    <g>
      {buildings.map((b) => (
        <BuildingShape key={b.x} b={b} />
      ))}
    </g>
  )
}

// Suspension-bridge cable as an anchor→tower→sag→tower→anchor polyline (no
// bezier math needed) so suspenders can be placed by linear interpolation.
const cablePoints: [number, number][] = [
  [10, 220],
  [70, 90],
  [135, 240],
  [200, 90],
  [260, 220],
]

function cableYAt(x: number): number {
  for (let i = 0; i < cablePoints.length - 1; i++) {
    const [x1, y1] = cablePoints[i]
    const [x2, y2] = cablePoints[i + 1]
    if (x >= x1 && x <= x2) {
      const t = (x - x1) / (x2 - x1)
      return y1 + (y2 - y1) * t
    }
  }
  return cablePoints[cablePoints.length - 1][1]
}

function BridgeTower({ tx }: { tx: number }) {
  const legTopY = 130
  const apexY = 74
  const legHalf = 17
  return (
    <g>
      <line x1={tx - legHalf} y1={GROUND_Y} x2={tx - legHalf} y2={legTopY} stroke="currentColor" strokeWidth={6} />
      <line x1={tx + legHalf} y1={GROUND_Y} x2={tx + legHalf} y2={legTopY} stroke="currentColor" strokeWidth={6} />
      {/* twin Gothic arch, Brooklyn-Bridge-coded */}
      <path
        d={`M ${tx - legHalf} ${legTopY} Q ${tx - legHalf / 2} ${apexY} ${tx} ${legTopY - 6} Q ${tx + legHalf / 2} ${apexY} ${tx + legHalf} ${legTopY}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={3.5}
      />
      <line x1={tx - legHalf - 6} y1={legTopY + 14} x2={tx + legHalf + 6} y2={legTopY + 14} stroke="currentColor" strokeWidth={3} />
    </g>
  )
}

function Bridge() {
  const towerXs = [70, 200]
  const deckY = 220

  return (
    <g>
      <line x1={0} y1={deckY} x2={BRIDGE_W} y2={deckY} stroke="currentColor" strokeWidth={3.5} />
      {towerXs.map((tx) => (
        <BridgeTower key={tx} tx={tx} />
      ))}
      <path
        d={`M ${cablePoints.map(([x, y]) => `${x} ${y}`).join(" L ")}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
      />
      {Array.from({ length: 15 }).map((_, i) => {
        const x = 14 + i * 17.5
        return (
          <line key={x} x1={x} y1={deckY} x2={x} y2={cableYAt(x)} stroke="currentColor" strokeWidth={1} opacity={0.65} />
        )
      })}
    </g>
  )
}

export default function CitySkyline() {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] })

  const color = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    prefersReduced ? ["#c1662f", "#c1662f", "#c1662f"] : ["#3a3f4d", "#c1662f", "#5E0D1C"]
  )
  const opacity = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0.18, 0.18] : [0.08, 0.34])

  return (
    // Taller than the visible art on purpose — gives useScroll a longer
    // runway so the color shift reads as gradual rather than snapping in
    // during the last few pixels of scroll. Invisible outside the inner
    // clipped layer; footer's own overflow-hidden only affects paint, not
    // this element's measured bounds, so the scroll math is unaffected.
    <div ref={ref} className="absolute inset-x-0 bottom-0 h-[600px] pointer-events-none select-none">
      <div className="absolute inset-x-0 bottom-0 h-[200px] md:h-[300px] overflow-hidden">
        <motion.svg
          viewBox="0 0 1280 300"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
          style={{ color, opacity }}
        >
          <g id="city-scene">
            <Bridge />
            <Skyline />
          </g>
          <g transform={`translate(0, ${GROUND_Y * 2}) scale(1, -1)`} opacity={0.4}>
            <use href="#city-scene" />
          </g>
        </motion.svg>
      </div>
    </div>
  )
}
