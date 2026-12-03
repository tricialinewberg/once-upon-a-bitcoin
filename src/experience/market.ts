import * as T from 'three'
import { makeBook } from '../hero-scene'
import type { DiscoveryId } from './discoveries'
import { historyStart, historyStep, practiceStart, stationZ } from './history-story'
import { attachWorldInteraction, type Projection, type WorldObject } from './world-interaction'
import type { makeHistoryWorld } from './history-world'
import type { makePracticeWorld } from './practice-world'
import { practicalStart, practicalStep } from './practice-story'
import { walletStart, walletStep, walletStory } from './wallet-story'
import type { makeWalletWorld } from './wallet-world'
import { transactionStart, transactionStep, transactionStory } from './transaction-story'
import type { makeTransactionWorld } from './transaction-world'
import { securityFirstStation, securityStart, securityStep, securityStory } from './security-story'
import type { makeSecurityWorld } from './security-world'
import { finaleSpan, finaleStart } from './finale-story'
import type { makeFinaleWorld } from './finale-world'

const smooth = (t:number) => T.MathUtils.smoothstep(t,0,1)
const firstStation=stationZ(0)
const lastSecurity=securityFirstStation+securityStory.length-1
const closingZ=stationZ(lastSecurity+2)
const stationViews:Partial<Record<number,readonly [number,number,number]>>={
  2:[-.42,.32,.26],3:[.18,-.10,-.17],4:[-.72,.24,.52],5:[-.72,.24,.52],
  6:[-.54,.21,.62],7:[-.15,-.08,-.27],8:[.18,-.10,-.17],9:[-.54,.21,.62],
  10:[-.42,.32,.26],12:[-.72,.24,.52],13:[-.15,-.08,-.27],14:[.18,-.10,-.17],15:[-.54,.21,.62],16:[-.15,-.08,-.27],
  17:[-.30,.10,.39],18:[-.42,.32,.26],19:[-.48,.32,.46],20:[-.42,.32,.26],21:[-.15,-.08,-.27],22:[-.30,.10,.39],
  23:[.18,-.10,-.17],24:[-.15,-.08,-.27],25:[-.72,.24,.52],26:[-.30,.10,.39],27:[-.54,.21,.62],
  28:[-.15,-.08,-.27],29:[.18,-.10,-.17],30:[-.48,.32,.46],31:[-.30,.10,.39],
}

export function mountMarket(host:HTMLDivElement,initial:number,onLost:()=>void,onFirstFrame:()=>void,
  onActivate:(id:DiscoveryId)=>void,onProjection:(value:Projection)=>void) {
  const rendererStart=performance.now()
  // The scene paints an opaque background. Avoid multisampling the full scene
  // on low-core devices, where resolving that buffer competes with scroll work.
  const constrained=navigator.hardwareConcurrency<=4
  const renderer=new T.WebGLRenderer({antialias:!constrained,powerPreference:'low-power'})
  performance.measure('experience-renderer',{start:rendererStart,end:performance.now()})
  const coarse=matchMedia('(pointer: coarse)').matches
  let pixelRatio=Math.min(devicePixelRatio,coarse?(constrained?1:1.05):1.45)
  renderer.setPixelRatio(pixelRatio)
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
  const warmFill=fill.color.clone()
  const coolFill=new T.Color(0xa4d9dc)
  scene.add(key,fill,new T.HemisphereLight(0xffeed8,0x745142,2.05))
  const bookStart=performance.now()
  const {book,hinge}=makeBook()
  performance.measure('experience-book-build',{start:bookStart,end:performance.now()})
  scene.add(book)

  const bitmap=document.createElement('canvas')
  bitmap.width=bitmap.height=128
  const ctx=bitmap.getContext('2d')!
  const shadow=ctx.createRadialGradient(64,64,8,64,64,63)
  shadow.addColorStop(0,'rgba(63,41,27,.36)')
  shadow.addColorStop(1,'rgba(63,41,27,0)')
  ctx.fillStyle=shadow;ctx.fillRect(0,0,128,128)
  const contact=new T.Mesh(new T.PlaneGeometry(5.5,3.9),new T.MeshBasicMaterial({
    map:new T.CanvasTexture(bitmap),transparent:true,depthWrite:false,
  }))
  contact.rotation.x=-Math.PI/2
  contact.position.y=-.075
  scene.add(contact)
  const dusk=new T.Color(0x3c2921), archive=new T.Color(0x625040), digital=new T.Color(0x304747), workbench=new T.Color(0x4d4137)
  const genesisAtmosphere=new T.Color(0x203034)
  const historyMoods=[0x805448,0x524b42,0x394d50,0x493b43,0x586774,0x37333e,0x315051,0x324e4b].map(color=>new T.Color(color))
  const atmosphere=dusk.clone()
  const fog=new T.FogExp2(atmosphere,.105)
  scene.background=atmosphere
  scene.fog=fog
  const gaze=new T.Vector3(), closer=new T.Vector3()
  const openingRoute=new T.CatmullRomCurve3([
    new T.Vector3(1.98,2.13,3.62),new T.Vector3(.94,2.42,3.36),new T.Vector3(.25,2.6,2.62),
    new T.Vector3(.28,1.55,.91),new T.Vector3(-.04,1.48,firstStation+2.26),
  ])
  const openingGaze=new T.CatmullRomCurve3([
    new T.Vector3(-.30,.06,0),new T.Vector3(0,.19,0),new T.Vector3(0,.30,-.15),
    new T.Vector3(-.24,.56,-1.34),new T.Vector3(-.30,1.02,firstStation+.13),
  ])
  const originShots = [
    {at:.17,eye:[-.04,1.48,firstStation+2.26],look:[-.30,1.02,firstStation+.13]},
    {at:.199,eye:[-.25,1.72,firstStation+1.60],look:[-.27,1.02,firstStation+.03]},
    {at:.227,eye:[.30,1.45,firstStation+1.67],look:[.09,1.12,firstStation-.07]},
    {at:.244,eye:[1.30,1.50,firstStation-1.34],look:[.13,.95,stationZ(1)+.08]},
    {at:.263,eye:[.45,1.38,stationZ(1)+2.32],look:[0,.97,stationZ(1)]},
    {at:.304,eye:[-.30,1.51,stationZ(1)+2.10],look:[0,1.02,stationZ(1)]},
    {at:.313,eye:[1.29,1.52,stationZ(1)-1.01],look:[-.36,1.06,stationZ(2)]},
    {at:.33,eye:[1.72,1.51,stationZ(2)+2.46],look:[-.49,1.06,stationZ(2)]},
  ].map(({at,eye,look})=>({at,eye:new T.Vector3().fromArray(eye),look:new T.Vector3().fromArray(look)}))
  const position=new T.Vector3(), target=new T.Vector3()
  const networkEye=new T.Vector3(), networkGaze=new T.Vector3()
  let desired=initial,current=initial,frame=0,first=true,visible=true,lastDraw=0,slowFrames=0
  let inspection:WorldObject|undefined,inspectionMix=0,inspecting=false
  let world:ReturnType<typeof makeHistoryWorld>|undefined
  let practice:ReturnType<typeof makePracticeWorld>|undefined
  let wallet:ReturnType<typeof makeWalletWorld>|undefined
  let transaction:ReturnType<typeof makeTransactionWorld>|undefined
  let security:ReturnType<typeof makeSecurityWorld>|undefined
  let finale:ReturnType<typeof makeFinaleWorld>|undefined
  let requested=false,disposed=false
  let practiceRequested=false
  let walletRequested=false
  let transactionRequested=false, illustratedStage=-1
  let securityRequested=false
  let finaleRequested=false

  function schedule() {
    if (!frame && visible && !document.hidden) frame=requestAnimationFrame(draw)
  }
  function loadHistory() {
    if(requested)return
    requested=true
    const started=performance.now()
    // Let the opening submit before history code starts loading.
    void import('./history-world').then(({makeHistoryWorld})=>{
      if(disposed)return
      world=makeHistoryWorld(scene)
      performance.measure('experience-history-load',{start:started,end:performance.now()})
      interaction.load(world.objects,[])
      schedule()
    }).catch(()=>{if(!disposed)onLost()})
  }
  function loadPractice() {
    if(!world||practiceRequested)return
    const objects=world.objects
    practiceRequested=true
    const started=performance.now()
    void import('./practice-world').then(({makePracticeWorld})=>{
      if(disposed)return
      practice=makePracticeWorld(scene,objects)
      performance.measure('experience-practice-load',{start:started,end:performance.now()})
      schedule()
    }).catch(()=>{if(!disposed)onLost()})
  }
  function loadWallet(){
    if(!world||!practice||walletRequested)return
    const objects=world.objects
    walletRequested=true
    void import('./wallet-world').then(({makeWalletWorld})=>{
      if(disposed)return
      wallet=makeWalletWorld(scene,objects)
      schedule()
    }).catch(()=>{if(!disposed)onLost()})
  }
  function loadTransaction(){
    if(!world||!wallet||transactionRequested)return
    const objects=world.objects
    transactionRequested=true
    void import('./transaction-world').then(({makeTransactionWorld})=>{
      if(disposed)return
      transaction=makeTransactionWorld(scene,objects)
      schedule()
    }).catch(()=>{if(!disposed)onLost()})
  }
  function loadSecurity(){
    if(!world||!transaction||securityRequested)return
    const objects=world.objects
    securityRequested=true
    void import('./security-world').then(({makeSecurityWorld})=>{
      if(disposed)return
      security=makeSecurityWorld(scene,objects)
      schedule()
    }).catch(()=>{if(!disposed)onLost()})
  }
  function loadFinale(){
    if(!security||finaleRequested)return
    finaleRequested=true
    void import('./finale-world').then(({makeFinaleWorld})=>{
      if(disposed)return
      const started=performance.now()
      finale=makeFinaleWorld(scene,closingZ)
      performance.measure('experience-finale-build',{start:started,end:performance.now()})
      schedule()
    }).catch(()=>{if(!disposed)onLost()})
  }
  function draw(now:number) {
    frame=0
    if(document.hidden || !visible){lastDraw=0;return}
    const elapsed = lastDraw ? Math.min(240,now-lastDraw) : 16
    slowFrames=lastDraw && elapsed>28 ? slowFrames+1 : 0
    if(slowFrames>=4 && pixelRatio>.7){
      pixelRatio=Math.max(.7,pixelRatio*(elapsed>60?.68:.84))
      renderer.setPixelRatio(pixelRatio)
      slowFrames=0
    }
    lastDraw=now
    current=Math.abs(current-desired)<.0008?desired:T.MathUtils.lerp(current,desired,1-Math.exp(-elapsed/(coarse?42:63)))
    if(desired>.018&&!first)loadHistory()
    if(desired>.976)loadPractice()
    if(desired>walletStart-.032)loadWallet()
    if(desired>transactionStart-.032)loadTransaction()
    if(desired>securityStart-.032)loadSecurity()
    if(desired>finaleStart-.038)loadFinale()
    const loadedEnd = !world ? .105 : !practice ? 1 : !wallet ? walletStart : !transaction ? transactionStart :
      !security ? securityStart : !finale ? finaleStart : Infinity
    const view=Math.min(current,loadedEnd)
    const returning=view>finaleStart
    const passage=Math.max(0,Math.min(1,(view-finaleStart)/finaleSpan))
    const open=returning?1-smooth((passage-.34)/.40):smooth((view-.009)/.077)
    hinge.rotation.z=-Math.PI*(1-open)
    hinge.position.y=.39*(1-open)
    book.position.x=-.55*(1-open)
    book.position.z=returning?closingZ:0
    book.visible=view<historyStart+.013||returning
    contact.visible=book.visible
    contact.position.x=-.3*(1-open)
    contact.position.z=book.position.z
    if(returning||wasReturning)finale?.update(passage,returning)
    wasReturning=returning

    const historical=Math.max(0,(view-historyStart)/historyStep)
    const extension=Math.max(0,(view-practicalStart)/practicalStep)
    const walletProgress=Math.max(0,(view-walletStart)/walletStep)
    const walletIndex=Math.min(walletStory.length-1,Math.floor(walletProgress))
    const transactionProgress=Math.max(0,(view-transactionStart)/transactionStep)
    const transactionIndex=Math.min(transactionStory.length-1,Math.floor(transactionProgress))
    const securityProgress=Math.max(0,(view-securityStart)/securityStep)
    const securityIndex=Math.min(securityStory.length-1,Math.floor(securityProgress))
    // Keep the existing invitation pose, then travel to the first practical station.
    const entry=smooth((view-practicalStart)/.034)
    const index=view<=practicalStart?Math.min(9,Math.floor(historical)):view<=walletStart?10+Math.min(6,Math.floor(extension)):
      view<=transactionStart?17+walletIndex:view<=securityStart?23+transactionIndex:securityFirstStation+securityIndex
    const local=index===9?T.MathUtils.clamp((view-practiceStart)/(1-practiceStart),0,1):
      index>=securityFirstStation?Math.min(1,securityProgress-securityIndex):index>=23?Math.min(1,transactionProgress-transactionIndex):
        index>=17?Math.min(1,walletProgress-walletIndex):index>=10?Math.min(1,extension-(index-10)):historical-index
    const moving=[9,16,22,27,lastSecurity].includes(index)?0:index<9?smooth((local-.69)/.31):smooth((local-.71)/.29)
    if(view<=historyStart){
      openingRoute.getPoint(view/historyStart,camera.position)
      openingGaze.getPoint(view/historyStart,gaze)
    }else{
      const z=T.MathUtils.lerp(stationZ(index),stationZ(index+1),moving)
      const side=index%2===0?-.49:.49
      const approach=.15*smooth(local/.62)
      const withdraw=index===9?.48*smooth(local):0
      position.set(1.72-withdraw*.38,1.51+withdraw*.28,z+2.46-approach*(1-moving)+withdraw)
      target.set(T.MathUtils.lerp(side,-side,moving),1.06,z)
      const angle=stationViews[index]
      if(angle&&!returning){
        const shot=smooth(local/.24)*(1-smooth((local-.59)/.41))
        position.x+=angle[0]*shot
        position.y+=angle[1]*shot
        position.z+=angle[2]*shot
        target.y+=angle[1]*shot*.25
      }
      if(index===10){
        position.lerpVectors(new T.Vector3(1.72-.48*.38,1.51+.48*.28,stationZ(9)+2.94),position,entry)
        target.lerpVectors(new T.Vector3(.49,1.06,stationZ(9)),target,entry)
      }
      if(index===11){
        const settle=smooth(local/.22)*(1-smooth((local-.75)/.25))
        position.lerp(networkEye.set(.43,1.61,stationZ(11)+(camera.aspect<.76?3.26:2.86)),settle)
        target.lerp(networkGaze.set(0,1.36,stationZ(11)),settle)
      }
      if(index===17){
        const arrival=smooth((view-walletStart)/.045)
        position.lerpVectors(new T.Vector3(1.72,1.51,stationZ(16)+2.31),position,arrival)
        target.lerpVectors(new T.Vector3(-.49,1.06,stationZ(16)),target,arrival)
      }
      if(index===23){
        const arrival=smooth((view-transactionStart)/.043)
        position.lerpVectors(new T.Vector3(1.72,1.51,stationZ(22)+2.31),position,arrival)
        target.lerpVectors(new T.Vector3(-.49,1.06,stationZ(22)),target,arrival)
      }
      if(index===securityFirstStation){
        const arrival=smooth((view-securityStart)/.046)
        position.lerpVectors(new T.Vector3(1.72,1.51,stationZ(27)+2.31),position,arrival)
        target.lerpVectors(new T.Vector3(.49,1.06,stationZ(27)),target,arrival)
      }
      camera.position.copy(position)
      gaze.copy(target)
    }
    if(view>historyStart&&view<historyStart+2*historyStep){
      const next=originShots.findIndex(shot=>shot.at>=view)
      if(next>0){
        const a=originShots[next-1],b=originShots[next]
        const blend=smooth((view-a.at)/(b.at-a.at))
        camera.position.lerpVectors(a.eye,b.eye,blend)
        gaze.lerpVectors(a.look,b.look,blend)
        if(camera.aspect<.76){
          camera.position.z+=.18*smooth((view-.17)/.015)*(1-smooth((view-.307)/.023))
          camera.position.z+=.26*smooth((view-.18)/.025)*(1-smooth((view-.217)/.025))
          gaze.x-=.11*smooth((view-.174)/.028)*(1-smooth((view-.213)/.024))
        }
      }
    }
    if(returning){
      const travel=smooth(passage/.48)
      const settle=smooth((passage-.54)/.31)
      const mobile=camera.aspect<.76
      position.set(mobile?1.3:1.76,2.35+.44*settle,closingZ+3.85+.48*settle)
      target.set(mobile?.24*(1-settle):.94,mobile?-.40-.25*settle:.14,closingZ+.06)
      camera.position.lerp(position,travel)
      gaze.lerp(target,travel)
    }
    if(camera.aspect<.76){
      const narrow=1-smooth((camera.aspect-.34)/.42)
      const stationFraming=smooth((view-historyStart)/.07)*(1-smooth(passage/.52))
      // Keep the exhibit away from the control rail. Narrow screens need
      // a less oblique angle as well as extra horizontal framing room.
      camera.position.x=T.MathUtils.lerp(camera.position.x,gaze.x,(.28+.2*narrow)*stationFraming)
      camera.position.z+=narrow*(returning?.20:.38)
      gaze.y-=.19*stationFraming
    }
    atmosphere.copy(dusk).lerp(archive,smooth((view-.099)/.093)).lerp(digital,smooth((view-.835)/.145))
    const genesisMood=smooth((view-.226)/.038)*(1-smooth((view-.304)/.026))
    atmosphere.lerp(genesisAtmosphere,genesisMood)
    const networkMood=index===11?smooth(local/.21)*(1-smooth((local-.75)/.25)):0
    atmosphere.lerp(genesisAtmosphere,networkMood)
    const cool=Math.max(genesisMood,networkMood)
    fill.color.copy(warmFill).lerp(coolFill,cool)
    fill.intensity=.78+.42*cool
    atmosphere.lerp(workbench,smooth((view-walletStart)/.16))
    atmosphere.lerp(digital,smooth((view-transactionStart)/.32))
    atmosphere.lerp(workbench,smooth((view-securityStart)/.38)*.62)
    atmosphere.lerp(dusk,smooth(passage/.65))
    const chapterLook=smooth(local/.25)*(1-smooth((local-.62)/.38))
    if(index>=2&&index<=9)atmosphere.lerp(historyMoods[index-2],chapterLook*.9)
    if(!returning&&(index===12||index===15||(index>=23&&index<=27))){
      atmosphere.lerp(genesisAtmosphere,chapterLook*.66)
      fill.color.lerp(coolFill,chapterLook*.65)
    }
    fog.color.copy(atmosphere)
    world?.show(Math.min(9,index+(moving>.48?1:0)),view>.112&&index<=10,view)
    practice?.show(Math.max(0,Math.min(6,index-10+(moving>.48?1:0))),view>practicalStart&&index<=17)
    wallet?.show(Math.max(0,Math.min(walletStory.length-1,index-17+(moving>.48?1:0))),index>=17&&index<=23)
    transaction?.show(Math.max(0,Math.min(transactionStory.length-1,index-23+(moving>.48?1:0))),index>=23&&index<=securityFirstStation)
    security?.show(Math.max(0,index-securityFirstStation+(moving>.48?1:0)),index>=securityFirstStation&&passage<.40)
    if(index===25&&!inspecting){
      const stage=Math.min(6,Math.floor(local*9))
      if(stage!==illustratedStage){transaction?.simulate('journey',stage);illustratedStage=stage}
    }else if(!inspecting)illustratedStage=-1
    const walletAnimating=wallet?.animate(elapsed)
    const ledgerAnimating=practice?.animate(elapsed)
    const transactionAnimating=transaction?.animate(elapsed)
    const securityAnimating=security?.animate(elapsed)
    const targetMix=inspecting?1:0
    inspectionMix=Math.abs(inspectionMix-targetMix)<.008?targetMix:T.MathUtils.lerp(inspectionMix,targetMix,1-Math.exp(-elapsed/55))
    if(inspection&&inspectionMix){
      gaze.lerp(inspection.anchor,inspectionMix*.82)
      closer.subVectors(inspection.anchor,camera.position).multiplyScalar(inspectionMix*.13)
      camera.position.add(closer)
    }else if(!inspecting)inspection=undefined
    const openingFov=camera.aspect<.76?56:36
    const historyFov=camera.aspect<.76?69:39
    let fov=T.MathUtils.lerp(openingFov,historyFov,smooth((view-.103)/.067))
    if(camera.aspect<.76)fov-=11*smooth((view-.14)/.04)*(1-smooth((view-.30)/.03))
    if(returning&&camera.aspect<.76)fov+=8*smooth(passage/.27)*(1-smooth((passage-.52)/.24))
    if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
    camera.lookAt(gaze)
    const renderStart=first?performance.now():0
    renderer.render(scene,camera)
    interaction.project(view)
    const progress=view.toFixed(3)
    if(canvas.dataset.progress!==progress)canvas.dataset.progress=progress
    if(returning){
      const closure=(1-open).toFixed(2)
      if(canvas.dataset.bookClosure!==closure)canvas.dataset.bookClosure=closure
    }else if(canvas.dataset.bookClosure!==undefined)delete canvas.dataset.bookClosure
    if(first){
      performance.measure('experience-first-submit',{start:renderStart,end:performance.now()})
      first=false;onFirstFrame()
    }
    if(view!==Math.min(desired,loadedEnd)||inspectionMix!==targetMix||walletAnimating||ledgerAnimating||transactionAnimating||securityAnimating||(!requested&&desired>.018))schedule()
    else lastDraw=0
  }
  let wasReturning=false
  let width=0,height=0
  function sizeCanvas(){
    const nextWidth=host.clientWidth,nextHeight=host.clientHeight
    if(!nextWidth||!nextHeight||(width===nextWidth&&height===nextHeight))return
    width=nextWidth;height=nextHeight
    camera.aspect=width/height
    camera.updateProjectionMatrix()
    renderer.setSize(width,height,false)
  }
  sizeCanvas()
  const resize=new ResizeObserver(()=>{
    sizeCanvas()
    schedule()
  })
  resize.observe(host)
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()})
  observer.observe(host)
  const visibility=()=>schedule()
  document.addEventListener('visibilitychange',visibility)
  function dispose(){
    disposed=true
    interaction.dispose()
    resize.disconnect();observer.disconnect()
    cancelAnimationFrame(frame)
    document.removeEventListener('visibilitychange',visibility)
    canvas.removeEventListener('webglcontextlost',onLost)
    const geometries=new Set<T.BufferGeometry>(), materials=new Set<T.Material>(),textures=new Set<T.Texture>()
    scene.traverse(object=>{
      if(object instanceof T.InstancedMesh)object.dispose()
      if(object instanceof T.Mesh||object instanceof T.Line){
        geometries.add(object.geometry)
        for(const mat of [object.material].flat()){materials.add(mat);if(mat.map)textures.add(mat.map)}
      }
    })
    geometries.forEach(item=>item.dispose());materials.forEach(item=>item.dispose());textures.forEach(item=>item.dispose())
    world?.disposeShared()
    renderer.dispose();renderer.forceContextLoss();canvas.remove()
  }
  return {
    update(next:number){if(!inspecting){desired=next;schedule()}},
    restart(){
      inspecting=false;inspection=undefined;inspectionMix=0;illustratedStage=-1
      interaction.lock(false)
      for(const id of ['ledger','issuance','coin','scale','keys'] as const)practice?.simulate(id,0)
      for(const id of walletStory.map(section=>section.id)) wallet?.simulate(id,-1)
      for(const id of transactionStory.map(section=>section.id)) transaction?.simulate(id,id==='fees'?5:0)
      for(const id of securityStory.map(section=>section.id)) security?.simulate(id,0)
      current=desired=0;schedule()
    },
    inspect(id:DiscoveryId){inspection=interaction.target(id);inspecting=true;desired=current;interaction.lock(true);practice?.simulate(id,0);wallet?.simulate(id,-1);transaction?.simulate(id,id==='fees'?5:0);security?.simulate(id,0);schedule()},
    restore(){inspecting=false;illustratedStage=-1;interaction.lock(false);schedule()},
    simulate(id:DiscoveryId,value:number){practice?.simulate(id,value);wallet?.simulate(id,value);transaction?.simulate(id,value);security?.simulate(id,value);schedule()},
    dispose,
  }
}
