import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { makeBook } from '../hero-scene'

type Presentation = {scene:number;opening:number;paused:boolean;skipOpening:boolean;cue:number}
const material = (color:number,roughness=.8) => new T.MeshStandardMaterial({color,roughness})
const cubic = (x:number) => T.MathUtils.smoothstep(x,0,1)

function mergeStaticMarket(market:T.Group,animated:T.Mesh[]) {
  const batches = new Map<T.Material,T.BufferGeometry[]>()
  const originals = new Set<T.BufferGeometry>()
  const staticObjects:T.Mesh[] = []
  market.updateMatrixWorld(true)
  market.traverse(object => {
    if (!(object instanceof T.Mesh) || Array.isArray(object.material) || animated.includes(object)) return
    const source = object.geometry
    const baked = source.index ? source.toNonIndexed() : source.clone()
    baked.applyMatrix4(object.matrixWorld)
    const batch = batches.get(object.material) ?? []
    batch.push(baked)
    batches.set(object.material,batch)
    staticObjects.push(object)
    originals.add(source)
  })
  for(const object of staticObjects)object.removeFromParent()
  for(const source of originals)source.dispose()
  for(const [material,parts] of batches) {
    const merged=mergeGeometries(parts)
    parts.forEach(part=>part.dispose())
    if(merged)market.add(new T.Mesh(merged,material))
  }
}

function makeMarket() {
  const market=new T.Group()
  const wood=material(0x8b5436), endgrain=material(0xae7950), wicker=material(0xc18e50)
  const linen=material(0xe9cfa5), rust=material(0x87432d), sage=material(0x566757)
  const bread=material(0xc98b47), scoring=material(0xeed3a0), apple=material(0x9c462e)
  const clay=material(0xa35f42), stone=material(0xc6a178), grout=material(0x94765b)
  const planks=new T.BoxGeometry(1,1,1)
  const pebble=new RoundedBoxGeometry(1,1,1,1,.15)
  const flag=new T.PlaneGeometry(1,1)
  const loaf=new T.SphereGeometry(1,12,8)
  const upright=new T.CylinderGeometry(1,1,1,9)
  const jar=new T.LatheGeometry([[0,0],[.6,0],[.8,.14],[1,.37],[.99,.57],[.63,.77],[.43,.84],[.43,1],[.61,1],[.61,.92],[.36,.92],[.36,.75],[.7,.47],[.49,.13],[0,.13]].map(([x,y])=>new T.Vector2(x,y)),16)
  const basket=new T.LatheGeometry([[0,0],[.63,0],[.84,.18],[1,.8],[1.07,.82],[1.08,1],[.9,1],[.9,.83],[.65,.15],[0,.15]].map(([x,y])=>new T.Vector2(x,y)),14)
  function obj(parent:T.Object3D,geometry:T.BufferGeometry,mat:T.Material,x:number,y:number,z:number,w:number,h:number,d:number) {
    const mesh=new T.Mesh(geometry,mat)
    mesh.position.set(x,y,z);mesh.scale.set(w,h,d);parent.add(mesh)
    return mesh
  }
  function wagonStall(x:number,z:number,produce:boolean) {
    const stall=new T.Group()
    stall.position.set(x,.32,z)
    stall.rotation.y=produce?-.13:.17
    market.add(stall)
    for (const px of [-.43,.43]) for (const pz of [-.255,.25]) {
      obj(stall,pebble,stone,px,.027,pz,.08,.054,.08)
      obj(stall,planks,wood,px,.39,pz,.044,.74,.047)
    }
    for (let i=0;i<5;i++)obj(stall,planks,i%2?wood:endgrain,0,.25,i*.109-.22,.95,.042,.106)
    obj(stall,planks,wood,0,.16,.235,.95,.075,.043)
    obj(stall,planks,wood,0,.77,-.27,1.02,.045,.04)
    obj(stall,planks,endgrain,0,.61,.33,1.02,.031,.035)
    // Sewn, slightly sagging strips share the roof pitch; the scalloped valance is geometry.
    for (let i=0;i<9;i++) {
      const roof=new T.PlaneGeometry(.122,.72,1,9)
      const p=roof.attributes.position
      for(let ix=0;ix<p.count;ix++){
        const v=p.getY(ix)/.72+.5
        p.setXYZ(ix,p.getX(ix),.62+.19*v-.035*Math.sin(Math.PI*v),.37-.72*v)
      }
      roof.computeVertexNormals()
      const fabric=i%2?linen:produce?rust:sage
      fabric.side=T.DoubleSide
      obj(stall,roof,fabric,(i-4)*.122,0,0,1,1,1)
      const hem=new T.Shape()
      hem.moveTo(-.061,0);hem.lineTo(.061,0);hem.lineTo(.061,-.045)
      hem.quadraticCurveTo(0,-.095,-.061,-.045);hem.closePath()
      obj(stall,new T.ShapeGeometry(hem),fabric,(i-4)*.122,.621,.372,1,1,1)
    }
    if (produce) {
      for (let i=0;i<3;i++) {
        const bx=-.27+i*.116
        const bun=obj(stall,loaf,bread,bx,.304,.141,.058,.039,.082)
        bun.rotation.y=.4
        for(const dz of [-.025,.013])obj(stall,loaf,scoring,bx+.004,.336,.14+dz,.027,.005,.008).rotation.y=-.35
      }
      obj(stall,basket,wicker,.225,.271,.04,.16,.09,.145)
      for (const [ax,az] of [[.16,.02],[.22,.09],[.28,.012],[.24,-.04],[.19,-.036]])
        obj(stall,loaf,apple,ax,.375,az,.042,.04,.042)
    } else {
      for(let i=0;i<3;i++){
        const roll=obj(stall,upright,i===1?rust:linen,-.235+i*.1,.315,.117,.048,.22,.048)
        roll.rotation.x=Math.PI/2
        obj(stall,loaf,endgrain,-.235+i*.1,.315,.231,.013,.013,.005)
      }
      obj(stall,jar,clay,.22,.27,.008,.087,.18,.087)
      obj(stall,jar,wicker,.36,.27,-.067,.057,.125,.057)
    }
    const sash=obj(stall,flag,produce?rust:sage,-.34,.5,-.252,.17,.225,1)
    return sash
  }
  const cloth=[wagonStall(-.98,-.34,true),wagonStall(.99,-.31,false)]
  // Stone approach with grass at its edges. Raised page topography remains visible.
  for(let i=0;i<30;i++){
    const col=i%10,row=Math.floor(i/10)
    const x=(col-4.5)*.205, z=.32+row*.157+Math.sin(i*7)*.023
    const y=.26+.098*Math.sin(Math.abs(x)*1.8)
    obj(market,pebble,i%5===0?grout:stone,x,y,z,.19,.047,.136).rotation.y=Math.sin(i*4)*.18
  }
  for(const side of [-1,1]){
    obj(market,basket,wicker,side*1.38,.29,.34,.13,.16,.13)
    obj(market,jar,clay,side*1.32,.29,-.72,.08,.17,.08)
    for(let i=0;i<4;i++)obj(market,loaf,sage,side*(1.34+i*.06),.31,.74,.045,.09-i*.01,.038).rotation.z=side*.3
  }
  mergeStaticMarket(market,cloth)
  return {market,cloth}
}

export function mountMarket(host:HTMLDivElement,initial:Presentation,onLost:()=>void,onFirstFrame:()=>void) {
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
  const coarse=matchMedia('(pointer: coarse)').matches
  renderer.setPixelRatio(Math.min(devicePixelRatio,coarse?1.2:1.6))
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.16
  const canvas=renderer.domElement
  host.append(canvas)
  canvas.addEventListener('webglcontextlost',onLost,{once:true})
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(31,1,.1,30)
  const key=new T.DirectionalLight(0xffe4bf,2.25)
  key.position.set(-3,6,4)
  const fill=new T.DirectionalLight(0xffd4ad,.78)
  fill.position.set(4,1,-3)
  scene.add(key,fill,new T.HemisphereLight(0xffeed8,0x745142,2.05))
  const {book,hinge}=makeBook()
  const {market,cloth}=makeMarket()
  scene.add(book,market)
  const bitmap=document.createElement('canvas')
  bitmap.width=bitmap.height=128
  const ctx=bitmap.getContext('2d')!
  const shadow=ctx.createRadialGradient(64,64,8,64,64,63)
  shadow.addColorStop(0,'rgba(63,41,27,.36)')
  shadow.addColorStop(1,'rgba(63,41,27,0)')
  ctx.fillStyle=shadow;ctx.fillRect(0,0,128,128)
  const shadowMap=new T.CanvasTexture(bitmap)
  const contact=new T.Mesh(new T.PlaneGeometry(5.5,3.9),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}))
  contact.rotation.x=-Math.PI/2
  contact.position.y=-.075
  scene.add(contact)
  const grounding=new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false})
  for(const x of [-.98,.99]){
    const spot=new T.Mesh(new T.PlaneGeometry(1.25,.86),grounding)
    spot.rotation.x=-Math.PI/2;spot.position.set(x,.322,-.26);market.add(spot)
  }
  let state=initial,elapsed=initial.skipOpening?1.75:0,frame=0,last=0,cameraOffset=0,first=true
  let visible=true
  function schedule() {
    if (!frame && visible && !document.hidden) frame=requestAnimationFrame(draw)
  }
  function draw(now:number) {
    frame=0
    if(document.hidden || !visible){last=0;return}
    if(!state.paused && last)elapsed+=Math.min(.05,(now-last)/1000)
    last=now
    const open=state.scene ? cubic(elapsed/1.57) : 0
    const reveal=state.scene ? cubic((elapsed-.56)/1.1) : 0
    hinge.rotation.z=-Math.PI*(1-open)
    hinge.position.y=.39*(1-open)
    market.visible=reveal>0
    market.scale.y=Math.max(.001,reveal)
    market.position.y=.25*(1-reveal)
    book.position.x=-.66*(1-open)
    contact.position.x=-.35*(1-open)
    if(!state.paused)cameraOffset=T.MathUtils.lerp(cameraOffset,state.cue===1?.19:0,.09)
    camera.position.set(2.4-1.1*open+cameraOffset,4.0+.6*open,5.35-.05*open)
    camera.lookAt(cameraOffset,.22+.15*open,0)
    for(const [i,awning] of cloth.entries())awning.rotation.y=reveal*.12*Math.sin(elapsed*2+i)
    renderer.render(scene,camera)
    canvas.dataset.opening=open.toFixed(3)
    if(first){first=false;onFirstFrame()}
    if(state.scene&&!state.paused&&(elapsed<1.75||!coarse))schedule()
  }
  const resize=new ResizeObserver(()=>{
    if(!host.clientWidth||!host.clientHeight)return
    camera.aspect=host.clientWidth/host.clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(host.clientWidth,host.clientHeight,false)
    schedule()
  })
  resize.observe(host)
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;last=0;schedule()})
  observer.observe(host)
  const visibility=()=>{last=0;schedule()}
  document.addEventListener('visibilitychange',visibility)
  function dispose(){
    resize.disconnect();observer.disconnect()
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange',visibility)
    canvas.removeEventListener('webglcontextlost',onLost)
    const geometries=new Set<T.BufferGeometry>(), materials=new Set<T.Material>(),textures=new Set<T.Texture>()
    scene.traverse(object=>{
      if(object instanceof T.Mesh||object instanceof T.Line){
        geometries.add(object.geometry)
        for(const mat of [object.material].flat()){materials.add(mat);if(mat.map)textures.add(mat.map)}
      }
    })
    geometries.forEach(item=>item.dispose());materials.forEach(item=>item.dispose());textures.forEach(item=>item.dispose())
    renderer.dispose();renderer.forceContextLoss();canvas.remove()
  }
  return {update(next:Presentation){if(next.opening!==state.opening){elapsed=next.skipOpening?1.75:0;last=0;cameraOffset=0}state=next;schedule()},dispose}
}
