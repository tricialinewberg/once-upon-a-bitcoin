import * as T from 'three'
import { stationZ } from './history-story'
import type { WorldObject } from './world-interaction'
import { transactionStory } from './transaction-story'
import type { TransactionDiscoveryId } from './TransactionDiscovery'

export function makeTransactionWorld(scene:T.Scene,objects:WorldObject[]){
  const finish=(color:number,metalness=0)=>new T.MeshStandardMaterial({color,metalness,roughness:.59})
  const woods=finish(0x71513e), dark=finish(0x362821), gallery=finish(0x3c4e49)
  const teal=finish(0x5a887a), pale=finish(0xc9d0ad), ink=finish(0x303632), clay=finish(0x9b6045)
  const brass=finish(0xc18d48,.45), steel=finish(0x879491,.47), paper=finish(0xe7cc9c)
  const cube=new T.BoxGeometry(), cylinder=new T.CylinderGeometry(1,1,1,24), sphere=new T.SphereGeometry(1,24,16)
  const rooms=new Map<number,T.Group>()
  const states=new Map<string,(value:number)=>void>()
  const targets=new Map<T.Object3D,T.Vector3>()
  const floor=new T.Group()
  const pt=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)
  function shape(g:T.Group,geometry:T.BufferGeometry,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
    const value=new T.Mesh(geometry,m);value.position.set(x,y,z);value.scale.set(w,h,d);g.add(value);return value
  }
  const box=(g:T.Group,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number)=>shape(g,cube,m,x,y,z,w,h,d)
  const node=(g:T.Group,m:T.Material,p:T.Vector3,r:number)=>shape(g,sphere,m,p.x,p.y,p.z,r,r,r)
  function beam(g:T.Group,m:T.Material,a:T.Vector3,b:T.Vector3,width=.018){
    const mid=a.clone().lerp(b,.5)
    const rod=shape(g,cylinder,m,mid.x,mid.y,mid.z,width,a.distanceTo(b),width)
    rod.quaternion.setFromUnitVectors(pt(0,1,0),b.clone().sub(a).normalize())
    return rod
  }
  box(floor,dark,0,-.126,-114,10,.25,27)
  box(floor,woods,0,.009,-114,2.28,.024,27)
  for(const x of [-1.16,1.16])box(floor,brass,x,.025,-114,.019,.014,27)
  floor.visible=false;scene.add(floor)

  function device(g:T.Group,x:number,y:number,z:number){
    const phone=new T.Group()
    phone.position.set(x,y,z);phone.rotation.x=-.12;g.add(phone)
    box(phone,steel,0,0,0,.48,.81,.086)
    box(phone,ink,0,0,.05,.455,.78,.022)
    box(phone,gallery,0,.018,.066,.398,.662,.013)
    box(phone,steel,0,.294,.074,.09,.016,.012)
    return phone
  }
  function record(g:T.Group,x:number,y:number,z:number){
    const card=new T.Group();card.position.set(x,y,z);g.add(card)
    box(card,paper,0,0,0,.40,.23,.024)
    for(let i=0;i<3;i++)box(card,woods,-.031,.061-i*.059,.016,.20+(i%2)*.08,.01,.008)
    return card
  }
  function prepare(index:number){
    const section=transactionStory[index]
    if(!section||rooms.has(index))return
    const started=performance.now()
    const room=new T.Group(), bench=new T.Group()
    const station=23+index, side=station%2===0?-.49:.49
    room.position.z=stationZ(station)
    bench.position.set(side,.82,0);room.add(bench)
    box(room,ink,-.48,1.36,-1.34,4.24,2.72,.072)
    for(const y of [.52,.94,1.36,1.78,2.20])box(room,gallery,-.47,y,-1.295,3.87,.013,.012)
    if(index<2||index===3){
      box(bench,steel,0,-.04,-.04,2.12,.085,.89)
      box(bench,ink,0,-.42,-.34,.18,.76,.15)
    }else{
      for(const z of [-.22,.32])box(bench,gallery,0,-.031,z,2.36,.016,.018)
    }
    const id=section.id as TransactionDiscoveryId
    if(index<2){
      const phone=device(bench,-.48,.47,-.06)
      const bars=Array.from({length:index===0?5:6},(_,i)=>box(phone,i===0?pale:teal,0,.186-i*.078,.08,.28,.026,.012))
      const slip=record(bench,.50,.28,.20)
      slip.rotation.x=-.56
      box(bench,ink,.50,.07,.22,.75,.071,.54)
      states.set(id,state=>{
        bars.forEach((bar,i)=>{bar.material=i===state?pale:teal})
        const fraction=state/(bars.length-1)
        targets.set(slip,pt(.5-.34*fraction,.28+.19*fraction,.20-.19*fraction))
        slip.rotation.z=(index===0?1:-1)*.24*fraction
      })
    }else if(index===2){
      const peerPositions=[pt(-.47,.40,.0),pt(-.13,.59,-.18),pt(.14,.38,.14)]
      const peerLinks=[[0,1],[0,2],[1,2]].map(([a,b])=>beam(bench,brass,peerPositions[a],peerPositions[b]))
      const peers=peerPositions.map(p=>node(bench,teal,p,.071))
      box(bench,steel,-.84,.11,.2,.28,.15,.31)
      box(bench,ink,.44,.10,.26,.33,.08,.36)
      const chain=[.52,.73,.94].map((x,i)=>box(bench,i?ink:teal,x,.27,-.16,.18,.23,.29))
      beam(bench,brass,pt(.5,.27,-.16),pt(.98,.27,-.16))
      const route=[pt(-.84,.24,.20),pt(-.83,.41,.20),pt(-.45,.49,.04),pt(-.10,.71,.04),pt(.42,.22,.28),pt(.53,.46,-.08),pt(.82,.50,-.06)]
      const plate=record(bench,...route[0].toArray())
      plate.scale.setScalar(.63)
      states.set(id,state=>{
        targets.set(plate,route[state])
        peers.forEach(peer=>{peer.material=state>=3?pale:teal})
        peerLinks.forEach(link=>{link.material=state===2?pale:brass})
        chain.forEach((block,i)=>{block.material=state>=(i===0?5:6)?teal:ink})
      })
    }else if(index===3){
      box(bench,ink,-.38,.28,-.12,1.14,.46,.13)
      for(let i=0;i<8;i++)box(bench,steel,-.81+i*.12,.28,-.045,.088,.22,.025)
      const pointer=box(bench,brass,-.71,.46,.001,.05,.061,.027)
      for(let i=0;i<4;i++)box(bench,i===2?brass:teal,.45+(i%2)*.25,.17+Math.floor(i/2)*.24,.18,.20,.18,.27)
      states.set(id,rate=>targets.set(pointer,pt(-.84+.92*((rate-1)/49),.46,.001)))
    }else{
      const direct=[pt(-.90,.21,.22),pt(-.40,.21,.22),pt(.10,.21,.22),pt(.61,.21,.22)]
      const onchain=beam(bench,brass,direct[0],direct[3])
      const blocks=direct.map(p=>box(bench,teal,p.x,p.y,p.z,.21,.23,.28))
      const links=[pt(-.76,.48,-.21),pt(-.32,.71,-.28),pt(.16,.49,-.12),pt(.75,.67,-.17)]
      const channels=links.slice(1).map((p,i)=>beam(bench,steel,links[i],p))
      for(const p of links)node(bench,pale,p,.073)
      const active=record(bench,-.26,.40,.25);active.scale.setScalar(.52)
      states.set(id,state=>{
        targets.set(active,state?pt(-.32,.82,-.17):pt(-.26,.40,.25))
        onchain.material=state?steel:brass
        channels.forEach(channel=>{channel.material=state?brass:steel})
        blocks.forEach(block=>{block.material=state?gallery:teal})
      })
    }
    room.updateMatrixWorld(true)
    const anchor=room.localToWorld(pt(side,1.22,.15))
    objects.push({id,anchor,hit:new T.Box3().setFromCenterAndSize(anchor,pt(1.85,.9,.8))})
    scene.add(room);rooms.set(index,room)
    performance.measure('experience-transaction-build',{start:started,end:performance.now()})
  }
  return {
    show(index:number,visible:boolean){
      floor.visible=visible
      if(visible)for(let near=index-1;near<=index+1;near++)prepare(near)
      for(const [id,room] of rooms)room.visible=visible&&Math.abs(id-index)<=1
    },
    simulate(id:string,value:number){states.get(id)?.(value)},
    animate(elapsed:number){
      for(const [object,target] of targets){
        object.position.lerp(target,1-Math.exp(-elapsed/105))
        if(object.position.distanceToSquared(target)<.000006){object.position.copy(target);targets.delete(object)}
      }
      return targets.size>0
    },
  }
}
