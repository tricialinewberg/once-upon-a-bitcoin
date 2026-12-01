import * as T from 'three'
import { stationZ } from './history-story'
import { securityFirstStation, securityStory, type SecurityId } from './security-story'
import type { WorldObject } from './world-interaction'

export function makeSecurityWorld(scene:T.Scene,objects:WorldObject[]){
  const material=(color:number,metalness=0)=>new T.MeshStandardMaterial({color,metalness,roughness:.64})
  const timber=material(0x755341), ink=material(0x3b3029), panel=material(0x444b45)
  const bronze=material(0xba8e53,.43), steel=material(0x91a09b,.42), teal=material(0x597f6d)
  const sand=material(0xdeccab), orange=material(0xa67651), darkScreen=material(0x353d38)
  const cube=new T.BoxGeometry(), loop=new T.TorusGeometry(.065,.013,8,24)
  const rooms=new Map<number,T.Group>()
  const flags=new Map<SecurityId,T.Group>()
  const motions=new Map<T.Group,number>()
  const floor=new T.Group()
  function box(g:T.Group,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
    const mesh=new T.Mesh(cube,m);mesh.position.set(x,y,z);mesh.scale.set(w,h,d);g.add(mesh);return mesh
  }
  const length=securityStory.length*4.4+.5
  const midpoint=stationZ(securityFirstStation)-(length-4.4)/2
  box(floor,ink,0,-.126,midpoint,10,.25,length)
  box(floor,timber,0,.010,midpoint,2.28,.024,length)
  for(const x of [-1.16,1.16])box(floor,bronze,x,.025,midpoint,.019,.014,length)
  floor.visible=false;scene.add(floor)

  function phone(g:T.Group,x:number,z:number){
    const body=new T.Group();body.position.set(x,.47,z);body.rotation.x=-.12;g.add(body)
    box(body,steel,0,0,0,.48,.81,.081)
    box(body,ink,0,0,.048,.451,.778,.017)
    box(body,darkScreen,0,.012,.06,.382,.657,.011)
    for(const [i,width] of [.26,.21,.28].entries())box(body,i===0?orange:steel,-.12+width/2,.14-i*.12,.072,width,.067,.012)
    return body
  }
  function paper(g:T.Group,x:number,y:number,z:number,m:T.Material,rows=3){
    const sheet=new T.Group();sheet.position.set(x,y,z);sheet.rotation.x=-.48;g.add(sheet)
    box(sheet,m,0,0,0,.53,.57,.022)
    for(let i=0;i<rows;i++)box(sheet,ink,-.04,.16-i*.074,.014,.31-i%2*.068,.016,.009)
    return sheet
  }
  function band(g:T.Group,x:number,y:number,z:number){
    const flag=new T.Group();flag.position.set(x,y,z);g.add(flag)
    box(flag,steel,0,0,0,.34,.27,.05)
    const neutral=new T.Group(), accept=new T.Group(), reject=new T.Group()
    neutral.name='neutral';accept.name='accept';reject.name='reject'
    box(neutral,ink,0,0,.033,.136,.021,.012)
    box(accept,ink,-.042,-.023,.033,.081,.023,.012).rotation.z=-.72
    box(accept,ink,.033,.009,.033,.142,.023,.012).rotation.z=.72
    for(const angle of [-.78,.78])box(reject,ink,0,0,.033,.15,.023,.012).rotation.z=angle
    accept.visible=reject.visible=false
    flag.add(neutral,accept,reject)
    return flag
  }
  function prepare(index:number){
    const section=securityStory[index]
    if(!section||rooms.has(index))return
    const start=performance.now()
    const room=new T.Group(), bench=new T.Group()
    const station=securityFirstStation+index, side=station%2===0?-.49:.49
    room.position.z=stationZ(station)
    bench.position.set(side,.82,0);room.add(bench)
    box(room,index===4?timber:panel,-.69,1.33,-1.06,3.97,2.66,.10)
    if(index===2||index===3){
      for(const x of [-1.9,-1.2,-.5,.2])box(room,steel,x,1.26,-.987,.082,2.51,.025)
    }else box(room,bronze,-.67,2.25,-.982,3.29,.026,.018)
    box(bench,index===4?timber:ink,0,0,0,2.32,.09,1.11)
    box(bench,timber,-.69,-.4,-.32,.18,.77,.18)
    box(bench,timber,.69,-.4,-.32,.18,.77,.18)
    let flag:T.Group|undefined
    if(index===0){
      phone(bench,-.45,-.13)
      const note=paper(bench,.43,.33,.13,sand,4)
      box(note,orange,0,.23,.017,.39,.05,.012)
      flag=band(bench,.68,.24,-.22)
    }else if(index===1){
      box(bench,ink,-.35,.48,-.13,1.02,.65,.13)
      box(bench,steel,-.35,.48,-.051,.91,.54,.024)
      box(bench,panel,-.35,.48,-.035,.86,.49,.015)
      box(bench,orange,-.35,.613,-.024,.63,.093,.009)
      for(let i=0;i<3;i++)box(bench,steel,-.45,.48-i*.081,-.021,.32-i*.033,.013,.012)
      box(bench,ink,-.35,.10,-.12,.16,.28,.15)
      const leaflet=paper(bench,.55,.34,.24,sand)
      const sign=new T.Mesh(loop,bronze);sign.position.set(.14,.18,.022);leaflet.add(sign)
      flag=band(bench,.64,.24,-.23)
    }else if(index===2){
      for(const x of [-.52,.43]){
        const doc=paper(bench,x,.34,.12,sand,4)
        box(doc,x<0?teal:orange,0,.224,.022,.33,.038,.012)
        box(bench,ink,x,.06,.15,.64,.059,.53)
      }
      flag=band(bench,.02,.23,-.22)
    }else if(index===3){
      phone(bench,-.66,-.13).scale.setScalar(.77)
      const sleeve=paper(bench,-.05,.28,.12,steel,6)
      box(sleeve,bronze,0,-.24,.022,.35,.036,.014)
      box(bench,panel,.60,.28,-.08,.47,.48,.49)
      box(bench,steel,.60,.28,.178,.39,.40,.044)
      const dial=new T.Mesh(loop,bronze);dial.position.set(.60,.28,.21);bench.add(dial)
    }else{
      const folio=new T.Group();folio.position.set(0,.19,.09);folio.rotation.x=-.67;bench.add(folio)
      box(folio,ink,0,0,0,1.61,.77,.055)
      for(const x of [-.40,.40]){
        box(folio,sand,x,0,.044,.75,.72,.062)
        for(let i=0;i<5;i++){
          box(folio,bronze,x-.275,.24-i*.119,.079,.048,.047,.009)
          box(folio,timber,x+.019,.24-i*.119,.079,.42-(i%2)*.08,.014,.012)
        }
      }
      box(folio,bronze,0,0,.071,.023,.72,.023)
    }
    if(flag)flags.set(section.id,flag)
    room.updateMatrixWorld(true)
    const anchor=room.localToWorld(new T.Vector3(side,1.24,.13))
    objects.push({id:section.id,anchor,hit:new T.Box3().setFromCenterAndSize(anchor,new T.Vector3(1.83,.9,.8))})
    scene.add(room);rooms.set(index,room)
    performance.measure('experience-security-build',{start,end:performance.now()})
  }
  return {
    show(index:number,visible:boolean){
      floor.visible=visible
      if(visible)for(let near=index-1;near<=index+1;near++)prepare(near)
      for(const [id,room] of rooms)room.visible=visible&&Math.abs(id-index)<=1
    },
    simulate(id:string,state:number){
      const flag=flags.get(id as SecurityId)
      if(!flag)return
      flag.rotation.z=state===2?-.14:0
      ;(flag.children[0] as T.Mesh).material=state===1?teal:state===2?orange:steel
      for(const [index,name] of ['neutral','accept','reject'].entries()){
        flag.getObjectByName(name)!.visible=index===state
      }
      motions.set(flag,state===0?.24:state===1?.44:.33)
    },
    animate(elapsed:number){
      for(const [flag,y] of motions){
        flag.position.y=T.MathUtils.lerp(flag.position.y,y,1-Math.exp(-elapsed/95))
        if(Math.abs(flag.position.y-y)<.002){flag.position.y=y;motions.delete(flag)}
      }
      return motions.size>0
    },
  }
}
