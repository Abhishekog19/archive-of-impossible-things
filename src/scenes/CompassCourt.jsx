import { useEffect, useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame, useLoader } from '@react-three/fiber'
import { CylinderCollider, RigidBody } from '@react-three/rapier'
import { DoubleSide, MeshBasicMaterial, RepeatWrapping, SRGBColorSpace, TextureLoader } from 'three'
import { addStoneDetail } from './stoneDetail'
import { addOutdoorLighting } from './outdoorLighting'
import { createCourtShadow } from './courtShadow'

const surfaces = ['CompassPaving', 'CourtPaving', 'CourtWall', 'Grove', 'Hills']
const textures = ['compass', 'light', 'stone'].map(id => `/textures/court-${id}.webp`)

export default function CompassCourt({ detail }) {
  const { nodes } = useGLTF('/models/placed/compass-court.glb?v=terrain-2')
  const sources = useLoader(TextureLoader, textures)
  const shadow = useMemo(() => createCourtShadow(), [])
  useFrame(({ scene }) => shadow.update(scene))
  const maps = useMemo(() => {
    const [compass, light, limestone] = sources.map(source => source.clone())
    for (const map of [compass, limestone]) {
      map.flipY = false
      map.colorSpace = SRGBColorSpace
      map.needsUpdate = true
    }
    compass.anisotropy = 8
    limestone.wrapS = limestone.wrapT = RepeatWrapping
    limestone.anisotropy = 4
    return { compass, light, limestone }
  }, [sources])
  useEffect(() => () => Object.values(maps).forEach(map => map.dispose()), [maps])
  const materials = useMemo(() => {
    const { compass, light, limestone } = maps
    const stone = new MeshBasicMaterial({ map: limestone, vertexColors: true, side: DoubleSide })
    const inlay = new MeshBasicMaterial({ map: compass, side: DoubleSide, color: '#bac9de' })
    const landscape = new MeshBasicMaterial({ vertexColors: true, side: DoubleSide })
    for (const material of [stone, inlay]) {
      addStoneDetail(material, detail)
      addOutdoorLighting(material, light)
      shadow.install(material)
    }
    return { CompassPaving: inlay, CourtPaving: stone, CourtWall: stone, Grove: landscape, Hills: landscape }
  }, [maps, detail, shadow])
  useEffect(() => () => new Set(Object.values(materials)).forEach(m => m.dispose()), [materials])
  return <>
    {surfaces.map(name => <mesh key={name} name={name} geometry={nodes[name].geometry}
      material={materials[name]} dispose={null} />)}
    <RigidBody type="fixed" colliders="trimesh" includeInvisible>
      <CylinderCollider args={[.0415, 8.06]} position={[0, .0415, 0]} />
      <mesh visible={false} geometry={nodes.CourtWall.geometry} dispose={null} />
    </RigidBody>
  </>
}
