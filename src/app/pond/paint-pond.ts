type Brush = CanvasRenderingContext2D

const water = [
  '#103a40', '#14464a', '#18534f', '#206056', '#276e60',
  '#327c68', '#408b71', '#539a78', '#68a981', '#82b98d',
]

function paintWater(ctx: Brush) {
  const { width, height } = ctx.canvas
  // Offset the contours at several scales and dither only across shade boundaries.
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const u = x / width
      const v = y / height
      const bend = Math.sin(y * 0.19 + x * 0.08) + Math.sin(x * 0.31 - y * 0.25)
      const pools = Math.sin(x * 0.067 + bend * 0.55 + Math.sin(y * 0.08)) *
        Math.cos(y * 0.11 + bend * 0.5 + Math.cos(x * 0.12))
      const flecks = Math.sin(x * 0.43 + Math.sin(y)) * Math.cos(y * 0.56 + bend)
      const light = 5 + 4 * u - 5 * v + pools + flecks * 0.32 + bend * 0.13
      const shade = Math.floor(light + ((x + y) % 2) * 0.28)
      ctx.fillStyle = water[Math.max(0, Math.min(9, shade))]
      ctx.fillRect(x, y, 1, 1)
    }
  }
}

const bloom = [
  '       p       ',
  '   p  pwp  p   ',
  '  pwppwwhppwp  ',
  '  phwhwwwhwhp  ',
  'ppphwhwwwhwhppp',
  'pwwwhhyyyhhwwwp',
  ' phwwyfyfywwhp ',
  '  pphhoyohhpp  ',
  ' pwhwwhhhwwhwp ',
  ' ppphhwwwhhppp ',
  '    ppwhwpp    ',
  '      ppp      ',
]

const petals: Record<string, string> = {
  p: '#cb5077', h: '#ff99ad', w: '#ffe1d9', y: '#ffbd42', f: '#fff6ac', o: '#d87136',
}

export function paintPond(ctx: Brush) {
  const { width: w, height: h } = ctx.canvas
  const tall = h > w
  paintWater(ctx)

  function mark(x: number, y: number, color: string, length = 1) {
    ctx.fillStyle = color
    ctx.fillRect(x, y, length, 1)
  }

  function oval(cx: number, cy: number, rx: number, ry: number, color: string) {
    for (let y = -ry; y <= ry; y++) {
      const half = Math.round(rx * Math.sqrt(1 - (y / ry) ** 2))
      mark(cx - half, cy + y, color, 2 * half + 1)
    }
  }

  function stone(x: number, y: number, r: number) {
    const height = Math.round(r * 0.76)
    oval(x - 2, y + 2, r + 1, height, '#102f35aa')
    oval(x, y, r, height, '#243f41')
    oval(x, y - 1, r - 1, height - 1, '#496160')
    oval(x + 1, y - 2, r - 2, height - 2, '#788d7e')
    oval(x + 2, y - 3, r - 4, height - 3, '#a1af91')
    mark(x + 1, y - height + 1, '#c6cbaa', Math.floor(r / 2))
  }

  function pad(cx: number, cy: number, r: number, notch: number) {
    const ry = Math.round(r * 0.88)
    for (const shadow of [true, false]) {
      for (let y = -ry; y <= ry; y++) {
        for (let x = -r; x <= r; x++) {
          const angle = Math.atan2(y, x)
          const radius = Math.hypot(x, y * r / ry)
          if (radius > r + 0.4 * Math.sin(7 * angle)) continue
          if (radius > 1 && Math.cos(angle - notch) > 0.92) continue
          if (shadow) {
            mark(cx + x - 2, cy + y + 3, '#092e32a6')
            mark(cx + x, cy + y + 1, '#285536')
            continue
          }
          const light = (x - y) / r
          const vein = Math.abs(Math.sin(4 * (angle - notch))) * radius < 1.5
          let color = light < -0.65 ? '#55943e' : light < 0.45 ? '#85b941' : '#aed956'
          if (vein && radius < r - 2) color = light < 0 ? '#488637' : '#74aa3f'
          if (radius > r - 1.4) color = light > 0.15 ? '#d5ed78' : '#397539'
          mark(cx + x, cy + y, color)
        }
      }
    }
  }

  function flower(x: number, y: number) {
    oval(x - 1, y + 3, 7, 4, '#43284866')
    bloom.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        if (row[i] !== ' ') mark(x + i - 7, y + j - 6, petals[row[i]])
      }
    })
  }

  function reeds(x: number, y: number) {
    for (const [lean, height] of [[-8, 15], [3, 23], [-3, 19], [9, 13], [0, 11]]) {
      for (let i = 0; i < height; i++) {
        const t = i / height
        const dx = Math.round(lean * t * t)
        mark(x + dx - 1, y - i, '#1b4937', 2)
        mark(x + dx, y - i, t > 0.7 ? '#b4cf61' : '#679547')
      }
    }
  }

  // Small reflected streaks between the deeper pools.
  for (const [u, v] of [[0.22, 0.32], [0.67, 0.21], [0.8, 0.62], [0.37, 0.79], [0.51, 0.43]]) {
    const x = Math.round(w * u)
    const y = Math.round(h * v)
    mark(x, y, '#bef3bb88', 5)
    mark(x - 3, y + 2, '#bef3bb55', 3)
    mark(x + 7, y, '#bef3bb88')
  }

  for (const [x, y, r] of [[0, 9, 17], [21, 0, 10], [w, 30, 9],
    [w - 3, h - 15, 14], [w - 18, h - 3, 16], [w - 37, h, 7], [2, h - 37, 9]]) {
    stone(x, y, r)
  }

  if (tall) {
    reeds(5, h - 31)
    reeds(w - 6, h - 1)
    pad(15, 23, 12, 0.3)
    pad(36, 9, 8, -1)
    pad(w - 29, 36, 10, 2.7)
    pad(w - 5, 50, 7, -1.5)
    pad(7, Math.round(h * 0.57), 8, 0.8)
    pad(w - 10, h - 48, 12, -2)
    pad(w - 49, h - 7, 7, -1)
    pad(33, h - 25, 13, -1.1)
    pad(9, h - 7, 10, -2)
    flower(26, 17)
    flower(w - 16, 33)
    flower(18, h - 27)
  } else {
    reeds(7, h - 25)
    reeds(w - 8, h - 1)
    reeds(w - 26, h + 3)
    pad(24, 28, 17, 0.5)
    pad(55, 10, 11, -1.2)
    pad(97, 1, 8, 1.7)
    pad(w - 63, 24, 15, 2.6)
    pad(w - 23, 8, 11, -2)
    pad(w - 8, 51, 9, 1.8)
    pad(7, Math.round(h * 0.47), 9, -0.9)
    pad(42, h - 34, 15, -1)
    pad(15, h - 11, 17, -2.2)
    pad(79, h - 6, 10, 0.5)
    pad(w - 104, h - 5, 12, -1.8)
    pad(w - 49, h - 29, 16, -2.4)
    pad(w - 18, h - 46, 10, -0.2)
    flower(39, 19)
    flower(w - 46, 26)
    flower(25, h - 35)
    flower(w - 32, h - 33)
  }

  for (const [x, y] of [[w - 17, 65], [11, 57], [59, h - 8]]) {
    oval(x, y, 2, 1, '#78ad50')
    mark(x, y - 1, '#b6d965', 2)
    mark(x - 4, y + 2, '#81ba61', 2)
    mark(x + 3, y + 4, '#a9c65e')
  }
}
