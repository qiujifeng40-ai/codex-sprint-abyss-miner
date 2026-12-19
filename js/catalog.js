// Shared by the simulation, illustrated cards and the hangar price list.
export const zones = [
  {name:'浅海珊瑚层', min:0, max:149, factor:1, water:['#087cba','#05cbe2','#038acc','#034d9f','#063376','#041439'], ray:'#c6fff1', fleck:'#aafcff', rim:'#0cd4f6'},
  {name:'发光晶洞层', min:150, max:349, factor:1.55, water:['#061334','#2149ad','#2b3b94','#341e7d','#210b55','#090e32'], ray:'#99cdff',fleck:'#ebb4ff',rim:'#a274ff'},
  {name:'熔岩遗迹层', min:350, max:599, factor:2.3, water:['#100f27','#38295a','#45325c','#673246','#b73921','#351021'], ray:'#ffa586',fleck:'#ff9741',rim:'#ff744a'},
  {name:'深渊秘宝层', min:600, max:Infinity, factor:3.4, water:['#010e18','#055160','#022b3c','#042134','#063c48','#021220'], ray:'#82ffe6',fleck:'#1bffdd',rim:'#00ffda'}
]
export const gear = {
  reel: {name:'涡轮绞盘', prices:[120,1320,3500,8400,16500], effect:()=>'回拉速度 +40%，提升拉力'},
  grab: {name:'双爪抓钩', prices:[820,4800], effect:l=>l?'升级为三叉，可抓 3 件':'抓取范围扩大，可抓 2 件'},
  magnet: {name:'磁力吸附光环', prices:[1080,3300,9200], effect:l=>l?'吸附半径 +30，回拉加速':'回拉时吸取碎金与小宝石'},
  radar: {name:'透视扫描雷达', prices:[560,1900,5300], effect:l=>'每 '+[9,6,4][l]+' 秒标出稀有矿物估价'},
  tnt: {name:'幸运炸药包', prices:[320,1050,3900], effect:()=>'炸药上限 +1，立即补满'},
  pressure: {name:'深潜耐压舱', prices:[1650,5600,15800], effect:l=>'解锁'+zones[l+1].name+' ×'+zones[l+1].factor}
}
export const chips = {
  feather:{name:'轻量回拉',rare:0,lines:['减轻负载','回拉速度 +25%']},
  blast:{name:'连锁爆破',rare:0,lines:['扩大冲击波','爆破半径 +30']},
  time:{name:'连击续氧',rare:1,lines:['连续命中时','额外补氧 1 秒']},
  crit:{name:'暴击淘金',rare:1,lines:['20% 概率','金矿收益翻倍']},
  magnet:{name:'磁力增幅',rare:2,lines:['激活磁吸','吸附半径 +36']},
  treasure:{name:'双倍宝箱',rare:2,lines:['打开宝箱时','额外掉落一份']}
}
export const rarity = ['精良','稀有','史诗']
export const mineRate = (zone,round)=>Math.round(zones[zone].factor*(1+.05*(round-1))*100)/100
export const multiplier = n=>[1,1,1.2,1.5,2,2.5][Math.min(n,5)]
export const hasValue = item=>!item.loose && item.type!=='rock'
export const isRare = item=>['pearl','chest','relic','crystal','ruby','fossil'].includes(item.type)||item.type==='gold'&&item.variant===2

// Values are pre-multiplier. The third number is inertial mass.
const table = {
  tiny:    [12, 70,.52,'gold',0],
  gold:    [20,150,1.13,'gold',1],
  large:   [28,260,2.04,'gold',2],
  crystal: [18,175,.73],
  ruby:    [16,245,.82],
  pearl:   [19,200,1.1],
  chest:   [24,280,2.1],
  relic:   [25,545,2.1],
  barrel:  [19,275,1.5],
  block:   [29, 20,6.2,'rock',2],
  rock:    [22, 14,4.5,'rock',1],
  pebble:  [15,  9,2.6,'rock',0],
  fossil:  [22,205,1.6],
  shard:   [6,  36,.12],
  fleck:   [6,  18,.1]
}
const plans = [
  ['gold','crystal','block','gold','pearl','tiny','crystal','rock','large','barrel','ruby','pearl','chest','tiny','fossil','barrel','block','gold','ruby','large','crystal'],
  ['crystal','gold','block','crystal','rock','pearl','tiny','ruby','gold','barrel','crystal','crystal','chest','pebble','large','barrel','block','ruby','fossil','crystal','gold'],
  ['ruby','gold','ruby','rock','block','gold','barrel','chest','large','ruby','crystal','pebble','block','ruby','chest','barrel','barrel','ruby','fossil','large','gold'],
  ['crystal','fossil','block','pearl','rock','tiny','ruby','barrel','fossil','relic','gold','block','barrel','crystal','large','barrel','fossil','ruby','pearl','relic','crystal']
]
// Hand-spaced silhouettes are varied, reflected and re-populated for every dive.
// y is a fraction of usable cable depth, not a fixed viewport coordinate.
const sites = [
  [50,.19],[338,.165],[107,.29],[196,.305],[290,.29],
  [33,.40],[143,.436],[251,.427],[64,.545],[195,.523],[325,.53],
  [120,.646],[249,.638],[353,.688],[50,.749],[174,.712],
  [292,.789],[117,.822],[203,.889],[336,.92],[69,.94]
]

export function layout(height) {
  const ship = Math.max(.46,Math.min(.55,.55+(height-844)*.00045))
  const pivot = Math.round(104+172*ship)
  const floor = height-112
  const k = Math.max(.78,Math.min(1.05,Math.sqrt((floor-pivot)/544)))
  return {pivot,floor,k,ship,rest:k*71}
}

export function makeField(geometry,zone,round,rng) {
  const {pivot,k,floor}=geometry, height=floor-pivot
  const flip=round===1?false:rng()<.5
  const plan=plans[zone].slice()
  if(round>1) {
    const swap=(i,j)=>{[plan[i],plan[j]]=[plan[j],plan[i]]}
    for(const [i,j] of [[0,1],[2,4],[5,13],[6,10],[11,14],[16,19],[17,20]]) {
      if(rng()<.5) swap(i,j)
    }
    if(rng()<.3) swap(3,6)
  }
  const field=[]
  function add(index,key,u,v,loose=false) {
    const [size,price,weight,type=key,variant=0]=table[key]
    const angle=(rng()-.5)*(['chest','relic','barrel','pearl'].includes(type) ? 0.28:.58)
    const r=(key==='gold'&&index===3?24:size)*k
    const x=flip?390-u:u
    let best=null,score=-Infinity
    const offset=(round===1||index===3?6:17)
    for (let i=0;i<16;i++) {
      const px=Math.max(r+7,Math.min(383-r,x+(rng()*2-1)*offset))
      const py=Math.min(floor-r-7,pivot+v*height+(rng()*2-1)*offset)
      const dist=field.reduce((d,item)=>Math.min(d,Math.hypot(item.x-px,item.y-py)-item.r-r),Infinity)
      if(dist>score){
        best={id:index,type,variant,loose,x:px,y:py,r,angle,weight,price}
        score=dist
      }
      if(dist>10) break
    }
    if(!loose||score>8) field.push(best)
  }
  sites.forEach(([x,y],i)=>add(i,plan[i],x,y))
  const small=[[107,.17],[272,.187],[170,.38],[81,.417],[305,.405],[115,.537],[291,.567],[63,.65],[213,.751],[342,.81],[157,.91],[251,.95]]
  small.forEach(([x,y],i)=>add(30+i,(i+zone)%3?'fleck':'shard',x,y,true))
  return field
}
