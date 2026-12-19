import { setup, glow, grad, vgrad, box, bolt, dot, place, poly, spark, randomSource } from './paint.js'
import { treasures } from './treasure.js'
import { submarine } from './vessel.js'
import { bubble, outerBanks } from './ocean.js'
import { icon, paintIcons } from './icons.js'
import { gear, chips, rarity, zones, multiplier, mineRate } from './catalog.js'

export const $ = id=>document.getElementById(id)
export function shortNumber(n) {
  if(n<100000)return String(n)
  const unit=n>=100000000?1e8:1e4
  return Number((n/unit).toFixed(n/unit>=1000?0:1))+(unit===1e8?'亿':'万')
}
const change = (el,value)=>{if(el.textContent!==String(value))el.textContent=value}
const txt = (id,value)=>change($(id),value)
export function flash(el) {
  el.classList.remove('flash')
  void el.offsetWidth
  el.classList.add('flash')
}
export function recordsUI(records) {
  for(const [key,value] of Object.entries(records)) {
    document.querySelectorAll('[data-record="'+key+'"]').forEach(el=>{
      change(el,shortNumber(value))
      el.parentElement.classList.toggle('long',value>9999)
      el.title=String(value)
    })
  }
}
export function homeUI(game) {
  $('new').hidden=!game.run
  change($('start').querySelector('span'),game.run?(game.run.phase==='shop'?'继续改装':'继续潜掘'):'开始潜掘')
  recordsUI(game.records)
}
export function hud(game) {
  const a=game.run,d=game.d,h=game.hook
  txt('coins',shortNumber(a.coins))
  $('coins').classList.toggle('long',a.coins>=10000)
  txt('air',Math.ceil(d.time))
  $('bar').style.transform='scaleX('+Math.min(1,d.time/45).toFixed(4)+')'
  $('oxygen').classList.toggle('low',d.time<=10)
  $('oxygen').classList.toggle('extra',d.time>45)
  txt('round','第 '+d.round+' 潜')
  txt('layer',zones[d.zone].name)
  txt('depth',d.depth+'m')
  txt('multiple','×'+multiplier(d.combo).toFixed(1))
  txt('streak',(d.combo>0?d.combo+' ':'')+'连击')
  $('combo').classList.toggle('hot',d.combo>=2)
  txt('tnt-count','×'+a.bombs)
  $('bomb').classList.toggle('ready',game.canBomb)
  $('bomb').classList.toggle('spent',!a.bombs)
  const target=h.cargo[0]
  let text='点击屏幕发射',sub='本潜收益  '+shortNumber(d.score)+'  金币',glyph='tap'
  if(d.cleared){
    text='宝藏已清空'
    glyph='trophy'
  } else if(h.mode==='cast'||h.mode==='empty'){
    text=h.mode==='cast'?'抓钩出击':'快速收钩'
    glyph='grab'
  } else if(target) {
    text='回拉 · '+(target.type==='rock'&&target.variant===2?'巨石':treasures[target.type][0])
    if(target.type==='rock'&&game.canBomb) {
      sub='点击右侧炸药抛弃重物'
      glyph='tnt'
    } else {
      sub='预计 +'+shortNumber(h.cargo.reduce((sum,o)=>sum+game.estimate(o),0))+' 金币'
      glyph=game.magnet?'magnet':'reel'
    }
  }
  const el=$('action').querySelector('canvas')
  if(el.dataset.icon!==glyph)icon(el,glyph)
  txt('instruction',text)
  txt('detail',sub)
}

export function pauseInfo(game) {
  const {run,d}=game
  const panel=$('pause-info')
  panel.innerHTML='第 '+d.round+' 潜 · '+zones[d.zone].name+'　'+d.depth+'m　矿价 ×'+game.factor.toFixed(2)
    +'<b>氧气 '+Math.ceil(d.time)+' 秒　收益 '+shortNumber(d.score)+' 金币</b>'
  for(const [kind,title,catalog] of [['gear','潜艇改装',gear],['chips','已装芯片',chips]]) {
    const active=Object.keys(catalog).filter(key=>run[kind][key]>0)
    if(!active.length)continue
    const head=document.createElement('h4')
    head.textContent=title
    const list=document.createElement('div')
    list.className='loadout'
    for(const key of active) {
      const row=document.createElement('span')
      const count=run[kind][key]
      const name=key==='grab'&&count===2?'三叉抓钩':catalog[key].name
      const img=document.createElement('canvas')
      const detail=document.createElement('em')
      icon(img,key)
      detail.textContent=kind==='gear'?count+' 级':'×'+count
      row.append(img,name,detail)
      list.append(row)
    }
    panel.append(head,list)
  }
}
export function summaryArt() {
  const c=setup($('summary-art'),110,80,3)
  glow(c,44,39,78,'#4ce4efc0')
  for(let i=0;i<4;i++)bubble(c,6+i*4,33-6*i,2+i*.54)
  submarine(c,56,44,.34,-.12,.84,true)
  spark(c,88,19,5.5)
  spark(c,19,59,4)
}

function gearItem(key) {
  const el=document.createElement('button')
  el.className='upgrade'
  el.dataset.upgrade=key
  el.innerHTML='<canvas data-icon="'+key+'"></canvas><span><b></b><span class="level"></span><small></small></span><span class="buy"><canvas data-icon="coin"></canvas><span></span></span>'
  return el
}
function chipItem(key) {
  const cfg=chips[key]
  const el=document.createElement('button')
  el.className='chip'
  el.dataset.chip=key
  el.dataset.rarity=cfg.rare
  el.innerHTML='<span class="quality"></span><canvas data-icon="'+key+'"></canvas><b>'+cfg.name+'</b><small>'+cfg.lines.join('<br>')+'</small>'
  return el
}
export function drawShop(game) {
  const {d,run:a}=game
  txt('result-title','第 '+d.round+' 潜 · '+(d.cleared?'完美清场':'本潜收益'))
  txt('result-score','+'+shortNumber(d.score))
  txt('recovered',d.hits+' 件')
  txt('best',d.best+' 次')
  $('chip-grid').replaceChildren(...a.offers.map(chipItem))
  $('gear-list').replaceChildren(...Object.keys(gear).map(gearItem))
  summaryArt()
  paintIcons($('shop'))
  updateShop(game)
}
export function updateShop(game) {
  const {run:a,d}=game
  const balance=$('balance').querySelector('strong')
  change(balance,shortNumber(a.coins))
  balance.title=String(a.coins)
  txt('chip-guide',a.chosen?'已装配 · '+chips[a.chosen].name:'免费装配 · 三选一')
  $('chip-guide').classList.toggle('chosen',!!a.chosen)
  for(const el of $('chip-grid').children){
    const selected=el.dataset.chip===a.chosen
    el.disabled=!!a.chosen
    el.setAttribute('aria-pressed',selected)
    change(el.querySelector('.quality'),selected?'已装配':rarity[el.dataset.rarity])
  }
  for (const el of $('gear-list').children) {
    const {name,level,price,limit,pending,desc}=game.offer(el.dataset.upgrade)
    change(el.querySelector('b'),name)
    change(el.querySelector('small'),desc)
    change(el.querySelector('.level'),level+' 级')
    el.querySelector('.buy canvas').hidden=limit||pending
    change(el.querySelector('.buy span'),pending?'已解锁':limit?'已满级':price)
    el.disabled=limit||pending
    el.classList.toggle('poor',a.coins<price)
  }
  const next=zones[a.gear.pressure]
  $('next-info').classList.remove('notice')
  $('next-info').innerHTML='第 '+(d.round+1)+' 潜　'+next.name+'<b>×'+mineRate(a.gear.pressure,d.round+1).toFixed(2)+'</b>'
}

export function desktopSea(w,h,scale) {
  const c=setup($('open-water'),w,h,Math.min(1.4,devicePixelRatio,3200/w))
  const r=randomSource(74)
  c.fillStyle=vgrad(c,0,h,'#041f38','#04132c','#010b1b')
  c.fillRect(0,0,w,h)
  glow(c,w*.5,0,h*1.21,'#1178a060')
  for(let i=0;i<19;i++){
    const x=r(-100,w+50), y=h*r(.44,1.1), width=r(13,106)
    const sp=(x-w/2)*.32
    poly(c,[x,0,x+width,0,x+width*1.8+sp,y,x+sp,y],grad(c,0,0,0,y,'#54dffd08','#2794a100'))
  }
  for(let i=0;i<260;i++){
    dot(c,r(0,w),r(0,h),r(.35,1.55),'#67dbed43')
  }
  c.globalAlpha=.26
  for(let i=0;i<28;i++)bubble(c,r(0,w),r(0,h),r(2,12))
  c.globalAlpha=1
  for(const side of [-1,1]) {
    c.save()
    c.translate((w+side*Math.min(w*.73,h*1.11))/2,h*.52)
    c.rotate(-side*.27)
    for(let i=0;i<8;i++) {
      dot(c,0,0,h*(i+1)/6,null,'#90fcff0c',.8)
    }
    c.restore()
  }
  outerBanks(c,w,h)
  const halfW=195*scale,halfH=422*scale
  place(c,w/2,h/2)
  const bezel=(pad,fill,border='#041527',size=1)=>{
    box(c,-halfW-pad,-halfH-pad,2*halfW+2*pad,2*halfH+2*pad,30+pad,fill,border,size)
  }
  c.shadowColor='#000719'
  c.shadowBlur=38
  c.shadowOffsetY=17
  bezel(17,'#010e1e')
  c.shadowColor='transparent'
  bezel(16,vgrad(c,-halfH-16,halfH+16,'#68c5d7',[.11,'#153755'],[.63,'#102c49'],[.92,'#295075'],'#0f2944'))
  bezel(13,vgrad(c,-halfH,halfH,'#497694','#224966','#0c243f','#17334d'),'#091c39',1.8)
  bezel(6,vgrad(c,-halfH,halfH,'#92e4ed','#5585a5','#316782','#4c90af'),'#061934',1.6)
  bezel(4,'#051628')
  for(const sign of [-1,1]) {
    place(c,0,0,sign,0,1)
    const x=halfW+9.4
    for(const u of [-1,1]) {
      place(c,0,0,1,0,u)
      bolt(c,halfW-2,halfH-2,3.3,true)
      bolt(c,halfW-23,halfH+9,1.86)
      bolt(c,x,halfH-45,1.9)
      for(let i=0;i<4;i++){
        const y=halfH-73-i*8
        poly(c,[x-2.6,y,x+2.4,y-4,x+2.4,y-8,x-2.6,y-4],'#06182b')
      }
      c.restore()
    }
    box(c,x-2,-31,4,62,2,'#02182e')
    for(let i=0;i<3;i++)box(c,x-1,-28+i*20,2,16,1,'#39dae6')
    c.restore()
  }
  c.restore()
}
