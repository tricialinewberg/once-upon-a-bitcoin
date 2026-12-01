import * as T from 'three'
import type { WorldObject } from './world-interaction'
import { history, stationZ } from './history-story'

export function makeHistoryWorld(scene:T.Scene) {
  const standard=(color:number,roughness=.76,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness})
  const timber=standard(0x694536), edge=standard(0x352720), stone=standard(0x887865)
  const brass=standard(0xc88f43,.34,.56), paper=standard(0xddc39c), ivory=standard(0xcabda1)
  const shell=standard(0xb39974), black=standard(0x242922), teal=standard(0x4d8c82,.53,.24)
  const blue=standard(0x375d9b), copper=standard(0xab5738,.45,.2)
  const panel=standard(0x453b32), blueSteel=standard(0x304749,.8,.18)
  const screen=new T.MeshStandardMaterial({color:0x557270,emissive:0x41645e,emissiveIntensity:.53,roughness:.52})
  const boxGeometry=new T.BoxGeometry(), cylinder=new T.CylinderGeometry(1,1,1,48)
  const historicalMotion=new Map<number,(amount:number)=>void>()
  const sphere=new T.SphereGeometry(1,24,12)
  const ground=new T.Group()
  const rooms=new Map<number,T.Group>()
  const objects:WorldObject[]=[]
  const decals:T.Texture[]=[]
  let terminal: T.MeshStandardMaterial | undefined
  let genesis: T.Group | undefined
  const box=(group:T.Group,mat:T.Material,x:number,y:number,z:number,w:number,h:number,d:number)=>{
    const mesh=new T.Mesh(boxGeometry,mat)
    mesh.position.set(x,y,z);mesh.scale.set(w,h,d);group.add(mesh)
    return mesh
  }
  const disk=(group:T.Group,mat:T.Material,x:number,y:number,z:number,r:number,h:number)=>{
    const mesh=new T.Mesh(cylinder,mat)
    mesh.position.set(x,y,z);mesh.scale.set(r,h,r);group.add(mesh)
    return mesh
  }
  function line(group:T.Group,mat:T.Material,a:T.Vector3,b:T.Vector3,r=.018){
    const midpoint=a.clone().lerp(b,.5)
    const mesh=disk(group,mat,midpoint.x,midpoint.y,midpoint.z,r,a.distanceTo(b))
    mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize())
  }
  function engraving(group:T.Group,label:string,x:number,y:number,z:number,width:number,color='#dfc4a0'){
    const canvas=document.createElement('canvas')
    canvas.width=512;canvas.height=102
    const ctx=canvas.getContext('2d')!
    ctx.font='600 58px monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color
    ctx.fillText(label,256,54,500)
    const texture=new T.CanvasTexture(canvas)
    texture.colorSpace=T.SRGBColorSpace
    decals.push(texture)
    const material=new T.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false})
    const plane=new T.Mesh(new T.PlaneGeometry(width,width*.2),material)
    plane.position.set(x,y,z);group.add(plane)
    return plane
  }
  box(ground,edge,0,-.11,-23,10,.22,49)
  box(ground,stone,0,.006,-23,2.28,.024,49)
  for(const x of [-1.16,1.16])box(ground,brass,x,.018,-23,.018,.014,49)
  scene.add(ground)
  ground.visible=false

  function station(index:number){
    const room=new T.Group()
    room.position.z=stationZ(index)
    const table=new T.Group()
    table.position.set(index%2===0?-.49:.49,.81,0)
    room.add(table)
    if(index===2){
      box(room,copper,-1.39,1.48,-1.02,2.97,2.96,.10)
      for(const x of [-2.2,-1.8,-1.4,-1,-.6,-.2])box(room,paper,x,1.55,-.958,.022,1.85,.01)
      box(table,timber,0,0,0,2.17,.09,1.12)
      for(const x of [-.85,.85])box(table,edge,x,-.40,-.26,.095,.79,.095)
    }else if(index===3||index===8){
      box(room,index===3?panel:blueSteel,-.78,1.39,-1.16,4.1,2.78,.09)
      for(const y of [.52,1.28,2.04])box(room,index===3?timber:teal,-.76,y,-1.108,3.38,.016,.014)
      box(table,edge,0,-.06,.04,1.98,.11,.95)
      box(table,index===3?copper:teal,0,-.43,-.29,.14,.76,.12)
    }else if(index===4||index===5){
      box(room,index===4?blueSteel:panel,-.66,1.40,-1.08,4.35,2.8,.08)
      for(const y of [.58,.94,1.30,1.66,2.02])box(room,index===4?teal:timber,-.65,y,-1.025,3.71,.009,.009)
      box(table,edge,0,-.048,.09,1.89,.08,.72)
    }else if(index===6){
      for(const x of [-1.88,-1.31,-.74])box(room,stone,x,1.34,-1.11,.23,2.68,.19)
      box(room,blue,-1.03,2.68,-1.07,2.89,.21,.25)
      box(table,stone,0,-.12,.12,1.69,.2,.81)
    }else if(index===7){
      box(room,edge,-.89,1.27,-1.03,3.78,2.54,.15)
      for(const x of [-2.39,-1.82,-1.25,-.68,-.11,.46])box(room,copper,x,1.27,-.94,.021,2.46,.03)
      box(table,edge,-.29,-.36,-.13,1.53,.69,.83)
    }else{
      const ring=new T.Mesh(new T.RingGeometry(.88,.894,48),new T.MeshBasicMaterial({color:0x89b0aa,side:T.DoubleSide}))
      ring.rotation.x=-Math.PI/2
      ring.position.y=.038
      room.add(ring)
    }
    const plaque=new T.Group()
    plaque.position.set(0,-.105,.53)
    table.add(plaque)
    const event=history[index]
    if(event)engraving(plaque,String(event.year),0,0,.004,.49)
    return {room,table}
  }
  function computer(table:T.Group,x:number,z:number){
    box(table,shell,x,.42,z,.67,.59,.46)
    box(table,black,x,.43,z+.236,.59,.47,.018)
    box(table,screen,x,.45,z+.25,.49,.35,.018)
    for(let i=0;i<4;i++)box(table,ivory,x-.07,.53-i*.046,z+.262,.21-(i%2)*.06,.008,.006)
    box(table,shell,x,.087,z,.7,.15,.45)
    box(table,shell,x,.062,z+.48,.64,.062,.24)
    const keys=new T.InstancedMesh(boxGeometry,black,44)
    const shape=new T.Object3D()
    shape.scale.set(.033,.013,.032)
    for(let key=0;key<44;key++){
      shape.position.set(x-.21+(key%11)*.043,.099,z+.404+Math.floor(key/11)*.045)
      shape.updateMatrix();keys.setMatrixAt(key,shape.matrix)
    }
    table.add(keys)
    box(table,teal,x+.235,.213,z+.245,.027,.011,.012)
  }
  function tower(table:T.Group,x:number,z:number){
    box(table,black,x,.32,z,.51,.59,.42)
    box(table,brass,x,.32,z+.213,.46,.52,.021)
    for(let i=0;i<7;i++)box(table,black,x,.14+i*.055,z+.226,.39,.023,.014)
    box(table,teal,x+.12,.56,z+.228,.065,.024,.012)
  }
  function blocks(table:T.Group,counts:number[],mats:T.Material[]){
    counts.forEach((count,column)=>{
      for(let layer=0;layer<count;layer++)box(table,mats[column],-.43+column*.86,.094+layer*.095,.1,.55,.081,.56)
    })
  }
  function network(table:T.Group){
    const nodes=[[-.74,.2],[0,.55],[.7,.19],[-.36,.77],[.37,.93]].map(([x,y],i)=>new T.Vector3(x,y,i%2===0?.17:-.18))
    for(const [a,b] of [[0,1],[1,2],[1,3],[1,4],[3,4]])line(table,brass,nodes[a],nodes[b])
    for(const node of nodes){
      const model=new T.Mesh(sphere,teal)
      model.position.copy(node);model.scale.setScalar(.085);table.add(model)
      line(table,black,new T.Vector3(node.x,.04,node.z),node,.013)
    }
  }
  function prepare(index:number){
    if(rooms.has(index)||index<0||index>9)return
    const start=performance.now()
    if(index<2){
      const room=new T.Group()
      room.position.z=stationZ(index)
      if(index===0){
        // A working surface runs into the wall. No specific person or room is depicted.
        box(room,edge,-.58,1.47,-1.18,3.07,3.1,.16)
        box(room,edge,1.85,1.47,-1.18,.38,3.1,.16)
        box(room,panel,-1.54,1.56,-.68,.17,3.05,1)
        for(const x of [-1.12,-.76,-.4,.0,.4,.8,1.2])box(room,timber,x,1.5,-1.076,.014,3.05,.02)
        box(room,timber,0,.76,-.16,2.82,.12,1.55)
        box(room,edge,-1.2,.36,-.3,.17,.74,1.09)
        box(room,brass,1.04,1.48,-.86,.028,1.18,.028)
        box(room,brass,.93,1.88,-.67,.28,.028,.35)
        box(room,ivory,.93,1.855,-.67,.24,.016,.29)
        const desk=new T.Group()
        desk.position.set(.46,.822,-.31)
        desk.rotation.y=-.19
        computer(desk,0,0)
        terminal=screen.clone()
        box(desk,terminal,0,.452,.266,.486,.345,.006)
        engraving(desk,'P2P / 2008',0,.565,.272,.37,'#dbedd6')
        for(let i=0;i<5;i++)box(desk,teal,-.05,.50-i*.044,.273,.31-i%3*.041,.011,.003)
        room.add(desk)
        const document=new T.Group()
        document.position.set(-.49,1.041,.25)
        document.rotation.set(-1.04,0,-.13)
        document.scale.setScalar(.88)
        box(document,ivory,.045,-.037,-.012,.72,.87,.016)
        box(document,paper,0,0,0,.71,.86,.013)
        engraving(document,'BITCOIN',0,.27,.012,.52,'#332921')
        engraving(document,'PEER TO PEER',0,.16,.012,.51,'#645146')
        for(let i=0;i<9;i++)box(document,timber,-.027-(i%3)*.021,.076-i*.052,.009,.52-(i%3)*.042,.005,.003)
        room.add(document)
        room.updateMatrixWorld(true)
        const anchor=document.getWorldPosition(new T.Vector3())
        const hit=new T.Box3().setFromCenterAndSize(anchor,new T.Vector3(.77,.64,.82))
        anchor.y+=.34
        objects.push({id:'archive',anchor,hit})
      }else{
        box(room,blueSteel,-.61,1.1,-1.3,3.08,2.8,.11)
        box(room,edge,2.02,1.1,-1.3,.55,2.8,.11)
        const floor=new T.Mesh(new T.PlaneGeometry(5,3.6),blueSteel)
        floor.rotation.x=-Math.PI/2;floor.position.set(0,.041,-.2);room.add(floor)
        for(const r of [.68,1.02,1.4]){
          const ring=new T.Mesh(new T.RingGeometry(r-.012,r,48),new T.MeshBasicMaterial({color:r===.68?0xc28d5c:0x506a6a,side:T.DoubleSide}))
          ring.rotation.x=-Math.PI/2;ring.position.y=.046;room.add(ring)
        }
        genesis=new T.Group()
        genesis.position.set(0,1.02,.06)
        box(genesis,black,0,0,0,.98,.70,.73)
        for(const x of [-.465,.465])for(const y of [-.326,.326])box(genesis,brass,x,y,0,.021,.021,.76)
        for(const y of [-.328,.328])box(genesis,brass,0,y,.37,.95,.019,.019)
        box(genesis,blueSteel,0,0,.373,.87,.57,.018)
        engraving(genesis,'BLOCK 0',0,.097,.385,.75,'#f2d4a9')
        engraving(genesis,'2009-01-03',0,-.14,.387,.65,'#a9c1bd')
        room.add(genesis)
      }
      scene.add(room);rooms.set(index,room)
      performance.measure('experience-history-station',{start,end:performance.now()})
      return
    }
    const {room,table}=station(index)
    switch(index){
      case 2:
        for(const x of [-.48,.48]){
          box(table,paper,x,.095,.04,.86,.09,.87)
          disk(table,brass,x,.17,.03,.37,.07)
          disk(table,copper,x,.213,.03,.32,.025)
          disk(table,paper,x,.229,.03,.28,.018)
          for(let i=0;i<8;i++)disk(table,copper,x+Math.cos(i*2.399)*(.09+(i%3)*.065),.243,.03+Math.sin(i*2.399)*(.09+(i%3)*.065),.038,.015)
        }
        break
      case 3:
        tower(table,.67,-.3)
        blocks(table,[4,2],[brass,copper])
        engraving(table,'50 → 25 BTC',-.18,.18,.49,.8)
        break
      case 4:
      case 5:
        {
        const bars:{bar:ReturnType<typeof box>;height:number}[]=[]
        for(let i=0;i<7;i++){
          const x=(i-3)*.24, h=index===4?.13+i*.12:.18+(6-i)*.075
          bars.push({bar:box(table,i%2?teal:brass,x,.04+h/2,-.13,.087,h,.27),height:h})
          box(table,black,x,.072,.27,.115,.06,.16)
          if(i>0)line(table,brass,new T.Vector3(x-.24,.12,.27),new T.Vector3(x,.12,.27),.01)
        }
        historicalMotion.set(index,amount=>{
          for(const {bar,height} of bars){
            const size=height*(index===4?.38+.62*amount:1.32-.32*amount)
            bar.scale.y=size
            bar.position.y=.04+size/2
          }
        })
        break
        }
      case 6:
        box(table,ivory,0,.51,-.19,1.33,.8,.045)
        for(const y of [.224,.79])box(table,blue,0,y,-.163,1.3,.208,.013)
        disk(table,brass,0,.125,.2,.2,.11)
        engraving(table,'EL SALVADOR',0,.51,-.159,1.15,'#3b3b39')
        break
      case 7:
        box(table,black,-.33,.4,-.13,.97,.73,.5)
        box(table,stone,-.33,.4,.126,.84,.62,.029)
        box(table,edge,-.33,.4,.147,.76,.54,.019)
        disk(table,brass,-.22,.4,.16,.085,.035).rotation.x=Math.PI/2
        for(let i=0;i<3;i++)disk(table,teal,.31+i*.16,.105,.24-i*.09,.067,.1)
        break
      case 8:
        blocks(table,[4,2],[brass,teal])
        engraving(table,'6.25 → 3.125 BTC',0,.49,-.2,1.18)
        break
      case 9:
        network(table)
        break
    }
    scene.add(room);rooms.set(index,room)
    performance.measure('experience-history-station',{start,end:performance.now()})
  }
  return {
    objects,
    show(index:number,visible:boolean,progress:number){
      ground.visible=visible
      if(visible){
        for(let neighbor=index-1;neighbor<=index+1;neighbor++)prepare(neighbor)
      }
      for(const [id,room] of rooms)room.visible=visible&&Math.abs(id-index)<=1
      for(const [id,animate] of historicalMotion){
        if(Math.abs(id-index)<=1)animate(T.MathUtils.smoothstep(progress,.17+id*.08,.218+id*.08))
      }
      if(terminal)terminal.emissiveIntensity=.08+1.05*T.MathUtils.smoothstep(progress,.146,.212)
      if(genesis){
        const reveal=T.MathUtils.smoothstep(progress,.242,.279)
        genesis.position.y=.51+.55*reveal
        genesis.scale.set(.84+.16*reveal,.21+.79*reveal,.88+.12*reveal)
        genesis.rotation.y=.28*(1-reveal)
      }
    },
    disposeShared(){
      boxGeometry.dispose();cylinder.dispose();sphere.dispose()
      for(const material of [timber,edge,stone,brass,paper,ivory,shell,black,teal,blue,copper,screen,panel,blueSteel])material.dispose()
      decals.forEach(texture=>texture.dispose())
    },
  }
}
