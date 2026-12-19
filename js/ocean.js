import { PI, clamp, place, grad, vgrad, rad, path, line, poly, oval, dot, box, glow, surface, randomSource, sprite } from './paint.js'
import { chest, coin, gem, crystal } from './treasure.js'
import { coral, leaves, tubes, starfish, rockShelf, oceanStone, shadowStone, seagrass, bluegrass } from './reef.js'

import { zones } from './catalog.js'
export function homeLayout(h) {
  const y = h - clamp(183+(h-640)*.23,183,218), s = clamp((y-16)/610,.68,1.14)
  return {y,s, subY: y - 299*s + Math.max(0,.94-s)*62, logoY: y - 498*s}
}

function surfaceWaves(c,h,r) {
  const blueGradient = rad(c,146,-18,303,'#ecfffff7','#5dfff676','#0fdfe500')
  c.fillStyle = blueGradient
  c.fillRect(0,0,390,h)
  // Long irregular reflections just underneath the sea surface.
  for (let i=0;i<120;i++) {
    const x=r(-90,420), y=r(0,1)**2*106-6
    const w=r(9,78), v=r(.6,4.2)
    c.globalAlpha=(1-y/116)*r(.13,.56)
    const col=i%4===1?'#078dba':'#c5ffff'
    place(c,x,y,1,r(-.16,.12))
    path(c,'M0 0q'+(w*.23)+' '+v+' '+(w*.47)+' '+(-v)+'l'+(w*.53)+' '+(v*.55)+'q'+(-w*.48)+' '+(v*2.1)+' '+(-w)+' '+(v*.45),col)
    c.restore()
  }
  c.globalAlpha=1
  for(let j=0;j<5;j++){
    const y=j*12+4
    const p = new Path2D()
    let u=-80
    p.moveTo(u,y)
    while(u<400) {
      let w=r(26,89)
      p.quadraticCurveTo(u+w*.6,y+r(-12,-2),u+w,y+r(-5,9))
      u+=w
    }
    line(c,p,'#edffff46',r(1,2.6))
  }
}
function rays(c,h,r,color,shallow) {
  const u = shallow?140:200
  for(let i=0;i<34;i++) {
    const a=r(-.86,.91),o=r(-82,83)
    const x= u + a*169 + o
    const width= r(4,45),len=r(.41,1.06)*h
    c.globalAlpha=r(.022,.145)*(shallow?1:.49)
    const spread=width*r(1,4)
    poly(c,[x,-1,x+width,-1,x+a*len+width+spread,len,x+a*len-spread,len],vgrad(c,0,len,color,color+'00'))
  }
  c.globalAlpha=1
}
function shadowFish(c,x,y,s,a,color,dir=1) {
  place(c,x,y,s*dir,a,s)
  path(c,'M-10 0 Q-8 -3 -4 -3L-2 -5 2 -3 6 -.6 10 -3 9 0 10 4 6 1 2 3 -1 3 -2 4 -3 3Q-9 3 -10 0Z',color)
  c.restore()
}
function school(c,x,y,seed,n,s,color,dir,span=99) {
  const r=randomSource(seed)
  for(let i=0;i<n;i++) {
    const u=r(0,span)
    shadowFish(c,x+u*dir,y+u*.1+r(-7-u*.27,7+u*.27),r(.25,.85)*s,r(-.32,.18)*dir,color,dir)
  }
}

function rayFish(c,x,y,s,a,col) {
  place(c,x,y,s,a)
  path(c,'M-39 1Q-39 -3 -27 -5C-24 -8 -7 -33 3 -34Q4 -24 10 -15L27 -6 68 -16Q84 -19 101 -18C81 -17 51 -7 29 -2C20 4 12 13 8 32Q0 32 -22 10Q-32 10 -36 6L-44 11Q-46 6 -39 1Z',col)
  path(c,'M-28 -5Q-43 -10 -46 -5Q-42 -3 -35 3Z',col)
  c.restore()
}

export function clownFish(c,x,y,s,a,blue = false) {
  place(c,x,y,s,a)
  const t = blue ? '#ffff34' : '#ff9022', dark='#072946'
  path(c,'M-15 0Q-33 -15 -33 -4L-33 5Q-30 13 -15 3Z',t,dark,2)
  line(c,'M-30 -4L-19 1 -30 4',blue?'#ffc910':'#f1570c',1.9)
  path(c,'M-14 -5Q-3 -21 6 -14L15 -8M-9 6Q-9 15 -3 16L9 9',t,dark,2)
  const shape='M-20 2Q-10 -15 8 -11Q22 -8 22 3Q20 11 6 12Q-9 11 -20 2Z'
  path(c,shape,blue?vgrad(c,-11,12,'#38faff','#266bee','#1955d3','#51caff'):vgrad(c,-11,12,'#ffdf6a','#ff8319','#ff4809','#ffa532'),dark,2)
  c.save()
  c.clip(new Path2D(shape))
  if(blue) {
    path(c,'M20 10Q13 -6 -7 -3Q-3 1 5 2Q-9 6 -18 1L-10 -11Q12 -18 20 10Z','#081c4d')
  } else {
    for (const d of ['M-3 -15Q-11 3 1 15L-6 15Q-17 0 -10 -15Z','M14 -13Q3 -4 10 14L4 15Q-3 -2 6 -14Z','M-16 -6Q-19 1 -13 9L-19 7 -21 -3Z']) {
      path(c,d,'#fffbf3',dark,1.4)
    }
    line(c,'M-12 -6Q-1 -12 7 -9','#ffffae8c',1.8)
  }
  c.restore()
  path(c,'M3 3Q-5 -1 -9 5Q-8 10 2 7Z',blue?'#ffec1b':'#f97d16',dark,1.1)
  dot(c,14,-.5,3.85,'#fff',dark,1.4)
  dot(c,14.8,-.7,2.5,dark)
  dot(c,15.5,-1.7,.96,'#fff')
  line(c,'M17 5Q20 6 21 4',dark,1.1)
  c.restore()
}

function waterDepth(c,h,zone,home) {
  const z = zones[zone],r=randomSource(756+zone*2)
  c.fillStyle=vgrad(c,0,h,...z.water)
  c.fillRect(0,0,390,h)
  if(zone===0) surfaceWaves(c,h,r)
  else {
    glow(c,195,110,310,z.ray+'4d')
    glow(c,191,h*.64,249,z.rim+'38')
  }
  rays(c,h,r,z.ray,zone===0)
  if(home) {
    glow(c,160,263,275,'#0ee9ff68')
    glow(c,40,404,229,'#1bdcf52e')
  }
  const depth = home?homeLayout(h).y:h-116
  if(zone===0) {
    rayFish(c,351,depth*.424,.9,-.2,'#00609874')
    rayFish(c,45,depth*.507,.56,.34,'#005e936d')
    school(c,4,depth*.376,1,14,1.09,'#035b929e',1)
    school(c,253,depth*.631,15,10,1.02,'#03418396',1,136)
    school(c,111,depth*.641,137,9,.7,'#03468299',-1)
    if(home) school(c,327,67,311,9,.83,'#08799ca0',1)
  } else {
    school(c,70,depth*.38,23,12,.72,'#030f358f',-1)
    school(c,269,depth*.33,79,11,.86,'#05113188',1)
  }
  // Soft vignette gives the air-lit centre of the water column more depth.
  c.fillStyle = grad(c,0,0,390,0,'#00184247',[.15,'#06163d00'],[.85,'#06163d00'],'#00113753')
  c.fillRect(0,0,390,h)
  for(let i=0;i<300;i++) {
    const y=r(30,depth)
    dot(c,r(0,390),y,r(.25,1.45),z.fleck+(i%3?'43':'82'))
  }
}

function coralCanyon(c,bottom,home) {
  const r=randomSource(389)
  const depth = home ? 1 : .65
  for(let pass=0;pass<3;pass++) {
    const col=['#076daa','#085293','#083875'][pass]
    c.save()
    c.globalAlpha=.62+pass*.12
    for(const side of [-1,1]) {
      place(c,side===1?0:390,bottom,side,0,1)
      const width=(.96-.19*pass)*depth
      let y= -r(260,405)+pass*44
      for (let i=0;i<5;i++) {
        const x=(36+i*40+r(-25,26))*width
        y+=r(20,83)
        const cap = new Path2D()
        cap.moveTo(x-74,y+3)
        cap.lineTo(x-21,y-5)
        cap.lineTo(x+4,y-3)
        cap.lineTo(x+17,y+5)
        cap.lineTo(x+16,y+11)
        cap.lineTo(x+9,y+19)
        cap.lineTo(x+1,y+70)
        cap.lineTo(x+32,y+140)
        cap.lineTo(x+45,0)
        cap.lineTo(-76,0)
        cap.lineTo(-82,y+28)
        cap.closePath()
        path(c,cap,col)
        if(i%2) coral(c,x-22,y+1,r(32,90),i*120+side,col)
        leaves(c,x,y+4,r(27,65),pass*12+i,col)
        for(let j=0;j<6;j++) {
          oval(c,x-r(0,37),y+r(-11,2),r(4,21),r(2,8),col)
        }
      }
      c.restore()
    }
    c.restore()
  }
  if(home) glow(c,190,bottom-172,155,'#009ac862')
}

export function homeReef(c,h) {
  const {y,s} = homeLayout(h)
  place(c,0,y,1)
  const r=randomSource(133)
  // Mid-water silhouettes and outcrops.
  leaves(c,363,-118,117*s,26,bluegrass,-.5)
  leaves(c,4,-156,109*s,7,bluegrass,.37)
  coral(c,398,-126,111*s,38,'#085389',-.43)
  coral(c,19,-88,103*s,303,'#084282',.76)
  rockShelf(c,373,-130,94,239,37,oceanStone,1,-.18)
  rockShelf(c,-7,-154,106,231,56,oceanStone,1,.06)
  coral(c,388,-117,97*s,22,'rose',-.24)
  coral(c,6,-140,72*s,19,'orange',.04)
  leaves(c,367,-84,85,39,seagrass,-.28)
  leaves(c,21,-88,87,276,seagrass,.05)
  for(let j=0;j<3;j++) {
    const x=j*135+62
    rockShelf(c,x,-36+r(-39,3),184,105,j*10+4,oceanStone,1,r(-.17,.15))
  }
  rockShelf(c,323,-80,182,142,30,shadowStone,1,-.11)
  rockShelf(c,253,-52,146,116,28,oceanStone)
  rockShelf(c,56,-96,127,102,28,shadowStone,1,.21)
  tubes(c,374,-81,1.24,1,'lilac',.09)
  tubes(c,71,-80,1.03,11,'lilac',-.22)
  coral(c,11,-88,104*s,57,'rose',.22)
  leaves(c,124,-40,74,11,seagrass,.15)
  coral(c,201,-32,58,17,'#095485',-.23)
  glow(c,290,-94,131,'#ffbe254b')
  // A little spill of coins and stones in front of the chest.
  for(let i=0;i<23;i++) {
    coin(c,r(222,367),r(-67,-32),r(4,10),r(-.53,.45),r(.23,.56),false)
  }
  place(c,290,-94,.94,-.074)
  chest(c,true)
  c.restore()
  for(let i=0;i<29;i++) {
    const x=r(153,351),y=-35+Math.abs(x-272)*.082+r(-9,8)
    coin(c,x,y,r(5,12),r(-.42,.39),r(.29,.67),false)
  }
  for(let i=0;i<5;i++)coin(c,212+Math.cos(i)*1.9,-35-i*4,12,-.04,.43,false)
  coin(c,241,-46,12,.27,.86)
  coin(c,190,-38,11,-.37)
  for (const [x,y,s,a,k] of [[160,-33,.45,-.4,'cyan'],[267,-35,.54,-.18,'ruby'],[332,-50,.48,.37,'emerald']]) {
    place(c,x,y,s,a)
    gem(c,k)
    c.restore()
  }
  rockShelf(c,65,-64,126,91,28,oceanStone,1,.19)
  rockShelf(c,7,-41,131,150,211,shadowStone,1,.06)
  rockShelf(c,390,-50,105,106,476,oceanStone,1,-.23)
  starfish(c,84,-54,.98,.54)
  leaves(c,35,-23,66,30,bluegrass,-.1)
  tubes(c,7,-39,1.14,37,'orange',.29)
  coral(c,375,-20,82,25,'rose',-.38)
  leaves(c,133,2,59,36,bluegrass)
  leaves(c,381,1,72,34,seagrass,-.6)
  for(let i=0;i<6;i++) {
    rockShelf(c,76*i,-18+r(-5,23),r(70,122),106,12+i,shadowStone,1,r(-.18,.19))
  }
  c.fillStyle = vgrad(c,-29,78,'#03142d00','#031730e6','#03152e')
  c.fillRect(0,-29,390,109)
  c.fillStyle = vgrad(c,78,218,'#03152e','#031126')
  c.fillRect(0,78,390,178)
  c.restore()
}

function bubblesSprite(c) {
  const g = rad(c,0,0,10,'#a7f8ff05',[.7,'#89ecff16'],[.9,'#69edff73'],'#e7ffffbf')
  dot(c,0,0,9.7,g,'#a0f8ff92',.65)
  oval(c,-4.2,-5.3,3.15,1.9,'#fff',null,0,-.72)
  dot(c,.7,-7.3,.99,'#ffffffbc')
  line(c,'M3 7.4Q6 6.4 7.2 3.9','#96faffda',1.2)
}
export function bubble(c,x,y,r) {
  sprite(c,'bubble',22,22,x,y,r*.1,0,bubblesSprite)
}

export function background(h,zone,home,density) {
  const board=surface(390,h,density)
  const c=board.getContext('2d')
  waterDepth(c,h,zone,home)
  if(home) {
    coralCanyon(c,homeLayout(h).y,true)
    homeReef(c,h)
  } else {
    diveReef(c,h,zone)
  }
  return board
}

export function plankton(c,h,zone,t,home=false) {
  const z=zones[zone]
  const maxY = home?homeLayout(h).y:h-99
  const r=randomSource(710)
  const n = zone===0?43:72
  c.save()
  for(let i=0;i<n;i++) {
    const x=r(0,390)+Math.sin(t*r(.34,1.05)+i)*r(2,10)
    const y=maxY-((t*r(6,17)+r(0,maxY))%maxY)
    c.globalAlpha = .6+.35*Math.sin(i+t*1.74)
    if(i%4===0) glow(c,x,y,5,z.fleck+'91')
    dot(c,x,y,r(.5,1.8),z.fleck)
  }
  c.imageSmoothingQuality='medium'
  for(let i=0;i<28;i++) {
    const x=r(0,390)+Math.cos(t*r(.8,1.25)+i)*8
    const y=maxY-((t*r(11,31)+r(0,maxY))%maxY)
    c.globalAlpha=(i%3 ? 0.61:.91)*(home?1:.68)
    bubble(c,x,y,r(1.7,5.2))
  }
  c.restore()
}
export function trail(c,x,y,s,t) {
  c.save()
  for(let i=0;i<15;i++){
    const age=((t*.52+i/15)%1)
    c.globalAlpha = Math.min(1,(1-age)*1.52)
    const u=x-(age*87+Math.sin(i*4.6+age*4)*12)*s
    const v=y-(age*age*114+Math.sin(i+age)*20)*s
    bubble(c,u,v,s*(1.4+(i*17%7))*(.6+age))
  }
  c.restore()
}

const crystalStone = ['#8979ed','#5143b1','#30287d','#1b1754','#070b2c']
const basalt = ['#ae6258','#743f51','#412540','#26182e','#120d21']
const trench = ['#38868c','#245363','#143343','#0a2430','#020f22']
function shallows(c,b) {
  coralCanyon(c,b+27,false)
  glow(c,190,b-297,219,'#139fee67')
  const rng=randomSource(281)
  // Both banks of the trench frame, rather than obscure, the swing arc.
  for(const side of [-1,1]) {
    place(c,side===1?0:390,b,side,0,1)
    const delta = side>0?0:59
    leaves(c,-4,-336+delta,85,16,bluegrass,.28)
    coral(c,-7,-312+delta,66,14,'#026297',.44)
    rockShelf(c,-18,-322+delta,72,282,9,oceanStone,1,.08)
    leaves(c,-16,-225-delta,63,14,seagrass,.27)
    rockShelf(c,-22,-223-delta,103,191,9,shadowStone,1,.11)
    coral(c,0,-198-delta,58,42,'#24558e',.4)
    leaves(c,0,-120,85,256,bluegrass,.03)
    leaves(c,34,-42,59,44,seagrass,.1)
    coral(c,1,-69,91+delta*.45,1287,side===1?'rose':'orange',.14)
    rockShelf(c,-21,-98,81,149,186,oceanStone,1,.14)
    tubes(c,18,-34,.98,3,'lilac',.24)
    leaves(c,9,-13,66,10,seagrass,-.12)
    c.restore()
  }
  for(let i=0;i<11;i++) {
    const x=39*i
    const y=b+9-Math.pow((x-192)/193,2)*34+rng(-4,5)
    if(i%2) coral(c,x,y+8,rng(33,68),123*i,'#0e4b74')
    else leaves(c,x,y+9,42,i,bluegrass)
    rockShelf(c,x,y,rng(75,110),121,i,oceanStone,1,rng(-.15,.15))
  }
  coral(c,254,b+17,52,45,'rose',.06)
  coral(c,38,b,54,551,'orange',.3)
  tubes(c,373,b-1,.87,55,'rose',-.22)
  leaves(c,153,b,43,13,seagrass,0,7)
  starfish(c,81,b-3,.71,.6)
}
function crystalBank(c,x,y,s,seed,color='amethyst') {
  const r=randomSource(seed)
  place(c,x,y,s)
  glow(c,0,-43,94,color==='amethyst'?'#aa47ffae':'#00ffee91')
  for (let i=0;i<8;i++) {
    const a = (i-3.5)*.3
    crystal(c,r(-21,21),r(0,7),r(8,16),r(70,124)*(1.04-Math.abs(a)*.5),a,color)
  }
  for(let j=0;j<4;j++) crystal(c,r(-13,13),7,r(5,11),r(19,56),r(-1.1,1.1),color)
  c.restore()
}
function grotto(c,b) {
  const r=randomSource(4712)
  for(let j=0;j<2;j++) {
    c.save()
    c.globalAlpha=.19+.16*j
    for(let i=0;i<17;i++) {
      const x=r(-17,401),h=r(52,307)
      crystal(c,x,b,26,h,r(-.62,.62),'amethyst')
    }
    c.restore()
  }
  // Indigo mist between distant crystal spires and mineable clusters.
  c.fillStyle=vgrad(c,b-360,b,'#0b125800','#0f145787','#0f104cbb')
  c.fillRect(0,b-360,390,360)
  for(let i=0;i<23;i++) {
    const x=r(-15,415)
    const h=18+Math.pow(Math.abs(x-180)/200,2)*141
    crystal(c,x,0,r(12,32),r(.75,1.35)*h,PI+r(-.22,.22),'amethyst')
  }
  for(const dir of [-1,1]) {
    place(c,dir===1?0:390,b,dir,0,1)
    for(let i=0;i<7;i++) {
      const x=r(-28,-3),y=-110*i
      if(i%2) crystalBank(c,x+9,y+46,.93,55+i)
      rockShelf(c,x,y,r(64,101),165,22+i,crystalStone,1,r(-.35,.41))
      leaves(c,x,y+7,51,i,['#c290ff','#702ed1','#271563'],.17)
    }
    c.restore()
  }
  glow(c,195,214,185,'#3576fd43')
  c.fillStyle=grad(c,0,0,390,0,'#0c12560d','#10116032','#0c0b5b0d')
  c.fillRect(0,0,390,b)
  for(let i=0;i<8;i++) {
    const x=i*62-19
    const y=b+26-r(-15,29)
    crystalBank(c,x,y,r(.43,.93),i+33,i%3===1?'cyan':'amethyst')
    rockShelf(c,x,y-8,109,98,i,crystalStone)
  }
}

function pillar(c,x,y,w,h,a,r,far) {
  place(c,x,y,w/50,a,w/50)
  h*=50/w
  const edge = far?'#281a3d':'#180f25'
  const lit = far?'#704054':'#a54d39'
  const base = far?'#442443':'#322034'
  box(c,-21,0,42,h,2,grad(c,-20,0,23,0,lit,base,edge,base),edge,1.2)
  for(let i=0;i<4;i++) {
    const u=i*10-18
    box(c,u,11,5,h-16,2,edge)
    box(c,u+5,11,1.6,h-16,1,lit)
  }
  for(let i=1;i<Math.ceil(h/55);i++) {
    const y=i*55
    line(c,'M-21 '+y+'h42',edge,2.5)
    const x=r(-18,18)
    path(c,'M'+x+' '+y+'l8 4 -3 3 13 11 -18 -9 4 -5Z',edge)
  }
  for(const [x,y,w,h] of [[-24,5,48,6],[-28,-5,56,11],[-30,-9,60,5]]) {
    box(c,x,y,w,h,1.5,vgrad(c,y,y+h,lit,base,edge),edge,1.6)
  }
  line(c,'M-26 -8H25',far?'#704556':'#ff9967',1.4)
  c.restore()
}
function magma(c,x,y,w,h,seed) {
  const r=randomSource(seed)
  place(c,x,y,w/100,0,h/100)
  const crack = new Path2D()
  crack.moveTo(46,4)
  for(let i=0;i<11;i++){
    const x=r(16,84)
    crack.lineTo(x,9*i+8)
  }
  line(c,crack,'#ff30002b',24)
  line(c,crack,'#ff43005d',11)
  line(c,crack,'#ff6916',5)
  line(c,crack,'#ffde66',1.65)
  c.restore()
}
function ruins(c,b) {
  const r=randomSource(900)
  glow(c,162,b-12,305,'#ff2500a0')
  // A half-buried arch behind the row of broken pillars.
  c.save()
  c.globalAlpha=.55
  place(c,210,b-179,.97,-.19)
  for(let i=0;i<13;i++){
    place(c,0,0,1,Math.PI*(i-6)/13)
    path(c,'M-15 -132L-18 -167H18L14 -132Z',vgrad(c,-167,-132,'#895258','#48243b','#30142d'),'#381931',2)
    line(c,'M-12 -164H13','#bd7560',1.4)
    if(i%3===0)path(c,'M0 -159L6 -151 0 -142 -6 -151Z',null,'#ffa34676',2)
    c.restore()
  }
  c.restore()
  c.restore()
  c.globalAlpha=.55
  for(let i=0;i<7;i++) {
    const y=b-r(212,408)
    pillar(c,i*69,y,35,b-y,r(-.22,.14),r,true)
  }
  c.globalAlpha=1
  for(const dir of [-1,1]) {
    place(c,dir===1?0:390,b,dir,0,1)
    pillar(c,26,-(dir>0?433:363),54,445,dir>0 ? 0.16:.06,r,false)
    for(let i=0;i<5;i++){
      rockShelf(c,r(-33,1),-i*75-52,86,132,i+12,basalt,1,.25)
      if(i%2) magma(c,-4,-i*75-49,32,67,77+i)
    }
    c.restore()
  }
  c.fillStyle=vgrad(c,b-158,b,'#ff590000','#ff550042','#ffb43285')
  c.fillRect(0,b-158,390,158)
  oval(c,199,b+13,233,28,'#ffd439')
  for(let i=0;i<51;i++){
    const x=r(0,390),y=b-r(12,153)
    glow(c,x,y,7,'#ff56009f')
    dot(c,x,y,r(.4,1.7),'#ffc455')
  }
  for(let i=0;i<11;i++) {
    const x=i*40
    const y=b-r(-4,49)
    glow(c,x,y,93,'#ff41009f')
    rockShelf(c,x,y,63,105,121+i,basalt,1,r(-.32,.25))
    magma(c,x-26,y,47,85,350+i)
    if(i%3===0) crystalBank(c,x,y+22,.49,22,'ruby')
  }
}

function leviathan(c,x,y,s) {
  place(c,x,y,s,-.16)
  const bone=vgrad(c,-52,70,'#ffdf87','#bd8f50','#795832')
  const edge='#463433'
  for(let i=0;i<16;i++) {
    const a=i*.154, t=.97-i*.034
    const u=139*Math.sin(a)+59, v=154-158*Math.cos(a)
    place(c,u,v,t,a)
    path(c,'M-10 0Q-6 39 -18 63C-31 96 -57 124 -68 131Q-28 117 -9 72Q3 41 6 0Z',bone,edge,1.8)
    path(c,'M-18 -1L-9 -20 7 -56 3 -16 14 -10 12 12 -8 19Z',bone,edge,2.3)
    oval(c,-4,1,8,5,edge)
    line(c,'M-12 -6L-2 -24','#ffe093',2.4)
    c.restore()
  }
  path(c,'M-114 27Q-88 -8 -37 -33Q-7 -57 48 -23L54 11 40 36 6 30 -19 15 -69 32Z',bone,edge,4.5)
  oval(c,-7,-9,22,18,'#07171d',edge,3,-.26)
  oval(c,-55,3,10,6,'#143033',edge,1.4,-.65)
  line(c,'M-103 22Q-65 -13 -35 -28 M-25 -33Q-2 -48 32 -28','#ffedab',2.5)
  line(c,'M12 -24Q-8 -37 -24 -15 M19 -1L29 19 M20 -17L42 -5 36 1 M-59 -1L-76 22 M-51 12L-35 5','#754c32',1.9)
  line(c,'M-63 4L-79 16 M2 12Q23 5 17 -7','#ffcc66',1.5)
  line(c,'M-31 -27L-26 -23 -20 -25 -19 -21 M-11 13L-6 17 -7 19 -1 25 M31 -16L22 -15 29 -10','#433825',1.45)
  path(c,'M19 24Q0 69 -103 77L-87 85Q4 87 48 25Z',bone,edge,3)
  for(let j=0;j<10;j++) {
    const x=-94+10*j,y=27-Math.max(0,j-2)*2
    poly(c,[x,y,x+10,y-1,x+4,y+(j%2?18:10)],bone,edge,1.1)
    const y2=77-j*j*.35
    poly(c,[x,y2,x+9,y2-2,x+2,y2-(j%2?11:19)],bone,edge,1.2)
  }
  c.restore()
}
function trenchWall(c,b) {
  const r=randomSource(124)
  c.fillStyle=vgrad(c,b-490,b,'#02133000','#03121d64','#06122a17')
  c.fillRect(0,b-490,390,490)
  glow(c,186,b-229,260,'#ffc55730')
  c.save()
  c.globalAlpha=.44
  leviathan(c,123,b-351,1.04)
  c.restore()
  for(const dir of [-1,1]) {
    place(c,dir===1?0:390,b,dir,0,1)
    for(let i=0;i<6;i++) {
      const x=r(-29,-12),y=-i*103
      rockShelf(c,x,y-45,105,137,78+i,trench,1,.26)
      coral(c,x+4,y-29,r(64,107),i+14,i%2?'#168681':'#845837',.6)
      for(let j=0;j<6;j++) {
        const u=r(0,36),v=y-r(8,67)
        glow(c,u,v,17,'#14ffdb5b')
        dot(c,u,v,r(.91,2.47),'#4affcf')
      }
    }
    c.restore()
  }
  for(let i=0;i<41;i++) {
    const x=r(0,390),y=b-r(6,95)
    line(c,'M'+x+' '+(b+19)+'Q'+(x-22)+' '+(b-16)+' '+x+' '+y,vgrad(c,y,b,'#64ffe3','#13737f'),1.4)
    oval(c,x,y,4,6,'#12edc6','#a9ffeb',.88,.41)
    glow(c,x,y,16,'#15fff4ac')
  }
  for(let i=0;i<7;i++) {
    const x=i*66,y=b+r(-24,7)
    if(i%3) tubes(c,x,y,1,41,'cyan')
    else coral(c,x,y,85,25,'#997030')
    rockShelf(c,x,y,112,101,22+i,trench)
  }
}
function diveReef(c,h,zone) {
  const b=h-110
  ;[shallows,grotto,ruins,trenchWall][zone](c,b)
  c.fillStyle = vgrad(c,b-38,b+34,'#02112a00','#02142c75','#02112a')
  c.fillRect(0,b-38,390,149)
}

export function driftingLife(c,h,t,zone) {
  if(zone===0) {
    const x=(t*8+235)%470-40
    c.save()
    c.globalAlpha=.43
    for(let i=0;i<6;i++) shadowFish(c,x-i*18,196+Math.cos(t*.83+i*2)*15+i*6,.39+.11*i,.08,'#005c89',-1)
    c.restore()
  }
  if(zone!==1&&zone!==3)return
  const col=zone===1?'#fca4ff':'#36ffe3'
  c.save()
  c.globalAlpha=.56
  for(let i=0;i<4;i++) {
    const x=(i%2?341:52)+Math.sin(t*.65+i)*22
    const y=h-100-((t*9+i*115)%(h-83))
    place(c,x,y,.58+i*.11)
    const a=Math.sin(t*2.1+i)
    glow(c,0,0,28,col+'65')
    for(let j=-2;j<=2;j++) {
      const v=j*5
      line(c,'M'+v+' 0q'+(a*11)+' 6 1 '+(26-Math.abs(j)*5),vgrad(c,0,22,col,col+'11'),1.7)
    }
    c.scale(1+a*.071,1-a*.12)
    path(c,'M-16 0C-16 -21 16 -21 16 0Q10 5 5 1Q0 5 -5 1Q-10 5 -16 0Z',vgrad(c,-14,3,col,col+'20'),col,1)
    c.restore()
  }
  c.restore()
}

// Low-contrast continuation of the water beyond the glass on wide screens.
export function outerBanks(c,w,h) {
  const s=Math.min(1.35,h/820)
  for(const dir of [-1,1]){
    place(c,dir>0?0:w,h,dir*s,0,s)
    c.globalAlpha=.36
    const shift=dir===1?0:74
    rayFish(c,140+shift,-481+shift,1.42,-.19,'#031730')
    rayFish(c,312+shift,-540+shift,.67,-.22,'#031730')
    school(c,221,-346-2*shift,dir+36,16,1.6,'#021832',-1,196)
    for(let i=0;i<4;i++){
      c.globalAlpha=.27
      const x=120*i,y=-124+i*49+shift*.33
      if (i%2) coral(c,x,y,115,i+11,'#010d22',.42)
      else leaves(c,x,y,124,i+9,'#010e21',-.12)
      oval(c,x,y+65,147,91,'#010b1d',null,0,.31)
    }
    c.restore()
  }
}
