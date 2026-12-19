import { PI, place, mix, clamp, grad, rad, vgrad, line, dot, oval, box, glow, spark, label, sprite } from './paint.js'
import { plankton, trail, driftingLife, bubble } from './ocean.js'
import { spotlight, chain, submarine, claw } from './vessel.js'
import { coin, treasure, treasures } from './treasure.js'
import { isRare } from './catalog.js'
import { arc } from './effects.js'

function drawTarget(c,o,t) {
  const {x,y,r,type,id,angle,variant}=o
  const lum=treasures[type][1]
  const flare=.5+.5*Math.sin(t*2.8+id*3.21)
  if(lum) {
    c.save()
    // A smooth aura contains no hard edges. Bilinear filtering is sufficient.
    c.imageSmoothingQuality='low'
    c.globalAlpha=(o.loose ? 0.62:.9)*(.69+.31*flare)
    sprite(c,'aura'+type,136,136,x,y,r/30,0,ctx=>{
      glow(ctx,0,0,67,lum+'ab')
      glow(ctx,0,0,43,lum+'c1')
    },1.3)
    c.restore()
  }
  const twitch=o.loose?Math.sin(t*1.4+id)*1.4:0
  treasure(c,type,x,y+twitch,r,angle,variant)
  if(lum&&flare>.5&&type!=='barrel') {
    spark(c,x-r*.48,y-r*.66,r*.31*(flare-.5)*2,'#fffce1',.18)
  }
  if(type==='barrel') {
    const u=x+r*(.47*Math.cos(angle)+1.37*Math.sin(angle)),v=y-r*(1.37*Math.cos(angle)-.47*Math.sin(angle))
    glow(c,u,v,14,'#ff8322b3')
    spark(c,u,v,5.4+Math.cos(t*16)*1.7,'#ffffbd',t*3)
  }
}
function radar(c,game) {
  const {d,g}=game
  const age=d.elapsed-d.scan
  if(age>3.05)return
  c.save()
  if(age<1.48) {
    const r=Math.max(2,(g.floor-g.pivot+45)*age*.83)
    c.globalAlpha=clamp((1.46-age)*2.3,0,1)
    dot(c,195,g.pivot,r,rad(c,195,g.pivot,r,'#63ffed00',[.8,'#62ffdf05'],'#8effe849'),'#7affd7',1.8)
    dot(c,195,g.pivot,Math.max(1,r-11),null,'#68ffcb91',1.7)
  }
  c.globalAlpha=clamp((3.05-age)*3,0,1)
  for (const o of d.field) {
    if(!isRare(o)||Math.hypot(o.x-195,o.y-g.pivot)>(g.floor-g.pivot+45)*age*.83)continue
    const r=o.r+5,x=clamp(o.x,33,357)
    place(c,x,o.y)
    for(let i=0;i<4;i++) {
      place(c,0,0,1,i*PI/2)
      const edge='M'+(r-8)+' '+r+'h8v-9'
      line(c,edge,'#082d4a',3.1)
      line(c,edge,'#76ffdf',1.7)
      c.restore()
    }
    const estimate=game.estimate(o)
    const w=estimate>=1000?56:47
    box(c,-w/2,-r-17,w,17,5,'#04233df4','#62eaca',1)
    coin(c,-w/2+8,-r-9,5.2)
    label(c,String(estimate),6,-r-7.5,12,'#fff077')
    c.restore()
  }
  c.restore()
}

function cableLight(c,game,t) {
  const {point,g,hook:h}=game,{x,y}=point
  const idle=h.mode==='swing'
  spotlight(c,195,g.pivot,h.angle,Math.max(h.len+162,346),82,idle ? 0.91:.82)
  if (idle) {
    const len=Math.min(138,game.limit-g.rest-15)
    place(c,x,y,1,-h.angle)
    for(let i=0;i<6;i++) {
      const u=24+((t*38+i*20)%120)
      c.globalAlpha=Math.min(1,Math.max(0,(len-u)/71))
      dot(c,0,u,1.85,'#f3ffff','#25859cbd',.8)
    }
    c.restore()
  }
}
function drawWinch(c,game,t) {
  const {d,g,point:p,hook:h,run:a}=game
  const idle=h.mode==='swing',reel=h.mode==='reel',hit=h.mode==='hit'
  const shake=hit?Math.sin(h.age*42)*2.6:reel?1.2*Math.cos(h.age*32):0
  const mx=195+Math.sin(h.angle)*shake
  const sy=g.pivot-74*g.ship+(idle?Math.sin(t*2)*1.9:shake)
  const tilt=idle?Math.sin(t*2.1)*.02:Math.sin(h.angle)*.037
  const s=.55*g.k
  const first=h.cargo[0]
  const close=idle||h.mode==='cast'?0:hit?Math.min(1,h.age*9):1
  const span=first?mix(s,clamp(first.r/25,s,1.19),close):s
  if(first&&game.magnet&&reel){
    c.save()
    c.globalAlpha=.74
    const r=game.magnet
    dot(c,p.x,p.y,r,rad(c,p.x,p.y,r,'#4affff27',[.8,'#80ffee06'],'#44ffff37'),'#7ae9fdab',1.25)
    for(let i=0;i<3;i++) {
      const u=(d.elapsed*1.64+i/3)%1
      c.globalAlpha=.4*(1-u)
      dot(c,p.x,p.y,r*(1-u),null,'#6cfff7',1.7)
    }
    c.restore()
    if(d.elapsed-d.boost<.32) arc(c,mx,g.pivot,p,Math.floor(t*33))
    if(h.speed>20) {
      place(c,p.x,p.y,1,-h.angle)
      for(let i=0;i<6;i++) {
        place(c,(i%2?-1:1)*(14+Math.floor(i/2)*4),12)
        line(c,'M0 0V'+(40+19*Math.cos(t*22+i)),vgrad(c,0,55,'#cbfcff','#28ffff00'),2.2)
        c.restore()
      }
      c.restore()
    }
  }
  if(h.mode==='cast'||h.mode==='empty'){
    place(c,p.x,p.y,1,-h.angle)
    for(let i=0;i<3;i++) {
      const dy=(i*18+((t*186)%18))*(h.mode==='cast'?-1:1)
      bubble(c,Math.cos(t*20+i)*9,dy,1.8)
    }
    c.restore()
  }
  chain(c,195,g.pivot,h.angle,h.len-49*span,.46)
  if(first) {
    const k=reel?1:Math.min(1,h.age*8.9)
    for(let i=h.cargo.length-1;i>=0;i--) {
      const item=h.cargo[i], extra=i!==0
      if(item.pulled)continue
      const side=i%2?-1:1,off=first.r+(i>2?13:4)
      const dx=extra?side*off:Math.sin(h.angle)*span*3
      const dy=extra?-9:span*5
      treasure(c,item.type,mix(item.x,p.x+dx,k),mix(item.y,p.y+dy,k),
        item.r*(extra ? 0.78:1),item.angle+Math.sin(t*7)*.07,item.variant)
    }
  }
  claw(c,p.x,p.y,span,h.angle,close,a.gear.grab)
  trail(c,mx-116*g.ship,sy,g.ship,t)
  submarine(c,mx,sy,g.ship,tilt,t,d.elapsed-d.flash<.86,idle?0:h.len)
  place(c,195,g.pivot+2,1,-h.angle)
  oval(c,0,0,6,3,'#fffebc','#bf8b2e',1)
  glow(c,0,1,18,'#fff983cf')
  c.restore()
}

export function drawDive(c,h,game,bg,fx,reduced) {
  const {d}=game,t=d.elapsed
  c.save()
  const kick=reduced?0:fx.shake
  if(kick>.25) {
    c.translate(Math.cos(t*196)*kick,Math.sin(t*158)*kick)
    c.drawImage(bg,-kick,-kick,390+kick*2,h+kick*2)
  } else c.drawImage(bg,0,0,390,h)
  driftingLife(c,h,t,d.zone)
  plankton(c,h,d.zone,t)
  cableLight(c,game,t)
  for(const item of d.field) drawTarget(c,item,t)
  radar(c,game)
  drawWinch(c,game,t)
  fx.render(c,h,game.point)
  c.restore()
  if(d.time<=10&&!d.cleared) {
    c.save()
    c.globalAlpha=.58+.3*Math.cos(t*PI*2)
    c.fillStyle=grad(c,0,0,390,0,'#ff291960',[.11,'#ff304000'],[.89,'#ff304000'],'#ff291960')
    c.fillRect(0,0,390,h)
    c.restore()
  }
}
