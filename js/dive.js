import { gear, chips, layout, makeField, zones, hasValue, multiplier, mineRate } from './catalog.js'

export const AIR = 45
const ARC = 1.235, STEP = 1/120
const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y)

export class Expedition {
  constructor(height, records, emit=()=>{}, rng=Math.random) {
    this.height=height
    this.records=records
    this.emit=emit
    this.rng=rng
    this.g=layout(height)
    this.run=null
  }
  get d() {return this.run.dive}
  get hook() {return this.d.hook}
  get point() {
    const {len,angle} = this.hook
    return {x:195+Math.sin(angle)*len,y:this.g.pivot+Math.cos(angle)*len}
  }
  get factor() {return mineRate(this.d.zone,this.d.round)}
  get limit() {
    const {angle}=this.hook
    return Math.min(182/Math.abs(Math.sin(angle)),(this.g.floor-this.g.pivot-6)/Math.cos(angle))
  }
  get capacity() {return this.run.gear.tnt+2}
  get magnet() {
    const n=this.run.gear.magnet, chips=this.run.chips.magnet
    return (n||chips) ? 31+30*n+36*chips : 0
  }
  get reach() {return this.g.k*(9+8*this.run.gear.grab)}
  get radarTime() {return [0,9,6,4][this.run.gear.radar]}
  get canFire() {return this.run?.phase==='play'&&this.hook.mode==='swing'&&!this.d.cleared}
  get canBomb() {
    return this.run?.phase==='play'&&this.run.bombs>0&&this.hook.cargo.length>0&&['hit','reel'].includes(this.hook.mode)
  }
  start() {
    this.run={
      phase:'ready',coins:0,total:0,bombs:2,
      gear:Object.fromEntries(Object.keys(gear).map(key=>[key,0])),
      chips:Object.fromEntries(Object.keys(chips).map(key=>[key,0]))
    }
    this.launchDive()
  }
  launchDive() {
    const a=this.run
    if(a.phase!=='ready'&&a.phase!=='shop') return false
    const prev=a.dive,zone=a.gear.pressure,round=(prev?.round||0)+1
    const depth = Math.min(zones[zone].max,prev?.zone===zone ? prev.depth+36 : zones[zone].min+36)
    a.phase='play'
    a.bombs=Math.min(this.capacity,a.bombs+1)
    a.dive={
      round,depth,zone,elapsed:0,time:AIR,score:0,hits:0,combo:0,best:0,shots:0,
      nextPulse:.6,scan:-10,alert:11,flash:-1,boost:-1,barrels:0,blasts:0,extraAir:0,cleared:false,
      hook:{mode:'swing',angle:-.48,dir:1,len:this.g.rest,cargo:[],speed:0,age:0},
      field:makeField(this.g,zone,round,this.rng)
    }
    this.records.depth=Math.max(this.records.depth,depth)
    this.emit('dive')
    return true
  }
  resize(h) {
    const old=this.g
    this.height=h
    this.g=layout(h)
    if(!this.run||old.floor===this.g.floor) return
    const k=(this.g.floor-this.g.pivot)/(old.floor-old.pivot)
    const hook=this.hook
    if(hook.mode==='swing') hook.len=this.g.rest
    else {
      const x=Math.sin(hook.angle)*hook.len,y=Math.cos(hook.angle)*hook.len*k
      hook.len=Math.max(this.g.rest,Math.hypot(x,y))
      hook.angle=Math.atan2(x,y)
    }
    for(const item of [...this.d.field,...hook.cargo]){
      item.y=this.g.pivot+(item.y-old.pivot)*k
      item.r*=this.g.k/old.k
    }
  }
  change(mode) {
    this.hook.mode=mode
    this.hook.age=0
  }
  fire() {
    if(!this.canFire) return false
    this.change('cast')
    this.d.shots++
    this.emit('fire',this.point)
    return true
  }
  bomb() {
    if(!this.canBomb) return false
    const h=this.hook
    this.run.bombs--
    this.d.blasts++
    this.emit('break',{...this.point,type:h.cargo[0].type,r:h.cargo[0].r})
    h.cargo=[]
    this.change('empty')
    this.explode(this.point,false)
    return true
  }
  estimate(item,combo=this.d.combo+1) {
    return Math.round(item.price*this.factor*multiplier(combo))
  }
  attach(item) {
    const {d,hook:h}=this
    if(item.type==='barrel') {
      this.change('empty')
      this.explode(item,true)
      return
    }
    const caught=[item]
    if(this.run.gear.grab) {
      const extra=d.field.filter(o=>o!==item&&o.r<=20*this.g.k&&!['rock','barrel'].includes(o.type)
        &&distance(o,item)<o.r+item.r+32+this.run.gear.grab*12)
      extra.sort((a,b)=>Number(a.loose)-Number(b.loose)||distance(a,item)-distance(b,item))
      caught.push(...extra.slice(0,this.run.gear.grab))
    }
    d.field=d.field.filter(o=>!caught.includes(o))
    h.cargo=caught
    h.speed=0
    this.change('hit')
    this.emit('hit',{...item})
  }
  explode(source,isBarrel) {
    const d=this.d, rPlus=30*this.run.chips.blast
    const pending=[{x:source.x,y:source.y,barrel:isBarrel,delay:0}]
    const collected=new Set()
    if(isBarrel) collected.add(source)
    let barrels=0
    // Resolve the chain once, before playing the staggered shockwaves. The Set
    // prevents intersecting blast radii from crediting a rock or chest twice.
    for(const blast of pending) {
      const radius=(blast.barrel?116:76)+rPlus
      this.emit('blast',{...blast,radius})
      if(blast.barrel) barrels++
      for(const o of d.field){
        if(collected.has(o)||distance(o,blast)>radius+o.r*.5) continue
        if(!blast.barrel && !['rock','barrel'].includes(o.type)) continue
        collected.add(o)
        if(o.type==='barrel') {
          pending.push({x:o.x,y:o.y,barrel:true,delay:blast.delay+.145})
        } else {
          this.emit('break',{...o,delay:blast.delay+.04})
        }
      }
    }
    d.field=d.field.filter(o=>!collected.has(o))
    d.barrels+=barrels
    if(barrels) {
      this.earn([...collected],source,barrels>1?'连锁爆破':'爆破赏金',.17*(pending.length-1))
    } else this.emit('discard',source)
  }
  earn(items,where,reason='',delay=0) {
    const a=this.run, d=this.d
    d.combo++
    d.best=Math.max(d.best,d.combo)
    d.hits+=items.filter(o=>!o.loose).length
    let gold=0, air=0, bombs=0, crit=false, box=false
    for(const item of items) {
      let worth=this.estimate(item,d.combo)
      if(item.type==='gold' && a.chips.crit && this.rng()<.2*a.chips.crit) {
        worth*=2
        crit=true
      }
      if(item.type==='chest'||item.type==='relic') {
        box=true
        for(let i=0;i<=a.chips.treasure;i++) {
          if(i) gold+=worth
          const roll=this.rng()
          if(roll<.32) air+=4
          else if(roll<.62&&a.bombs+bombs<this.capacity) bombs++
          else gold+=Math.round((145+this.rng()*165)*this.factor)
        }
      }
      gold+=worth
    }
    const high=items.some(o=>o.price>=200)
    if(high) air+=2
    if(d.combo%3===0) air+=2
    if(d.combo>=2) air+=a.chips.time
    air=Math.min(air,Math.max(0,60-Math.ceil(d.time)))
    d.time+=air
    d.extraAir+=air
    d.alert=Math.min(11,Math.max(d.alert,Math.ceil(d.time)))
    d.score+=gold
    a.coins+=gold
    a.total+=gold
    a.bombs+=bombs
    d.flash=d.elapsed
    this.records.round=Math.max(this.records.round,d.score)
    this.records.total=Math.max(this.records.total,a.total)
    reason ||= (box?'宝箱开启':crit?'暴击淘金':items.length>1?'多重收获':'')
    this.emit('earn',{x:where.x,y:where.y,gold,air,bombs,reason,combo:d.combo,delay,box,relic:items.some(o=>o.type==='relic')})
    if(!d.field.some(hasValue)) d.cleared=true
  }
  attract() {
    const p=this.point, h=this.hook,d=this.d
    // Reserve items on entering the field. Their flight is visual, so even on
    // the final reel frame a gem cannot get stranded behind the docking claw.
    const radius=this.magnet
    d.field=d.field.filter(item=>{
      const small=item.r<=20*this.g.k&&['ruby','gold','crystal','pearl'].includes(item.type)
      if((!small&&!item.loose)||distance(item,p)>radius+item.r)return true
      h.cargo.push({...item,pulled:true})
      d.boost=d.elapsed
      this.emit('pull',{...item,to:p})
      return false
    })
  }
  reelSpeed() {
    const h=this.hook, a=this.run
    const mass=h.cargo.reduce((acc,item,i)=>acc+(item.pulled?0:item.weight*(i ? 0.48:1)),0)
    const motor=1+a.gear.reel*.4+a.chips.feather*.25
    const boost=this.magnet?1.18+a.gear.magnet*.045:1
    const target=405*motor*boost/(.66+mass*.79/(1+.14*a.gear.reel))
    return Math.min(870,target)
  }
  updateHook(dt) {
    const d=this.d,h=this.hook
    h.age+=dt
    switch(h.mode) {
      case 'swing': {
        const speed=1.14
        h.angle+=dt*h.dir*speed
        if(Math.abs(h.angle)>ARC) {
          h.dir=-Math.sign(h.angle)
          h.angle=-h.dir*ARC
        }
        break
      }
      case 'cast': {
        const limit=this.limit
        h.len=Math.min(limit,h.len+dt*620)
        const p=this.point
        const target=d.field.find(o=>!o.loose&&distance(o,p)<=o.r*.93+this.reach)
        if(target) this.attach(target)
        else if (h.len>=limit) {
          this.emit('miss',{...p,combo:d.combo})
          d.combo=0
          this.change('empty')
        }
        break
      }
      case 'hit': {
        if(h.age>(h.cargo[0].type==='rock' ? 0.19:.114)) this.change('reel')
        break
      }
      case 'reel': case 'empty': {
        if(h.mode==='reel') {
          if(this.magnet) this.attract()
          h.speed+=(this.reelSpeed()-h.speed)*(1-Math.exp(-dt*9))
        } else h.speed=875
        h.len-=dt*h.speed
        if(h.len<=this.g.rest) {
          h.len=this.g.rest
          if(h.cargo.length) this.earn(h.cargo,this.point)
          h.cargo=[]
          this.change('swing')
        }
        break
      }
    }
  }
  advance(seconds) {
    // Substeps keep even a fast launch from skipping a tiny target at 30 Hz.
    while(seconds>0 && this.run.phase==='play') {
      const dt=Math.min(STEP,seconds),d=this.d
      seconds-=dt
      d.elapsed+=dt
      if(d.cleared) {
        if(this.hook.mode!=='swing') this.updateHook(dt)
        if(d.elapsed-d.flash>=1.22) this.finish()
        continue
      }
      d.time=Math.max(0,d.time-dt)
      if(d.time<=1e-8) {
        this.finish()
        break
      }
      if(d.time<=10&&Math.ceil(d.time)<d.alert) {
        d.alert=Math.ceil(d.time)
        this.emit('alarm',{time:d.alert})
      }
      if(this.radarTime&&d.elapsed>=d.nextPulse) {
        d.scan=d.elapsed
        d.nextPulse=d.elapsed+this.radarTime
        this.emit('radar')
      }
      this.updateHook(dt)
    }
  }
  finish() {
    const a=this.run
    if(a?.phase!=='play') return false
    a.phase='shop'
    this.d.time=this.d.cleared?this.d.time:0
    a.chosen=''
    a.offers=[0,1,2].map(i=>{
      const options=Object.keys(chips).filter(key=>chips[key].rare===i && !(key==='crit'&&a.chips.crit>=5))
      return options[Math.floor(this.rng()*options.length)]
    })
    for(let i=2;i>0;i--){
      const j=Math.floor(this.rng()*(i+1))
      ;[a.offers[i],a.offers[j]]=[a.offers[j],a.offers[i]]
    }
    this.emit('settle')
    return true
  }
  choose(key) {
    const a=this.run
    if(a?.phase!=='shop'||a.chosen||!a.offers.includes(key)) return false
    a.chosen=key
    a.chips[key]++
    this.emit('chip',{key})
    return true
  }
  offer(key) {
    const a=this.run, level=a.gear[key], cfg=gear[key], max=cfg.prices.length
    const name=key==='grab'&&level===2?'三叉抓钩':cfg.name
    const refill=key==='tnt'&&level===max&&a.bombs<this.capacity
    const limit=level===max&&!refill
    const price=refill?100:cfg.prices[level]
    const pending=key==='pressure'&&a.gear.pressure>this.d.zone
    const desc=refill?'补满炸药':pending?'下一潜进入'+zones[level].name:limit?'改装已达上限':cfg.effect(level)
    return {key,level,name,max,limit,pending,price,desc,refill}
  }
  buy(key) {
    if(this.run?.phase!=='shop'||!Object.hasOwn(gear,key)) return false
    const {limit,pending,price,refill}=this.offer(key)
    if(limit||pending||this.run.coins<price) return false
    this.run.coins-=price
    if(!refill) this.run.gear[key]++
    if(key==='tnt') this.run.bombs=this.capacity
    this.emit('upgrade',{key,price})
    return true
  }
}
