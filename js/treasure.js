import { PI, TAU, place, grad, rad, vgrad, path, line, poly, oval, dot, box, bolt, glow, spark, randomSource, sprite } from './paint.js'

const ink = '#092038', bronze = '#813509', shade = '#4d250e'
const goldMetal = (c, a, b) => vgrad(c, a, b, '#fff9a4', '#ffdc39', '#ff990c', '#c75b06', '#ffbd18')

export function coin(c, x = 0, y = 0, r = 12, a = -.16, ratio = .95, emblem = true) {
  place(c, x, y, r / 10, a)
  oval(c, 0, 2.4, 10, 10 * ratio, '#bd580a', '#762f07', 1.35)
  for (let i = -8; i <= 8; i += 2) {
    const top = Math.sqrt(100 - i*i) * ratio
    box(c, i - .6, top - .1, 1.4, 2.5, .35, i > 3 ? '#ec7811' : '#ffad13')
  }
  c.scale(1, ratio)
  dot(c, 0, 0, 10, grad(c, -6, -8, 5, 8, '#fffda1', '#ffdc3b', '#ffed45', '#f69607'), '#9f4a09', 1)
  dot(c, 0, 0, 7.45, grad(c, -3, -6, 2, 7, '#ffa60c', '#ffcc13', '#ffe74e'), '#e98809', 1.1)
  line(c, 'M-8.9 -2A9.2 9.2 0 0 1 3 -8.7', '#ffffea', 1.45)
  if (emblem) {
    path(c, 'M0 -5.8 L4.6 0 0 5.7 -4.6 .1Z', '#ffed69', '#df7808', 1)
    path(c, 'M0 -4.5 L.5 0 -3.4 .1Z', '#fffca8')
  }
  c.restore()
}

export function coinStack(c, x, y, s = 1) {
  place(c, x, y, s)
  for (let j = 0; j < 4; j++) coin(c, -4 + (j % 2), 6 - 3.5*j, 9, 0, .46, false)
  coin(c, 5, 1, 9.3, .26)
  spark(c, 9, -6, 3.2)
  c.restore()
}

// Gold has an irregular silhouette and broad, warm planar highlights.
// Crystal cuts are kept symmetrical so each material is readable at thumb size.
function nugget(c, variant) {
  const edge = 'M-29 -1L-21 -18 -5 -26 14 -23 27 -10 30 6 19 22 0 27 -21 20 -30 9Z'
  path(c, edge, grad(c, -14,-25, 9,24, '#ffff96','#ffdb22','#f88800','#bd4807'), shade, 4)
  poly(c, [-29,-1,-21,-18,-16,-7,-20,7,-30,9], '#ffb216')
  poly(c, [-21,-18,-5,-26,14,-23,9,-16,-16,-7], '#fff879')
  poly(c, [-16,-7,9,-16,20,3,4,14,-20,7], grad(c,-12,-7,9,11,'#fff456','#ffd41b','#ffae00'))
  poly(c, [9,-16,14,-23,27,-10,20,3], '#ffe43b')
  poly(c, [27,-10,30,6,19,22,20,3], '#ed7903')
  poly(c, [20,3,19,22,4,14], '#c35000')
  poly(c, [19,22,0,27,4,14], '#ed8100')
  poly(c, [-20,7,4,14,0,27,-21,20], '#ff9b01')
  poly(c, [-30,9,-20,7,-21,20], '#dd6200')
  poly(c, [-17,-7,-7,-13,5,-14,-3,-6,-18,0], '#fffaa1')
  poly(c, [6,11,20,3,10,11], '#ffea35')
  line(c, 'M-28 -1L-20 -17 -5 -24 13 -22 23 -13', '#fff9a0', 2)
  line(c, 'M-26 12L-20 19 0 25 13 22', '#ffbe08', 1.5)
  path(c, 'M-6 -25L-3 -26 10 -23 -10 -19 -20 -15Z', '#ffffe5')
  path(c, 'M19 -16L25 -10 22 -6Z', '#fff991')
  poly(c, [-7,15,-2,16,-6,19,-11,17], '#e37b08')
  if (variant === 2) {
    place(c, 17, 13, .53, -.1)
    nugget(c, 0)
    c.restore()
    place(c, -12, 19, .37, .1)
    nugget(c, 0)
    c.restore()
  }
  if (variant !== 0) spark(c, -13,-13, 6)
}

const gems = {
  amethyst: ['#28114f','#5915ae','#8032f8','#af55ff','#e083ff','#ffbaff','#fff1ff'],
  ruby: ['#5b0e35','#98103e','#d40c3d','#ff2444','#ff616d','#ff9b8b','#fff8ce'],
  cyan: ['#0c355c','#005ea0','#0095d3','#00ccea','#3bffff','#9cfbff','#eefffa'],
  emerald: ['#003d4d','#00746a','#009e87','#00d692','#39ffbd','#9affcf','#f1ffee'],
  amber: [shade,'#a43507','#d56405','#ff9908','#ffdc38','#fff657','#ffffcb']
}
export function gem(c, name = 'ruby') {
  const b = gems[name]
  const shape = 'M-30 -7L-16 -24H15L30 -7 0 29Z'
  path(c, shape, b[2], b[0], 4.2)
  poly(c, [-30,-7,-16,-24,-11,-6], b[4])
  poly(c, [-16,-24,-11,-6,0,-21], b[5])
  poly(c, [-11,-6,0,-21,11,-6], b[4])
  poly(c, [0,-21,15,-24,11,-6], b[3])
  poly(c, [15,-24,30,-7,11,-6], b[4])
  poly(c, [-11,-6,11,-6,0,29], vgrad(c,-7,29,b[4],b[3],b[1]))
  poly(c, [-30,-7,-11,-6,0,29], b[2])
  poly(c, [11,-6,30,-7,0,29], b[1])
  poly(c, [-30,-7,-12,-6,-20,-1], b[3])
  poly(c, [11,-6,30,-7,18,0], b[2])
  line(c, 'M-29 -7L-15 -23H15L29 -7 -29 -7 0 27', b[5], 1.9)
  line(c, 'M-26 -9L-15 -22 -3 -22M-12 -6L-6 10', b[6], 2)
  line(c, 'M28 -5L2 26', b[3], 1.5)
  spark(c,-13,-9,6)
}

export function crystal(c, x, y, w, h, a = 0, name = 'amethyst', edge = 1.3) {
  const b = gems[name]
  place(c, x, y, 1, a)
  poly(c, [-.85*w,0,-w,-.73*h,.12*w,-h,w,-.7*h,.83*w,0], vgrad(c,-h,0,b[5],b[3],b[1]), b[0], edge)
  poly(c, [-w,-.73*h,-.17*w,-.6*h,-.27*w,0,-.85*w,0], vgrad(c,-h,0,b[6],b[4],b[2]))
  poly(c, [.12*w,-h,w,-.7*h,-.17*w,-.6*h], b[4])
  poly(c, [-w,-.73*h,.12*w,-h,-.17*w,-.6*h], b[5])
  poly(c, [w,-.7*h,-.17*w,-.6*h,.83*w,0], vgrad(c,-h,0,b[4],b[2],b[1]))
  poly(c, [-.17*w,-.6*h,-.27*w,0,.83*w,0], b[2])
  poly(c, [-w,-.73*h,-.17*w,-.6*h,-.24*w,-.39*h], b[6] + 'a5')
  line(c, 'M'+(-.9*w)+' '+(-.72*h)+'L'+(.12*w)+' '+(-h)+' '+(.88*w)+' '+(-.71*h), b[6], w * .13)
  c.restore()
}
function crystalCluster(c) {
  crystal(c, 4,19,10,42,.61)
  crystal(c, -5,17,9,34,-.85)
  crystal(c, 1,22,13,55,-.23,'amethyst',2.7)
  crystal(c, 3,25,9,30,.87,'amethyst',2.3)
  crystal(c, -2,24,7,20,-1.04)
  path(c,'M-22 15L-4 21 15 18 20 22 4 28 -11 25Z','#6715ba','#420d75',2)
  spark(c,-11,-18,6.4)
}

function pearl(c, x, y, r) {
  dot(c, x, y, r, rad(c, x-r*.32, y-r*.4, r*1.5, '#ffffff','#fffaff','#ffe5f6','#a7a1f9','#57dafb'), '#9955ac', r*.064)
  dot(c, x-r*.4, y-r*.5, r*.22, '#fff')
}
function shell(c) {
  path(c, 'M-17 12 Q-37 -4 -28 -14Q-26 -21 -19 -21 Q-14 -30 -6 -27Q0 -34 8 -28 Q15 -29 21 -21Q29 -20 29 -11 Q36 -4 17 15Z',
    vgrad(c,-28,15,'#ffedc2','#ffa8a0','#ec698e','#7f3081'), '#511b58', 3)
  for (let i = -3; i <= 3; i++) {
    place(c, 0, 13, 1, i * .253)
    const h = 42 - Math.abs(i)*2.3
    oval(c,0,-h*.52,5.75,h*.49,grad(c,-5,0,5,0,'#bd4d88','#fe8aae','#ffeab7','#ff8c9f'))
    c.restore()
  }
  oval(c,0,13,28,10,'#933e94','#ec84b3',2)
  pearl(c,0,1,14)
  path(c,'M-29 10Q-12 25 29 10 Q26 28 14 26Q10 32 1 29Q-6 33 -13 27 Q-24 28 -29 10Z',
    vgrad(c,10,29,'#ffe8ba','#ff9a9a','#ba4a95'), '#692169',2.8)
  line(c,'M-26 13Q-7 24 26 13','#fff9d4',3)
  spark(c,-7,-8,7.6)
}

export function chest(c, isOpen = false, ancient = false) {
  const gold = goldMetal(c, -9, 46)
  const g = ancient ? '#20ecdc' : '#ffda45'
  const side = ancient ? '#103e56' : '#8a300f'
  const wood = ancient ? vgrad(c,0,44,'#134c69','#146986','#10273f')
    : vgrad(c,0,44,'#8d300c','#d55b14','#832108')
  const back = ancient ? '#08182b' : '#3b1420'
  const keyColor = ancient ? 'cyan' : 'ruby'
  c.save()
  if (isOpen) {
    // Domed, brass-bound lid tilting away from the viewer.
    path(c,'M-49 0L-58 -43Q-61 -58 -49 -61L31 -70Q49 -71 53 -56L62 -10Z',
      vgrad(c,-70,-12,'#ffed79','#ea830c','#d14709','#ffad17'), back,5)
    path(c,'M37 -67Q48 -61 48 -48L58 -13 48 -10 40 -52Z','#bc5112')
    path(c,'M-46 -2L-53 -43Q-56 -51 -47 -53L28 -61Q38 -61 39 -51L46 -14Z',
      vgrad(c,-60,-10,'#46182c','#77201b','#9b3814','#f99d1c'), bronze, 3)
    line(c,'M-53 -43L38 -53M-50 -29L41 -39','#63222a',2.5)
    line(c,'M-53 -40L36 -50M-50 -26L39 -36','#c05f23',1.4)
    line(c,'M-57 -45Q-60 -56 -49 -59L31 -68Q40 -68 46 -63','#fff389',3)
    path(c,'M-17 -57L-18 -68 3 -70 5 -60Z',g,bronze,2.8)
    for (let i = 0; i < 5; i++) bolt(c, -45 + 18*i,-56-2*i,1.9,true)
    poly(c,[-60,-1,36,-10,62,-17,44,11,-58,19], '#723412',back,4)
    glow(c,-5,-16,66, '#ffb821cc')
    // Coins spill over the lip. Small differences in tilt keep the pile organic.
    const rng = randomSource(338)
    for (let i=0;i<42;i++) {
      const x = rng(-47,49), y = -22 + Math.abs(x)*.25 + (i/42)*15
      coin(c,x,y,rng(6.5,10),rng(-.66,.72),rng(.41,.86),i%2===0)
    }
    for(const [x,y,t,n,k] of [[18,-22,.28,'emerald',.46],[-24,-11,-.23,'ruby',.39],[37,-8,.1,'amethyst',.3],[-5,-13,-.08,'amber',.37]]) {
      place(c,x,y,k,t)
      gem(c,n)
      c.restore()
    }
    coin(c,-6,-25,9,.51)
    coin(c,0,-5,8,.23,.65)
    coin(c,-45,0,8,-.2,.55)
    spark(c,10,-23,12)
    spark(c,-37,-13,9)
  } else {
    path(c,'M-59 4L-59 -14Q-57 -41 -36 -44L43 -50Q61 -50 63 -27L64 -8 43 6Z',
      ancient ? vgrad(c,-46,0,'#4fc6bb','#165b78','#0f3248') :
        vgrad(c,-46,0,'#ffb032','#e36517','#992a0b','#873009'),back,5)
    path(c,'M39 5L37 -21Q37 -39 51 -43L59 -38 64 -23 64 -9Z',side,bronze,3)
    line(c,'M-55 -17L38 -24 M-51 -31L40 -39 M39 -15L63 -19',back,2)
    line(c,'M-54 -21L36 -28 M-49 -34L39 -42',ancient ? '#1d96ab' : '#ffa037',2.5)
    for (const x of [-58,16]) {
      place(c,x, x === 16 ? -6 : 0)
      path(c,'M-1 4L-1 -14Q0 -36 17 -44L31 -45Q15 -35 14 -14L14 3Z',goldMetal(c,-45,4),bronze,2.2)
      line(c, 'M0 -18Q3 -35 18 -43L25 -43','#fff78b',3)
      bolt(c,7,-12,2.4,true)
      c.restore()
    }
    line(c,'M-32 -40L34 -45','#ffec86',2.5)
  }

  // Front face, shadowed side, three brass bands and keyed hasp.
  path(c,'M-58 1L40 -3 63 -13 59 33 37 49 -54 43Z',wood,back,5)
  path(c,'M39 2L62 -12 59 32 36 48Z',side,back,2)
  line(c,'M-56 18H36L60 5 M-54 31L35 33 59 18',back,2.8)
  line(c,'M-54 21L32 21 M-50 34L31 36',ancient ? '#2c9fb1' : '#fc8424',1.7)
  path(c,'M-54 35L36 40 60 26 59 34 37 49 -54 43Z',gold,bronze,2)
  for (const x of [-56,16]) {
    place(c,x,0,1,0,x>0 ? 1.08 : 1)
    path(c,'M0 3L14 4 16 43 2 42Z',grad(c,0,0,17,0,'#ffab0c','#ffdc39','#ffb00d','#cc5a0a'),bronze,2.4)
    bolt(c,8,15,2.6,true)
    bolt(c,9,35,2.5,true)
    c.restore()
  }
  path(c,'M52 -6L63 -11 59 34 50 39Z',vgrad(c,-12,39,'#ffbd17','#be5406','#f49407'),bronze,2)
  path(c,'M-60 1L38 -2 63 -13 64 -1 38 10 -59 12Z',goldMetal(c,-4,12),bronze,2.2)
  line(c,'M-58 2L39 -.5 62 -11','#fff99a',2.6)
  path(c,'M-24 -2L3 -3 7 3 5 22 -9 30 -25 22 -27 5Z',goldMetal(c,0,28),shade,3.4)
  line(c,'M-24 5L-21 .5 1 0 4 4','#fffdb5',2)
  if (ancient) {
    place(c,-10,11,.39,0,.45)
    gem(c,keyColor)
    c.restore()
    glow(c,-10,10,26,'#29ffeb73')
  } else {
    dot(c,-10,9,5.4,back)
    poly(c,[-12,11,-7,11,-5,21,-15,21],back)
  }
  if(isOpen) {
    for (let i=0;i<10;i++) {
      const t=i/9
      pearl(c, 8+39*t,-7 + Math.sin(t*PI)*26 + 3*t,3.4)
    }
    coin(c,-40,3,7,-.2,.48,false)
    spark(c,22,5,6.1)
  } else {
    spark(c,-42,-31,10)
    spark(c,28,15,6.5)
  }
  c.restore()
}

function stone(c, seed) {
  const r = randomSource(seed * 7321 + 1)
  const verts = []
  for (let i=0; i<10; i++) {
    const a=TAU*(i+.27)/10, n=r(26,33)
    verts.push([n*Math.cos(a),n*.91*Math.sin(a)])
  }
  poly(c,verts.flat(),grad(c,-9,-19,6,24,'#99b3c0','#60758a','#36455e'),ink,3.6)
  const colors = ['#354960','#405672','#31415a','#415973','#5f8295','#90acb7','#b4ced1','#7a98a8','#5c788b','#465974']
  const center = verts.map(([x,y]) => [x*r(.43,.65)-3,y*r(.38,.63)-3])
  for(let i=0;i<10;i++) {
    const j=(i+1)%10
    poly(c,[...verts[i],...verts[j],...center[j],...center[i]],colors[i])
    if(i>4 && i<8) {
      const [a,b]=verts[i], [x,y]=verts[j]
      poly(c,[a,b,x,y,x*.86,y*.85], '#c9f4fb86')
    }
  }
  path(c,'M-18 -6L-5 -16 -1 -13 -8 -10 -8 -7Z M4 -5L12 -9 10 -4 3 1Z','#a5bdc4a6')
  line(c,'M-20 12L-9 4 -12 1 -7 -5M-9 4L-4 6 1 2','#283950b8',1.2)
  for(let i=0;i<13;i++) {
    const x = r(-17,18), y = r(-13,15), size = r(.55,2.2)
    oval(c,x,y+.8,size,size*.68,'#b9cbe985')
    oval(c,x,y,size,size*.72,'#17284190')
  }
  if (seed===2) {
    for(let i=0; i<5; i++){
      const x = r(-7,14), y = r(-23,-17), s=r(2,4)
      oval(c,x,y,s,s*.9,'#92a8b5','#434568',.9)
      oval(c,x,y-1.3,s*.7,s*.5,'#3c3656','#e9d9be',.9)
    }
  }
}

export function fossil(c) {
  stone(c, 1)
  // A chambered ammonite shell.
  const spiral = new Path2D()
  for(let i=0;i<100;i++) {
    const t = i/100, a = t*PI*3.6, r = 22*(1-t)+1.3
    const x = -3 + r*Math.cos(a), y = -3 + r*Math.sin(a)
    if(!i) spiral.moveTo(x,y)
    spiral.lineTo(x,y)
  }
  path(c,spiral,'#633c27','#392636',7)
  line(c,spiral,vgrad(c,-16,21,'#ffeebd','#ffd991','#bc8044'),4)
  for(let i=0; i<21;i++) {
    const a = .13+i*.29
    const r = 20.4-i*.54
    place(c,-3,-3,1,a)
    path(c,'M'+r+' 0 l-6 -2 -3 -3 2 6 7 3Z','#ffdda0','#7f502e',.9)
    c.restore()
  }
  line(c,'M18 -2L11 -4','#ffe9ae',3.4)
}

export function barrel(c) {
  const steel = y => grad(c,-22,y,22,y,'#2e3a55','#8aaabe','#ebf7ff','#8597ac','#536981','#1b324f')
  path(c,'M-19 -27Q-28 -6 -19 27Q0 34 19 27Q28 -3 19 -27Z',
    grad(c,-21,0,23,0,'#9e1123','#fa2c1a','#ff6630','#e71a1f','#910820'), '#331028',3.2)
  line(c,'M-11 -24Q-17 0 -11 27 M9 -24Q13 0 9 27','#9e1117',1.5)
  line(c,'M-9 -24Q-15 0 -9 27','#ff865a',1)
  for(const y of [-23,18]) {
    place(c,0,y)
    path(c,'M-22 -3Q0 3 22 -3L23 4Q0 10 -23 4Z',steel(0),ink,2.1)
    line(c,'M-18 -1Q0 3 15 -1','#fffae4',1.25)
    bolt(c,-15,2,1.5)
    bolt(c,15,2,1.5)
    c.restore()
  }
  oval(c,0,-26,21.6,5.3,'#9b1a1c',ink,2.3)
  oval(c,0,-26,19,4.1,'#c1331f','#feb26b',1.6)
  oval(c,0,-26,6,2.6,ink)
  line(c,'M0 -26Q-3 -38 8 -35Q14 -36 14 -41','#2b2030',4.4)
  line(c,'M0 -27Q-3 -38 8 -35Q14 -36 14 -41','#eda932',2.2)
  glow(c,14,-40,12,'#ff5b00ee')
  spark(c,14,-41,5.5,'#ffffb3')
  path(c,'M0 -16L17 1 0 18 -17 1Z','#36152b','#ffbc2c',1.8)
  path(c,'M-5 7L-5 4C-13 -3 -5 -9 0 -9C8 -9 11 1 5 4L5 7L2 8V5H1V8H-1V5H-2V8Z','#fffbd8')
  oval(c,-3.4,-.7,2.2,2.7,'#40102c',null,0,-.36)
  oval(c,3.4,-.7,2.2,2.7,'#40102c',null,0,.36)
  poly(c,[-1,3,0,1,1,3],'#40102c')
}

export const treasures = {
  gold: ['金矿', '#ffcc1d'], crystal: ['紫水晶', '#d56bff'], ruby: ['红宝石', '#ff475c'],
  chest: ['古代宝箱', '#ffbe35'], relic: ['传说秘宝匣', '#3cfcec'],
  pearl: ['珍珠贝', '#ff99ee'], fossil: ['螺旋化石', '#ffd69a'],
  rock: ['岩石', ''], barrel: ['爆炸桶', '#ff5422'], fleck: ['金粒', '#ffcc38'],
  shard: ['晶屑', '#89f7ff']
}
export function treasure(c, type, x, y, r, angle = 0, variant = 0) {
  const id = type === 'gold' || type === 'rock' ? type + variant : type
  sprite(c, id, 88, 110, x, y, r / 30, angle, pen => {
    switch(type) {
      case 'gold': case 'fleck': nugget(pen,variant); break
      case 'ruby': gem(pen); break
      case 'crystal': crystalCluster(pen); break
      case 'shard': gem(pen,'cyan'); break
      case 'chest': case 'relic':
        place(pen,0,0,.57)
        chest(pen,false,type === 'relic')
        pen.restore()
        break
      case 'pearl': shell(pen); break
      case 'rock': stone(pen,variant); break
      case 'fossil': fossil(pen); break
      case 'barrel': barrel(pen); break
    }
  }, 2)
}
