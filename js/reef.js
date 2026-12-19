import { PI, TAU, grad, vgrad, line, path, dot, oval, place, randomSource } from './paint.js'

const palettes = {
  rose: ['#671a57','#c52454','#ff5c62','#ffa47f','#ffe8a1'],
  orange: ['#852357','#e73b32','#ff7b2a','#ffc344','#fff8b5'],
  lilac: ['#331c70','#742faa','#cf54e7','#ff94ed','#ffe3fb'],
  cyan: ['#063566','#006c8a','#0db9b0','#3dffcb','#cdfff1']
}

// Branches are tapered ribbons with rounded tips. Each branch is outlined only
// on its outside, letting the junctions read as a single piece of growing coral.
export function coral(c,x,y,size,seed,palette,a=0) {
  const r=randomSource(seed), it=palettes[palette]
  const roots=[]
  function fork(u,v,ang,len,w,generations) {
    const k = len*r(.34,.63), mid = ang+r(-.55,.55)
    const m = u+Math.sin(mid)*k,n = v-Math.cos(mid)*k
    const ex=m+Math.sin(ang)*(len-k),ey=n-Math.cos(ang)*(len-k)
    const thick = w*r(.62,.9)
    roots.push([u,v,m,n,ex,ey,w,thick])
    if(generations>0) {
      const dir = ang>.8?-1:ang<-.8?1:r(0,1)<.5?-1:1
      fork(ex,ey,ang*r(.55,.92)+r(-.23,.23),len*r(.69,.97),w*.78,generations-1)
      fork(m,n,ang*.91+r(.45,1.25)*dir,len*r(.75,.98),w*.67,generations-1)
      if (generations===1 && r()>.37) {
        fork(ex,ey,ang-r(.62,1.07)*dir,len*.52,w*.63,0)
      }
    }
  }
  for(let i=-1;i<=1;i++) fork(0,0,i*.84+r(-.22,.22),r(22,30),6.3,4)
  place(c,x,y,size/100,a)
  for(let pass=0;pass<(it?3:1);pass++) {
    for(const [u,v,m,n,ex,ey,w,h] of roots) {
      const stroke = it ? (pass===0?it[0]:pass===1?vgrad(c,ey-1,v+3,it[2],it[1]):it[3]) : palette
      const d = new Path2D(), bias = pass===2?w*.45:0
      d.moveTo(u-bias,v)
      d.quadraticCurveTo(m-bias,n,ex-bias,ey)
      path(c,d,null,stroke,pass===2?w*.38:w+h+(it&&pass===0?1.85:0))
      if(pass===2) {
        dot(c,ex-bias,ey-h*.48,h*.42,it[4])
        if(r()>.38) dot(c,ex,ey+h*.6,h*.33,it[1])
      }
    }
  }
  c.restore()
}

export function leaves(c,x,y,size,seed,palette,angle=0,n=11) {
  const r=randomSource(seed)
  place(c,x,y,size/100,angle)
  for (let i=0;i<n;i++) {
    const a = (i*2/(n-1)-1)*1.11+r(-.16,.14)
    const h = (1.08-.32*Math.abs(a))*r(.65,1.36)
    const s = r(.5,1.22)*(r()>.5?1:-1)
    place(c,0,0,s,a,h)
    const d='M0 1C-14 -12 -5 -35 -11 -51Q-20 -78 1 -99 Q-6 -87 5 -64C18 -36 -5 -27 0 1Z'
    if(typeof palette==='string') path(c,d,palette)
    else {
      path(c,d,vgrad(c,-90,0,...palette),palette[palette.length-1],.8)
      path(c,'M0 -4Q5 -33 -6 -58Q-11 -73 0 -98Q-15 -77 -10 -55Q-4 -30 0 -4Z',palette[0]+'92')
      line(c,'M-6 -83Q-9 -70 -5 -56Q0 -40 1 -31',palette[0],1)
    }
    c.restore()
  }
  c.restore()
}

export function tubes(c,x,y,s,seed,scheme='lilac',angle=0) {
  const r = randomSource(seed), b=palettes[scheme]
  place(c,x,y,s,angle)
  for(const [u,v,a,k] of [[-14,-3,-.33,.85],[3,0,.15,1.05],[14,2,.55,.76],[-4,6,-.12,.71]]){
    place(c,u,v,k,a)
    const h=r(32,52)
    path(c,'M-7 0Q-13 -16 -10 '+(-h)+'H10 Q12 -21 8 0Q0 5 -7 0Z',
      grad(c,-10,0,11,0,b[1],b[3],b[2],b[1],b[0]),b[0],1.4)
    for(let i=0;i<14;i++){
      const ox=r(-8.5,8.5),oy=r(-h+7,-4), radius=r(.45,1.77)
      oval(c,ox,oy,radius*.8,radius,b[1]+'a8',b[3]+'73',.6)
    }
    oval(c,0,-h,11.5,5.7,b[3],b[0],1.1)
    oval(c,0,-h-.5,8.4,3.45,vgrad(c,-h-4,-h+4,b[0],b[1]))
    line(c,'M-9 '+(-h-1)+'q5 -6 16 -2',b[4],1.35)
    c.restore()
  }
  c.restore()
}

export function starfish(c,x,y,s,a) {
  place(c,x,y,s,a)
  const d=new Path2D()
  d.moveTo(0,-19)
  for(let i=0;i<5;i++) {
    const a=i*TAU/5, b=a+PI/5, k=b+PI/5
    d.bezierCurveTo(Math.sin(a+.21)*16,-Math.cos(a+.21)*16,
      Math.sin(b-.2)*5,-Math.cos(b-.2)*5, Math.sin(b)*7,-Math.cos(b)*7)
    d.quadraticCurveTo(Math.sin(k-.27)*16,-Math.cos(k-.27)*16,
      Math.sin(k)*19,-Math.cos(k)*19)
  }
  path(c,d,vgrad(c,-12,16,'#ffc864','#ff6642','#ae1d48'),'#762049',1.6)
  for(let i=0;i<5;i++) {
    place(c,0,0,1,i*TAU/5)
    for(let j=0;j<4;j++)dot(c,0,-3.5-3*j,1.3-.18*j,'#ffe78c')
    c.restore()
  }
  c.restore()
}

// Sandstone shelves are stacked, hand-cut polygons. Strata in the distance
// drop most of the fine detail and contrast to preserve the water's haze.
export function rockShelf(c,x,y,w,h,seed,colors,details=1,a=0) {
  const r=randomSource(seed), [rim,top,lit,base,dark]=colors
  place(c,x,y,w/100,a,h/66)
  const face = 'M-47 10L-32 0 -17 -1 9 -4 34 0 46 7 51 18 44 37 34 60 -39 66 -46 36 -51 25Z'
  path(c,face,grad(c,-13,2,11,49,lit,base,dark),dark,1.3)
  path(c,'M-51 25L-32 14 -24 21 -29 36 -21 59 -39 66 -46 36Z',base)
  path(c,'M-24 21L-7 16 21 21 19 40 -29 36Z',base+'7b')
  path(c,'M31 10L46 7 51 18 44 37 34 60 21 40Z',dark+'96')
  path(c,'M-47 10L-32 0 -17 -1 9 -4 34 0 46 7 26 14 7 14 -6 18 -32 14Z',vgrad(c,-3,16,rim,top,lit))
  path(c,'M-47 10L-32 0 -17 -1 9 -4 29 0 -5 2 -34 8Z',rim+'a6')
  if(details) {
    path(c,'M-47 10L-32 14 -24 21 -4 18 -19 20 -31 25 -36 18Z',lit+'a5')
    path(c,'M34 0L46 7 27 14 15 13 31 9Z',top)
    line(c,'M-26 16L-13 22 -16 29 -3 35 M27 14L20 20 25 29 M-36 25L-27 29',dark+'cc',1.03)
    for(let i=0;i<19;i++) {
      const u=r(-41,40),v=r(0,18)+Math.abs(u)*.075, k=r(.5,3.6)
      oval(c,u,v,k,k*.51,(i%3?lit:rim)+'a3',null,1,r(-.5,.5))
    }
  }
  c.restore()
}
export const oceanStone = ['#53cacc','#288fa6','#166482','#11365c','#051735']
export const shadowStone = ['#237b9e','#26547a','#163760','#101d43','#040f29']
export const seagrass = ['#68ffe0','#0cbb99','#07758c','#063961']
export const bluegrass = ['#269bb6','#12558b','#123462','#051634']
