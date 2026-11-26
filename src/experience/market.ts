import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { makeBook } from '../hero-scene'
import { makeAnnex } from './annex'
import { marketEnd, type DiscoveryId } from './discoveries'
import { attachWorldInteraction, type Projection, type WorldObject } from './world-interaction'


const material = (color:number,roughness=.8) => new T.MeshStandardMaterial({color,roughness})
const cubic = (x:number) => T.MathUtils.smoothstep(x,0,1)

function surfaceTexture(kind:'timber'|'plaster') {
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const ctx=canvas.getContext('2d')!
  let seed=2057
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  ctx.fillStyle='#eeeeea'
  ctx.fillRect(0,0,128,128)
  for(let i=0;i<3000;i++){
    ctx.fillStyle=i%2?'rgba(82,75,68,.12)':'rgba(255,253,247,.48)'
    ctx.fillRect(random()*128,random()*128,kind==='timber'?2+random()*12:.5+random()*2.4,.5+random()*1.4)
  }
  if(kind==='timber'){
    ctx.lineWidth=.6
    for(let y=4;y<128;y+=4){
      ctx.strokeStyle=y%3?'rgba(44,32,22,.13)':'rgba(255,255,255,.39)'
      ctx.beginPath()
      ctx.moveTo(0,y)
      ctx.bezierCurveTo(27,y-8,78,y+8,128,y)
      ctx.stroke()
    }
  }
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  return texture
}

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
  wood.map=endgrain.map=surfaceTexture('timber')
  stone.map=grout.map=surfaceTexture('plaster')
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

function makeMarketStreet() {
  const group = new T.Group()
  const plaster = material(0xc29a73)
  const lime = material(0xd4b694)
  const cedar = material(0x614432)
  const tile = material(0x784836)
  const edge = material(0x9b664b)
  const glass = material(0x342b24)
  const brass = material(0xb27d40,.43)
  plaster.map=lime.map=edge.map=surfaceTexture('plaster')
  cedar.map=tile.map=surfaceTexture('timber')
  const block = new T.BoxGeometry(1,1,1)
  const stone = new RoundedBoxGeometry(1,1,1,1,.13)
  const cover = new T.Shape()
  cover.moveTo(-.53,0);cover.lineTo(.53,0);cover.lineTo(0,.55);cover.closePath()
  const roof = new T.ExtrudeGeometry(cover,{depth:.85,steps:1,bevelEnabled:false})
  roof.translate(0,0,-.425)

  function place(parent:T.Group,geometry:T.BufferGeometry,mat:T.Material,x:number,y:number,z:number,sx=1,sy=1,sz=1) {
    const item=new T.Mesh(geometry,mat)
    item.position.set(x,y,z);item.scale.set(sx,sy,sz);parent.add(item)
    return item
  }
  function house(x:number,z:number,width:number,height:number,rotation:number,wall:T.Material) {
    const house=new T.Group()
    house.position.set(x,.24,z)
    house.rotation.y=rotation
    group.add(house)
    place(house,block,wall,0,height/2,0,width,height,.82)
    place(house,roof,wall,0,height,0,width,.7,1)
    for (const side of [-1,1]) {
      const slab=place(house,block,tile,side*.253*width,height+.2,0,.66*width,.06,1.02)
      slab.rotation.z=-side*Math.atan2(.4,width*.53)
      for(let i=0;i<6;i++){
        const ridge=place(house,block,i%2?tile:edge,side*.25*width,height+.224,.43-i*.17,.62*width,.018,.035)
        ridge.rotation.z=slab.rotation.z
      }
      place(house,block,cedar,side*(width/2-.06),height*.51,.42,.065,height,.04)
      place(house,block,cedar,side*width*.23,height*.66,.434,.30,.39,.065)
      place(house,block,glass,side*width*.23,height*.66,.473,.246,.33,.018)
      place(house,block,cedar,side*width*.23,height*.66,.485,.027,.34,.026)
      place(house,block,cedar,side*width*.23,height*.66,.486,.244,.027,.026)
    }
    for(const y of [.12,height*.49,height-.05])place(house,block,cedar,0,y,.43,width,.05,.041)
    place(house,block,cedar,0,.32,.433,.28,.64,.073)
    place(house,block,brass,.095,.29,.473,.024,.025,.025)
  }
  house(-1.84,-1.62,1.15,1.35,.27,plaster)
  house(1.72,-1.73,1.3,1.58,-.2,lime)
  house(-.55,-3.6,1.22,1.45,-.09,lime)
  house(1.15,-3.9,1.18,1.32,.12,plaster)
  house(-2.54,-3.05,1.43,1.57,.22,lime)
  house(2.74,-3.22,1.36,1.41,-.23,plaster)
  for(let row=0;row<12;row++)for(let col=0;col<4;col++){
    const x=(col-1.5)*.25+Math.sin(row*4+col)*.023
    const z=-1.06-row*.22
    place(group,stone,(row+col)%4===0?plaster:lime,x,.259,z,.229,.034,.196).rotation.y=.12*Math.sin(row+col*3)
  }
  const arch = new T.TorusGeometry(.72,.086,6,20,Math.PI)
  place(group,arch,edge,0,1.29,-4.95,1,1,1)
  for(const side of [-1,1])place(group,block,edge,side*.72,.76,-4.95,.18,1.08,.23)
  mergeStaticMarket(group,[])
  return group
}
export function mountMarket(host:HTMLDivElement,initial:number,onLost:()=>void,onFirstFrame:()=>void,
  onActivate:(id:DiscoveryId)=>void,onProjection:(value:Projection)=>void) {
  const rendererStart=performance.now()
  const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
  performance.measure('experience-renderer',{start:rendererStart,end:performance.now()})
  const coarse=matchMedia('(pointer: coarse)').matches
  renderer.setPixelRatio(Math.min(devicePixelRatio,coarse?1.05:1.45))
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.16
  const canvas=renderer.domElement
  host.append(canvas)
  canvas.addEventListener('webglcontextlost',onLost,{once:true})
  const scene=new T.Scene()
  const camera=new T.PerspectiveCamera(36,1,.034,36)
  const interaction=attachWorldInteraction(host,camera,onActivate,onProjection)
  const key=new T.DirectionalLight(0xffe4bf,2.25)
  key.position.set(-3,6,4)
  const fill=new T.DirectionalLight(0xffd4ad,.78)
  fill.position.set(4,1,-3)
  scene.add(key,fill,new T.HemisphereLight(0xffeed8,0x745142,2.05))
  const bookStart=performance.now()
  const {book,hinge}=makeBook()
  performance.measure('experience-book-build',{start:bookStart,end:performance.now()})
  scene.add(book)
  let market:T.Group|undefined
  let street:T.Group|undefined
  let annex:T.Group|undefined
  let cloth:T.Mesh[]=[]
  const soil = new T.MeshStandardMaterial({color:0x937158,roughness:.96,transparent:true,opacity:0,depthWrite:false})
  const ground = new T.Mesh(new T.PlaneGeometry(60,60),soil)
  ground.rotation.x=-Math.PI/2
  ground.position.y=-.035
  ground.renderOrder=-1
  scene.add(ground)
  scene.fog=new T.FogExp2(0x956f52,.09)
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
  function prepareStreet() {
    if(market)return
    ({market,cloth}=makeMarket())
    street=makeMarketStreet()
    scene.add(market,street)
    for(const x of [-.98,.99]){
      const spot=new T.Mesh(new T.PlaneGeometry(1.25,.86),grounding)
      spot.rotation.x=-Math.PI/2;spot.position.set(x,.322,-.26);market.add(spot)
    }
    for(const [x,z] of [[-1.84,-1.62],[1.72,-1.73],[-.55,-3.6],[1.15,-3.9],[-2.54,-3.05],[2.74,-3.22]]){
      const spot=new T.Mesh(new T.PlaneGeometry(2.2,2),grounding)
      spot.rotation.x=-Math.PI/2;spot.position.set(x,.236,z);street.add(spot)
    }
  }
  const points = [
    [1.98,2.13,3.62],
    [.94,2.42,3.36],
    [.25,2.6,2.62],
    [-.38,1.06,1.86],
    [-.12,.84,.95],
    [.24,.90,.17],
    [.12,1.04,-.30],
  ]
  const targets = [
    [-.30,.06,0],
    [0,.19,0],
    [0,.30,-.15],
    [-.62,.63,-.31],
    [-.80,.55,-.28],
    [.66,.61,-.43],
    [0,.87,-2.72],
  ]
  const curve=(points:number[][])=>new T.CatmullRomCurve3(points.map(([x,y,z])=>new T.Vector3(x,y,z)))
  const route=curve(points)
  const interest=curve(targets)
  const annexRoute=curve([
    points[6],[.23,1.06,-1.16],[.30,1.19,-2.41],[.37,1.10,-4.05],
    [.06,1.12,-5.40],[.02,1.13,-6.56],[.06,1.12,-7.60],[.10,1.12,-8.35],
  ])
  const annexInterest=curve([
    targets[6],[.20,.93,-3.24],[.18,.99,-4.70],[.12,1.06,-5.70],
    [.61,.95,-6.12],[-.59,.96,-7.60],[.09,1.02,-8.64],[.66,.96,-9.04],
  ])
  const gaze=new T.Vector3()
  const closer=new T.Vector3()
  const dusk=new T.Color(0x3c2921), sunlit=new T.Color(0xb59371)
  const atmosphere=dusk.clone()
  scene.background=atmosphere
  let desired=initial,current=initial,frame=0,first=true,visible=true,lastDraw=0
  let inspection:WorldObject|undefined,inspectionMix=0,inspecting=false
  function schedule() {
    if (!frame && visible && !document.hidden) frame=requestAnimationFrame(draw)
  }
  function draw(now:number) {
    frame=0
    if(document.hidden || !visible){lastDraw=0;return}
    const elapsed = lastDraw ? Math.min(240,now-lastDraw) : 16
    lastDraw=now
    current=Math.abs(current-desired)<.0008?desired:T.MathUtils.lerp(current,desired,1-Math.exp(-elapsed/(coarse?40:60)))
    const marketProgress=Math.min(current/marketEnd,1)
    const open=cubic((marketProgress-.04)/.28)
    const reveal=cubic((marketProgress-.15)/.22)
    const enter=cubic((marketProgress-.30)/.32)
    if(desired>marketEnd*.06)prepareStreet()
    if(desired>marketEnd && !annex){
      const started=performance.now()
      const extension=makeAnnex()
      annex=extension.group
      scene.add(annex)
      interaction.load(extension.objects,extension.blockers)
      performance.measure('experience-annex-build',{start:started,end:performance.now()})
    }
    if(annex)annex.visible=current>marketEnd
    hinge.rotation.z=-Math.PI*(1-open)
    hinge.position.y=.39*(1-open)
    if(market){
      market.visible=reveal>.005
      market.scale.y=Math.max(.001,reveal)
      market.position.y=.17*(1-reveal)
    }
    if(street){
      street.visible=enter>.005
      street.scale.y=Math.max(.001,enter)
      street.position.y=-.25*(1-enter)
    }
    soil.opacity=enter
    ground.visible=enter>.005
    ground.position.y=T.MathUtils.lerp(-.035,.225,enter)
    atmosphere.copy(dusk).lerp(sunlit,enter)
    scene.fog!.color.copy(atmosphere)
    book.position.x=-.55*(1-open)
    contact.position.x=-.3*(1-open)
    if(current<=marketEnd){
      route.getPoint(marketProgress,camera.position)
      interest.getPoint(marketProgress,gaze)
    }else{
      const progress=(current-marketEnd)/(1-marketEnd)
      annexRoute.getPoint(progress,camera.position)
      annexInterest.getPoint(progress,gaze)
    }
    const targetMix=inspecting?1:0
    inspectionMix=Math.abs(inspectionMix-targetMix)<.008?targetMix:T.MathUtils.lerp(inspectionMix,targetMix,1-Math.exp(-elapsed/55))
    if(inspection&&inspectionMix){
      gaze.lerp(inspection.anchor,inspectionMix*.82)
      closer.subVectors(inspection.anchor,camera.position).multiplyScalar(inspectionMix*.13)
      camera.position.add(closer)
    }else if(!inspecting)inspection=undefined
    camera.fov=camera.aspect<.76?56:36
    camera.updateProjectionMatrix()
    camera.lookAt(gaze)
    for(const [i,awning] of cloth.entries())awning.rotation.y=reveal*.19*Math.sin(marketProgress*21+i)
    const renderStart=first?performance.now():0
    renderer.render(scene,camera)
    interaction.project(current)
    canvas.dataset.progress=current.toFixed(3)
    if(first){
      performance.measure('experience-first-submit',{start:renderStart,end:performance.now()})
      first=false;onFirstFrame()
    }
    if(current!==desired||inspectionMix!==targetMix)schedule()
    else lastDraw=0
  }
  const resize=new ResizeObserver(()=>{
    if(!host.clientWidth||!host.clientHeight)return
    camera.aspect=host.clientWidth/host.clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(host.clientWidth,host.clientHeight,false)
    schedule()
  })
  resize.observe(host)
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()})
  observer.observe(host)
  const visibility=()=>schedule()
  document.addEventListener('visibilitychange',visibility)
  function dispose(){
    interaction.dispose()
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
    if(!market)grounding.dispose()
    renderer.dispose();renderer.forceContextLoss();canvas.remove()
  }
  return {
    update(next:number){if(!inspecting){desired=next;schedule()}},
    inspect(id:DiscoveryId){inspection=interaction.target(id);inspecting=true;desired=current;interaction.lock(true);schedule()},
    restore(){inspecting=false;interaction.lock(false);schedule()},
    dispose,
  }
}
