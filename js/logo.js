import { place, vgrad, path, line, spark, glow, label, sprite } from './paint.js'

// The four letters are a small hand-lettered logotype, independent of system fonts.
const water = [
  'M5 2L20 7 16 20 0 14Z','M2 23L18 27 15 40 -1 36Z',
  'M6 43L17 46 10 76 -2 71Z'
]
const glyphs = [
  [...water,
    'M21 3H75V21H63V14H33V22H21Z',
    'M34 15L46 19Q43 31 30 36L21 28Q32 24 34 15Z',
    'M49 17H60V22Q60 25 64 25H74L72 34H59Q49 34 49 27Z',
    'M41 30H54V77H41Z','M22 37H76V48H22Z',
    'M34 46L46 47Q40 65 25 75L17 65Q28 58 34 46Z',
    'M49 46L62 44Q66 57 78 63L69 74Q54 63 49 46Z'
  ],
  [...water,
    'M30 0L43 2Q38 17 28 28L17 21Q27 11 30 0Z',
    'M32 6H76V17H32Z',
    'M30 22H71L68 64Q68 78 57 78H46L44 69H54Q56 69 56 65L59 31H37L33 58H22Z',
    'M20 39H78V47H20Z','M22 56H76V66H21Z',
    'M45 31L50 35 46 39 41 35Z','M44 47L50 51 45 56 40 52Z'
  ],
  [
    'M5 3H69V40H4V30H55V14H5Z',
    'M7 17H61V26H7Z',
    'M0 44H76V55H0Z',
    'M47 38H61V68Q61 78 50 78H31L28 66 43 67Q47 67 47 63Z',
    'M15 54L30 66 19 76 4 62Z'
  ],
  [
    'M29 1L46 -1 51 12 34 16Z',
    'M2 9H76V29H63V20H15V29H2Z',
    'M15 24H63V35H15Z','M9 42H69V53H9Z',
    'M31 30H46V69H31Z','M1 64H76V76H1Z',
    'M56 53L70 59 65 65 50 59Z'
  ]
]
function lettering(c) {
  const letters=glyphs.map(parts=>parts.map(s=>new Path2D(s)))
  for (let pass=0;pass<7;pass++) {
    letters.forEach((letter,i)=>{
      const lemon=i>=2
      const dark=lemon?'#983906':'#074a7b'
      const color=lemon
        ?vgrad(c,1,75,'#ffffc1',[.28,'#ffe849'],[.58,'#ffce18'],[.94,'#ff9910'],'#ffdc40')
        :vgrad(c,1,75,'#ffffff',[.44,'#e8ffff'],[.75,'#89faff'],'#38d7ff')
      const under=lemon?'#ed6502':'#0580ba'
      place(c,(i-1.5)*84,[4,-2,-2,4][i],1,(i-1.5)*.045)
      c.transform(1,0,-.085,1,-35,-39)
      if(pass===0) c.translate(-1,9)
      if(pass===1) c.translate(-1,8)
      if(pass===2) c.translate(0,5)
      if(pass===3) c.translate(0,0)
      if(pass===4) c.translate(-.3,3.1)
      if(pass===5) c.translate(0,-1)
      const style = [
        ['#033660','#59eaff',11.8],['#021735','#021735',11],
        [dark,'#031933',9.8],[dark,'#021833',9],
        [under,under,.25],[lemon?'#fffdd1':'#fff',lemon?'#fffcbc':'#fff',.84],
        [color,null,0]
      ][pass]
      for (const d of letter) path(c,d,...style)
      c.restore()
    })
  }
  for(const [x,y,n] of [[-152,-29,9],[-90,-35,7],[-54,-24,4],[29,-34,8],[95,25,7],[151,-18,8]]) {
    glow(c,x,y,n*1.8,'#fffdf695')
    spark(c,x,y,n)
  }
}
function banner(c) {
  for (const dir of [-1,1]) {
    place(c,0,0,dir,0,1)
    path(c,'M76 -9L131 -13 122 1 131 15 85 12Z',vgrad(c,-13,15,'#14bfd5','#006b9d','#034378'),'#032347',3)
    path(c,'M89 5L113 15 104 -10Z','#021d4c','#05294a',2)
    line(c,'M112 -10L127 -11 M114 12L127 13','#48ebf4',1.8)
    c.restore()
  }
  path(c,'M-111 -13Q0 -20 111 -13L106 14Q0 9 -106 14Z',
    vgrad(c,-16,11,'#147db3','#064577','#042d5d'),'#032444',4)
  line(c,'M-109 -13Q0 -20 109 -13L105 13Q0 8 -105 13Z','#42cdda',1.5)
  for (const i of [-1,1]) {
    place(c,i*91,-1)
    path(c,'M0 -6L5 0 0 6 -5 0Z','#ffcb26','#804113',1)
    path(c,'M0 -6L-1 0 -5 0Z','#fff6a0')
    c.restore()
  }
  Array.from('矿工肉鸽挖矿').forEach((letter,i)=>{
    place(c,25.5*(i-2.5),-2+Math.pow(i-2.5,2)*.35,1,(i-2.5)*.02)
    label(c,letter,0,0,18,'#f6ffff','#062546',3)
    label(c,letter,0,0,18,'#f6ffff','#f6ffff',.52)
    c.restore()
  })
}
export function logo(c,x,y,s=1) {
  sprite(c,'title-logo',390,254,x,y,s,0,p=>{
    bannerAt(p)
    lettering(p)
  },3)
}
function bannerAt(c) {
  place(c,0,72)
  banner(c)
  c.restore()
}
