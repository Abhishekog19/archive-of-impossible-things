import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useRapier } from '@react-three/rapier'
import { MathUtils, Vector3 } from 'three'
import { CAMERA, PIVOT_ABOVE_BODY } from '../config/look'
import { useGameStore } from '../store'
import { cameraClearance, cameraLensRadius, recoverCameraDistance } from './cameraMotion'

const HOME_PITCH = .065
const HOME_DISTANCE = 4.35

/** Keep the explorer at a consistent scale through the court and its exits. */
export default function FollowCamera({ bodyRef, court }) {
  const camera = useThree(s => s.camera)
  const domElement = useThree(s => s.gl.domElement)
  const { world, rapier } = useRapier()
  const setCameraDebug = useGameStore(s => s.setCameraDebug)
  const yaw = useRef(0)
  const pitch = useRef(HOME_PITCH)
  const zoom = useRef(HOME_DISTANCE)
  const dragging = useRef(null)
  const lastX = useRef(0)
  const lastY = useRef(0)
  const scratchRef = useRef(null)

  useEffect(() => {
    const reset = () => {
      const id = dragging.current
      dragging.current = null
      if (id !== null && domElement.hasPointerCapture(id)) domElement.releasePointerCapture(id)
    }
    const onDown = e => {
      const state = useGameStore.getState()
      if (e.button !== undefined && e.button !== 0) return
      if (dragging.current !== null || state.settingsOpen || state.interactionOpen || state.worldLoading) return
      dragging.current = e.pointerId
      lastX.current = e.clientX
      lastY.current = e.clientY
      if (e.isTrusted) domElement.setPointerCapture?.(e.pointerId)
    }
    const onMove = e => {
      if (dragging.current !== e.pointerId) return
      yaw.current -= (e.clientX - lastX.current) * 0.0045
      pitch.current = MathUtils.clamp(pitch.current + (e.clientY - lastY.current) * .0035, -.23, .92)
      lastX.current = e.clientX
      lastY.current = e.clientY
    }
    const onUp = e => { if (dragging.current === e.pointerId) reset() }
    const onZoom = e => {
      const state = useGameStore.getState()
      if (!court || e.ctrlKey || state.settingsOpen || state.interactionOpen || state.worldLoading) return
      e.preventDefault()
      const pixels = e.deltaY * (e.deltaMode === 0 ? 1 : 16)
      zoom.current = MathUtils.clamp(zoom.current + pixels * .003, 3.65, 6.2)
    }
    const onRecenter = () => {
      pitch.current = HOME_PITCH
      zoom.current = HOME_DISTANCE
    }
    domElement.addEventListener('wheel', onZoom, { passive: false })
    domElement.addEventListener('dblclick', onRecenter)
    domElement.addEventListener('pointerdown', onDown)
    domElement.addEventListener('pointermove', onMove)
    domElement.addEventListener('pointerup', onUp)
    domElement.addEventListener('pointercancel', onUp)
    domElement.addEventListener('lostpointercapture', onUp)
    window.addEventListener('blur', reset)
    document.addEventListener('visibilitychange', reset)
    const unsubscribe = useGameStore.subscribe((s, previous) => {
      if (s.settingsOpen !== previous.settingsOpen || s.interactionOpen !== previous.interactionOpen || s.worldLoading !== previous.worldLoading) reset()
    })
    return () => {
      reset()
      domElement.removeEventListener('wheel', onZoom)
      domElement.removeEventListener('dblclick', onRecenter)
      domElement.removeEventListener('pointerdown', onDown)
      domElement.removeEventListener('pointermove', onMove)
      domElement.removeEventListener('pointerup', onUp)
      domElement.removeEventListener('pointercancel', onUp)
      domElement.removeEventListener('lostpointercapture', onUp)
      window.removeEventListener('blur', reset)
      document.removeEventListener('visibilitychange', reset)
      unsubscribe()
    }
  }, [domElement, court])

  useFrame((_, delta) => {
    const body = bodyRef.current?.body
    const state = useGameStore.getState()
    if (!body || state.settingsOpen || state.interactionOpen || (document.hidden && !state.physicsForced)) return
    if (!scratchRef.current) scratchRef.current = {
      pivot: new Vector3(), smooth: new Vector3(), dir: new Vector3(), offset: new Vector3(),
      shape: new rapier.Ball(0.2), initialised: false, recovery: -1, distance: 0, boom: HOME_DISTANCE,
    }
    const s = scratchRef.current
    const p = body.translation()
    const dt = Math.min(delta, .1)
    const velocity = body.linvel()
    const speed = Math.hypot(velocity.x, velocity.z)
    s.pivot.set(p.x, p.y + PIVOT_ABOVE_BODY - (court ? .15 : 0), p.z)
    const snap = !s.initialised || s.recovery !== state.recoveryCount || s.smooth.distanceToSquared(s.pivot) > 64
    if (snap) {
      s.smooth.copy(s.pivot)
      s.boom = zoom.current
    } else if (!state.worldLoading && court) {
      // Compensate for follow lag on the ground. Filter landings separately
      // so the camera doesn't plunge with the controller's suspension.
      s.smooth.x = MathUtils.damp(s.smooth.x, p.x + velocity.x * .09, 14, dt)
      s.smooth.z = MathUtils.damp(s.smooth.z, p.z + velocity.z * .09, 14, dt)
      s.smooth.y = MathUtils.damp(s.smooth.y, s.pivot.y, 7, dt)
      const sprint = MathUtils.smoothstep(speed, 2, 4.6)
      s.boom = MathUtils.damp(s.boom, zoom.current + .48 * sprint, 6, dt)
    } else if (!state.worldLoading) s.smooth.lerp(s.pivot, 1 - Math.pow(1 - CAMERA.damping, dt * 60))
    s.initialised = true
    s.recovery = state.recoveryCount
    s.shape.radius = cameraLensRadius(camera.near, camera.fov, camera.aspect)

    // A lagging pivot must not drift through a wall on a sharp turn.
    s.dir.subVectors(s.smooth, s.pivot)
    const lag = s.dir.length()
    if (lag > 0.001) {
      s.dir.divideScalar(lag)
      const safeLag = cameraClearance(world, rapier, s.shape, s.pivot, s.dir, lag, body)
      if (safeLag < lag) s.smooth.copy(s.pivot).addScaledVector(s.dir, safeLag)
    }
    const boom = s.boom
    const distance = court ? boom * Math.cos(pitch.current) : CAMERA.distance
    s.offset.set(Math.sin(yaw.current) * distance, court ? boom * Math.sin(pitch.current) : CAMERA.heightAbovePivot,
      Math.cos(yaw.current) * distance)
    const fullLength = s.offset.length()
    s.dir.copy(s.offset).divideScalar(fullLength)
    const allowed = cameraClearance(world, rapier, s.shape, s.smooth, s.dir, fullLength, body)
    s.distance = recoverCameraDistance(s.distance, allowed, delta, snap)
    camera.position.copy(s.smooth).addScaledVector(s.dir, s.distance)
    camera.lookAt(s.smooth)
    setCameraDebug(camera.position.y, s.distance * distance / fullLength, yaw.current)
  })
  return null
}
