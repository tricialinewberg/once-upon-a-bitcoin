import { Box3, Raycaster, Vector2, Vector3, type PerspectiveCamera } from 'three'
import { discoveryAt, type DiscoveryId } from './discoveries'

export type WorldObject = {id:DiscoveryId;anchor:Vector3;hit:Box3}
export type Projection = {id:DiscoveryId;x:number;y:number}|null

export function attachWorldInteraction(
  host:HTMLElement,camera:PerspectiveCamera,
  onActivate:(id:DiscoveryId)=>void,onProjection:(projection:Projection)=>void,
){
  const ray=new Raycaster()
  const ndc=new Vector2()
  const screen=new Vector3()
  const hit=new Vector3()
  const blocker=new Vector3()
  const direction=new Vector3()
  let objects:WorldObject[]=[]
  let blockers:Box3[]=[]
  let current:WorldObject|undefined
  let last:Projection=null
  let locked=false
  let press:{pointer:number;x:number;y:number;id:DiscoveryId}|null=null

  function clearHover(){delete host.dataset.hovered}
  function emit(next:Projection){
    if((!next&&!last)||(next&&last&&next.id===last.id&&next.x===last.x&&next.y===last.y))return
    last=next;onProjection(next)
  }
  function blocked(distance:number){
    return blockers.some(box=>ray.ray.intersectBox(box,blocker) && blocker.distanceTo(ray.ray.origin)<distance-.025)
  }
  function pick(event:PointerEvent) {
    if(!current||locked||!last)return null
    const {left,top,width,height}=host.getBoundingClientRect()
    ndc.set((event.clientX-left)/width*2-1,1-(event.clientY-top)/height*2)
    ray.setFromCamera(ndc,camera)
    if(!ray.ray.intersectBox(current.hit,hit))return null
    return blocked(hit.distanceTo(ray.ray.origin))?null:current.id
  }
  function down(event:PointerEvent){
    if(!event.isPrimary||event.button!==0)return
    const id=pick(event)
    press=id?{pointer:event.pointerId,x:event.clientX,y:event.clientY,id}:null
  }
  function move(event:PointerEvent){
    if(press&&Math.hypot(event.clientX-press.x,event.clientY-press.y)>10)press=null
    if(event.pointerType!=='mouse')return
    const id=pick(event)
    if(id){if(host.dataset.hovered!==id)host.dataset.hovered=id}
    else clearHover()
  }
  function up(event:PointerEvent){
    const started=press
    press=null
    if(!started||started.pointer!==event.pointerId||Math.hypot(event.clientX-started.x,event.clientY-started.y)>10)return
    const id=pick(event)
    if(id===started.id)onActivate(id)
  }
  function cancel(){press=null;clearHover()}
  host.addEventListener('pointerdown',down)
  host.addEventListener('pointermove',move,{passive:true})
  host.addEventListener('pointerup',up)
  host.addEventListener('pointercancel',cancel)
  host.addEventListener('pointerleave',cancel)
  return {
    load(targets:WorldObject[],occluders:Box3[]){objects=targets;blockers=occluders},
    target(id:DiscoveryId){return objects.find(object=>object.id===id)},
    lock(value:boolean){locked=value;cancel();if(value)emit(null)},
    project(progress:number){
      const next=objects.find(object=>object.id===discoveryAt(progress))
      if(next!==current){clearHover();current=next}
      if(!current||locked){emit(null);return}
      screen.copy(current.anchor).project(camera)
      if(Math.abs(screen.x)>.85||Math.abs(screen.y)>.63||screen.z<0||screen.z>1){emit(null);return}
      direction.subVectors(current.anchor,camera.position)
      const distance=direction.length()
      ray.ray.set(camera.position,direction.normalize())
      if(blocked(distance)){emit(null);return}
      emit({id:current.id,x:Math.round((screen.x+1)*host.clientWidth/2),y:Math.round((1-screen.y)*host.clientHeight/2)})
    },
    dispose(){
      host.removeEventListener('pointerdown',down);host.removeEventListener('pointermove',move)
      host.removeEventListener('pointerup',up);host.removeEventListener('pointercancel',cancel);host.removeEventListener('pointerleave',cancel)
      cancel();emit(null)
    },
  }
}
