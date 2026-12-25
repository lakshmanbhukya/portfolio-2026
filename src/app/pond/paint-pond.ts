type Brush = CanvasRenderingContext2D

const water = [
  '#082f39', '#103f47', '#185459', '#226961', '#318276',
  '#44978a', '#5bb39d', '#74ceb0', '#91e7bf', '#aff6d2',
]

const bedColors = Array.from({ length: 73 }, (_, i) => {
  const shade = i / 8
  const low = Math.floor(shade)
  const a = parseInt(water[low].slice(1), 16)
  const b = parseInt(water[Math.min(9, low + 1)].slice(1), 16)
  const mix = (shift: number) => {
    const start = a >> shift & 255
    const end = b >> shift & 255
    return Math.round(start + (end - start) * (shade - low))
  }
  return `rgb(${mix(16)},${mix(8)},${mix(0)})`
})

export function paintWater(ctx: Brush) {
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
      const bank = Math.min(x, y, width - x, height - y)
      const shelf = Math.sin(u * 9 + v * 5 + pools * 0.5) + Math.cos(v * 11 - u * 4)
      const pocket = Math.max(0, 1 - bank / 28) * (1.6 + pools)
      const sun = v + u * 0.36 - 0.51 + 0.05 * shelf + 0.02 * pools
      const light = 3.8 + 2 * u - 2.6 * v + shelf * 0.45 - pocket +
        pools * 0.54 + flecks * 0.15 + bend * 0.09 + 3.2 * Math.exp(-sun * sun * 66)
      const shade = Math.round((light + ((x * 13 + y * 37) % 17) * 0.009) * 8)
      ctx.fillStyle = bedColors[Math.max(0, Math.min(72, shade))]
      ctx.fillRect(x, y, 1, 1)
    }
  }
  // A fixed spiral keeps the river stones in place across resizes.
  for (const [u, v] of [[0.04, 0.3], [0.56, 0.02], [0.97, 0.42], [0.4, 0.97], [0.86, 0.86]]) {
    for (let i = 0; i < 34; i++) {
      const angle = i * 2.4 + v
      const x = Math.round(width * u + Math.cos(angle) * Math.sqrt(i) * 5)
      const y = Math.round(height * v + Math.sin(angle) * Math.sqrt(i) * 4)
      const r = Math.max(1, Math.round(5 - i / 7 + Math.sin(i * 4)))
      for (let j = -r; j <= r; j++) {
        const half = Math.round(1.25 * Math.sqrt(r * r - j * j))
        ctx.fillStyle = '#042f3855'
        ctx.fillRect(x - half - 1, y + j + 1, half * 2 + 1, 1)
        ctx.fillStyle = j < -r / 2 ? '#b7dcac50' : j < r / 2 ? '#60988965' : '#184b5059'
        ctx.fillRect(x - half, y + j, half * 2 + 1, 1)
      }
    }
  }
}

// Intersect two drifting wave fields along the sunlit shelf.
export function paintLight(ctx: Brush, time: number) {
  const { width, height } = ctx.canvas
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = '#deffbd'
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const strength = Math.max(0, Math.min(1, 0.65 + x / width * 0.6 - y / height))
      if (strength < 0.08) continue
      const a = x * 0.22 + Math.sin(y * 0.15 + time * 0.45)
      const b = y * 0.22 + Math.sin(x * 0.13 - time * 0.31)
      const c = (x + y) * 0.16 + Math.sin((x - y) * 0.1 + time * 0.25)
      const line = Math.abs(Math.sin(a + time * 0.18) + Math.cos(b - time * 0.23) +
        0.58 * Math.sin(c))
      const secondary = Math.abs(Math.sin(a * 1.5 - b * 0.5) + Math.cos(c * 1.5))
      const alpha = Math.max(0, 0.28 - line * 0.94) + Math.max(0, 0.07 - secondary * 0.3)
      if (alpha < 0.025) continue
      ctx.globalAlpha = strength * alpha
      ctx.fillRect(x, y, 1, 1)
    }
  }
  ctx.globalAlpha = 1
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

export function paintCover(ctx: Brush) {
  const { width: w, height: h } = ctx.canvas
  const tall = h > w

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
          const light = (x - y) / r + 0.16 * Math.sin(angle * 8 + radius * 0.4)
          const vein = Math.abs(Math.sin(4 * (angle - notch) + radius * 0.08)) * radius < 1.6
          const young = r < 11
          let color = young
            ? light < -0.55 ? '#34754b' : light < 0.48 ? '#75a94a' : '#afd85c'
            : light < -0.55 ? '#12503c' : light < 0.48 ? '#247649' : '#539e51'
          if (vein && radius < r - 2) color = young ? '#528d42' : '#195b40'
          if (radius > r - 1.2) color = light > 0.15 ? young ? '#d5ed78' : '#92c95e' : '#164e39'
          mark(cx + x, cy + y, color)
        }
      }
    }
    if (r >= 12) {
      const x = cx - Math.round(Math.cos(notch) * r * 0.6)
      const y = cy - Math.round(Math.sin(notch) * r * 0.6)
      mark(x - 1, y + 1, '#143e39', 2)
      mark(x - 1, y, '#8cdda7', 3)
      mark(x, y - 1, '#f6ffe0')
      mark(x + 2, y - 3, '#cef7b3')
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

  for (const [x, y, r] of [[0, 9, 17], [21, 0, 10], [w, 30, 9],
    [w - 3, h - 15, 14], [w - 18, h - 3, 16], [w - 37, h, 7], [2, h - 37, 9]]) {
    stone(x, y, r)
  }

  if (tall) {
    pad(w - 2, Math.round(h * 0.42), 13, 2.3)
    pad(w - 14, Math.round(h * 0.42) + 12, 6, -1.7)
    pad(0, Math.round(h * 0.57) - 14, 11, -0.6)
    pad(4, h - 60, 7, -1)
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
    pad(2, 25, 12, 1.2)
    pad(34, 4, 9, -0.8)
    pad(w - 43, 3, 13, 1.7)
    pad(w - 2, Math.round(h * 0.57), 14, 2.6)
    pad(w - 18, Math.round(h * 0.57) + 6, 7, -1.5)
    pad(1, h - 61, 13, 0.8)
    pad(22, h - 51, 8, 2)
    pad(w - 69, h - 11, 10, -0.5)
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

}

export function paintDuckweed(ctx: Brush) {
  for (let i = 0; i < 15; i++) {
    const angle = i * 2.4
    const radius = Math.sqrt(i) * 2.1
    const x = Math.round(10 + Math.cos(angle) * radius)
    const y = Math.round(8 + Math.sin(angle) * radius * 0.7)
    ctx.fillStyle = ['#46854b', '#78ad50', '#9dc760'][i % 3]
    ctx.fillRect(x - i % 2, y, 2 + i % 2, 1)
    ctx.fillStyle = '#b6d965'
    ctx.fillRect(x, y - 1, 1, 1)
  }
}

export function floatDuckweed(ctx: Brush, sprite: HTMLCanvasElement, time: number) {
  const { width: w, height: h } = ctx.canvas
  const tall = h > w
  const centers = [[w - 17, 65], [11, 57], [59, h - 8],
    [tall ? 35 : 51, 36], [w - 31, h - 56], [17, Math.round(h * (tall ? 0.61 : 0.54))]]
  centers.forEach(([x, y], i) => {
    const dx = Math.round(Math.sin(time * 0.48 + i * 2) * 1.5)
    const dy = Math.round(Math.cos(time * 0.36 + i) * 1.5)
    ctx.drawImage(sprite, x - 10 + dx, y - 8 + dy)
  })
}
