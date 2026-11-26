import { Box3, BoxGeometry, CylinderGeometry, Group, InstancedMesh, Mesh, MeshStandardMaterial, Vector3 } from 'three'
import type { DiscoveryId } from './discoveries'
import type { WorldObject } from './world-interaction'

export function makeAnnex() {
  const group=new Group()
  const box=new BoxGeometry(1,1,1)
  const cylinder=new CylinderGeometry(1,1,1,16)
  const timber=new MeshStandardMaterial({color:0x76503a,roughness:.88})
  const cedar=new MeshStandardMaterial({color:0x9b6947,roughness:.85})
  const canvas=new MeshStandardMaterial({color:0xd7b989,roughness:1})
  const brass=new MeshStandardMaterial({color:0xa5783f,roughness:.55,metalness:.18})
  const paper=new MeshStandardMaterial({color:0xe7d1a6,roughness:.96})
  const cover=new MeshStandardMaterial({color:0x643c28,roughness:.84})
  const ink=new MeshStandardMaterial({color:0x83664a,roughness:.91})
  const stones=[0xbb9a78,0xc8a981,0xa98664].map(color=>new MeshStandardMaterial({color,roughness:1}))
  const blockers:Box3[]=[]
  const objects:WorldObject[]=[]
  function part(material:MeshStandardMaterial,x:number,y:number,z:number,w:number,h:number,d:number,round=false){
    const mesh=new Mesh(round?cylinder:box,material)
    mesh.position.set(x,y,z)
    mesh.scale.set(w,h,d)
    group.add(mesh)
    return mesh
  }
  function occlude(x:number,y:number,z:number,w:number,h:number,d:number){
    blockers.push(new Box3().setFromCenterAndSize(new Vector3(x,y,z),new Vector3(w,h,d)))
  }
  function exhibit(id:DiscoveryId,x:number,y:number,z:number,w:number,h:number,d:number){
    const anchor=new Vector3(x,y,z)
    objects.push({id,anchor,hit:new Box3().setFromCenterAndSize(anchor,new Vector3(w,h,d))})
  }
  function desk(x:number,z:number){
    part(cedar,x,.88,z,1.02,.085,.67)
    occlude(x,.88,z,1.02,.085,.67)
    for(const dx of [-.43,.43])for(const dz of [-.24,.24])part(timber,x+dx,.53,z+dz,.08,.62,.08)
    part(timber,x,.69,z+.27,.96,.14,.07)
  }
  // The paving and timber continue through the existing market arch.
  for(let row=0;row<18;row++)for(let col=0;col<4;col++)
    part(stones[(row*3+col*2)%3],(col-1.5)*.24+Math.sin(row*2+col)*.014,.238,-4.8-row*.27,.21,.027,.223)
  for(const side of [-1,1]){
    for(const z of [-6,-7.55,-9.15]){
      part(timber,side*1.38,1.32,z,.09,2.19,.11)
      occlude(side*1.38,1.32,z,.09,2.19,.11)
    }
    part(timber,side*1.38,2.35,-7.6,.12,.1,3.42)
    part(canvas,side*1.49,1.61,-7.6,.055,.93,3.42)
    part(timber,side*1.47,1.12,-7.6,.075,.065,3.46)
  }
  part(canvas,0,2.39,-7.55,2.92,.035,3.4)
  for(const z of [-5.9,-7.53,-9.18])part(timber,0,2.355,z,2.88,.07,.07)

  desk(.73,-6.12)
  for(const [dx,angle] of [[-.15,-.14],[.14,.17]]){
    const slip=part(paper,.66+dx,.937,-6.07,.22,.016,.29)
    slip.rotation.y=angle
    for(let i=0;i<4;i++){
      const line=part(ink,.66+dx,.947,-6.15+i*.035,.13-i*.012,.003,.011)
      line.rotation.y=angle
    }
  }
  part(brass,1.02,.949,-6.33,.06,.035,.06,true)
  exhibit('receipts',.66,.96,-6.08,.69,.28,.49)

  desk(-.71,-7.64)
  for(let i=0;i<5;i++){
    const offset=i*.009
    part(i%2?cover:paper,-.69+offset,.935+i*.025,-7.66,.47-i*.011,.022,.34).rotation.y=i*.023
  }
  part(brass,-.48,1.014,-7.52,.042,.024,.042,true)
  exhibit('archive',-.67,1,-7.61,.65,.31,.55)

  desk(.73,-9.05)
  part(cover,.67,.938,-9.02,.56,.024,.40)
  part(paper,.67,.959,-9.02,.51,.022,.37)
  part(timber,.67,.976,-9.02,.016,.019,.37)
  for(const side of [-1,1])for(let i=0;i<6;i++)part(ink,.67+side*.126,.972,-9.14+i*.045,.17-(i%3)*.018,.0025,.008)
  exhibit('ledger',.67,.985,-9.02,.69,.31,.56)
  const parts=group.children.slice() as Mesh[]
  group.clear()
  for(const geometry of [box,cylinder]){
    for(const material of new Set(parts.filter(mesh=>mesh.geometry===geometry).map(mesh=>mesh.material))){
      const batch=parts.filter(mesh=>mesh.geometry===geometry&&mesh.material===material)
      const instances=new InstancedMesh(geometry,material,batch.length)
      batch.forEach((mesh,i)=>{mesh.updateMatrix();instances.setMatrixAt(i,mesh.matrix)})
      group.add(instances)
    }
  }
  return {group,objects,blockers}
}
