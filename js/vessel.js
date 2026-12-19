import { TAU, PI, place, grad, vgrad, rad, path, line, poly, oval, dot, box, bolt, glow, sprite } from './paint.js'

const outline = '#051c34'
const steel = (c,a,b) => vgrad(c,a,b,'#efffff','#79b9cf','#406689','#172e53','#4c789a')
const chrome = (c,a,b) => grad(c,a,0,b,0,'#2c5f85','#cffcff','#75a9bd','#355374','#193553')
const yellow = (c,a,b) => vgrad(c,a,b,'#ffffbc','#ffeb45','#ffb20b','#f37605','#b93905')
const brass = (c,a,b) => vgrad(c,a,b,'#ffef80','#ffb400','#d55c04','#ffb900')

function propeller(c,t) {
  place(c,-121,1)
  for(let i=0;i<3;i++) {
    const a = i * TAU/3 + t*11
    if (Math.abs(Math.cos(a)) < .03) continue
    place(c,0,0,1,0,Math.cos(a))
    path(c, 'M-4 -1Q-12 -9 -10 -24C-7 -36 5 -38 6 -30C9 -22 -1 -12 2 0Z',
      steel(c,-34,-1),outline,3)
    line(c,'M-8 -21Q-6 -32 1 -32','#e5fcfc',1.7)
    c.restore()
  }
  oval(c,-2,0,9,9,steel(c,-10,10),outline,3)
  oval(c,-6,0,4.7,6,'#fd9c19',outline,2)
  c.restore()
}

function tail(c) {
  // Stabilising fins, prop shaft and annular drive.
  path(c,'M-69 4Q-93 -26 -105 -47Q-102 -52 -82 -48Q-64 -37 -53 -15L-54 11Z',
    yellow(c,-49,-8),outline,4)
  path(c,'M-101 -45L-94 -32  -77 -41 -83 -47Q-97 -50 -101 -45Z','#ff5226')
  line(c,'M-99 -46L-86 -46','#ffb681',2.4)
  path(c,'M-66 6L-101 40Q-94 46 -81 42L-47 20Z',yellow(c,13,42),outline,4)
  box(c,-120,-10,37,22,5,steel(c,-10,12),outline,3)
  box(c,-114,-15,10,32,4,steel(c,-15,17),outline,2.5)
  path(c,'M-101 -19Q-110 0 -101 22L-72 29 -70 -25Z',yellow(c,-21,20),outline,3)
  for (let i=0;i<3;i++) {
    place(c,-96+i*6,0)
    path(c,'M0 -17Q-5 1 0 19L4 19Q0 1 4 -17Z','#6f360e')
    line(c,'M1 -14Q-1 1 1 12','#242f36',2)
    c.restore()
  }
}

function tower(c) {
  // Periscope with an enamel-red hood.
  line(c,'M-13 -54V-79Q-13 -88 -4 -88H13',outline,19)
  line(c,'M-13 -54V-79Q-13 -88 -4 -88H13',chrome(c,-21,-5),13)
  line(c,'M-16 -66V-80Q-15 -91 -6 -91H7','#e4ffff',2.4)
  box(c,-23,-76,20,6,1.5,steel(c,-77,-69),outline,1.8)
  box(c,0,-98,19,21,5,vgrad(c,-99,-78,'#ffb543','#ff3728','#a61319'),outline,3)
  oval(c,16,-87.5,6.4,10.6,steel(c,-98,-77),outline,2.8)
  oval(c,17,-87,4.2,7.7,vgrad(c,-96,-81,'#5afcff','#146688','#012241'),outline,1.8)
  oval(c,16.5,-91,1.5,2.8,'#dfffff')
  line(c,'M4 -95H11','#ffecc1',2)
  // Antenna.
  line(c,'M-43 -43L-58 -76',outline,5)
  line(c,'M-44 -44L-59 -77','#9dc6cc',2)
  dot(c,-59,-77,6,vgrad(c,-84,-71,'#ffab7f','#ff3217','#821029'),outline,2.6)
  dot(c,-61,-79,1.7,'#fff')
  path(c,'M-57 -40L-48 -56Q-41 -63 -28 -63L5 -64Q18 -63 25 -53L28 -41Z',
    yellow(c,-64,-43),outline,3.5)
  line(c,'M-42 -57L-31 -60 4 -60','#fffde3',2.2)
  box(c,-32,-67,38,6,2.7,steel(c,-67,-61),outline,2.3)
  for(let i=0;i<3;i++) box(c,-33+i*8,-56,5,7,2,'#412c1d')
  box(c,34,-61,26,12,4,steel(c,-61,-48),outline,3)
  path(c,'M37 -62L38 -68Q39 -78 47 -78Q55 -78 56 -68L57 -62Z',
    vgrad(c,-77,-61,'#ffba76','#ff4638','#a40920'),outline,2.8)
  line(c,'M41 -67Q41 -73 45 -74','#fff9d5',2.4)
}

function winch(c) {
  path(c,'M-33 46L30 45 23 67 -21 69Z','#0d223c',outline,4)
  box(c,-24,53,48,24,5,steel(c,53,78),outline,3)
  for(let i=-2;i<=2;i++) {
    box(c,i*6-3.5,54,7,21,3,steel(c,54,76),outline,1.2)
  }
  for(const side of [-1,1]) {
    place(c,side*24,62,side,0,1)
    path(c,'M-6 -11H9L6 11 1 15H-7Z',yellow(c,-10,15),outline,3.3)
    bolt(c,0,5,2.8)
    c.restore()
  }
}

function faceGlass(c) {
  place(c,52,-2)
  // Warm cowl and concentric machined frame around the pressure glass.
  oval(c,0,2,59.5,58.6,vgrad(c,-58,61,'#fffeb0','#ffc118','#ef8106','#9e3504','#ff8a08'),outline,3.4)
  oval(c,1,1,53.7,53.3,vgrad(c,-51,54,'#e2ffff','#689eb7','#173454','#396784','#0e2441'),outline,3.6)
  oval(c,2,2,47.2,46.7,'#051829','#02152c',2)
  for(let i=0;i<12;i++) {
    const a = TAU*(i+.5)/12
    bolt(c,1+50.8*Math.cos(a),1+50.1*Math.sin(a),2.12)
  }
  const lens = rad(c,13,17,64,'#052439','#03243e','#075373','#16aac8','#90f9ff')
  oval(c,2,1.5,44.5,43.8,lens,'#00162c',1.9)
  path(c,'M-40 1Q-28 -44 9 -40Q33 -36 41 -14Q22 -27 0 -20Q-22 -14 -40 1Z',
    grad(c,1,-40,4,-4,'#f1ffffa8','#92ffff41','#78faff09'))
  path(c,'M-37 16Q-8 48 37 19Q29 40 1 43Q-24 44 -37 16Z',vgrad(c,14,45,'#12fafa00','#18a6bc56','#4dffffcf'))
  path(c,'M-38 -9Q-31 -35 -1 -38C5 -38 3 -34 -1 -33Q-24 -29 -31 -10Q-36 -2 -38 -9Z','#dcffffdf')
  oval(c,-18,-20,9,3.8,'#fdffffc9',null,0,-.63)
  oval(c,9,-33,4.8,2.3,'#efffffbd',null,0,.18)
  line(c,'M27 31Q37 25 40 13','#c5ffffcf',2.1)
  line(c,'M-45 -32Q-28 -56 3 -56','#fffbd3',2.2)
  c.restore()
}

function drawHull(c) {
  tail(c)
  tower(c)
  // Keel under the bright enamel pressure vessel.
  path(c,'M-90 -5C-88 -41 -60 -51 -24 -54L38 -56C109 -53 130 45 41 58Q-8 67 -57 48Q-84 35 -90 -5Z',
    vgrad(c,-51,58,'#507c91','#233c5a','#14294c','#071b32'),outline,5)
  path(c,'M-88 8C-95 -26 -71 -50 -35 -52Q-4 -56 39 -56C84 -57 120 12 70 37Q33 57 -26 44Q-68 38 -88 8Z',
    grad(c,-5,-52,-9,48,'#fff895',[.22,'#ffda1b'],[.55,'#ffab05'],[.82,'#ef6b03'],'#b53302'),outline,3.8)
  path(c,'M-77 -25Q-60 -48 -26 -48L13 -50Q-5 -41 -9 -31Q-45 -39 -77 -18Z','#fff98483')
  path(c,'M-77 13Q-40 36 0 27Q12 45 33 47Q-47 50 -77 13Z','#ff680363')
  path(c,'M-34 44Q-8 53 24 53L30 57Q0 62 -35 51Z','#366382')
  line(c,'M-73 -30Q-59 -44 -28 -47 M-22 -47L-9 -48','#ffffcf',3.2)
  line(c,'M-80 -5Q-82 1 -78 11L-70 16 M-57 37Q-36 45 -15 46','#8a300d',1.2)
  // A dorsal rail and slit vents.
  line(c,'M-66 -40L-59 -51 -40 -54 -32 -48',outline,4.6)
  line(c,'M-65 -42L-58 -51 -40 -53 -35 -50','#cee8e4',2.2)
  for(let j=0;j<3;j++){
    const x=-78+5.4*j
    line(c,'M'+x+' -13l-2 12','#ffe300',4.7)
    line(c,'M'+x+' -14l-2 12','#3c3031',4.2)
  }
  for(const [x,y] of [[-51,-33],[-12,-33],[-17,25],[-56,23],[-70,9],[-19,-21],[-14,4]]) bolt(c,x,y,2.15,true)
  // Side porthole.
  place(c,-41,-6)
  dot(c,0,1,20.2,'#a84908',outline,3.3)
  dot(c,0,0,19.6,steel(c,-20,20),outline,2.6)
  dot(c,0,0,14.4,vgrad(c,-14,12,'#0ffaff','#127fa0','#092b4f','#0a5672'),outline,2.7)
  path(c,'M-13 1Q-11 -13 3 -12L9 -9Q-1 -8 -10 6Z','#7cfff4a0')
  line(c,'M-9 -5Q-6 -10 -2 -10','#fff',2.7)
  for(let i=0;i<6;i++) bolt(c,17*Math.cos(i*PI/3),17*Math.sin(i*PI/3),1.65)
  c.restore()
  // Dive plane and a short black-and-yellow caution strip.
  path(c,'M-28 20L-66 16Q-73 17 -72 22L-57 35Q-42 41 -26 31Z',yellow(c,16,38),outline,2.8)
  line(c,'M-65 19L-36 22','#fff097',2.2)
  for(let j=0;j<3;j++) {
    place(c,-8+j*8,39)
    path(c,'M0 -6H4L0 4H-4Z','#5d330b')
    c.restore()
  }
  faceGlass(c)
  winch(c)
  // Stern and bow lights.
  oval(c,-79,12,5.5,7,steel(c,5,20),outline,2)
  dot(c,-80,12,3.6,'#66fff4')
  place(c,93,32,.98,.39)
  box(c,-8,-10,18,23,4,steel(c,-10,13),outline,3)
  oval(c,8,1,8,12.7,brass(c,-12,13),outline,2.6)
  oval(c,10,1,6,9,'#fffeae','#ffe37e',2)
  c.restore()
}

export function submarine(c,x,y,s,a,t,cheery = false,spool = 0) {
  place(c,x,y,s,a)
  propeller(c,t)
  const small=s<.66
  sprite(c,small?'smallSub':'submarine',288,214,0,0,1,0,drawHull,small?1.9:3)
  if(spool){
    // Reel highlights move with the cable, reversing when a capture is made.
    for(let n=-2;n<=2;n++){
      const dy=(spool*.54+n+36)%18
      const sheen=Math.sin(PI*dy/18)
      oval(c,n*6,55+dy,2.12,1.97,'rgba(202,255,251,'+sheen+')')
      oval(c,n*6,55+(dy+9)%18,2.2,2.1,'#0a334abb')
    }
  }
  const blink = Math.max(.06,Math.min(1,Math.abs((t+.7)%4.6-2.3)*12))
  place(c,59,3)
  for (const i of [-1,1]) {
    const dx=i*16.4
    glow(c,dx,0,15,'#00eeff50')
    if (cheery) {
      place(c,dx,0)
      line(c,'M-6 1Q0 -11 6 1','#80ffff',4.7)
      c.restore()
    } else {
      oval(c,dx,0,5.1,10.6*blink,vgrad(c,-10,9,'#e3ffff','#71fcff','#1fdbea'))
      if(blink>.8) dot(c,dx-1.3,-5,2,'#fff')
    }
    oval(c,dx*1.48,11.3,5.2,2.2,cheery?'#ff9788cd':'#51ebfbbb')
  }
  line(c,'M-5.4 10Q0 16 5.4 10','#9bffff',2.8)
  c.restore()
  const light = .5 + .5 * Math.cos(5 * t)
  c.globalAlpha *= .3 + .7 * light
  glow(c,46,-68,20,'#ff634796')
  dot(c,46,-69,3.6,'#fff79c')
  glow(c,101,36,22,'#ffffbaab')
  c.restore()
}

// The beam, cable, claw and hit point all use the same polar axis.
// Positive angles point right of the vertical.
export function spotlight(c,x,y,angle,len,width,strength=1,warm=false) {
  place(c,x,y,1,-angle)
  c.globalCompositeOperation='screen'
  c.globalAlpha *= strength
  const rgb = warm ? '255,241,137' : '174,255,227'
  const light = (k) => 'rgba('+rgb+','+k+')'
  for (let i=0;i<8;i++) {
    const w = width*(1-i*.052)
    poly(c,[-7,0,7,0,w,len,-w,len],vgrad(c,0,len,light(.21),[.2,light(.083)],[.65,light(.038)],light(0)))
  }
  poly(c,[4,0,6,0,width*.96,len,width*.89,len],vgrad(c,0,len,light(.13),light(0)))
  glow(c,0,10,38,warm?'#ffe56cbd':'#cbfffbad')
  c.restore()
}

function link(c) {
  box(c,-4,-8,8,16,4,null,outline,5.8)
  box(c,-4,-8,8,16,4,null,chrome(c,-5,5),3.3)
  line(c,'M-4 1V-3Q-4 -6 -2 -7 M4 1V-3','#e9ffff',1.3)
  line(c,'M.5 6V15',outline,6.3)
  line(c,'M.5 5V15',steel(c,5,15),3.8)
  line(c,'M0 6V11','#f1ffff',1)
}
export function chain(c,x,y,angle,len,s=1) {
  if (len<=0) return
  place(c,x,y,s,-angle)
  const h=len/s
  const n = Math.max(1,Math.round(h/21))
  c.scale(1,h/(21*n))
  line(c,'M0 0V'+(21*n),outline,4.5)
  for(let i=0;i<n;i++) {
    sprite(c,'chain-link',20,40,0,i*21+7,1,0,link,3)
  }
  c.restore()
}

function prong(c) {
  path(c,'M-10 -31L-35 -13Q-40 -9 -36 1L-31 18 -17 27 -22 13 -23 -4 -4 -18Z',
    grad(c,-27,-27,-21,23,'#e1ffff','#9bc8d7','#4a80a2','#d4f7fb','#728bb1'),outline,3.6)
  path(c,'M-32 -9L-18 -22 -9 -20 -26 -3 -27 13 -30 11Z','#2e506d')
  line(c,'M-34 -8L-16 -25 M-34 1L-30 15 -21 23','#e9ffff',2.3)
  dot(c,-30,-6,4.5,outline)
  bolt(c,-30,-6,3.3)
}
function grip(c) {
  box(c,-7,-56,14,18,3,chrome(c,-8,8),outline,3.2)
  box(c,-10,-53,20,7,2.6,steel(c,-53,-46),outline,2.6)
  path(c,'M-13 -43L13 -43 19 -34 13 -20 6 -16 -6 -16 -13 -20 -19 -34Z',
    yellow(c,-43,-18),outline,3.5)
  line(c,'M-13 -40H12','#fff897',2.1)
  path(c,'M-15 -35H-9L-13 -27Z M-4 -35H2L-3 -25H-9Z M7 -35H13L8 -25H2Z M14 -30L15 -35 16 -32Z','#3c3034')
  box(c,-14,-25,28,10,4,steel(c,-25,-16),outline,2.2)
  dot(c,0,-22,8,steel(c,-30,-13),outline,2.5)
  dot(c,0,-22,4.5,'#ffb408',outline,1.8)
  dot(c,-1,-23,1.8,'#ffffa9')
}
export function claw(c,x,y,s,angle,closed = 0,level = 0) {
  place(c,x,y,s,-angle)
  if (level===2) {
    path(c,'M-6 -25L-6 -2 0 13 6 -2 6 -25Z',chrome(c,-6,6),outline,3.4)
  }
  for(const side of [-1,1]) {
    place(c,0,0,side*(1+.09*level),0,1)
    c.translate(-8,-24)
    c.rotate(.26-closed*.38)
    c.translate(8,24)
    sprite(c,'prong',92,78,0,0,1,0,prong,3)
    if(level>0) {
      path(c,'M-25 -7L-17 7 -19 -4 -12 -16Z',steel(c,-16,4),outline,2.2)
    }
    c.restore()
  }
  sprite(c,'grip',48,70,0,-30,1,0,pen=>{pen.translate(0,30);grip(pen)},3)
  c.restore()
}
