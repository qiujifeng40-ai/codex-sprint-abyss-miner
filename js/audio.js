// One lazy, gesture-unlocked context. Every instrument is synthesized locally.
export class Sonar {
  constructor(muted=false) {this.muted=muted}
  unlock() {
    if (this.muted) return
    try {
      if (!this.ctx) {
        const Audio=window.AudioContext||window.webkitAudioContext
        if(!Audio)return
        const c=this.ctx=new Audio()
        this.volume=c.createGain()
        this.volume.gain.value=.55
        const limiter=c.createDynamicsCompressor()
        limiter.threshold.value=-16
        this.volume.connect(limiter).connect(c.destination)
        this.buffer=c.createBuffer(1,c.sampleRate,c.sampleRate)
        const wave=this.buffer.getChannelData(0)
        for(let i=0;i<wave.length;i++)wave[i]=Math.random()*2-1
      }
      if(this.ctx.state==='suspended'||this.ctx.state==='interrupted')this.ctx.resume().catch(()=>{})
    } catch {
      this.ctx=null
    }
  }
  toggle() {
    this.muted=!this.muted
    if(!this.muted)this.unlock()
    if(this.ctx)this.volume.gain.setTargetAtTime(this.muted?0:.55,this.ctx.currentTime,.008)
    this.play('click')
  }
  tone(hz,target,len,vol=.1,shape='sine',delay=0) {
    const c=this.ctx,at=c.currentTime+delay
    const o=c.createOscillator(),g=c.createGain()
    o.type=shape
    o.frequency.setValueAtTime(hz,at)
    o.frequency.exponentialRampToValueAtTime(target,at+len*.87)
    g.gain.setValueAtTime(.0001,at)
    g.gain.exponentialRampToValueAtTime(vol,at+.007)
    g.gain.exponentialRampToValueAtTime(.0001,at+len)
    o.connect(g).connect(this.volume)
    o.start(at)
    o.stop(at+len+.008)
  }
  noise(freq,end,len,vol,delay=0) {
    const c=this.ctx,at=c.currentTime+delay
    const src=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter()
    src.buffer=this.buffer
    f.type='lowpass'
    f.frequency.setValueAtTime(freq,at)
    f.frequency.exponentialRampToValueAtTime(end,at+len*.76)
    g.gain.setValueAtTime(vol,at)
    g.gain.exponentialRampToValueAtTime(.0001,at+len)
    src.connect(f).connect(g).connect(this.volume)
    src.start(at)
    src.stop(at+len)
  }
  play(type,data={}) {
    if(this.muted||!this.ctx)return
    switch(type) {
      case 'fire':
        this.noise(6800,410,.34,.32)
        this.tone(950,118,.28,.22,'triangle')
        for(let j=0;j<4;j++)this.tone(1590-j*223,810-j*101,.055,.06,'triangle',j*.036)
        break
      case 'hit':
        this.noise(2100,117,.23,.39)
        this.tone(185,42,.22,.4)
        if(data.type!=='rock')this.tone(1220,1000,.25,.128)
        break
      case 'earn': {
        const root=522*2**(Math.min(11,data.combo-1)/12)
        const when=data.delay||0
        const notes=data.box?[1,1.25,1.5,2]:[1,1.5,2]
        notes.forEach((k,i)=>{
          this.tone(root*k,root*k,.43,.16-i*.023,'sine',when+i*.064)
          this.tone(root*k*1.99,root*k*2,.2,.033,'triangle',when+i*.064)
        })
        break
      }
      case 'blast':
        this.tone(155,29,.83,.77,'sine',data.delay)
        this.noise(7200,120,.88,.83,data.delay)
        this.noise(700,46,.81,.82,data.delay+.09)
        this.tone(107,22,.57,.53,'triangle',data.delay+.06)
        break
      case 'alarm':
        this.tone(751,708,.17,.13,'triangle')
        if(data.time<=4)this.tone(917,800,.169,.127,'triangle',.18)
        break
      case 'radar':
        this.tone(1150,1120,.65,.128)
        this.tone(1150,1120,.53,.047,'sine',.21)
        break
      case 'pull': this.tone(615,1240,.21,.083);break
      case 'miss': this.tone(270,98,.25,.123,'triangle');break
      case 'dive':
        ;[623,785,936,1245].forEach((v,i)=>this.tone(v*.6,v,.34,.12,'sine',i*.077))
        this.noise(730,200,.68,.2)
        break
      case 'settle':
        ;[392,494,587,784,988].forEach((v,i)=>this.tone(v,v,.56,.17,'triangle',i*.105))
        break
      case 'chip':case 'upgrade':
        this.tone(882,1102,.31,.175)
        this.tone(1323,1323,.3,.13,'sine',.082)
        this.tone(1764,1764,.43,.09,'sine',.16)
        break
      case 'click': this.tone(460,870,.11,.11);break
    }
  }
}
