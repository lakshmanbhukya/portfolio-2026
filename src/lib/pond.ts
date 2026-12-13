type Brush = CanvasRenderingContext2D
const { sin, cos, PI } = Math
const circle = 2 * PI

// Positions in the 1500 × 514 drawing, anchored at the bottom right.
const plants = [
  // waterline x/y, stem offset, height, scale, crown, shedding delay
  [124, 412, 5, 131, 0.83, 'leaf', 0],
  [230, 409, 0, 132, 1, 'leaf', 0],
  [374, 394, 1, 180, 0.97, 'backLeaf', 0],
  [451, 424, -8, 144, 0.75, 'pink', 32],
  [587, 389, 3, 123, 0.95, 'leaf', 0],
  [747, 367, 0, 190, 1.17, 'backLeaf', 0],
  [787, 375, -2, 134, 0.94, 'leaf', 0],
  [820, 377, -1, 283, 0.76, 'pink', 38],
  [903, 353, -2, 96, 1.12, 'leaf', 0],
  [949, 396, -16, 106, 0.8, 'leaf', 0],
  [880, 392, -2, 167, 0.92, 'pink', 11],
  [675, 397, -4, 136, 0.89, 'white', 21],
  [197, 388, 0, 201, 0.89, 'pink', 1.7],
  [280, 450, 13, 73, 1, 'pink', 25],
  [972, 441, -5, 75, 1.16, 'pink', 16],
  [1114, 482, -6, 48, 1.09, 'white', 42],
  [1210, 468, 3, 49, 1, 'white', 6],
  [1359, 507, -2, 31, 1.08, 'white', -11],
] as const

const pads = [
  // x, y, horizontal and vertical scales, bearing
  [108, 371, 0.56, 0.35, 10],
  [193, 363, 0.49, 0.3, -4],
  [195, 378, 0.58, 0.36, 5],
  [81, 386, 0.58, 0.36, 0],
  [71, 411, 0.7, 0.7, 3],
  [491, 358, 0.45, 0.28, 11],
  [542, 342, 0.56, 0.35, 4],
  [512, 382, 0.56, 0.35, 10],
  [566, 391, 0.58, 0.58, -4],
  [615, 369, 0.41, 0.25, 0],
  [473, 415, 0.5, 0.5, 14],
  [1012, 349, 0.64, 0.4, -5],
  [1100, 366, 0.66, 0.41, 0],
  [154, 421, 0.74, 0.74, -4],
  [695, 395, 0.89, 0.89, 5],
  [896, 388, 1.2, 1.16, 67],
  [317, 430, 0.97, 0.97, 41],
  [435, 443, 0.72, 0.72, -62],
  [133, 447, 0.52, 0.52, -8],
  [87, 468, 1.02, 1.02, 36],
  [181, 496, 0.98, 0.98, -10],
  [509, 472, 0.9, 0.9, 47],
  [759, 489, 1.07, 1.07, 83],
  [844, 461, 0.87, 0.87, -18],
  [937, 494, 0.91, 0.91, -68],
  [984, 432, 0.72, 0.72, -44],
  [1039, 477, 0.71, 0.71, 33],
  [1102, 442, 0.6, 0.6, 18],
  [1168, 471, 0.99, 0.99, -73],
  [1331, 431, 0.79, 0.79, 20],
  [1357, 455, 0.72, 0.72, -65],
  [1465, 435, 0.82, 0.82, -53],
  [1308, 490, 0.63, 0.63, -9],
]

const lilies = [
  [152, 414, .84, '#ef819f'], [615, 364, .57, '#fffef5'],
  [550, 463, 1, '#f8ce68'], [655, 450, 1.2, '#fffefd'],
  [848, 458, 1.1, '#8977db'], [986, 425, .77, '#f87ea3'],
  [1469, 430, .81, '#fffefa'],
] as const

function makePaths() {
  const stone = new Path2D('M1192 411C1164 370 1164 277 1189 242C1200 226 1217 225 1240 205S1272 174 1319 188C1357 197 1360 223 1392 234S1428 236 1454 268Q1487 299 1500 341V425Q1346 431 1192 411')
  stone.addPath(new Path2D('M1047 429Q1040 384 1061 379C1081 374 1114 349 1162 356Q1193 354 1219 381L1234 425Q1211 441 1047 429'))
  return {
    stone,
    rockHighlight: new Path2D('M1170 330Q1224 261 1254 268T1313 232Q1345 210 1386 241L1360 282 1311 310 1258 305Z'),
    rockCracks: new Path2D('M1214 343 1255 325 1261 319 1292 316M1370 335 1394 330 1417 342M1439 271 1428 280 1420 295'),
    rockShadow: new Path2D('M1046 430L1500 425V514H1110Z'),
    padShape: new Path2D('M0 0L-12 54C-38 49-58 27-55-3S-31-56-4-54Q15-57 35-43C60-26 68 36 9 55Z'),
    lilyRay: new Path2D('M0 0Q-10-9 0-31Q11-11 0 0'),
    leafBack: new Path2D('M-44 0Q-4-29 44-5L43-2Q34-1 31 5T16 8L4 9Q-4 7-12 12T-33 6L-44 4Z'),
    leafFront: new Path2D('M-50 0Q-50-7-38-9C-31-10-30-18-19-16S-4-15 5-18Q14-20 25-16T39-14Q50-12 49-6L53-2Q45 0 42 6L28 9Q15 21 0 18T-24 10L-43 7Z'),
    leafVeins: new Path2D('M-50 0 0 1-39-8M-25-15 0 1-9-15M9-18 0 1 29-14M47-10 0 1 51-2M40 5 0 1 23 11M8 17 0 1-17 13M-38 7 0 1-47 4'),
    petalShape: new Path2D('M0 0C-18-3-22-28 0-43C21-27 18-4 0 0'),
    petalVeins: new Path2D('M0-2Q-10-18 0-41Q11-22 0-2M-3-3Q-17-20-1-41M3-3Q16-20 1-41'),
    podPath: new Path2D('M-17-24Q0 17 17-24Z'),
    wingOuter1: new Path2D('M1 0Q25-7 46 9C58 19 46 31 40 31Q34 38 28 34Q21 37 15 30Q6 24 1 0'),
    wingInner1: new Path2D('M3 2Q31 0 41 13C44 22 35 29 25 28Q13 27 3 2'),
    wingOuter2: new Path2D('M1 2C10-30 43-45 59-43Q66-43 61-28C56-8 30 5 1 2Z'),
    wingInner2: new Path2D('M3-1Q21-33 50-35Q44-4 3-1'),
    wingVeins: new Path2D('M2 1 43 17M2 1 34 26M3 2 23 29M3-1Q21-11 37-29M4-1Q27-6 45-28M17-8 22-18M27-15 35-13M40-21 37-26'),
    wingDots: new Path2D('M17-23Q39-40 58-40Q61-21 39-8M17 28Q37 41 48 17'),
    antennae: new Path2D('M0-10Q5-25 12-25M0-10Q-5-25-12-25'),
  }
}

type PondPaths = ReturnType<typeof makePaths>
let cachedPaths: PondPaths | undefined

function getPaths() {
  return (cachedPaths ??= makePaths())
}

function buffer(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(width)
  canvas.height = Math.ceil(height)
  return canvas.getContext('2d')!
}

function makeSprite(
  width: number,
  height: number,
  originX: number,
  originY: number,
  resolution: number,
  draw: (c: Brush) => void
) {
  const c = buffer(width * resolution, height * resolution)
  c.scale(resolution, resolution)
  c.translate(originX, originY)
  draw(c)
  return c.canvas
}

function oval(c: Brush, x: number, y: number, rx: number, ry: number, color: string) {
  c.fillStyle = color
  c.beginPath()
  c.ellipse(x, y, rx, ry, 0, 0, circle)
  c.fill()
}

function paintBank(c: Brush, width: number, height: number) {
  const water = c.createLinearGradient(0, 0, 0, height)
  water.addColorStop(0, '#fff')
  water.addColorStop(.14, '#eff4f7')
  water.addColorStop(.35, '#d5e2ec')
  water.addColorStop(.49, '#aac2d3')
  water.addColorStop(.64, '#96b5ca')
  water.addColorStop(.83, '#7597af')
  water.addColorStop(1, '#587c98')
  c.fillStyle = water
  c.fillRect(0, 0, width, height)
  const edge = c.createLinearGradient(0, 0, width, 0)
  edge.addColorStop(0, '#233e5719')
  edge.addColorStop(.4, '#233e5700')
  edge.addColorStop(.54, '#233e5700')
  edge.addColorStop(1, '#20384d32')
  c.fillStyle = edge
  c.fillRect(0, 0, width, height)
}

function rock(c: Brush, paths: PondPaths, resolution: number) {
  c.save()
  c.clip(paths.stone)
  const shade = c.createLinearGradient(1210, 175, 1335, 429)
  shade.addColorStop(0, '#999e9b')
  shade.addColorStop(.48, '#626d74')
  shade.addColorStop(1, '#233446')
  c.fillStyle = shade
  c.fillRect(1040, 170, 460, 280)
  c.fillStyle = '#b4b29920'
  c.fill(paths.rockHighlight)
  c.strokeStyle = '#17283c63'
  c.stroke(paths.rockCracks)
  // Batch grain specks into three paths and stamp pre-rendered moss for fast init.
  const light = new Path2D()
  const dark = new Path2D()
  const speckles = new Path2D()
  for (let i = 1; i < 7500; i++) {
    const x = 1270 + sin(i * 42.78) * 235
    const y = 305 + sin(i * 7.93) * 140
    if (i % 23 === 0) {
      speckles.ellipse(x, y, 1.2, 1, 0, 0, circle)
      speckles.rect(x, y, 1.4, 1.2)
    } else if (i % 2) {
      light.rect(x, y, 1.4, 1.2)
    } else {
      dark.rect(x, y, 1.4, 1.2)
    }
  }
  c.fillStyle = '#faf8dd10'
  c.fill(light)
  c.fillStyle = '#0b192010'
  c.fill(dark)
  c.fillStyle = '#dbe5c529'
  c.fill(speckles)
  const moss = makeSprite(22, 22, 11, 11, resolution, m => {
    const grad = m.createRadialGradient(0, 0, 0, 0, 0, 11)
    grad.addColorStop(0, '#c6cf6a33')
    grad.addColorStop(1, '#aab84700')
    m.fillStyle = grad
    m.fillRect(-11, -11, 22, 22)
  })
  for (let i = 79; i < 7500; i += 79) {
    const y = 305 + sin(i * 7.93) * 140
    if (y > 330) {
      const x = 1270 + sin(i * 42.78) * 235
      c.drawImage(moss, x - 11, y - 11, 22, 22)
    }
  }
  c.restore()
}

function makePadSprite(paths: PondPaths, resolution: number) {
  return makeSprite(122, 120, 60, 60, resolution, c => {
    const green = c.createRadialGradient(-14, -34, 0, 0, 0, 61)
    green.addColorStop(0, '#b1c599')
    green.addColorStop(.64, '#66876a')
    green.addColorStop(1, '#375a42')
    c.fillStyle = green
    c.fill(paths.padShape)
    c.strokeStyle = '#dae3c799'
    c.lineWidth = 1.4
    c.stroke(paths.padShape)
    c.clip(paths.padShape)
    for (let i = 0; i < 15; i++) {
      c.rotate(circle / 15)
      c.beginPath()
      c.moveTo(0, 0)
      c.quadraticCurveTo(35, sin(i) * 5, 58, 0)
      c.strokeStyle = i % 2 ? '#e5f0ca66' : '#1e412d55'
      c.stroke()
    }
    oval(c, 3, 5, 2, 5, '#fffddd99')
  })
}

function pad(c: Brush, sprite: HTMLCanvasElement, x: number, y: number, w: number, h: number, angle: number) {
  c.save()
  c.translate(x, y)
  c.scale(w, h * .32)
  c.globalAlpha *= y < 390 && w < .8 ? .56 : 1
  oval(c, 0, 12, 58, 56, '#19324336')
  c.rotate(angle * PI / 180)
  c.drawImage(sprite, -60, -60, 122, 120)
  c.restore()
}

function lily(c: Brush, ray: Path2D, x: number, y: number, size: number, color: string) {
  c.save()
  c.translate(x, y)
  c.scale(size, size)
  const tint = c.createLinearGradient(0, -31, 0, 0)
  tint.addColorStop(0, color)
  tint.addColorStop(1, '#ffffe8')
  c.fillStyle = tint
  c.strokeStyle = '#72809042'
  c.lineWidth = .55
  for (let i = -8; i <= 8; i++) {
    c.save()
    c.rotate(i * .25)
    c.scale(.76, i % 2 ? .76 : 1.1)
    c.fill(ray)
    c.stroke(ray)
    c.restore()
  }
  oval(c, 0, -4, 5, 2, '#ebc460')
  c.restore()
}

function ring(c: Brush, x: number, y: number, progress: number) {
  const prevAlpha = c.globalAlpha
  c.globalAlpha = prevAlpha * .22 * (1 - progress)
  c.strokeStyle = '#e9f9ff'
  c.lineWidth = .8
  c.beginPath()
  const r = 5 + 69 * progress
  c.ellipse(x, y, r, r * .24, .02 * sin(x), progress, progress + 5.7)
  c.stroke()
  c.globalAlpha = prevAlpha
}

const petals = [
  // angle, length, order of release
  [-.12, 1.22, 7], [.46, 1.25, 6], [-.63, 1.18, 5], [.91, 1.19, 3],
  [-1.02, 1.1, 1], [1.04, 1.08, 2], [-.81, .94, 0], [0, .48, 4],
]

type PondSprites = {
  frontLeaf: HTMLCanvasElement
  backLeaf: HTMLCanvasElement
  pinkPetal: HTMLCanvasElement
  whitePetal: HTMLCanvasElement
  greenPod: HTMLCanvasElement
  brownPod: HTMLCanvasElement
  stamenCrown: HTMLCanvasElement
  wing: HTMLCanvasElement
}

function createSprites(paths: PondPaths, resolution: number): PondSprites {
  const makeLeaf = (back: boolean) => makeSprite(110, 48, 54, 24, resolution, c => {
    const tint = c.createLinearGradient(0, -18, 0, 18)
    tint.addColorStop(0, '#93b6a0')
    tint.addColorStop(1, back ? '#769779' : '#477056')
    c.fillStyle = tint
    const outline = back ? paths.leafBack : paths.leafFront
    c.fill(outline)
    c.strokeStyle = '#42634a90'
    c.lineWidth = 1
    c.stroke(outline)
    c.clip(outline)
    c.strokeStyle = back ? '#42634a77' : '#eef9cc70'
    c.stroke(paths.leafVeins)
    if (!back) oval(c, 0, 1, 3, 1.5, '#dfeacd')
  })

  const makePetal = (pink: boolean) => makeSprite(36, 47, 18, 45, resolution, c => {
    const tint = c.createLinearGradient(0, -43, 0, 0)
    tint.addColorStop(0, pink ? '#e7789d' : '#fffefa')
    tint.addColorStop(.38, pink ? '#f4b6cede' : '#f9f7eae3')
    tint.addColorStop(.8, pink ? '#fff2f6e6' : '#fffef6ea')
    tint.addColorStop(1, pink ? '#df95acea' : '#dddcc5')
    c.fillStyle = tint
    c.fill(paths.petalShape)
    c.lineWidth = .7
    c.strokeStyle = '#fff8f5b0'
    c.stroke(paths.petalShape)
    c.strokeStyle = '#ffffff58'
    c.stroke(paths.petalVeins)
  })

  const makePod = (mature: boolean) => makeSprite(38, 31, 19, 31, resolution, c => {
    c.fillStyle = mature ? '#a17e50' : '#afba68'
    c.fill(paths.podPath)
    oval(c, 0, -24, 17, 5, '#dbda84')
    for (let k = -2; k <= 2; k++) oval(c, k * 5, -24 + sin(k * 2), 1.6, 1, '#644b32')
  })

  const stamenCrown = makeSprite(28, 18, 14, 30, resolution, c => {
    oval(c, 0, -21, 11, 5, '#c7d47d')
    for (let i = 0; i < 23; i++) {
      oval(c, 12 * cos(i * .27), -21 + 5 * sin(i * .27), .9, 2.4, '#fce8a3')
    }
  })

  const wing = makeSprite(68, 86, 2, 46, resolution, c => {
    c.fillStyle = '#bf7960e6'
    c.fill(paths.wingOuter1)
    c.fillStyle = '#fffef5ce'
    c.fill(paths.wingInner1)
    c.fillStyle = '#553930e6'
    c.fill(paths.wingOuter2)
    c.fillStyle = '#fffef5d9'
    c.fill(paths.wingInner2)
    c.strokeStyle = '#57382f'
    c.lineWidth = 1.3
    c.stroke(paths.wingVeins)
    c.strokeStyle = '#fff8e5'
    c.lineWidth = 2
    c.lineCap = 'round'
    c.setLineDash([.3, 5])
    c.stroke(paths.wingDots)
  })

  return {
    frontLeaf: makeLeaf(false),
    backLeaf: makeLeaf(true),
    pinkPetal: makePetal(true),
    whitePetal: makePetal(false),
    greenPod: makePod(false),
    brownPod: makePod(true),
    stamenCrown,
    wing,
  }
}

function bloom(c: Brush, sprites: PondSprites, pink: boolean, age: number, drop: number) {
  const petal = pink ? sprites.pinkPetal : sprites.whitePetal
  for (const [angle, length, order] of petals) {
    if (order === 2) {
      c.save()
      const mature = Math.min(1, Math.max(0, (age - 8) / 3), Math.max(0, (36 - age) / 3))
      c.rotate(-1.55 * Math.max(0, Math.min(1, (age - 19) / 4, (33 - age) / 5)))
      c.scale(.72 + mature * .48, .84 + mature * .23)
      c.drawImage(age > 21 && age < 33 ? sprites.brownPod : sprites.greenPod, -19, -31, 38, 31)
      c.restore()
    }
    if (order === 4 && (age < 9 || age > 37)) {
      c.drawImage(sprites.stamenCrown, -14, -30, 28, 18)
    }
    const time = age - order * 1.24
    if (time > 8 && age < 34) continue
    c.save()
    if (age > 34) {
      const growth = Math.min(1, (age - 34) / 4)
      c.scale(growth, growth)
    } else if (time > 0) {
      const duration = 1.1 + drop * .012
      const f = Math.min(1, time / duration)
      const drift = time - duration
      const x = (order % 2 ? 1 : -1) * (32 * f + 19 * sin(f * 6) + 8 * Math.max(0, drift))
      const y = drop * f ** 1.55
      if (drift >= 0) {
        if (drift < 2.4) ring(c, x, y, drift / 2.4)
        c.translate(x, y + sin(time * 4))
        c.scale(1, .15)
        c.globalAlpha *= Math.max(0, 1 - drift / 4)
        c.rotate(PI / 2 - angle)
      } else {
        c.translate(x, y)
        c.rotate(sin(time * 3.7) * .78)
        c.scale(.14 + .86 * Math.abs(cos(time * 2.4)), 1)
      }
    }
    c.rotate(angle)
    c.scale(order === 4 ? 1.35 : 1, length)
    c.drawImage(petal, -18, -45, 36, 47)
    c.restore()
  }
}

function vegetation(c: Brush, sprites: PondSprites, time: number, mirror: boolean, left: number) {
  c.strokeStyle = '#527154'
  c.lineWidth = 2.8
  for (const [x, y, dx, height, size, type, delay] of plants) {
    if (x < left - 100) continue
    const wind = sin(time * .76 + x) * height * .022
    const tip = dx + wind
    c.save()
    c.translate(x, y)
    if (mirror) c.scale(1, -.82)
    else {
      oval(c, 0, 1, 10, 2, '#cee2d57a')
      ring(c, 0, 0, (time / 5 + x * .07) % 1)
      c.strokeStyle = '#527154'
      c.lineWidth = 2.8
    }
    c.beginPath()
    c.moveTo(0, 0)
    c.bezierCurveTo(12 * sin(x), -height * .36, tip - 7 * cos(x), -height * .74, tip, -height)
    c.stroke()
    c.translate(tip, -height)
    c.scale(size, size)
    if (type === 'leaf' || type === 'backLeaf') {
      c.rotate(wind * .025 + sin(x) * .08)
      c.drawImage(type === 'backLeaf' ? sprites.backLeaf : sprites.frontLeaf, -54, -24, 110, 48)
    } else {
      bloom(c, sprites, type === 'pink', time < delay ? 0 : (time - delay) % 48, height / size)
    }
    c.restore()
  }
}

function butterfly(c: Brush, sprites: PondSprites, antennae: Path2D, width: number, height: number, time: number) {
  const small = height < 300
  const phase = time * circle / 27 - .22
  const radius = Math.min(width * .31, 345)
  const x = width * (small ? .43 : .47) - radius * sin(phase)
  const y = height * (.335 + .078 * cos(phase) - .018 * sin(phase * 2) + .009 * sin(phase * 5))
  const dy = height * (-.078 * sin(phase) - .036 * cos(phase * 2) + .045 * cos(phase * 5))
  c.save()
  c.translate(x, y)
  c.rotate(Math.atan2(dy, -radius * cos(phase)) + PI / 2)
  const scale = small ? .52 : .95
  c.scale(scale, scale)
  const beat = .72 + .28 * sin(time * 12.8 + .7 * sin(time * 3))
  const flutter = .06 * sin(time * 12.8)
  for (const side of [-1, 1]) {
    c.save()
    c.scale(side * beat, 1)
    c.rotate(flutter)
    c.drawImage(sprites.wing, -2, -46, 68, 86)
    c.restore()
  }
  oval(c, 0, 0, 2.6, 15, '#4d3430')
  oval(c, 0, -11, 3.3, 3.3, '#4d3430')
  c.strokeStyle = '#4d3430'
  c.stroke(antennae)
  c.restore()
}

export function createPond(bank: Brush, surface: Brush, width: number, height: number, ratio: number) {
  const paths = getPaths()
  for (const c of [bank, surface]) {
    c.canvas.width = Math.round(width * ratio)
    c.canvas.height = Math.round(height * ratio)
    c.scale(ratio, ratio)
  }
  const scale = height < 300 ? .437 : width < 1051 ? .81 : 1
  const left = 1500 - width / scale
  const top = 514 - height / scale
  const rasterScale = Math.max(1, scale * ratio)
  const spriteResolution = Math.max(2, Math.ceil(scale * ratio * 1.5))
  const padSprite = makePadSprite(paths, Math.max(1.5, rasterScale * 1.2))
  const sprites = createSprites(paths, spriteResolution)

  paintBank(bank, width, height)
  bank.scale(scale, scale)
  bank.translate(-left, -top)

  // Render distant pads/lilies to an offscreen buffer so the 2px blur runs once.
  const distantLeft = Math.floor(left - 40)
  const distantTop = 264
  const distantWidth = 1520 - distantLeft
  const distantHeight = 76
  const distant = buffer(distantWidth * rasterScale, distantHeight * rasterScale)
  distant.scale(rasterScale, rasterScale)
  distant.translate(-distantLeft, -distantTop)
  distant.globalAlpha = .55
  for (let x = 1470; x > left - 80; x -= 108) {
    const y = 308 + 16 * sin(x)
    pad(distant, padSprite, x, y, .57, .27, x)
    if (x % 5 < 2) lily(distant, paths.lilyRay, x, y, .54, '#fffefb')
  }
  bank.save()
  bank.filter = 'blur(2px)'
  bank.drawImage(distant.canvas, distantLeft, distantTop, distantWidth, distantHeight)
  bank.restore()

  rock(bank, paths, rasterScale)
  bank.fillStyle = '#1b304747'
  bank.fill(paths.rockShadow)

  const foreground = buffer(width * ratio, (514 - 320) * scale * ratio)
  foreground.scale(scale * ratio, scale * ratio)
  foreground.translate(-left, -320)
  for (const [x, y, w, h, angle] of pads) pad(foreground, padSprite, x, y, w, h, angle)
  for (const [x, y, size, color] of lilies) lily(foreground, paths.lilyRay, x, y, size, color)
  for (let x = 15; x > left - 80; x -= 97) {
    pad(foreground, padSprite, x, 440 + 37 * sin(x), .9, .9, x)
    pad(foreground, padSprite, x - 33, 369 + 14 * cos(x), .54, .39, x)
  }

  // A low-resolution mirror softens the edges before horizontal refraction; clip to active bounds.
  const mirrorLeft = Math.max(left, 60)
  const mirrorTop = 350
  const mirrorWidth = 1500 - mirrorLeft
  const mirrorHeight = 514 - mirrorTop
  const mirror = buffer(mirrorWidth / 2, mirrorHeight / 2)
  mirror.scale(.5, .5)
  mirror.translate(-mirrorLeft, -mirrorTop)

  // Static lily reflections never move; pre-render them once instead of every frame.
  const lilyMirror = buffer(mirror.canvas.width, mirror.canvas.height)
  lilyMirror.scale(.5, .5)
  lilyMirror.translate(-mirrorLeft, -mirrorTop)
  for (const [x, y, size, color] of lilies) {
    lilyMirror.save()
    lilyMirror.translate(x, y)
    lilyMirror.scale(1, -.72)
    lily(lilyMirror, paths.lilyRay, 0, 0, size, color)
    lilyMirror.restore()
  }

  return (time: number) => {
    surface.clearRect(0, 0, width, height)
    surface.save()
    surface.scale(scale, scale)
    surface.translate(-left, -top)
    mirror.save()
    mirror.setTransform(1, 0, 0, 1, 0, 0)
    mirror.clearRect(0, 0, mirror.canvas.width, mirror.canvas.height)
    mirror.drawImage(lilyMirror.canvas, 0, 0)
    mirror.restore()
    vegetation(mirror, sprites, time, true, mirrorLeft)
    for (let row = 0; row < mirror.canvas.height; row++) {
      const y = mirrorTop + row * 2
      const phaseRow = (y - 340) * .5
      const shift = 2.6 * sin(phaseRow * .52 + time * 1.7) + 1.3 * cos(phaseRow * 2.9 - time * 2)
      surface.globalAlpha = .28 + .09 * sin(phaseRow * 4.2 + time)
      surface.drawImage(mirror.canvas, 0, row, mirror.canvas.width, 1,
        mirrorLeft + shift, y, mirrorWidth, 2.4)
    }
    surface.globalAlpha = 1
    for (let i = 0; i < width / 24; i++) {
      const x = 1500 - i * 43 % (1500 - left)
      const y = 379 + i * 71 % 137
      if (x < 1000 || y > 445) ring(surface, x, y, (time / 7 + i * .37) % 1)
    }
    surface.drawImage(foreground.canvas, left, 320, 1500 - left, 194)
    vegetation(surface, sprites, time, false, left)
    surface.restore()
    butterfly(surface, sprites, paths.antennae, width, height, time)
  }
}
