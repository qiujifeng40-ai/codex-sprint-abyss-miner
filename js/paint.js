// Drawing primitives shared by the illustrations and their cached sprites.
// All coordinates are in logical pixels. The cache keeps high DPI detail off the hot path.
export const PI = Math.PI, TAU = PI * 2
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x))
export const mix = (a, b, k) => a + (b - a) * k
export function randomSource(seed) {
  let x = seed >>> 0
  return (a = 0, b = 1) => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0
    return a + (b - a) * (x / 4294967296)
  }
}

export function surface(w, h, density = 2) {
  const el = document.createElement('canvas')
  setup(el, w, h, density)
  return el
}

export function setup(el, w, h, density, opaque = false) {
  el.width = Math.round(w * density)
  el.height = Math.round(h * density)
  const c = el.getContext('2d', {alpha: !opaque})
  c.setTransform(el.width / w, 0, 0, el.height / h, 0, 0)
  c.lineCap = c.lineJoin = 'round'
  c.imageSmoothingQuality = 'high'
  return c
}

export function place(c, x, y, s = 1, a = 0, sy = s) {
  c.save()
  c.translate(x, y)
  if (a) c.rotate(a)
  if (s !== 1 || sy !== 1) c.scale(s, sy)
}
function stops(g, colors) {
  colors.forEach((v, i) => {
    if (Array.isArray(v)) g.addColorStop(v[0], v[1])
    else g.addColorStop(i / (colors.length - 1), v)
  })
  return g
}
export function grad(c, x, y, u, v, ...colors) {
  return stops(c.createLinearGradient(x, y, u, v), colors)
}
export function vgrad(c, y, v, ...colors) { return grad(c, 0, y, 0, v, ...colors) }
export function rad(c, x, y, r, ...colors) {
  return stops(c.createRadialGradient(x, y, 0, x, y, r), colors)
}
function paint(c, d, fill, stroke, w) {
  if (fill) {
    c.fillStyle = fill
    d ? c.fill(d) : c.fill()
  }
  if (stroke && w) {
    c.lineWidth = w
    c.strokeStyle = stroke
    d ? c.stroke(d) : c.stroke()
  }
}
export function path(c, d, fill, stroke, w = 1) {
  paint(c, typeof d === 'string' ? new Path2D(d) : d, fill, stroke, w)
}
export function line(c, d, stroke, w = 1) {
  path(c, d, null, stroke, w)
}
export function poly(c, points, fill, stroke, w = 1) {
  c.beginPath()
  c.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1])
  c.closePath()
  paint(c, null, fill, stroke, w)
}
export function oval(c, x, y, a, b, fill, stroke, w = 1, angle = 0) {
  c.beginPath()
  c.ellipse(x, y, a, b, angle, 0, TAU)
  paint(c, null, fill, stroke, w)
}
export function dot(c, x, y, r, fill, stroke, w = 1) {
  c.beginPath()
  c.arc(x, y, r, 0, TAU)
  paint(c, null, fill, stroke, w)
}
export function box(c, x, y, w, h, r, fill, stroke, lw = 1) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  paint(c, null, fill, stroke, lw)
}
export function glow(c, x, y, r, color) {
  dot(c, x, y, r, rad(c, x, y, r, color, color.slice(0, 7) + '00'))
}
export function spark(c, x, y, r, color = '#fffedf', a = 0) {
  place(c, x, y, r, a)
  path(c, 'M0 -1.25 Q.09 -.12 .92 0 Q.09 .1 0 1.25 Q-.09 .1 -.92 0 Q-.09 -.12 0 -1.25Z', color)
  c.restore()
}
export function bolt(c, x, y, r, brass = false) {
  dot(c, x, y + r * .25, r * 1.18, '#0a2239a1')
  dot(c, x, y, r, brass ? vgrad(c, y-r, y+r, '#fffad0', '#ffdc4f', '#bc6204')
    : vgrad(c, y-r, y+r, '#eeffff', '#8bb7c4', '#42607f'))
  dot(c, x - r * .16, y - r * .5, .25 * r, '#ffffffed')
}
export function label(c, str, x, y, size, color, stroke, lw = 3, font = '', align = 'center') {
  c.font = font || ('900 ' + size + 'px Arial, "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif')
  c.textAlign = align
  c.textBaseline = 'middle'
  if (stroke) {
    c.lineWidth = lw
    c.strokeStyle = stroke
    c.strokeText(str, x, y)
  }
  c.fillStyle = color
  c.fillText(str, x, y)
}
const cache = new Map()
export function sprite(c, id, w, h, x, y, s, a, draw, density = 2.5) {
  let card = cache.get(id)
  if (!card) {
    card = surface(w, h, density)
    const pen = card.getContext('2d')
    pen.translate(w / 2, h / 2)
    draw(pen)
    cache.set(id, card)
  }
  place(c, x, y, s, a)
  c.drawImage(card, -w / 2, -h / 2, w, h)
  c.restore()
}
