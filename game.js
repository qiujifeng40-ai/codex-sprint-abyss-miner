import {setup} from './js/paint.js'
import {background,homeLayout} from './js/ocean.js'
import {drawHome} from './js/home.js'
import {drawDive} from './js/renderer.js'
import {Effects} from './js/effects.js'
import {paintIcons,icon} from './js/icons.js'
import {gear,chips,zones} from './js/catalog.js'
import {Expedition} from './js/dive.js'
import {treasures} from './js/treasure.js'
import {Sonar} from './js/audio.js'
import {$,flash,homeUI,recordsUI,hud,drawShop,updateShop,desktopSea,pauseInfo} from './js/interface.js'

const SAVE='abyss-miner.v1'
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const fx=new Effects()
const records={depth:0,round:0,total:0}
const game=new Expedition(844,records,onEvent)
const audio=new Sonar()
let height=844,density=2,ctx,bg,view='home',dialog='',focusBefore
let earned=false
let lastFrame=0,lastSave=0,homeTime=0,dirty=true,noticeTimer=0

// No network, permissions or user identity needed. In private contexts where
// storage is disabled the same expedition is still playable in memory.
function save() {
  try {
    localStorage.setItem(SAVE,JSON.stringify({records,run:game.run,height,muted:audio.muted}))
  } catch {}
  lastSave=performance.now()
}
function restore() {
  try {
    const data=JSON.parse(localStorage.getItem(SAVE))
    if(!data)return
    audio.muted=data.muted===true
    for(const key of Object.keys(records)) {
      const n=data.records?.[key]
      if(Number.isSafeInteger(n)&&n>=0)records[key]=n
    }
    const a=data.run,d=a?.dive
    if(!d||!['play','shop'].includes(a.phase)||!Array.isArray(d.field))return
    if(!Number.isInteger(d.zone)||!zones[d.zone]||!Number.isFinite(d.time)||d.time<0||d.time>60)return
    if(![a.total,a.coins,a.bombs,d.depth,d.round,d.score,d.combo].every(n=>Number.isSafeInteger(n)&&n>=0))return
    if(!Number.isFinite(data.height)||data.height<630||data.height>990)return
    if(!Object.keys(gear).every(key=>Number.isInteger(a.gear[key])&&a.gear[key]>=0&&a.gear[key]<=gear[key].prices.length))return
    if(!Object.keys(chips).every(key=>Number.isInteger(a.chips[key])&&a.chips[key]>=0))return
    if(!['swing','cast','hit','reel','empty'].includes(d.hook.mode)||!Array.isArray(d.hook.cargo))return
    if(![d.hook.angle,d.hook.len,d.hook.age,d.hook.speed,d.elapsed].every(Number.isFinite))return
    if(!d.field.concat(d.hook.cargo).every(o=>Object.hasOwn(treasures,o.type)&&
      [o.x,o.y,o.r,o.price,o.weight,o.angle].every(Number.isFinite)&&o.r>0))return
    if(a.phase==='shop'){
      if(a.offers?.length!==3||!a.offers.every(id=>Object.hasOwn(chips,id)))return
      if(a.chosen&&!a.offers.includes(a.chosen))return
    }
    game.resize(data.height)
    game.run=a
  } catch { game.run=null }
}

function scene() {
  const home=view!=='play'
  bg=background(height,home?0:game.d.zone,home,density)
  dirty=true
}
function fit() {
  const w=document.body.clientWidth,style=getComputedStyle(document.body)
  const h=document.body.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)
  const desktop=w>=550||h/w<1.64
  document.body.classList.toggle('desktop',desktop)
  height=desktop?844:Math.max(640,Math.min(960,Math.round(h*390/w)))
  const s=desktop?Math.max(.1,Math.min((w-54)/390,(h-58)/height,1.24)):Math.min(w/390,h/height)
  if(desktop)desktopSea(w,h,s)
  density=Math.min(3,Math.max(1.8,devicePixelRatio*s))
  $('machine').style.width=390*s+'px'
  $('machine').style.height=height*s+'px'
  $('screen').style.height=height+'px'
  $('screen').style.setProperty('--foot',height-homeLayout(height).y+'px')
  $('screen').style.transform='scale('+s+')'
  $('shop').classList.toggle('compact',height<780)
  ctx=setup($('scene'),390,height,density,true)
  game.resize(height)
  scene()
}
function syncSound() {
  $('mute').setAttribute('aria-label',audio.muted?'开启声音':'关闭声音')
  $('mute').setAttribute('aria-pressed',audio.muted)
  icon($('mute').querySelector('canvas'),audio.muted?'silent':'sound')
}
function switchView(next) {
  for(const id of ['home','play','shop'])$(id).hidden=id!==next
  $('screen').dataset.view=view=next
  if(next==='home')homeUI(game)
  if(next==='shop')drawShop(game)
  if(next==='play'){
    recordsUI(records)
    hud(game)
  }
  fx.clear()
  scene()
  lastFrame=performance.now()
  save()
}
function render(now) {
  const dt=Math.min(2,Math.max(0,(now-lastFrame)/1000))
  lastFrame=now
  if(view==='play'&&!dialog&&!document.hidden) {
    fx.advance(dt)
    game.advance(dt)
    if(game.run.phase==='shop')switchView('shop')
    else {
      hud(game)
      if(earned||now-lastSave>2000)save()
      earned=false
    }
    dirty=true
  }
  if(view==='home'&&!dialog&&!reduced.matches)homeTime+=dt
  if(dirty||(!dialog&&view==='home'&&!reduced.matches)) {
    if(view==='play')drawDive(ctx,height,game,bg,fx,reduced.matches)
    else if(view==='home')drawHome(ctx,height,homeTime,bg)
    else ctx.drawImage(bg,0,0,390,height)
    dirty=false
  }
  requestAnimationFrame(render)
}

function onEvent(type,data) {
  audio.play(type,data)
  fx.add(type,data)
  if(type==='earn') {
    earned=true
    recordsUI(records)
    flash($('coins'))
    if(data.combo>1)flash($('multiple'))
    if(data.air)flash($('air'))
  }
  if(type==='chip'||type==='upgrade') {
    updateShop(game)
    if(type==='upgrade') {
      flash(document.querySelector('[data-upgrade="'+data.key+'"]'))
      flash($('balance'))
    }
    save()
  }
}

function popup(kind) {
  focusBefore=document.activeElement
  dialog=kind
  $('veil').hidden=false
  $('instructions').hidden=kind!=='help'
  $('pause-info').hidden=kind!=='pause'
  $('warning').hidden=kind!=='new'
  $('secondary').hidden=kind==='help'
  const [title,ok,back]={
    help:['潜掘指南','我知道了'],
    pause:['潜掘暂停','继续潜掘','保存并返回首页'],
    new:['重新开局','开始新一局','取消']
  }[kind]
  $('popup-title').textContent=title
  $('primary').textContent=ok
  $('secondary').textContent=back||''
  if(kind==='pause') {
    pauseInfo(game)
    save()
  }
  for(const id of ['play','home','shop','mute'])$(id).inert=true
  $(kind==='new'?'secondary':'primary').focus({preventScroll:true})
}
function dismiss() {
  dialog=''
  for(const id of ['play','home','shop','mute'])$(id).inert=false
  $('veil').hidden=true
  focusBefore?.focus({preventScroll:true})
  lastFrame=performance.now()
}
function begin(fresh=false) {
  if(fresh||!game.run)game.start()
  else audio.play('click')
  switchView(game.run.phase)
}
function blast() {
  if(!game.bomb()) {
    fx.add('emptyTnt',{x:269,y:height-154,text:game.run.bombs?'抓住目标后可爆破':'炸药已用完'})
    audio.play('click')
  } else {
    hud(game)
    save()
  }
}
function notice(message) {
  clearTimeout(noticeTimer)
  $('next-info').classList.add('notice')
  $('next-info').textContent=message
  noticeTimer=setTimeout(()=>{if(view==='shop')updateShop(game)},1550)
}

document.addEventListener('pointerdown',()=>audio.unlock(),{capture:true})
$('play').addEventListener('pointerdown',e=>{
  if(dialog||e.target.closest('button')||!e.isPrimary||e.button!==0)return
  game.fire()
})
$('mute').onclick=()=>{
  audio.toggle()
  syncSound()
  save()
}
$('help').onclick=()=>popup('help')
$('start').onclick=()=>begin()
$('new').onclick=()=>popup('new')
$('pause').onclick=()=>popup('pause')
$('dismiss').onclick=dismiss
$('primary').onclick=()=>{
  const start=dialog==='new'
  dismiss()
  if(start)begin(true)
}
$('secondary').onclick=()=>{
  const leave=dialog==='pause'
  dismiss()
  if(leave)switchView('home')
}
$('veil').onclick=e=>{if(e.target===$('veil'))dismiss()}
$('bomb').onpointerdown=e=>{
  if(e.isPrimary&&e.button===0)blast()
}
// Keyboard and assistive technology clicks have no preceding pointer press.
$('bomb').onclick=e=>{if(e.detail===0)blast()}
$('shop-home').onclick=()=>switchView('home')
$('chip-grid').onclick=e=>{
  const btn=e.target.closest('[data-chip]')
  if(btn)game.choose(btn.dataset.chip)
}
$('gear-list').onclick=e=>{
  const btn=e.target.closest('[data-upgrade]')
  if(!btn||btn.disabled)return
  if(!game.buy(btn.dataset.upgrade)) {
    const offer=game.offer(btn.dataset.upgrade)
    notice('还差 '+(offer.price-game.run.coins)+' 金币可改装'+offer.name)
  }
}
$('next').onclick=()=>{
  if(!game.run.chosen) {
    notice('先选择一枚免费芯片')
    flash($('chip-guide'))
    return
  }
  game.launchDive()
  switchView('play')
}
window.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return
  if(e.code!=='Tab')audio.unlock()
  if(e.code==='Escape'||e.code==='KeyP') {
    if(!e.repeat) {
      if(dialog)dismiss()
      else if(view==='play')popup('pause')
    }
  } else if(!dialog&&view==='play'&&['Space','ArrowDown','KeyB'].includes(e.code)) {
    e.preventDefault()
    if(!e.repeat) {
      if(e.code==='KeyB')blast()
      else game.fire()
    }
  }
})
window.addEventListener('resize',fit)
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&view==='play'&&!dialog)popup('pause')
})
window.addEventListener('pagehide',save)
restore()
paintIcons()
syncSound()
fit()
$('screen').dataset.view=view
homeUI(game)
requestAnimationFrame(render)

// Opt in explicitly on a loopback origin. Tests can inspect copies or expire
// a live timer. They cannot change items, aim, funds, loadout or rewards.
if(['localhost','127.0.0.1','[::1]'].includes(location.hostname)
   &&new URLSearchParams(location.search).get('verify')==='1') {
  window.__ABYSS_DEBUG__=Object.freeze({
    snapshot:()=>structuredClone({view,dialog,records,run:game.run,geometry:game.g,
      point:game.run?game.point:null,canBomb:game.canBomb,canFire:game.canFire,
      magnet:game.run?game.magnet:0,muted:audio.muted,soundState:audio.ctx?.state}),
    finishRound:()=>{
      if(view!=='play'||dialog||!game.finish())return false
      switchView('shop')
      return true
    }
  })
}
