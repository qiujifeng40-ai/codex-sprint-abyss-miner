import { PI, TAU, place, clamp, mix, rad, vgrad, poly, line, dot, label, glow, spark, sprite, randomSource } from './paint.js'
import { coin, treasure, chest } from './treasure.js'
import { bubble } from './ocean.js'

export function arc(c,x,y,to,seed) {
  const r=randomSource(seed)
  const d=new Path2D()
  d.moveTo(x,y)
  for(let i=1;i<8;i++) {
    d.lineTo(mix(x,to.x,i/8)+r(-6,6),mix(y,to.y,i/8)+r(-6,6))
  }
  d.lineTo(to.x,to.y)
  line(c,d,'#04d3ff47',7)
  line(c,d,'#38edff',2.3)
  line(c,d,'#efffff',.94)
  spark(c,to.x,to.y,4,'#ceffff')
}

export class Effects {
  constructor() {this.clear()}
  clear() {
    this.list=[]
    this.shake=0
  }
  advance(dt) {
    this.shake*=Math.exp(-dt*9)
    for (const e of this.list) {
      if(e.type==='blast'&&e.age<=0&&e.age+dt>0) this.shake=11
      e.age+=dt
    }
    this.list=this.list.filter(e=>e.age<=e.life)
  }
  add(type,data={}) {
    const {delay=0}=data
    const fx=(kind,life,info={},wait=delay)=>this.list.push({...data,...info,type:kind,life,age:-wait})
    const burst=(count,kind,speed,color,gravity=170)=>{
      for(let i=0;i<count;i++){
        const a=Math.random()*TAU,k=speed*(.39+.7*Math.random())
        fx(kind,.38+Math.random()*.48,{
          vx:Math.cos(a)*k,vy:Math.sin(a)*k-53,size:1.3+Math.random()*3.4,
          spin:(Math.random()-.5)*16,color:Array.isArray(color)?color[i%color.length]:color,gravity
        })
      }
    }
    switch(type){
      case 'fire':
        burst(6,'bubble',38,'',-110)
        break
      case 'hit':
        fx('ring',.3,{size:35,color:'#fcffa6'})
        this.shake=data.type==='rock'?2.8:1.5
        burst(9,'dust',78,['#ffd94d','#f2fffe','#8bcad1'])
        break
      case 'miss':
        burst(6,'bubble',65,'',-60)
        if(data.combo>1) fx('words',.77,{text:'连击中断',tint:'#c4eef6'})
        break
      case 'blast':
        fx('blast',.63)
        burst(34,'dust',221,['#ffb42f','#ff5b25','#ffffff'])
        burst(19,'ember',160,['#ffb520','#ffe950','#ff741f'])
        if(data.barrel)burst(18,'coin',150,'',225)
        break
      case 'break':
        burst(9,'debris',118,data.type==='rock'?['#223d5a','#69859c','#a9ccdb']:['#ff7912','#ffe949','#fffda5'],300)
        break
      case 'earn':
        // Keep short, consecutive payouts on separate sides of the cable.
        if(data.y<300){
          const previous=this.list.findLast(e=>e.type==='reward'&&e.age<.95)
          const right=previous?previous.x<195:data.x>195
          fx('reward',1.25,{x:right?292:98})
        } else fx('reward',1.25)
        burst(10,'coin',68,'',183)
        burst(12,'dust',106,['#fff2a6','#ffcb16','#ffee69'])
        break
      case 'discard':fx('words',.79,{text:'炸碎！',tint:'#ffab58'});break
      case 'pull':
        fx('attracted',.23,{item:data.type})
        burst(6,'dust',89,['#c2ffff','#52fefc'])
        break
      case 'emptyTnt':
        this.list=this.list.filter(e=>!e.hint)
        fx('words',1,{hint:true,text:data.text,tint:'#ffedb0'})
    }
  }
  render(c,h,hook) {
    const words=[]
    for(const e of this.list){
      if(e.age<0) continue
      if(e.type==='reward'||e.type==='words'){
        words.push(e)
        continue
      }
      const p=e.age/e.life
      if(e.type==='blast') {
        place(c,e.x,e.y)
        const s=1-(1-p)**3
        const radius=Math.max(.01,e.radius*s)
        c.globalAlpha=1-p
        c.fillStyle=rad(c,0,0,radius,'#fffddd','#ffc341cc','#ff3d0085','#ff893820')
        dot(c,0,0,radius,c.fillStyle)
        dot(c,0,0,radius,null,'#fff29c',4*(1-p))
        dot(c,0,0,radius*.76,null,'#ff7033dd',8*(1-p))
        c.globalAlpha=Math.max(0,1-p*2)
        for(let i=0;i<15;i++){
          const a=i*TAU/15
          const t=i%2===0 ? 0.86:1.18
          place(c,0,0,1,a)
          poly(c,[-15,0,0,radius*t,15,0],vgrad(c,0,radius,'#ffffff','#ffeb5b61'))
          c.restore()
        }
        c.restore()
      } else if(e.type==='attracted') {
        const k=1-(1-p)**2
        const x=mix(e.x,hook.x,k),y=mix(e.y,hook.y,k)
        if(p<.69)arc(c,x,y,hook,Math.floor(e.age*79))
        glow(c,x,y,21,'#43fffdda')
        treasure(c,e.item,x,y,e.r*(1-p*.68),e.angle+p*1.2,e.variant)
      } else if(e.type==='ring'){
        dot(c,e.x,e.y,e.size*(p+.32),null,e.color,3*(1-p))
      } else {
        const x=e.x+e.vx*e.age,y=e.y+e.vy*e.age+.5*e.gravity*e.age*e.age
        c.save()
        c.globalAlpha=Math.min(1,(1-p)*2)
        if(e.type==='bubble') bubble(c,x,y,e.size)
        else if(e.type==='coin') {
          sprite(c,'coinFx',18,18,x,y,.66+e.size*.093,e.spin*e.age,ctx=>coin(ctx,0,0,5,.2,.64,false))
        } else if(e.type==='debris') {
          place(c,x,y,e.size*(1.4-p),e.spin*e.age)
          poly(c,[-1,-.7,.3,-1,1,.4,0,1,-.9,.8],e.color,'#082442',.35)
          c.restore()
        } else if(e.type==='ember') {
          dot(c,x,y,e.size*1.6,e.color)
          dot(c,x,y,e.size*.8,'#fff2a9')
        } else spark(c,x,y,e.size*1.28,e.color,e.spin*e.age)
        c.restore()
      }
    }
    for(const e of words){
      const p=e.age/e.life
      const k=Math.min(1,p*9)
      const x=clamp(e.x,89,301)
      const y=clamp(e.y,282,h-178)-p*60
      place(c,x,y,(.62+.38*k+.13*Math.sin(k*PI)))
      c.globalAlpha=Math.min(1,4*(1-p))
      if(e.type==='reward') {
        if(e.reason)label(c,e.reason,0,-24,15,'#ffffbe','#3d200b',4)
        const amount='+'+e.gold
        const left=-amount.length*7.3
        if(e.box) {
          const scale=.245+.11*Math.sin(Math.min(1,p*3.1)*PI)
          sprite(c,'open'+e.relic,154,156,left-12,0,scale,-.17,ctx=>chest(ctx,true,e.relic),1.3)
          spark(c,left-8,-12,4+Math.cos(p*25)*2)
        } else coin(c,left-7,0,9)
        label(c,amount,8,2,25,'#86420c','#29192a',5)
        label(c,amount,8,0,25,vgrad(c,-12,10,'#ffffd9','#ffe539','#ffaf0b'),'#56220a',2.65)
        if(e.air||e.bombs) {
          const air=e.air?'氧气 +'+e.air+'秒':''
          const bombs=e.bombs?'炸药 +'+e.bombs:''
          label(c,[air,bombs].filter(Boolean).join('  '),0,25,16,'#91ffed','#052846',4)
        }
      } else label(c,e.text,0,0,16,e.tint,'#051e3f',4)
      c.restore()
    }
  }
}
