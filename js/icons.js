import { place, grad, vgrad, rad, path, line, box, dot, oval, glow, spark, bolt, label, setup } from './paint.js'
import { coin, coinStack, chest } from './treasure.js'
import { claw } from './vessel.js'

const navy='#061f3d', rim='#0a3358'
const white = c=>vgrad(c,-18,18,'#fff','#dffaff','#91dcff')
const gold = c=>vgrad(c,-18,19,'#fffdb0','#ffdb22','#ff9206','#ffcd28')
const alloy = c=>vgrad(c,-17,18,'#efffff','#b5d9e6','#6397c1','#35618c','#8ec2d8')
const brass = c=>grad(c,-18,0,18,0,'#db5f08','#ffc014','#fff594','#ffbd0a','#cf5203')
const fire = c=>vgrad(c,-17,18,'#ffef7c','#ff9037','#f11d27','#8e1130')
const ics = {
  help(c) {
    const d='M-13 -8Q-12 -19 0 -19Q15 -20 14 -8C14 1 4 1 4 7H-4Q-4 0 1 -3Q9 -10 1 -11Q-4 -11 -5 -7Z'
    path(c,d,white(c),rim,2)
    dot(c,0,15,5.3,'#ccf7ff',rim,2)
  },
  sound(c,silent=false) {
    path(c,'M-20 -6H-13L-3 -15Q2 -19 2 -14V14Q2 19 -3 15L-13 6H-20Q-22 6 -22 3V-3Q-22 -6 -20 -6Z',white(c),rim,2.4)
    if(silent) {
      line(c,'M9 -6L20 6M20 -6L9 6','#ffb48a',4.5)
    } else {
      for (const d of ['M8 -7Q15 0 8 7','M14 -13Q27 0 14 13']) {
        line(c,d,rim,6.2)
        line(c,d,white(c),4)
      }
    }
  },
  silent(c){ics.sound(c,true)},
  pause(c) {
    box(c,-13,-16,10,32,3.5,white(c),rim,2)
    box(c,3,-16,10,32,3.5,white(c),rim,2)
  },
  home(c){
    path(c,'M-16 0V17H-5V5H5V17H16V0L0 -13Z',white(c),rim,2)
    line(c,'M-20 0L0 -17 20 0','#fff',5)
  },
  close(c) {
    line(c,'M-11 -11L11 11 M11 -11L-11 11',white(c),7.4)
  },
  play(c) {
    const shape='M-13 -15Q-13 -22 -6 -18L17 -4Q23 0 17 4L-6 18Q-13 22 -13 15Z'
    c.translate(0,2)
    path(c,shape,'#fff8a3')
    c.translate(0,-2)
    path(c,shape,vgrad(c,-16,16,'#401f0c','#713212'),'#552307',1.4)
  },
  depth(c){
    const d='M-3 -9H3V-5H11V0H3V12Q10 11 13 6L9 5 20 -2 19 11 16 9Q13 17 0 21Q-13 17 -16 9L-19 11 -20 -2 -9 5 -13 6Q-10 11 -3 12V0H-11V-5H-3Z'
    const b=vgrad(c,-17,22,'#f5ffff','#5af7ff','#1ca3ff')
    path(c,d,b,'#052c55',2)
    dot(c,0,-14,7.2,b,'#05345b',1.3)
    dot(c,0,-14,3.1,navy)
    line(c,'M-17 5Q-12 14 -3 14 M4 14Q12 13 17 5','#bdffff',1.5)
  },
  trophy(c){
    for(const side of [-1,1]) {
      place(c,0,0,side,0,1)
      path(c,'M9 -14H21Q22 2 6 3L7 -1Q16 -3 17 -10H9Z',gold(c),'#9b4e15',1.3)
      c.restore()
    }
    path(c,'M-13 -15Q-13 3 -3 5L-3 11 -11 15H11L3 11V5Q13 1 13 -15Z',brass(c),'#8f420f',1.5)
    box(c,-14,-18,28,5,1.7,gold(c),'#74380a',1.2)
    box(c,-13,14,26,6,1.8,'#e47812','#81350b',1.6)
    box(c,-11,14,22,3,1.5,'#ffdb39')
    path(c,'M0 -12L2 -8 7 -8 3 -5 4 0 0 -3 -4 0 -3 -5 -7 -8 -2 -8Z','#f77a06')
    line(c,'M-11 -16H5','#fffdae',1.6)
    spark(c,13,-14,5)
  },
  coins(c){ coinStack(c,0,1,1.47); spark(c,-10,-10,4.7) },
  coin(c){coin(c,0,-1,18);spark(c,-11,-13,5.7)},
  oxygen(c) {
    place(c,0,1,1,.26)
    box(c,-6,-22,12,4,1,alloy(c),navy,1.5)
    box(c,-4,-19,8,7,2,alloy(c),navy,2)
    box(c,-12,-15,24,34,8,grad(c,-12,0,12,0,'#01a9d6','#78ffff','#08c4ee','#0578c6'),navy,2.4)
    box(c,-11,11,22,8,3,alloy(c),navy,1.7)
    box(c,-13,-8,26,16,3,'#096297',navy,1.2)
    label(c,'O',-2,1,13,'#fff')
    label(c,'2',6,4,7,'#fff')
    line(c,'M-7 -10Q-5 -14 0 -13','#fff',2)
    c.restore()
  },
  combo(c) {
    path(c,'M2 -22Q6 -14 1 -7Q10 -8 12 -14C25 6 13 19 0 20C-15 19 -21 8 -13 -8Q-13 0 -9 0Q-8 -13 2 -22Z',fire(c),'#742041',2)
    path(c,'M1 -5C0 3 -7 2 -7 10Q-6 18 0 18Q11 16 6 4L5 8Q5 1 1 -5Z','#ffef63')
    path(c,'M2 8Q2 12 -3 12Q-5 17 -1 18Q6 18 2 8Z','#fffeda')
  },
  tap(c) {
    line(c,'M-16 -5A11 11 0 1 1 5 -9','#65eaff',3)
    path(c,'M-9 2V-10Q-5 -16 -1 -10V-2Q2 -6 6 -2Q10 -4 13 1Q18 -1 18 6Q18 14 14 20H-5Q-12 15 -18 6Q-20 2 -15 1L-9 6Z',white(c),navy,2)
  },
  clock(c){
    dot(c,0,0,19,alloy(c),navy,2)
    dot(c,0,0,15,white(c),'#265481',2)
    line(c,'M0 -10V0L8 4','#134375',3.5)
    dot(c,0,0,2.5,'#ff5235')
  },
  wrench(c) {
    path(c,'M20 -11Q23 -1 10 3L5 2 -10 19Q-15 23 -20 17Q-22 13 -17 9L0 -5Q-4 -18 11 -21L8 -12 11 -8Z',alloy(c),navy,2)
    path(c,'M11 -21L4 -13 10 -5 20 -11 12 -8 8 -13Z','#f4ffff')
    dot(c,-15,14,2.65,navy)
    line(c,'M-10 9L-1 1','#4883ad',2.4)
    line(c,'M-18 12L-1 -3Q-2 -16 7 -18','#fff',1.74)
  },
  chip(c) {
    for(let i=-1;i<=1;i++) {
      line(c,'M'+i*9+' -19v38 M-19 '+i*9+'h38','#ffcc25',4)
    }
    box(c,-15,-15,30,30,4,alloy(c),navy,2)
    box(c,-10,-10,20,20,3,'#035576',navy,2)
    path(c,'M3 -10L-7 2H-1L-2 10 7 -2H2Z','#62fff2')
  }
}

function dynamite(c) {
  place(c,0,3,.95,.49)
  line(c,'M-1 -13Q-5 -25 6 -23Q12 -22 11 -27',navy,4.4)
  line(c,'M-1 -13Q-5 -25 6 -23Q12 -22 11 -27','#feb23e',2.4)
  glow(c,11,-26,10,'#ff883499')
  spark(c,11,-26,6.2,'#fff260')
  for(const i of [-1,1,0]){
    place(c,9*i,i?0:1.5)
    box(c,-5.4,-14,10.8,31,2,grad(c,-5,0,5,0,'#ab141a','#ff6234','#fe3222','#a70415'),'#541529',1.6)
    oval(c,0,-14,5.3,2.2,'#ff9049','#6e2026',1.2)
    line(c,'M-2 -10V10','#ff9378',1.2)
    c.restore()
  }
  for(const i of [-1,1]) {
    box(c,-16,i*9-2.5,32,5,2,alloy(c),navy,1.5)
  }
  box(c,-13,-6,26,13,1.5,'#ffde74','#5c1d1a',1.6)
  label(c,'TNT',0,1,10.5,'#a52318','#741814',.35)
  c.restore()
}
function magnet(c) {
  place(c,0,1,1,.67)
  const d='M-17 10V-6C-17 -25 17 -25 17 -6V10H7V-6C7 -12 -7 -12 -7 -6V10Z'
  path(c,d,vgrad(c,-19,9,'#ffa98c','#ff3f38','#d31432','#8e1041'),'#370f35',2.3)
  line(c,'M-14 -4C-14 -18 6 -19 10 -12','#ffdc9c',2)
  for (const side of [-1,1]) box(c,side*12-5,6,10,10,1,alloy(c),navy,1.6)
  path(c,'M2 0L-5 12 0 11 -4 23 7 9 2 9Z','#fff174','#8c490b',1)
  c.restore()
}

function reel(c) {
  place(c,0,0,1,-.41)
  box(c,-22,-4,44,9,3,alloy(c),navy,2)
  box(c,-16,-13,32,27,4,alloy(c),navy,2)
  for(let i=-2;i<=2;i++) box(c,5*i-2.7,-12,5.4,24,2,alloy(c),navy,1.13)
  for(const i of [-1,1]) {
    box(c,i*14-4,-18,8,36,3,gold(c),'#532b09',1.9)
    bolt(c,i*14,-12,1.85,true)
  }
  line(c,'M-9 -19l-8 40',navy,3.7)
  line(c,'M-9 -19l-8 40','#b7f2fe',1.84)
  c.restore()
  path(c,'M10 -16L-2 1H4L0 15 16 -5H8Z','#fffa7e','#8e3a00',1.7)
}
function radar(c) {
  dot(c,0,0,21,alloy(c),navy,2.2)
  dot(c,0,0,17,'#073c49',navy,2)
  for(const r of [6,11,16]) dot(c,0,0,r,null,'#228f89',.85)
  line(c,'M-16 0H16 M0 -16V16','#44ac96',1)
  path(c,'M0 0L-5 -15Q6 -20 14 -8Z',grad(c,0,-16,6,-3,'#00ffac0c','#07ffc8c7'))
  line(c,'M0 0L14 -8','#92ffbf',1.8)
  for (const [x,y] of [[-7,7],[7,-8],[-6,-5]]) {
    glow(c,x,y,7,'#43ff8793')
    dot(c,x,y,2.1,'#8affa0')
  }
}
function pressure(c) {
  path(c,'M-13 -9L-17 -15Q-2 -20 13 -17L15 -12 -1 -3Z',alloy(c),navy,2)
  box(c,-14,-21,27,6,2,gold(c),navy,1.5)
  box(c,-21,-2,42,13,3,alloy(c),navy,2.2)
  path(c,'M-17 11V1C-17 -20 17 -20 17 1V11L20 16 18 19H-18L-20 16Z',
    brass(c),navy,2.1)
  dot(c,0,2,13.2,alloy(c),navy,1.4)
  dot(c,0,2,10,rad(c,-5,-4,14,'#7fffff','#0f85b1','#043464'),navy,1.9)
  line(c,'M-7 0Q-6 -4 -2 -4','#edffff',1.72)
  for(const x of [-15,15]) bolt(c,x,15,1.9)
}
function blast(c) {
  path(c,'M-16 -17L-5 -10 1 -22 6 -11 19 -17 14 -5 23 3 13 6 16 21 4 14 -6 21 -10 12 -23 14 -14 2 -22 -7 -11 -6Z','#fb561c','#782031',1.43)
  path(c,'M-11 -11L0 -6 4 -14 7 -4 15 -2 8 4 9 13 1 7 -7 14 -5 5 -16 4 -6 -1Z','#ffc00e')
  spark(c,1,2,10,'#ffffba',.27)
  spark(c,11,-15,4.3)
}
function feather(c) {
  place(c,0,0,1,.72)
  path(c,'M0 16Q-14 7 -12 -3L-6 1 -11 -7Q-9 -17 1 -24Q11 -18 11 -6L6 -2 11 -3Q13 10 0 16Z',white(c),'#084175',1.6)
  path(c,'M1 -24Q11 -18 11 -6L6 -2 11 -3Q13 10 0 16Z','#40c7f8')
  line(c,'M0 25V-15','#0b5a8a',2.1)
  line(c,'M-1 22V-14','#f3ffff',1.2)
  c.restore()
}
Object.assign(ics,{
  tnt:dynamite, magnet, reel, radar, pressure, blast, feather,
  grab(c){claw(c,0,7,.5,-.16,.68,1)},
  treasure(c){
    place(c,0,5,.33,-.14)
    chest(c,true)
    c.restore()
  },
  crit(c) {
    coin(c,0,1,16.5,.19)
    spark(c,11,-12,8)
    spark(c,-15,4,5)
  },
  time(c) {
    place(c,-2,1,.88,-.19)
    ics.oxygen(c)
    c.restore()
    line(c,'M7 -9H20 M13.5 -15V-3',navy,8)
    line(c,'M7 -9H20 M13.5 -15V-3','#80ffab',4.6)
  },
  check(c) {line(c,'M-15 0L-4 12 17 -12','#fff',7)},
  down(c) {
    line(c,'M-11 -11L0 -2 11 -11M-11 1L0 11 11 1',white(c),4.7)
  }
})

export function icon(el,id=el.dataset.icon) {
  if(!ics[id]) throw new Error('没有图标 '+id)
  el.dataset.icon=id
  const c=setup(el,48,48,3)
  c.translate(24,24)
  ics[id](c)
}
export function paintIcons(container=document) {
  container.querySelectorAll('canvas[data-icon]').forEach(el=>icon(el))
}
