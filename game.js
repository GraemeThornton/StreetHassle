import * as T from 'three'
import cast from './ConceptArt/15-Shoppers.png'
const $=s=>document.querySelector(s)
const scene=new T.Scene(), camera=new T.OrthographicCamera(-20,20,12,-12,.1,150)
const renderer=new T.WebGLRenderer({antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
$('main').prepend(renderer.domElement)
scene.background=new T.Color('#78959b')
camera.position.set(-6,30,38)
camera.lookAt(0,0,0)
camera.updateMatrixWorld()
function resize(){
  const a=innerWidth/innerHeight, w=Math.max(21,12*a)
  Object.assign(camera,{left:-w,right:w,top:w/a,bottom:-w/a})
  camera.updateProjectionMatrix()
  renderer.setSize(innerWidth,innerHeight)
}
resize()
window.onresize=resize
scene.add(new T.HemisphereLight(0xfffaff,0xb7bfc7,1.8))
const sun=new T.DirectionalLight(0xfff1d6,1.9)
sun.position.set(-6,14,9)
scene.add(sun)
const cube=new T.BoxGeometry(), materials=new Map()
function box(x,y,z,w,h,d,color,parent=scene){
  if(!materials.has(color)) materials.set(color,new T.MeshLambertMaterial({color}))
  const mesh=new T.Mesh(cube,materials.get(color))
  mesh.position.set(x,y,z)
  mesh.scale.set(w,h,d)
  parent.add(mesh)
  return mesh
}
const ink='#172532', cream='#fff4d8',gold='#ffb62a'
function label(text,color,w,h,x,y,z,parent=scene){
  const canvas=document.createElement('canvas')
  canvas.width=512;canvas.height=120
  const c=canvas.getContext('2d')
  c.fillStyle=color;c.fillRect(0,0,512,120)
  c.strokeStyle=ink;c.lineWidth=10;c.strokeRect(0,0,512,120)
  c.fillStyle=cream;c.font='900 72px Arial';c.textAlign='center'
  c.fillText(text,256,86,460)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
  m.position.set(x,y,z);parent.add(m)
  return m
}
box(0,-.22,0,120,.4,90,'#839099')
box(0,-.11,0,43,.2,12,'#c8c6b9')
for(const x of [-7,7])box(x,-.12,0,3,.21,60,'#c8c6b9')
for(let x=-21;x<=21;x++)box(x,0,0,.016,.01,12,'#abaea8')
for(let z=-6;z<=6;z++)box(0,0,z,43,.01,.018,'#abaea8')
const names=['PHONE FIX','CHEMIST','CHARITY','LEAF','NOODLES','RECORDS','BANK','BAKERY','KEBAB','CAFÉ','SPECS','MARKET','CUTS','COMICS','CHIPS','KICKS','DELI','TECH']
const colors=['#813985','#087965','#c26a18','#125260','#b83236','#274579']
const shops=[]
for(const side of [-1,1]) for(let i=0;i<9;i++){
  const x=14*(Math.floor(i/3)-1)+3.7*(i%3-1), n=i+(side+1)*4.5
  const col=colors[n%6], tall=side<0?5.4+(i%4)*.52:1.3
  shops.push({x,z:side*5.4,n})
  if(side<0)box(x,tall/2,side*9,3.68,tall,6,['#b36548','#c5bfb1','#a39c90'][i%3])
  if(side<0)box(x,tall,side*9,3.7,.18,6,ink)
  if(side<0){
    box(x,1.32,-5.95,3.5,2.64,.16,ink)
    for(let j=0;j<4;j++){
      const u=x-1.26+j*.84
      box(u,1.25,-5.84,.76,2.3,.1,j===2?'#31515b':'#f7ce87')
      box(u,4.28,-5.91,.72,1.16,.16,'#344654')
      if(j!==2)box(u,.8,-5.7,.73,.55,.22,col)
    }
    label(names[n],col,3.64,.88,x,2.97,-5.68)
    box(x,2.5,-5.62,3.65,.12,.8,cream)
    box(x,tall+.23,-10,1.4,.42,1,'#738794')
  }else{
    // Near-side cutaway with an open shop floor and shelving.
    box(x,.02,9,3.68,.04,6,"#cfaa82")
    box(x-1.8,.7,9,.12,1.4,6,cream)
    for(let j=0;j<3;j++){
      box(x-1.36,.45,7+j*1.25,.68,.9,.9,col)
      box(x-1.36,.95,7+j*1.25,.72,.12,.94,cream)
      box(x+.95,.65,7+j*1.25,.85,1.3,.89,"#765046")
    }
    box(x,.55,11.94,3.7,1.1,.15,ink)
    label(names[n],col,3.6,.85,x,.62,12.04)
  }
}
const atlas=new T.TextureLoader().load(cast)
atlas.colorSpace=T.SRGBColorSpace
const figures=Array.from({length:16},(_,i)=>{
  const map=atlas.clone(), flip=i>=8
  map.repeat.set((flip?-1:1)*.249,.496)
  map.offset.set(((i%4)+(flip?1:0))/4, i%8<4?.501:.002)
  map.needsUpdate=true
  return new T.SpriteMaterial({map,alphaTest:.32})
})
function figure(index,parent=scene){
  const s=new T.Sprite(figures[index])
  s.center.set(.5,0);s.scale.set(.98,1.96,1);parent.add(s)
  return s
}

const prices=[30,20,10], placed=[], people=[]
let budget=80, mood=50, sales=0, pick=0, time=0, spawn=0, running=false, day=1
const note=$('#note'),go=$('#go')
function score(){
  $('#score').textContent='Day '+day+'   ·   £'+(budget+sales)+'   ·   '+mood+'% happy'+(running?'   ·   '+Math.ceil(time)+'s':'')
}
function choose(i){
  pick=i
  document.querySelectorAll('[data-i]').forEach((b,j)=>b.classList.toggle('active',i===j))
  note.textContent='Click the paving to place an attraction'
}
document.querySelectorAll('[data-i]').forEach((b,i)=>b.onclick=()=>choose(i))
const ray=new T.Raycaster(), floor=new T.Plane(new T.Vector3(0,1,0),0)
const ring=new T.Mesh(new T.RingGeometry(3.9,4,64),new T.MeshBasicMaterial({color:0x00aa91}))
ring.rotation.x=-Math.PI/2;ring.visible=false;scene.add(ring)
function aim(e){
  ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),camera)
  const p=ray.ray.intersectPlane(floor,new T.Vector3())
  if(!p){ring.visible=false;return null}
  ring.visible=!running && Math.abs(p.x)<17 && Math.abs(p.z)<4.5
  ring.position.set(p.x,.04,p.z)
  return p
}
renderer.domElement.onpointermove=aim
renderer.domElement.onclick=e=>{
  const p=aim(e)
  if(!ring.visible)return
  if(budget<prices[pick]){note.textContent='Not enough cash. Undo a placement or start the round.';return}
  if(placed.some(a=>a.position.distanceTo(p)<2)){note.textContent='Leave a little more space';return}
  const g=new T.Group()
  g.position.copy(p);g.kind=pick;scene.add(g);placed.push(g)
  if(pick===1)figure(7,g)
  else if(pick===0){
    box(0,.6,0,1.65,.98,.85,gold,g)
    box(0,1.1,0,1.8,.1,.95,ink,g)
    box(0,1.6,0,.08,1,.08,ink,g)
    box(0,2.1,0,2.2,.17,1.5,gold,g)
    label('HOT DOGS','#a52f28',1.6,.5,0,.6,.44,g)
  }else{
    box(0,.64,0,1.28,1.28,.24,ink,g)
    label('SALE ›',ink,1.26,.52,0,.78,.13,g)
  }
  budget-=prices[pick];score();choose(pick)
}
$('#undo').onclick=()=>{
  const g=placed.pop()
  if(!g)return
  budget+=prices[g.kind];scene.remove(g)
  g.traverse(o=>{if(o.isMesh && o.material.map){o.material.map.dispose();o.material.dispose();o.geometry.dispose()}})
  score();choose(pick)
}
function shopper(){
  const i=Math.floor(Math.random()*7), dir=Math.random()<.5?-1:1
  const s=figure(i+(dir<0?8:0)), lane=Math.random()*7-3.5
  const side=Math.random()<.32
  s.position.set(side?(Math.random()<.5?-7:7):-19*dir,.05,side?(Math.random()<.5?13:-13):lane)
  people.push({s,i,dir,lane,side,seen:new Set(),speed:2.2+Math.random()*1.5,wait:0})
}
function walk(a,dt){
  const p=a.s.position
  if(a.wait>0){a.wait-=dt;return}
  if(a.side && Math.abs(p.z-a.lane)<.15)a.side=false
  if(!a.side && !a.target){
    for(const g of placed){
      if(a.seen.has(g)||p.distanceTo(g.position)>4)continue
      a.seen.add(g)
      if((a.i+g.kind)%4===1){
        mood=Math.max(0,mood-1)
        a.lane=T.MathUtils.clamp(a.lane+(p.z>g.position.z?2:-2),-4,4)
        continue
      }
      a.target={x:g.position.x,z:g.position.z+(p.z>g.position.z?1:-1),cash:[4,0,2][g.kind]}
      break
    }
    if(!a.target){
      const shop=shops.find(b=>!a.seen.has(b)&&Math.abs(b.x-p.x)<.3&&Math.abs(b.z-p.z)<4&&(b.n+a.i)%4===0)
      if(shop){a.seen.add(shop);a.target={...shop,cash:6}}
    }
  }
  const dest=a.target||{x:a.side?p.x:21*a.dir,z:a.lane}
  const dx=dest.x-p.x,dz=dest.z-p.z,d=Math.hypot(dx,dz)
  if(a.target&&d<.14){
    sales+=dest.cash;mood=Math.min(100,mood+2);a.wait=1.3;a.target=null;return
  }
  const step=Math.min(1,a.speed*dt/(d||1))
  p.x+=dx*step;p.z+=dz*step
  a.s.material=figures[a.i+(dx<0?8:0)]
}
go.onclick=()=>{
  if(running)return
  running=true;time=30;spawn=0;ring.visible=false
  $('footer').hidden=true;go.hidden=true;score()
}
function tick(){
  renderer.setAnimationLoop(ms=>{
    const dt=Math.min(.1,(ms-last)/1000);last=ms
    if(running){
      time-=dt;spawn-=dt
      if(spawn<=0 && time>3){shopper();spawn=.72}
      for(let j=people.length-1;j>=0;j--){
        const a=people[j];walk(a,dt)
        if(Math.abs(a.s.position.x)>19.8){scene.remove(a.s);people.splice(j,1)}
      }
      if(time<=0){
        running=false
        for(const a of people)scene.remove(a.s)
        people.length=0
        note.textContent='Day '+day+' complete  ·  £'+sales+' earned  ·  '+mood+'% happy'
        budget+=sales;sales=0;day++;mood=50
        go.hidden=false;$('footer').hidden=false
      }
      score()
    }
    renderer.render(scene,camera)
  })
}
let last=0
$('#start').onclick=()=>{
  $('#cover').hidden=true;$('main').hidden=false;choose(0);score();tick()
}
