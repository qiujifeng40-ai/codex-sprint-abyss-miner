import { place, spark, glow, clamp } from './paint.js'
import { homeLayout, plankton, trail, bubble, clownFish } from './ocean.js'
import { submarine, spotlight, chain, claw } from './vessel.js'
import { treasure } from './treasure.js'
import { logo } from './logo.js'

export function drawHome(c,h,t,backdrop) {
  c.drawImage(backdrop,0,0,390,h)
  const {y,s,subY,logoY} = homeLayout(h)
  plankton(c,h,0,t,true)
  const offset = Math.sin(t*1.24)*4
  const angle=.087+Math.sin(t*1.18)*.026
  const swing=.18+Math.cos(t*1.24)*.14
  const k=s*.99
  const sx=174+Math.sin(t*.9)*5-Math.max(0,s-1)*34,sy=subY+offset
  const ax=sx-Math.sin(angle)*74*k,ay=sy+Math.cos(angle)*74*k
  const len=93*k
  const x=ax+len*Math.sin(swing),v=ay+len*Math.cos(swing)
  spotlight(c,sx+95*k,sy+42*k,.78+Math.sin(t*.96)*.11,241,75,.87,true)
  spotlight(c,ax,ay,swing,211,88,.64,true)
  trail(c,sx-112*k,sy-9*k,s,t)
  chain(c,ax,ay,swing,len-45*k,k*.75)
  glow(c,x,v,86*k,'#ffc31a8a')
  treasure(c,'gold',x,v+2*k,28*k,-swing+.14,1)
  claw(c,x,v,k*1.02,swing,.93)
  submarine(c,sx,sy,k,angle,t)
  const p=Math.sin(t*.72)
  clownFish(c,80+9*p,y-199*s+5*p,.86*s,-.11+Math.cos(t)*.13)
  clownFish(c,42+5*p,y-222*s+3*p,.54*s,-.14+Math.cos(t)*.08)
  place(c,346-4*p,y-230*s+6*p,-1,0,1)
  clownFish(c,0,0,.68*s,.06+.08*p,true)
  c.restore()
  for(const [u,w,q] of [[107,y-213*s,4],[112,y-223*s,2.6],[321,y-240*s,4],[68,224,5],[353,216,8],[21,125,5],[325,50,5],[96,y-126*s,6]]) {
    bubble(c,u+2*p,w+4*Math.sin(t*1.14+u),q)
  }
  for(const [u,w,q] of [[x-14,v-16,11],[x+24,v+3,7],[302,y-135,9],[202,y-55,6],[242,y-108,8],[326,y-89,6]]) {
    spark(c,u,w,q*(.67+.32*Math.sin(t*3.5+u)),'#fffecd',.07)
  }
  logo(c,195,logoY,clamp(s*1.05,.8,1.01))
}
