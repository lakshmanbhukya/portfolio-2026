type Point = { x: number, y: number }
type Minnow = Point & { vx: number, vy: number, phase: number }
type Shoal = { kind: number, members: Minnow[] }

function home(kind: number, width: number, height: number) {
  if (kind === 0) return { x: 35, y: 49 }
  if (kind === 2) return { x: width * 0.48, y: height * 0.25 }
  return height > width
    ? { x: width - 33, y: height - 54 }
    : { x: width - 52, y: height - 51 }
}

export function createMinnows(width: number, height: number): Shoal[] {
  const tall = height > width
  return [0, 1, 2].map(kind => {
    const { x, y } = home(kind, width, height)
    const members = Array.from({ length: tall ? 10 : 15 }, (_, i) => ({
      x: x + Math.cos(i * 2.4) * 4 * Math.sqrt(i),
      y: y + Math.sin(i * 2.4) * 4 * Math.sqrt(i),
      vx: kind === 1 ? -6 : 6, vy: 2, phase: i * 2.4,
    }))
    return { kind, members }
  })
}

export function scatterMinnows(shoals: Shoal[], tap: Point) {
  for (const { members } of shoals) {
    for (const fish of members) {
      const dx = fish.x - tap.x
      const dy = fish.y - tap.y
      const distance = Math.hypot(dx, dy)
      if (distance >= 28) continue
      const burst = 56 - distance
      fish.vx = burst * (distance ? dx / distance : Math.cos(fish.phase))
      fish.vy = burst * (distance ? dy / distance : Math.sin(fish.phase))
    }
  }
}

export function swimMinnows(shoals: Shoal[], koi: { speed: number, spine: Point[] }[],
  width: number, height: number, time: number, dt: number) {
  const ease = 1 - Math.exp(-3 * dt)
  for (const { kind, members } of shoals) {
    const t = time * (0.38 + kind * 0.09)
    const center = home(kind, width, height)
    const cx = center.x + Math.sin(t) * (kind === 1 ? -28 : 28)
    const cy = center.y + Math.sin(t * 1.6 + kind) * 24
    let vx = 0
    let vy = 0
    for (const fish of members) {
      vx += fish.vx / members.length
      vy += fish.vy / members.length
    }
    for (const fish of members) {
      let dx = (cx - fish.x) * 1.2 + vx * 0.3 + Math.sin(t * 3 + fish.phase) * 3
      let dy = (cy - fish.y) * 1.2 + vy * 0.3 + Math.cos(t * 2 + fish.phase) * 3
      for (const other of members) {
        if (fish === other) continue
        const x = fish.x - other.x
        const y = fish.y - other.y
        const push = Math.max(0, 5.5 / Math.max(0.1, Math.hypot(x, y)) - 1) * 4
        dx += x * push
        dy += y * push
      }
      const limit = Math.max(1, Math.hypot(dx, dy) / 14)
      dx /= limit
      dy /= limit
      for (const { speed, spine } of koi) {
        if (speed < 23) continue
        const x = fish.x - spine[0].x
        const y = fish.y - spine[0].y
        const flee = Math.max(0, 22 / Math.max(0.1, Math.hypot(x, y)) - 1) * 4
        dx += x * flee
        dy += y * flee
      }
      fish.vx += (dx - fish.vx) * ease
      fish.vy += (dy - fish.vy) * ease
      fish.x = Math.max(4, Math.min(width - 4, fish.x + fish.vx * dt))
      fish.y = Math.max(4, Math.min(height - 4, fish.y + fish.vy * dt))
    }
  }
}

export function drawMinnows(ctx: CanvasRenderingContext2D, shoals: Shoal[], time: number, detail: number) {
  for (const { kind, members } of shoals) {
    for (const fish of members) {
      const angle = Math.atan2(fish.vy, fish.vx)
      const dx = Math.cos(angle)
      const dy = Math.sin(angle)
      const flick = Math.sin(time * 14 + fish.phase)
      for (let i = 0; i < 3 * detail; i++) {
        const back = i / detail
        const bend = Math.max(0, back - 1.5) * flick * 0.75
        const x = Math.round((fish.x - dx * back - dy * bend) * detail)
        const y = Math.round((fish.y - dy * back + dx * bend) * detail)
        const size = back < 1.5 ? 1.5 : 1 / detail
        if (i === 0) {
          ctx.fillStyle = '#08384666'
          ctx.fillRect(x / detail - 1, y / detail + 2, 1.5, 1.5)
          ctx.fillStyle = ['#13598b', '#b85b26', '#a23758'][kind]
        }
        if (i === detail) ctx.fillStyle = ['#57d9ff', '#ffca50', '#ff809a'][kind]
        ctx.fillRect(x / detail, y / detail, size, size)
        if (i === 0) {
          ctx.fillStyle = ['#b8e3e2', '#f4d893', '#f5bcc1'][kind]
          ctx.fillRect(x / detail, y / detail, 0.5, 0.5)
        }
      }
    }
  }
}
