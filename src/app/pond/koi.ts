type Point = { x: number, y: number }

const varieties = [
  { size: 1, patches: [4, 13, 23], ink: 0 },
  { size: 0.94, patches: [5], ink: 0 },
  { size: 0.78, patches: [7, 18], ink: 12 },
  { size: 0.71, patches: [4, 23], ink: 14, dark: true },
  { size: 0.66, patches: [3, 10, 20], ink: 16 },
  { size: 0.53, patches: [5, 11, 16, 22], ink: 0, gold: true },
  { size: 0.44, patches: [7, 16], ink: 0 },
  { size: 0.74, patches: [9, 15, 22], ink: 5 },
  { size: 0.49, patches: [4, 14], ink: 21 },
  { size: 0.95, patches: [9, 21], ink: 0 },
  { size: 0.42, patches: [], ink: 0, gold: true },
  { size: 0.38, patches: [], ink: 0, silver: true },
]

export function createKoi(width: number, height: number) {
  const tall = height > width
  // Start with room behind each head for the trailing body.
  const starts = tall
    ? [
        [62, 77, 0.55], [78, 209, -2.45], [89, 111, 2.1], [41, 160, -1.25],
        [62, 251, -0.55], [85, 46, 2.8], [100, 153, 1.8],
        [40, 226, 1.2], [95, 270, -1.5],
      ]
    : [
        [80, 52, 0.35], [156, 107, -2.8], [142, 37, 2.85], [56, 106, -0.8],
        [191, 72, 2.45], [104, 119, -1.2], [32, 76, 0.6], [118, 79, 0.6], [169, 139, 2.9],
        [201, 119, -1.9], [51, 38, 0.4], [118, 151, -0.8],
      ]

  return starts.map(([startX, startY, angle], i) => {
    const variety = varieties[tall && i >= 7 ? i + 3 : i]
    const pattern = {
      ...variety,
      patches: variety.patches.map(center => center + Math.random() * 3 - 1.5),
      offset: Math.random() * 3 - 1.5,
    }
    const x = startX * width / (tall ? 138 : 240)
    const y = startY * height / (tall ? 299 : 169)
    const scale = pattern.size * (tall ? 0.9 : 1.12)
    const spine = Array.from({ length: 12 }, (_, j) => ({
      flex: 5,
      x: x - Math.cos(angle) * j * 4 * scale,
      y: y - Math.sin(angle) * j * 4 * scale,
    }))
    const depth = 0.04 + (i * 3 % 8) * 0.05
    return {
      depth, cruisingDepth: depth,
      pattern, scale, spine, angle, beat: i * 2.4, speed: 11 + 2 * Math.random(),
      lane: i * 2.4, side: i % 2 ? -1 : 1, pass: 0, escape: 0, burst: false, pause: 0, notice: 0, bite: 0,
      target: null as Point | null, claim: null as Pellet | null, interest: null as Spot | null,
    }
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
  let best: Point = head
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

export type Spot = Point & { age: number, emptyAge: number, pellets: Pellet[] }
type Pellet = Point & { dx: number, dy: number, owner?: Koi }
export type Ripple = Point & { age: number, small?: boolean, wakeAngle?: number, trail?: boolean }

const tau = Math.PI * 2
const clamp = (v: number, low: number, high: number) => Math.max(low, Math.min(high, v))
const bearing = (a: Point, b: Point) => Math.atan2(b.y - a.y, b.x - a.x)
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a))

// Search outward from the tap for room for the whole scatter, including its outline.
export function openWater(x: number, y: number, width: number, height: number, cover?: Uint8ClampedArray) {
  let cx = clamp(Math.round(x), 16, width - 16)
  let cy = clamp(Math.round(y), 16, height - 16)
  function clear(px: number, py: number) {
    if (!cover) return true
    for (let j = -13; j <= 13; j++) {
      for (let i = -13; i <= 13; i++) {
        if (cover[((py + j) * width + px + i) * 4 + 3]) return false
      }
    }
    return true
  }
  if (!clear(cx, cy)) {
    // Start near the tap so distant candidates can skip the mask scan.
    let best = Infinity
    const origin = { x: cx, y: cy }
    for (let r = 1; (r - 1) ** 2 <= best && r < Math.max(width, height); r++) {
      for (let k = -r; k < r; k++) {
        for (const [dx, dy] of [[k, -r], [r, k], [-k, r], [-r, -k]]) {
          const i = origin.x + dx
          const j = origin.y + dy
          if (i < 16 || j < 16 || i > width - 16 || j > height - 16) continue
          const d = (x - i) ** 2 + (y - j) ** 2
          if (d < best && clear(i, j)) {
            best = d
            cx = i
            cy = j
          }
        }
      }
    }
  }

  return { x: cx, y: cy }
}

export function feed(x: number, y: number, width: number, height: number, cover?: Uint8ClampedArray): Spot {
  const { x: cx, y: cy } = openWater(x, y, width, height, cover)
  const pellets: Pellet[] = []
  const start = Math.random() * tau
  for (let i = 0; i < 4; i++) {
    // A minimum angular gap of one radian keeps even the closest pair apart.
    const angle = start + i * tau / 4 + (Math.random() - 0.5) * 0.57
    const radius = 6 + Math.random() * 4
    const dx = Math.cos(angle) * radius
    const dy = Math.sin(angle) * radius
    pellets.push({ x: cx + dx * 0.63, y: cy + dy * 0.63, dx, dy })
  }
  return { x: cx, y: cy, age: 0, emptyAge: 0, pellets }
}

export function scatter(school: Koi[], hit: Koi, tap: Point) {
  for (const fish of school) {
    const head = fish.spine[0]
    if (fish !== hit && distance(head, tap) > 21) continue
    if (fish.claim) fish.claim.owner = undefined
    fish.claim = null
    fish.interest = null
    fish.pass = 0
    fish.escape = fish === hit ? 0.62 : 0.2
    fish.burst = fish === hit
    const away = wrap(bearing(tap, head) - fish.angle)
    const angle = fish === hit ? fish.angle + clamp(away, -0.8, 0.8) : fish.angle + away
    fish.target = { x: head.x + 40 * Math.cos(angle), y: head.y + 40 * Math.sin(angle) }
  }
}

function reserve(school: Koi[], spot: Spot, reduced: boolean) {
  const { pellets, age } = spot
  let count = pellets.filter(p => p.owner).length
  // Stagger recognition. Reconsider free fish every frame, including after a scare.
  while (count < 4 && count <= age * 1.5) {
    let best = Infinity
    let choice: { fish: Koi, pellet: Pellet } | undefined
    for (const fish of school) {
      if (fish.claim || fish.escape > 0 || fish.pause > 0 || (fish.interest && fish.interest !== spot && fish.interest.pellets.length)) continue
      const head = fish.spine[0]
      for (const pellet of pellets) {
        if (pellet.owner) continue
        const turn = Math.abs(wrap(bearing(head, pellet) - fish.angle))
        const cost = distance(head, pellet) + turn * 10 + fish.scale * 5
        if (cost < best) {
          best = cost
          choice = { fish, pellet }
        }
      }
    }
    // Wait a beat for a nearby eater instead of summoning a distant koi for the last crumb.
    if (!choice || choice.fish.pause > 0) break
    const { fish, pellet } = choice
    pellet.owner = fish
    fish.claim = pellet
    fish.interest = spot
    fish.pass = 0
    fish.lane = bearing(pellet, fish.spine[0])
    count++
  }
  // One nearby spectator in portrait, a second a little later in landscape.
  if (!reduced && spot.pellets.length && age >= 0.45 && age < 4) {
    const limit = Math.min(school.length - 2, age >= 1.2 ? 6 : 5)
    if (school.filter(f => f.interest === spot).length >= limit) return
    let nearest = 110
    let visitor: Koi | undefined
    for (const fish of school) {
      if (fish.interest || fish.escape > 0 || fish.pause > 0 || fish.notice > 0) continue
      const range = distance(fish.spine[0], spot) + Math.abs(wrap(bearing(fish.spine[0], spot) - fish.angle)) * 8
      if (range < nearest) {
        nearest = range
        visitor = fish
      }
    }
    if (visitor) {
      visitor.interest = spot
      visitor.notice = 3 + Math.random() * 2
    }
  }
}

export function swim(school: Koi[], spots: Spot[], width: number, height: number,
  seconds: number, reduced: boolean, ripples: Ripple[], pointer?: Point) {
  let bites = 0
  for (const spot of spots) {
    spot.age += seconds
    if (!spot.pellets.length) spot.emptyAge += seconds
    const spread = reduced ? 1 : 1 - 0.37 * Math.max(0, 1 - spot.age / 0.35) ** 3
    for (const p of spot.pellets) {
      p.x = spot.x + p.dx * spread
      p.y = spot.y + p.dy * spread
    }
    reserve(school, spot, reduced)
  }
  for (const fish of school) {
    fish.pause = Math.max(0, fish.pause - seconds)
    fish.notice = Math.max(0, fish.notice - seconds)
    fish.bite = Math.max(0, fish.bite - seconds)
    if (reduced) {
      fish.escape = fish.pass = fish.bite = 0
      fish.depth = fish.claim ? 0 : fish.cruisingDepth
      if (!fish.claim) {
        fish.interest = null
        continue
      }
    }
    const claim = fish.claim
    move(fish, school, width, height, seconds, reduced, ripples, pointer)
    if (claim && !fish.claim) bites++
  }
  for (let i = spots.length - 1; i >= 0; i--) {
    if (!spots[i].pellets.length && (reduced || spots[i].emptyAge >= 2.5)) spots.splice(i, 1)
  }
  return bites
}

function move(fish: Koi, school: Koi[], width: number, height: number,
  seconds: number, reduced: boolean, ripples: Ripple[], pointer?: Point) {
  const { spine, scale, claim, interest } = fish
  const head = spine[0]
  const gap = claim ? distance(head, claim) : Infinity
  const bank = Math.min(head.x, width - head.x, head.y, height - head.y)
  const escaping = fish.escape > 0
  if (escaping) {
    fish.escape -= seconds
    if (fish.burst && fish.escape < 0.36) {
      ripples.push({ ...spine[2], age: 0, small: true, wakeAngle: fish.angle },
        { ...spine[3], age: 0.08, small: true, wakeAngle: fish.angle })
      fish.burst = false
    }
    if (fish.escape <= 0) fish.target = null
  } else if (claim) {
    // Enter on a distinct tangent, then line up the mouth for the final few pixels.
    const offset = clamp((gap - 6) * 0.45, 0, 12)
    fish.target = { x: claim.x + Math.cos(fish.lane) * offset, y: claim.y + Math.sin(fish.lane) * offset }
  } else if (interest) {
    const range = distance(head, interest)
    const angle = bearing(interest, head) + fish.side * (range < 18 ? 0.6 : 0.95)
    const radius = 22 + scale * 9
    fish.target = { x: interest.x + radius * Math.cos(angle), y: interest.y + radius * Math.sin(angle) }
    if (!fish.pass && (!interest.pellets.length || (range < 29 && !fish.pause))) {
      fish.pass = 0.8 + Math.random() * 1.7
    }
    if (fish.pass > 0) {
      fish.pass = Math.max(0, fish.pass - seconds)
      if (!fish.pass) {
        fish.interest = null
        fish.target = { x: head.x + Math.cos(angle + fish.side * 1.5) * 48,
          y: head.y + Math.sin(angle + fish.side * 1.5) * 48 }
      }
    }
  }
  if (!fish.target || (!escaping && !fish.interest && distance(head, fish.target) < 18)) {
    fish.target = chooseTarget(fish, school, width, height)
  }

  let desired = bearing(head, fish.target)
  // Idle koi turn toward nearby movement, then glide past the pointer.
  if (pointer && !escaping && !interest && !fish.pause) {
    const range = distance(head, pointer)
    const pull = clamp((62 - range) / 24, 0, 1)
    const tangent = fish.side * clamp((26 - range) / 12, 0, 1) * Math.PI / 2
    desired += wrap(bearing(head, pointer) + tangent - desired) * pull
  }
  if (!escaping && bank >= 12) {
    let steer = 0
    for (const other of school) {
      if (other === fish) continue
      for (const joint of [other.spine[0], other.spine[3]]) {
        const near = 1 - distance(head, joint) / (10 * (scale + other.scale))
        if (near > 0) steer += near * Math.sin(desired - bearing(head, joint))
      }
    }
    desired += clamp(steer, -0.8, 0.8) * clamp((gap - 5) / 15, 0, 1)
  }
  if (bank < 10 && !claim) desired = bearing(head, { x: width / 2, y: height / 2 })
  const turn = wrap(desired - fish.angle)
  const limit = (escaping ? 5 : claim || bank < 28 ? 3.3 : interest ? 2 : 1.3) / Math.sqrt(scale)
  const bend = clamp(turn * 2, -1, 1)
  fish.angle += bend * limit * seconds
  const cruise = (12 + 2 * scale) * (1 + 0.27 * Math.sin(fish.beat * 0.36 + fish.lane))
  const pace = escaping ? (fish.burst ? 53 : 26)
    : claim ? Math.min(32, 6 + gap * 1.15)
    : fish.pass ? 14 : interest ? 21 : cruise
  const braking = claim || escaping || bank < 28 ? Math.max(0.08, Math.cos(turn)) : 1
  const response = pace * braking < fish.speed ? 9 : 5
  const previousSpeed = fish.speed
  fish.speed += (pace * braking - fish.speed) * (1 - Math.exp(-seconds * response))
  if (!reduced) {
    const depth = claim || fish.pause > 0 ? 0 : fish.cruisingDepth
    fish.depth += (depth - fish.depth) * (1 - Math.exp(-seconds * (depth ? 0.8 : 4)))
    if ((claim && previousSpeed < 26 && fish.speed >= 26) ||
      (!claim && !interest && fish.depth < 0.12 && Math.abs(turn) > 0.5 &&
        Math.floor(fish.beat / 12) !== Math.floor((fish.beat + seconds * 5) / 12))) {
      ripples.push({ ...spine[2], age: 0, small: true, wakeAngle: fish.angle })
    }
  }
  fish.beat += seconds * (3 + fish.speed * 0.14) / Math.sqrt(scale)
  const course = fish.angle + 0.06 * Math.sin(fish.beat)
  head.x += Math.cos(course) * fish.speed * seconds
  head.y += Math.sin(course) * fish.speed * seconds
  if (claim && interest && distance(head, claim) < 2.4 && interest.age > 0.25) {
    interest.pellets.splice(interest.pellets.indexOf(claim), 1)
    fish.claim = null
    fish.pause = 0.32 + Math.random() * 0.32
    fish.bite = 0.24
    fish.speed *= 0.65
    if (!reduced) ripples.push({ ...head, age: 0, small: true })
    if (reduced || (interest.pellets.length && Math.random() < 0.25)) {
      fish.interest = null
      fish.target = null
    }
  }

  head.flex = Math.abs(bend) * 4 + (fish.pass ? 1.5 : 3 + fish.speed * 0.09)
  // Each joint follows the last, so the tail traces the bend after the head turns.
  for (let i = 1; i < spine.length; i++) {
    const prev = spine[i - 1]
    const joint = spine[i]
    joint.flex += (prev.flex - joint.flex) * (1 - Math.exp(-seconds * 32))
    const a = Math.atan2(prev.y - joint.y, prev.x - joint.x)
    joint.x = prev.x - Math.cos(a) * 4 * scale
    joint.y = prev.y - Math.sin(a) * 4 * scale
  }
}

// Pre-mix small depth steps so overlapping spine samples keep a uniform tint.
const palettes = Array.from({ length: 21 }, (_, i) => {
  const tint = (rgb: number, alpha = 1) => {
    const mix = (value: number, water: number) => Math.round(value + (water - value) * i / 50)
    return `rgba(${mix(rgb >> 16, 23)},${mix(rgb >> 8 & 255, 101)},${mix(rgb & 255, 94)},${alpha})`
  }
  return {
    white: tint(0xfff9e8), shade: tint(0xcfdbd3), eye: tint(0x1b2b32), ink: tint(0x28353e),
    gold: tint(0xffce56), amber: tint(0xe48a29), red: tint(0xfa502e), rust: tint(0xc43526),
    fin: tint(0xf5fff4, 0.56), fringe: tint(0xc4e9de, 0.22), glint: tint(0xffffff, 0.45),
    ray: tint(0xfffbe0, 0.88), scale: tint(0x644c44, 0.19),
  }
})

export function drawKoi(ctx: CanvasRenderingContext2D, fish: Koi, hits: Uint8Array, id: number, detail = 1, time = 0) {
  const { spine, beat, pattern } = fish
  const width = ctx.canvas.width / detail
  const height = ctx.canvas.height / detail
  const illumination = clamp(0.65 + spine[0].x / width * 0.6 - spine[0].y / height, 0, 1)
  const colors = palettes[clamp(Math.round(fish.depth * 50 + (1 - illumination) * 2), 0, 20)]
  // Sweep narrow cross-sections along the spine, from nose to forked tail.
  for (let s = 0; s < 44; s += 0.5) {
    const i = Math.floor(s / 4)
    const a = spine[i]
    const b = spine[i + 1]
    const dx = (b.x - a.x) / 4
    const dy = (b.y - a.y) / 4
    const flex = a.flex + (b.flex - a.flex) * (s % 4) / 4
    const wave = Math.sin(beat - s * 0.115) * flex * (s / 44) ** 2
    const x = a.x + dx * (s % 4) - dy * wave
    const y = a.y + dy * (s % 4) + dx * wave
    const radius = s < 9 ? Math.sqrt(1 - ((s - 9) / 10) ** 2) * 5 : Math.max(1, 5 - (s - 9) * 0.18)
    const fin = s >= 8 && s < 19 ? radius + Math.sin((s - 8) / 11 * Math.PI) * 4 : 0
    const tail = s > 32 ? 1 + Math.sin((s - 32) / 15 * Math.PI / 2) * 6 : 0
    const edge = Math.max(radius, fin, tail)

    for (let t = -Math.floor(edge * 2); t <= edge * 2; t++) {
      const side = t / 2
      const d = Math.abs(side)
      if (tail && d < Math.max(0, s - 41) * 0.75) continue
      const finEdge = radius + (fin - radius) * (0.82 + 0.16 * Math.sin(beat + Math.sign(side) * 1.2))
      if (fin && d > radius && d > finEdge) continue
      const px = Math.round((x - dy * side) * detail) / detail
      const py = Math.round((y + dx * side) * detail) / detail
      const shade = side > radius * 0.55
      let color = pattern.gold && !pattern.patches.length ? (shade ? colors.amber : colors.gold) :
        pattern.silver ? colors.shade : shade ? colors.shade : colors.white
      if (d > radius || tail) {
        const span = tail ? d / tail : (d - radius) / (finEdge - radius)
        const ray = Math.abs(Math.sin(span * Math.PI * 3)) < 0.26
        color = span > 0.9 || (tail && d < 1) ? colors.fringe : ray ? colors.ray : colors.fin
      } else if (fish.bite > 0 && s < 1.5 && d < 0.8) {
        color = colors.eye
      } else if (s >= 2.5 && s < 4.5 && d >= 2.6) {
        color = colors.eye
      } else if (pattern.ink && Math.hypot((s - pattern.ink) / (pattern.dark ? 2.6 : 1), side - pattern.offset) < 3.6) {
        color = colors.ink
      } else if (pattern.patches.some((center, j) =>
        Math.hypot(s - center, side + pattern.offset + Math.sin(j * 4) * 2) < 3.4 + 0.5 * Math.sin(side * 2))) {
        color = pattern.gold ? (shade ? colors.amber : colors.gold) : (shade ? colors.rust : colors.red)
      }
      if (px >= 0 && px < width && py >= 0 && py < height && s < 24 && d <= radius) {
        hits[Math.floor(py) * width + Math.floor(px)] = id
      }
      ctx.fillStyle = color
      ctx.fillRect(px, py, 1, 1)
      // Stagger short scale edges in body coordinates so they follow each bend.
      if (fish.scale > 0.6 && s > 8 && s < 28 && d < radius - 0.5 &&
        Number.isInteger(side) && (s + side) % 2 === 0) {
        ctx.fillStyle = side < 0 ? colors.glint : colors.scale
        ctx.fillRect(px, py, 0.5, 0.5)
      }
      if (side === -1 && ((s >= 6 && s <= 9) || (s >= 13 && s <= 15))) {
        const sunline = Math.abs(Math.sin(px * 0.22 + Math.sin(py * 0.15 + time * 0.45) + time * 0.18) +
          Math.cos(py * 0.22 + Math.sin(px * 0.13 - time * 0.31) - time * 0.23))
        if (illumination > 0.4 && sunline < 0.7) {
          ctx.fillStyle = colors.glint
          ctx.fillRect(px, py, 0.5, 0.5)
        }
      }
    }
  }
}


export function drawKoiShadow(ctx: CanvasRenderingContext2D, fish: Koi) {
  const { spine, scale, depth } = fish
  const offset = 6 - depth * 9
  ctx.save()
  ctx.translate(-offset * 0.72, offset)
  ctx.fillStyle = '#103d45'
  ctx.globalAlpha = 0.25 + depth * 0.18
  ctx.beginPath()
  for (let i = 0; i < spine.length; i++) {
    const joint = spine[i]
    const previous = spine[Math.max(0, i - 1)]
    const next = spine[Math.min(spine.length - 1, i + 1)]
    const angle = bearing(previous, next) + Math.PI / 2
    const radius = (i < 3 ? 3.8 + i * 0.5 : Math.max(0.8, 5 - (i - 2) * 0.55)) * scale
    ctx.lineTo(joint.x + Math.cos(angle) * radius, joint.y + Math.sin(angle) * radius)
  }
  for (let i = spine.length - 1; i >= 0; i--) {
    const joint = spine[i]
    const previous = spine[Math.max(0, i - 1)]
    const next = spine[Math.min(spine.length - 1, i + 1)]
    const angle = bearing(previous, next) + Math.PI / 2
    const radius = (i < 3 ? 3.8 + i * 0.5 : Math.max(0.8, 5 - (i - 2) * 0.55)) * scale
    ctx.lineTo(joint.x - Math.cos(angle) * radius, joint.y - Math.sin(angle) * radius)
  }
  ctx.closePath()
  ctx.fill()
  ctx.restore()
}
