import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export function makeFinaleWorld(scene:T.Scene,z:number){
  const room=new T.Group(), key=new T.Group()
  room.position.z=z
  const bronze=new T.MeshStandardMaterial({color:0xc79a52,metalness:.52,roughness:.36})
  const walnut=new T.MeshStandardMaterial({color:0x57402f,roughness:.77})
  const leather=new T.MeshStandardMaterial({color:0x3d2b23,roughness:.82})
  function box(parent:T.Group,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,r=.018){
    const mesh=new T.Mesh(new RoundedBoxGeometry(w,h,d,2,r),m)
    mesh.position.set(x,y,z);parent.add(mesh)
    return mesh
  }
  box(room,walnut,0,-.34,3.6,6.6,.315,12.5,.031)
  box(room,leather,0,-.105,0,4.65,.18,3.14,.035)
  for(const x of [-2.25,2.25])box(room,bronze,x,-.01,0,.018,.012,2.98,.004)
  const bow=new T.Mesh(new T.TorusGeometry(.158,.033,12,48),bronze)
  bow.position.x=-.22
  key.add(bow)
  box(key,bronze,.11,0,0,.42,.052,.049,.013)
  box(key,bronze,.296,-.05,0,.053,.13,.046,.01)
  box(key,bronze,.197,-.038,0,.043,.107,.044,.009)
  room.add(key)
  const lamp=new T.PointLight(0xffdfac,0,9,2)
  lamp.position.set(-1.35,2.6,1.8)
  room.add(lamp)
  scene.add(room)
  room.visible=false
  return {
    update(progress:number,visible:boolean){
      room.visible=visible
      lamp.intensity=visible?11:0
      const reveal=T.MathUtils.smoothstep(progress,.64,.93)
      key.visible=reveal>0
      key.position.set(.63-.32*reveal,.63+.04*reveal,1.22)
      key.rotation.set(-.30-.4*reveal,.08,-.26+.30*reveal)
      key.scale.setScalar(.6+.63*reveal)
    },
  }
}
