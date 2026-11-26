import * as T from 'three'
import { stationZ } from './history-story'
import type { DiscoveryId } from './discoveries'
import type { WorldObject } from './world-interaction'

export function makePracticeWorld(scene:T.Scene,objects:WorldObject[]) {
  const matte=(color:number,metalness=0)=>new T.MeshStandardMaterial({color,metalness,roughness:.62})
  const wood=matte(0x644938), dark=matte(0x352a24), blue=matte(0x315755), teal=matte(0x56867f,.24)
  const brass=matte(0xc39856,.58), paper=matte(0xe3c8a6), leather=matte(0x774632), stone=matte(0x897865)
  const junction=matte(0xadc2ac,.13)
  const cuboid=new T.BoxGeometry(), cylinder=new T.CylinderGeometry(1,1,1,40)
  const sphere=new T.SphereGeometry(1,32,20)
  const rooms=new Map<number,T.Group>()
  const effects=new Map<DiscoveryId,(state:number)=>void>()
  const floor=new T.Group()
  const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
  function shape(group:T.Group,geometry:T.BufferGeometry,material:T.Material,x:number,y:number,z:number,sx:number,sy:number,sz:number){
    const mesh=new T.Mesh(geometry,material)
    mesh.position.set(x,y,z);mesh.scale.set(sx,sy,sz);group.add(mesh)
    return mesh
  }
  const box=(g:T.Group,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number)=>shape(g,cuboid,m,x,y,z,w,h,d)
  const disc=(g:T.Group,m:T.Material,x:number,y:number,z:number,r:number,h:number)=>shape(g,cylinder,m,x,y,z,r,h,r)
  const ball=(g:T.Group,m:T.Material,point:T.Vector3,r:number)=>shape(g,sphere,m,point.x,point.y,point.z,r,r,r)
  function rod(g:T.Group,m:T.Material,a:T.Vector3,b:T.Vector3,r=.019){
    const center=a.clone().lerp(b,.5)
    const link=disc(g,m,center.x,center.y,center.z,r,a.distanceTo(b))
    link.quaternion.setFromUnitVectors(v(0,1,0),b.clone().sub(a).normalize())
    return link
  }
  function mark(room:T.Group,id:DiscoveryId,x:number,y:number,z:number,w:number,h:number,d:number){
    room.updateMatrixWorld(true)
    const anchor=room.localToWorld(v(x,y,z))
    objects.push({id,anchor,hit:new T.Box3().setFromCenterAndSize(anchor,v(w,h,d))})
  }
  box(floor,dark,0,-.13,-58.7,10,.26,26)
  box(floor,stone,0,.004,-58.7,2.28,.024,26)
  for(const x of [-1.16,1.16])box(floor,brass,x,.017,-58.7,.018,.014,26)
  floor.visible=false
  scene.add(floor)

  function prepare(index:number){
    if(index<0||index>6||rooms.has(index))return
    const start=performance.now()
    const room=new T.Group()
    room.position.z=stationZ(10+index)
    const side=(10+index)%2===0?-.49:.49
    const work=new T.Group()
    work.position.set(side,.78,0)
    room.add(work)
    box(work,dark,0,-.37,0,2.12,.74,1)
    box(work,wood,0,0,0,2.21,.065,1.08)
    box(work,brass,0,-.052,.55,2.17,.015,.017)
    box(room,blue,-2.85,1.48,-.07,.14,2.96,4.37)
    for(let i=0;i<6;i++)box(room,index===6?wood:dark,-2.73,1.44,-1.81+i*.69,.16,2.77,.063)
    box(room,brass,-2.61,1.73,-.065,.017,.024,4.3)
    if(index===0){
      for(const x of [-.46,.44]){
        const receipt=new T.Group()
        receipt.position.set(x,.28,.11);receipt.rotation.x=-.62
        box(receipt,paper,0,0,0,.54,.68,.02)
        box(receipt,x<0?teal:brass,0,.22,.016,.39,.065,.009)
        for(let i=0;i<6;i++)box(receipt,wood,-.046,.11-i*.074,.014,.27+(i%3)*.04,.011,.012)
        work.add(receipt)
      }
      mark(room,'receipts',side,1.04,.13,1.55,.69,.65)
    }
    if(index===1){
      const peers=[v(-.69,.25,.19),v(-.25,.71,-.16),v(.24,.30,.28),v(.63,.63,-.17),v(.76,.25,.14)]
      const links=[[0,1],[0,2],[1,3],[2,3],[2,4],[3,4]].map(([a,b])=>rod(work,brass,peers[a],peers[b]))
      const nodes=peers.map(point=>{
        rod(work,dark,v(point.x,.03,point.z),point,.019)
        return ball(work,teal,point,.094)
      })
      const packet=box(work,paper,0,.1,0,.14,.1,.11)
      effects.set('ledger',step=>{
        packet.position.copy(peers[[0,2,4][step]]).y+=.17
        packet.material=step===2?leather:paper
        nodes.forEach((node,i)=>{node.material=i<=step+1?junction:teal})
        links.forEach((link,i)=>{link.material=step===2&&i===4?leather:brass})
      })
      effects.get('ledger')?.(0)
      mark(room,'ledger',side,1.2,.13,1.66,.75,.7)
    }
    if(index===2){
      const proposal=box(work,teal,-.71,.35,-.17,.48,.61,.47)
      for(let i=0;i<5;i++)box(work,dark,-.71,.16+i*.083,.069,.35,.032,.02)
      const chain=[-.24,.18,.6].map(x=>box(work,blue,x,.19,.27,.27,.27,.27))
      rod(work,brass,v(-.4,.19,.27),v(.78,.19,.27),.022)
      const units=Array.from({length:4},(_,i)=>disc(work,brass,.62,.12+i*.076,-.2,.22,.058))
      effects.set('issuance',step=>{
        proposal.material=step===0?teal:dark
        chain[2].material=step===0?wood:teal
        units.forEach((unit,i)=>{unit.visible=step!==2||i<2})
      })
      effects.get('issuance')?.(0)
      mark(room,'issuance',side,1.16,.13,1.7,.7,.73)
    }
    if(index===3){
      const coin=disc(work,brass,-.53,.48,.08,.35,.075)
      coin.rotation.x=Math.PI/2
      const relief=disc(work,wood,-.53,.48,.126,.27,.022)
      relief.rotation.x=Math.PI/2
      for(const x of [-.57,-.49])box(work,brass,x,.48,.145,.034,.27,.011)
      for(const y of [.39,.48,.57])box(work,brass,-.53,y,.149,.16,.03,.015)
      for(let row=0;row<7;row++)for(let col=0;col<7;col++){
        const x=.08+col*.117,z=-.30+row*.111
        disc(work,(row+col)%5===0?paper:brass,x,.085,z,.035,.074)
      }
      mark(room,'coin',side-.43,1.23,.1,1.06,.72,.65)
    }
    if(index===4){
      box(work,blue,-.4,.3,-.05,.83,.54,.13)
      for(const y of [.13,.27,.41])box(work,junction,-.4,y,.025,.69,.009,.012)
      const marker=box(work,brass,-.4,.29,.04,.68,.037,.02)
      rod(work,junction,v(.02,.14,.31),v(.94,.14,.31))
      for(const x of [.15,.45,.76])box(work,teal,x,.17,.31,.23,.25,.27)
      effects.set('scale',step=>{marker.position.y=[.29,.13,.43][step]})
      mark(room,'scale',side-.2,1.09,.08,1.59,.64,.59)
    }
    if(index===5){
      const globe=ball(work,blue,v(0,.54,.02),.46)
      const shell=new T.SphereGeometry(.466,14,9)
      const mesh=new T.WireframeGeometry(shell)
      shell.dispose()
      const lattice=new T.LineSegments(mesh,new T.LineBasicMaterial({color:0x9a9070,transparent:true,opacity:.48}))
      lattice.position.copy(globe.position);work.add(lattice)
      const points=[v(-.42,.72,.09),v(-.21,.35,.37),v(.04,.82,.37),v(.36,.69,.27),v(.24,.39,.38)]
      for(const point of points)ball(work,brass,point,.042)
      for(const [a,b] of [[0,2],[1,2],[2,3],[3,4]])rod(work,brass,points[a],points[b],.011)
      disc(work,brass,0,.082,.02,.27,.08)
    }
    if(index===6){
      box(work,blue,-.52,.4,-.02,.62,.73,.48)
      box(work,dark,-.52,.4,.235,.55,.63,.025)
      const dial=disc(work,brass,-.52,.4,.26,.089,.038)
      dial.rotation.x=Math.PI/2
      box(work,leather,.5,.21,.16,.65,.29,.4)
      box(work,wood,.5,.24,.374,.6,.09,.035)
      const key=new T.Group()
      const bow=new T.Mesh(new T.TorusGeometry(.103,.024,8,24),brass)
      key.add(bow)
      box(key,brass,0,-.19,0,.052,.24,.039)
      box(key,brass,.054,-.277,0,.09,.042,.04)
      work.add(key)
      effects.set('keys',step=>{key.position.set(step===0?-.52:.5,.75,.39)})
      effects.get('keys')?.(0)
      mark(room,'keys',side,1.2,.22,1.63,.84,.7)
    }
    scene.add(room);rooms.set(index,room)
    performance.measure('experience-practice-build',{start,end:performance.now()})
  }
  return {
    show(index:number,visible:boolean){
      floor.visible=visible
      if(visible)for(let near=index-1;near<=index+1;near++)prepare(near)
      for(const [id,room] of rooms)room.visible=visible&&Math.abs(id-index)<=1
    },
    simulate(id:DiscoveryId,state:number){effects.get(id)?.(state)},
  }
}
