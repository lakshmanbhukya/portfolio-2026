type Point = { x: number, y: number }

const varieties = [
  { size: 1, patches: [4, 13, 23], ink: 0 },
  { size: 0.76, patches: [7, 18], ink: 12 },
  { size: 0.87, patches: [5], ink: 0 },
  { size: 0.65, patches: [5, 11, 16, 22], ink: 0, gold: true },
  { size: 0.92, patches: [3, 10, 20], ink: 16 },
]

export function createKoi(width: number, height: number) {
  const tall = height > width
  // Start with room behind each head for the trailing body.
  const starts = tall
    ? [[51, 49, 0.6], [92, 74, 2.1], [45, 103, -1.4], [67, 130, 0.2], [85, 105, -1.5]]
    : [[92, 53, 0.4], [168, 39, 2.9], [216, 84, -0.8], [83, 100, -0.5], [151, 110, 3.4]]

  return varieties.map((pattern, i) => {
    const [startX, startY, angle] = starts[i]
    const x = startX * width / (tall ? 138 : 300)
    const y = startY * height / (tall ? 182 : 161)
    const scale = pattern.size * (tall ? 0.9 : 1.18)
    const spine = Array.from({ length: 12 }, (_, j) => ({
      x: x - Math.cos(angle) * j * 4 * scale,
      y: y - Math.sin(angle) * j * 4 * scale,
    }))
    return { pattern, scale, spine, angle, beat: i * 2.4, target: null as Point | null, food: [] as Point[] }
  })
}

type Koi = ReturnType<typeof createKoi>[number]

function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

function chooseTarget(fish: Koi, school: Koi[], width: number, height: number) {
  const head = fish.spine[0]
  const others = school.filter(other => other !== fish)
  const margin = 23 + 14 * fish.scale
  let best = head
  let bestScore = -Infinity
  // Favor uncrowded destinations with room to turn before the bank.
  for (let i = 0; i < 12; i++) {
    const point = {
      x: margin + Math.random() * (width - 2 * margin),
      y: margin + Math.random() * (height - 2 * margin),
    }
    const space = Math.min(...others.map(other => distance(point, other.target ?? other.spine[0])))
    const score = space - 3 * Math.max(0, 45 - distance(head, point))
    if (score > bestScore) {
      best = point
      bestScore = score
    }
  }
  return best
}

export function feed(school: Koi[], x: number, y: number, width: number, height: number) {
  // Share each scatter among nearby fish, favoring those still looking for food.
  const cost = (fish: Koi) => distance(fish.spine[0], { x, y }) + fish.food.length * 40
  const nearby = [...school].sort((a, b) => cost(a) - cost(b))
  const start = Math.random() * Math.PI * 2
  // Leave space for fins and tails when turning away from an edge.
  const cx = Math.max(22, Math.min(width - 22, x))
  const cy = Math.max(22, Math.min(height - 22, y))
  for (let i = 0; i < 5; i++) {
    const angle = start + i * Math.PI * 0.4
    const radius = 5 + Math.random() * 4
    nearby[i % 3].food.push({ x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) })
  }
}

export function swim(fish: Koi, school: Koi[], width: number, height: number, seconds: number) {
  const { spine, scale } = fish
  const head = spine[0]
  const pellet = fish.food[0]
  if (pellet) {
    fish.target = pellet
  } else if (!fish.target || distance(head, fish.target) < 18) {
    fish.target = chooseTarget(fish, school, width, height)
  }

  const bearing = Math.atan2(fish.target.y - head.y, fish.target.x - head.x)
  const delta = bearing - fish.angle
  const turn = Math.atan2(Math.sin(delta), Math.cos(delta))
  const bank = Math.min(head.x, width - head.x, head.y, height - head.y)
  const limit = pellet || bank < 28 ? 2.8 : 1.2
  fish.angle += Math.max(-limit, Math.min(limit, turn * limit * 2)) * seconds
  fish.beat += seconds * (pellet ? 7 : 6 - scale * 1.6)
  const cruise = (10 + 4 * scale) * (1 + 0.19 * Math.sin(fish.beat * 0.45))
  // Slow through tight turns so a koi can reach even a pellet behind its nose.
  const speed = pellet
    ? Math.min(32, 7 + distance(head, pellet)) * Math.max(0.15, Math.cos(turn))
    : bank < 28 ? cruise * Math.max(0.2, Math.cos(turn)) : cruise
  const course = fish.angle + 0.075 * Math.sin(fish.beat)
  head.x += Math.cos(course) * speed * seconds
  head.y += Math.sin(course) * speed * seconds
  if (pellet && distance(head, pellet) < 3.5) {
    fish.food.shift()
    fish.target = null
  }

  // Each joint follows the last, so the tail traces the bend after the head turns.
  for (let i = 1; i < spine.length; i++) {
    const prev = spine[i - 1]
    const joint = spine[i]
    const a = Math.atan2(prev.y - joint.y, prev.x - joint.x)
    joint.x = prev.x - Math.cos(a) * 4 * scale
    joint.y = prev.y - Math.sin(a) * 4 * scale
  }
}

export function drawKoi(ctx: CanvasRenderingContext2D, fish: Koi) {
  const { spine, beat, pattern } = fish
  // Sweep narrow cross-sections along the spine, from nose to forked tail.
  for (let s = 0; s < 44; s += 0.5) {
    const i = Math.floor(s / 4)
    const a = spine[i]
    const b = spine[i + 1]
    const dx = (b.x - a.x) / 4
    const dy = (b.y - a.y) / 4
    const wave = Math.sin(beat - s * 0.115) * 6 * (s / 44) ** 2
    const x = a.x + dx * (s % 4) - dy * wave
    const y = a.y + dy * (s % 4) + dx * wave
    const radius = s < 9 ? Math.sqrt(1 - ((s - 9) / 10) ** 2) * 5 : Math.max(1, 5 - (s - 9) * 0.18)
    const fin = s >= 9 && s < 17 ? 5 + (s - 9) * 0.64 : 0
    const tail = s > 32 ? 1 + (s - 32) * 0.5 : 0
    const edge = Math.max(radius, fin, tail)

    for (let t = -Math.floor(edge * 2); t <= edge * 2; t++) {
      const side = t / 2
      const d = Math.abs(side)
      if (tail && d < (s - 39) * 0.95) continue
      if (fin && d > radius && d < (s - 13) * 1.8) continue
      const px = Math.round(x - dy * side)
      const py = Math.round(y + dx * side)
      const shade = side > radius * 0.55
      let color = shade ? '#cfdbd3' : '#fff9e8'
      if (d > radius || tail) {
        color = d > edge - 1 || d < 1.5 ? '#b4d7cc' : '#f5fff4'
      } else if (s >= 2.5 && s < 4.5 && d >= 2.6) {
        color = '#1b2b32'
      } else if (pattern.ink && Math.hypot(s - pattern.ink, side - 1) < 3.6) {
        color = '#28353e'
      } else if (pattern.patches.some((center, j) =>
        Math.hypot(s - center, side + Math.sin(j * 4) * 2) < 3.4 + 0.5 * Math.sin(side * 2))) {
        color = pattern.gold ? (shade ? '#e48a29' : '#ffce56') : (shade ? '#c43526' : '#fa502e')
      }
      ctx.fillStyle = color
      ctx.fillRect(px, py, 1, 1)
    }
  }
}
