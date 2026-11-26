import * as T from 'three'
import { stationZ } from './history-story'
import type { WalletDiscoveryId } from './WalletDiscovery'
import type { WorldObject } from './world-interaction'

export function makeWalletWorld(scene:T.Scene,objects:WorldObject[]){
  const satin=(color:number,metalness=0)=>new T.MeshStandardMaterial({color,metalness,roughness:.58})
  const timber=satin(0x684632), dark=satin(0x32271e), tan=satin(0xbb8c68)
  const steel=satin(0x858e8a,.58), brass=satin(0xc3914b,.52), paper=satin(0xe2cca7)
  const green=satin(0x4d7b6b), rust=satin(0x975443), slate=satin(0x333e3a)
  const glass=new T.MeshStandardMaterial({color:0x597b69,roughness:.38,emissive:0x466c50,emissiveIntensity:.19})
  const boxGeometry=new T.BoxGeometry(), round=new T.CylinderGeometry(1,1,1,36)
  const ring=new T.TorusGeometry(.095,.022,12,28)
  const rooms=new Map<number,T.Group>()
  const response=new Map<string,(state:number)=>void>()
  const motions=new Map<T.Object3D,number>()
  const floor=new T.Group()
  function mesh(g:T.Group,geo:T.BufferGeometry,mat:T.Material,x:number,y:number,z:number,sx=1,sy=1,sz=1){
    const object=new T.Mesh(geo,mat)
    object.position.set(x,y,z);object.scale.set(sx,sy,sz);g.add(object)
    return object
  }
  const box=(g:T.Group,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number)=>mesh(g,boxGeometry,m,x,y,z,w,h,d)
  const peg=(g:T.Group,m:T.Material,x:number,y:number,z:number,r:number,h:number)=>mesh(g,round,m,x,y,z,r,h,r)

  box(floor,dark,0,-.12,-87.2,10,.24,27)
  box(floor,tan,0,.009,-87.2,2.28,.022,27)
  for(const x of [-1.16,1.16])box(floor,brass,x,.023,-87.2,.019,.014,27)
  floor.visible=false;scene.add(floor)

  function key(g:T.Group,x:number,y:number,z:number,material=brass){
    const prop=new T.Group()
    prop.position.set(x,y,z);g.add(prop)
    mesh(prop,ring,material,0,.176,0)
    box(prop,material,0,-.029,0,.042,.26,.035)
    box(prop,material,.047,-.138,0,.09,.039,.035)
    box(prop,material,.037,-.063,0,.067,.027,.035)
    return prop
  }
  function phone(g:T.Group,x:number,y:number,z:number,broken=false){
    const prop=new T.Group()
    prop.position.set(x,y,z);prop.rotation.x=-.10;g.add(prop)
    box(prop,steel,0,0,0,.43,.76,.071)
    box(prop,dark,0,0,.039,.407,.737,.016)
    box(prop,broken?slate:glass,0,.012,.049,.348,.629,.009)
    box(prop,steel,0,.286,.056,.073,.012,.008)
    if(broken){
      for(const [x,y,angle] of [[.02,.13,.75],[-.049,.01,-.43],[.06,-.03,1.24]]){
        box(prop,tan,x,y,.056,.011,.19,.007).rotation.z=angle
      }
    }else{
      box(prop,paper,0,.101,.056,.21,.023,.008)
      box(prop,green,0,-.035,.056,.22,.061,.008)
    }
    return prop
  }
  function plate(g:T.Group,x:number,y:number,z:number,mat:T.Material,slots=6){
    const prop=new T.Group()
    prop.position.set(x,y,z);prop.rotation.x=-.82;g.add(prop)
    box(prop,mat,0,0,0,.62,.54,.026)
    for(let i=0;i<slots;i++){
      const col=i%3,row=Math.floor(i/3)
      box(prop,slate,-.19+col*.19,.171-row*.099,.017,.14,.021,.008)
    }
    return prop
  }
  function select(items:T.Object3D[],rest:number[],state:number){
    items.forEach((item,index)=>motions.set(item,rest[index]+(index===state?.16:0)))
  }
  function prepare(index:number){
    if(index<0||index>5||rooms.has(index))return
    const start=performance.now()
    const room=new T.Group(), work=new T.Group()
    const side=(17+index)%2===0?-.49:.49
    room.position.z=stationZ(17+index)
    work.position.set(side,.82,0);room.add(work)
    box(room,index%2===0?slate:dark,-2.85,1.49,-.06,.15,2.98,4.39)
    for(let i=0;i<7;i++)box(room,timber,-2.73,1.4,-1.91+i*.62,.13,2.69,.051)
    box(room,brass,-2.65,1.82,-.05,.022,.02,4.32)
    box(room,slate,-2.54,2.75,0,.57,.14,4.35)
    box(work,dark,0,-.391,0,2.11,.78,1)
    box(work,timber,0,0,0,2.23,.077,1.1)
    box(work,brass,0,-.059,.549,2.14,.017,.01)
    for(const x of [-.72,.72])box(work,tan,x,-.40,.512,.027,.57,.022)
    const ids:WalletDiscoveryId[]=['wallet','labels','backup','materials','incident','setup']
    let hit: [number,number,number,number,number,number]=[side,1.2,.16,1.93,.9,.91]
    switch(index){
      case 0:{
        const vault=new T.Group();vault.position.set(-.63,.31,-.13);work.add(vault)
        box(vault,slate,0,0,0,.49,.52,.43)
        box(vault,steel,0,0,.222,.41,.43,.023)
        peg(vault,brass,.045,0,.243,.065,.025).rotateX(Math.PI/2)
        const mobile=phone(work,0,.44,-.12)
        const device=new T.Group();device.position.set(.63,.26,.11);work.add(device)
        box(device,steel,0,0,0,.28,.39,.087);box(device,slate,0,.05,.048,.19,.13,.015)
        peg(device,brass,0,-.095,.054,.027,.016).rotateX(Math.PI/2)
        response.set(ids[index],state=>select([vault,mobile,device],[.31,.44,.26],state))
        break
      }
      case 1:{
        const address=plate(work,-.66,.22,.28,paper,3)
        const publicKey=key(work,-.2,.35,.12,steel)
        const privateKey=key(work,.29,.35,.07,brass)
        const recovery=plate(work,.69,.29,-.19,slate,9);recovery.scale.setScalar(.78)
        const out=box(work,green,-.65,.042,.31,.59,.027,.52)
        out.visible=false
        response.set(ids[index],state=>{
          select([address,publicKey,privateKey,recovery],[.22,.35,.35,.29],state)
          out.visible=state===0
        })
        break
      }
      case 2:{
        const frame=box(work,dark,0,.06,.06,1.34,.063,.88)
        const card=plate(work,0,.33,.11,paper,12)
        card.scale.setScalar(1.36)
        const cover=box(work,green,-.68,.142,-.12,.5,.19,.47)
        response.set(ids[index],state=>{
          motions.set(card,state===0?.23:state===-1?.33:.37)
          cover.material=state<=0?green:rust
          frame.material=state===0?green:dark
        })
        break
      }
      case 3:{
        const note=plate(work,-.51,.28,.11,paper,9)
        box(note,tan,-.22,.208,.027,.08,.064,.007)
        const metal=plate(work,.38,.27,.1,steel,9)
        for(const x of [-.24,.24])peg(metal,brass,x,.21,.029,.023,.012).rotateX(Math.PI/2)
        const copy=plate(work,.68,.21,-.24,brass,9);copy.scale.setScalar(.68)
        response.set(ids[index],state=>select([note,metal,copy],[.28,.27,.21],state))
        break
      }
      case 4:{
        phone(work,-.58,.43,-.12,true)
        const card=plate(work,.08,.225,.18,steel,9)
        const restored=phone(work,.64,.43,-.08)
        const display=box(work,green,.64,.48,-.025,.24,.07,.024)
        display.visible=false
        response.set(ids[index],state=>{
          motions.set(card,state===0?.36:.225)
          motions.set(restored,state===0?.53:.43)
          display.visible=state===0
          card.visible=state!==1
          if(state===2)restored.visible=false
          else restored.visible=true
        })
        break
      }
      case 5:{
        phone(work,.40,.46,-.08)
        const masked=plate(work,-.37,.26,-.14,paper,9)
        const symbol=key(work,-.74,.42,-.13)
        const sample=box(work,slate,.24,.064,.29,1.18,.052,.35)
        const cells=Array.from({length:6},(_,cursor)=>peg(work,brass,-.23+cursor*.183,.118,.29,.044,.052))
        response.set(ids[index],state=>{
          cells.forEach((cell,cursor)=>{cell.material=cursor===state?green:brass})
          motions.set(masked,state>=2&&state<=4?.42:.26)
          motions.set(symbol,state===1?.57:.42)
          sample.material=state===5?green:slate
        })
        hit=[side,1.18,.12,1.86,.83,.81]
        break
      }
    }
    room.updateMatrixWorld(true)
    const anchor=room.localToWorld(new T.Vector3(hit[0],hit[1],hit[2]))
    objects.push({id:ids[index],anchor,hit:new T.Box3().setFromCenterAndSize(anchor,new T.Vector3(hit[3],hit[4],hit[5]))})
    scene.add(room);rooms.set(index,room)
    performance.measure('experience-wallet-build',{start,end:performance.now()})
  }
  return {
    show(index:number,visible:boolean){
      floor.visible=visible
      if(visible)for(let near=index-1;near<=index+1;near++)prepare(near)
      for(const [id,room] of rooms)room.visible=visible&&Math.abs(id-index)<=1
    },
    simulate(id:string,state:number){response.get(id)?.(state)},
    animate(elapsed:number){
      for(const [object,y] of motions){
        object.position.y=T.MathUtils.lerp(object.position.y,y,1-Math.exp(-elapsed/76))
        if(Math.abs(y-object.position.y)<.002){object.position.y=y;motions.delete(object)}
      }
      return motions.size>0
    },
  }
}
