import { useState } from 'react'
import { useGameStore } from '../store'
import { MOVEMENT } from '../player/movement'
import { PERFORMANCE, summarizeFrameTimes } from '../config/performance'

const yieldUI = () => new Promise(resolve => setTimeout(resolve, 20))
const key = (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }))
const release = () => ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ShiftLeft', 'Space'].forEach(code => key(code, false))
const round = n => Number(n.toFixed(2))

// Explicit development UI: drives the real keyboard/controller/physics path.
// Movement checks and an opt-in weekly FPS audit; development builds only.
export default function MovementReview() {
  const [busy, setBusy] = useState(false)
  const [results, setResults] = useState([])
  const [performanceReport, setPerformanceReport] = useState(null)
  const greyroom = new URLSearchParams(window.location.search).get('scene') === 'greyroom'

  async function run(kind) {
    const probe = window.__M1
    if (!probe?.body()) {
      setResults([{ name: 'Scene readiness', pass: false,
        detail: probe ? 'Controller body is not ready; reload the scene.' : 'Development scene probe is unavailable.' }])
      return
    }
    setBusy(true)
    setPerformanceReport(null)
    const rows = []
    const record = (name, pass, detail) => {
      rows.push({ name, pass, detail })
      setResults([...rows])
    }
    const pos = () => probe.body().translation()
    const speed = () => Math.hypot(probe.body().linvel().x, probe.body().linvel().z)
    const steps = async frames => {
      for (let i = 0; i < frames; i += 10) {
        probe.step(Math.min(10, frames - i))
        await yieldUI()
        for (let wait = 0; useGameStore.getState().worldLoading; wait++) {
          if (wait > 500) throw new Error('Area loading did not finish')
          probe.step(10)
          await yieldUI()
        }
      }
    }
    const place = async at => { release(); probe.place(at, 0, 60); await steps(30) }
    try {
      probe.manual(true)
      await yieldUI()
      if (kind === 'performance' || kind === 'performance-quick') {
        const duration = kind === 'performance-quick' ? 60000 : 180000
        await place([0, 2, 6])
        probe.manual(false)
        const route = [[0, -5], [-12, -20], [-12, -43], [-10, -56], [-12, -68],
          [-15, -82], [-12, -98], [-12, -123], [-12, -141], [-12, -174],
          [-22, -176], [-30, -181], [-33, -195], [-30, -181], [-22, -176],
          [-12, -174], [-12, -141], [-12, -123], [-12, -98], [-15, -82],
          [-12, -68], [-10, -56], [-12, -43], [-12, -20], [0, -5], [0, 6]]
        const samples = [], frameTimes = [], start = performance.now()
        const firstRenderFrame = probe.perf.frames
        let previousFrame = start
        let last = start, frames = 0, total = 0, waypoint = 0, hidden = 0
        while (performance.now() - start < duration) {
          const now = await new Promise(resolve => requestAnimationFrame(resolve))
          frameTimes.push(now - previousFrame)
          previousFrame = now
          frames++; total++
          if (document.hidden) hidden++
          const p = pos(), [x, z] = route[waypoint % route.length]
          if (Math.hypot(p.x - x, p.z - z) < .8) waypoint++
          probe.turnTo(Math.atan2(p.x - x, p.z - z) * 180 / Math.PI)
          key('KeyW', true); key('ShiftLeft', true)
          if (now - last >= 1000) {
            samples.push({ seconds: round((now - start) / 1000), fps: round(frames * 1000 / (now - last)),
              ...Object.fromEntries(['calls', 'triangles', 'geometries', 'textures', 'dpr'].map(k => [k, probe.perf[k]])),
              x: round(p.x), z: round(p.z), loading: useGameStore.getState().worldLoading })
            setResults([{ name: 'Live traversal', pass: true, detail: `${Math.floor((now - start) / 1000)} / ${duration / 1000} seconds; ${waypoint} waypoints` }])
            last = now; frames = 0
          }
        }
        release()
        const seconds = (performance.now() - start) / 1000
        const report = { seconds: round(seconds), averageFps: round(total / seconds), hiddenFrames: hidden,
          waypoints: waypoint, tier: useGameStore.getState().tier,
          renderFrames: probe.perf.frames - firstRenderFrame, animationFrames: total,
          targetFps: PERFORMANCE.minimumFps, ...summarizeFrameTimes(frameTimes), samples }
        setPerformanceReport(report)
        const singleRender = Math.abs(report.renderFrames - report.animationFrames) <= 2
        record(`${duration / 1000}-second live traversal`, hidden === 0 && singleRender &&
          (duration === 60000 || waypoint >= route.length) && report.averageFps >= PERFORMANCE.minimumFps,
          `${report.averageFps} FPS; ${waypoint} waypoints; ${hidden} hidden frames`)
      } else if (kind === 'contact') {
        for (const [name, at] of [['Hub', [0, 2, 4]], ['Forest', [-12, 3, -43]],
          ['Canopy', [-12, 4, -67]], ['Courtyard', [-12, 4, -105]],
          ['Hall', [-12, 4, -123]], ['Cavern', [-12, -5, -174]]]) {
          await place(at); await steps(60)
          const contact = probe.scene.getObjectByName('PlayerContactShadow')?.userData.contact
          record(name + ' contact', contact?.opacity > .1 && contact?.triangles > 0,
            contact ? `${contact.triangles} receiver triangles; opacity ${round(contact.opacity)}; surface lift ${round(contact.lift)} m` : 'missing receiver')
        }
        const shadow = probe.scene.getObjectByName('PlayerContactShadow')
        const grounded = shadow.userData.contact.opacity
        key('Space', true); await steps(1); key('Space', false); await steps(15)
        record('Jump contact fades', shadow.userData.contact.opacity < grounded,
          `${round(grounded)} → ${round(shadow.userData.contact.opacity)}`)
        await steps(100)
        record('Landing restores contact', shadow.userData.contact.opacity > .1,
          `opacity ${round(shadow.userData.contact.opacity)}`)
      } else if (kind === 'dynamics') {
        const avatar = probe.scene.getObjectByName('PlayerPresentation')
        if (!avatar?.userData.readDynamics) throw new Error('Secondary rig is unavailable')
        const read = () => avatar.userData.readDynamics()
        await place([0, 2, 4]); await steps(40)
        record('Idle foot contact', read().contacts === 2 && read().footError < .025,
          `${read().contacts} feet; error ${round(read().footError * 100)} cm`)
        let maxError = 0, peakEnergy = 0, groundedSamples = 0, plantedSamples = 0
        key('KeyW', true)
        for (let i = 0; i < 100; i++) {
          if (i === 40) key('ShiftLeft', true)
          if (i === 70) { key('KeyW', false); key('KeyD', true) }
          await steps(1)
          const d = read()
          if (probe.controller().isOnGround) {
            maxError = Math.max(maxError, d.footError); groundedSamples++
            if (d.contacts > 0) plantedSamples++
          }
          peakEnergy = Math.max(peakEnergy, d.springEnergy)
        }
        release(); await steps(100)
        record('Stride and turn contact', maxError < .06 && plantedSamples > groundedSamples * .5,
          `reach error ${round(maxError * 100)} cm; ${plantedSamples}/${groundedSamples} samples planted`)
        record('Accessories react and settle', read().joints === 8 && peakEnergy > .01 && read().springEnergy < .01,
          `8 joints; peak energy ${round(peakEnergy)} → ${round(read().springEnergy)}`)
        await place([0, 2, 4])
        key('Space', true); await steps(4); key('Space', false)
        const released = read().contacts === 0
        await steps(110)
        record('Jump releases / landing plants', released && read().contacts === 2 && read().footError < .025,
          `air released ${released}; ${read().contacts} feet landed; grounded ${probe.controller().isOnGround}; y ${round(pos().y)}`)
        await place([14, 2, 9.5]); key('KeyW', true); await steps(65); release(); await steps(80)
        record('Slope contact', read().contacts === 2 && read().footError < .035,
          `25% ramp; error ${round(read().footError * 100)} cm`)
        useGameStore.getState().recordRecovery(); await steps(1)
        record('Secondary recovery reset', read().springEnergy < .1 && Number.isFinite(read().footError),
          `energy ${round(read().springEnergy)}`)
      } else if (kind === 'presentation') {
        const avatar = probe.scene.getObjectByName('PlayerPresentation')
        if (!avatar?.userData.readMotion) throw new Error('Player presentation is unavailable')
        const opacity = () => {
          let value = 1
          avatar.traverse(n => { if (n.isMesh) value = Math.min(value, n.material.opacity) })
          return value
        }
        await place([0, 2, 4])
        record('Open camera', probe.state().cameraDistance > 3.9 && opacity() > .99,
          `${round(probe.state().cameraDistance)} m; visibility ${round(opacity())}`)
        key('KeyW', true); await steps(45)
        const walk = avatar.userData.readMotion()
        key('ShiftLeft', true); await steps(45)
        const run = avatar.userData.readMotion()
        release(); await steps(40)
        record('Gait and stop', walk.name === 'Walk' && run.name === 'Run' && avatar.userData.readMotion().name === 'Idle',
          `${walk.name} → ${run.name} → ${avatar.userData.readMotion().name}`)
        useGameStore.getState().setSettingsOpen(true); await yieldUI()
        const pausedTime = avatar.userData.readMotion().time
        const pausedCamera = probe.camera.position.clone()
        await steps(30)
        record('Presentation pause', avatar.userData.readMotion().time === pausedTime &&
          probe.camera.position.distanceTo(pausedCamera) < .001, 'animation and camera stay fixed')
        useGameStore.getState().setSettingsOpen(false); await yieldUI()
        await place([5, 2, 13.25])
        record('Near-wall visibility', probe.state().cameraDistance < .5 && opacity() < .2,
          `camera ${round(probe.state().cameraDistance)} m; visibility ${round(opacity())}`)
        key('KeyW', true)
        let previous = probe.state().cameraDistance, largestOut = 0
        for (let i = 0; i < 120; i++) {
          await steps(1)
          // Position-derived distance is unthrottled, unlike the text HUD.
          const body = pos()
          const distance = Math.hypot(probe.camera.position.x - body.x, probe.camera.position.z - body.z)
          largestOut = Math.max(largestOut, distance - previous)
          previous = distance
        }
        release(); await steps(30)
        record('Camera clears wall', probe.state().cameraDistance > 3.9 && opacity() > .99 && largestOut < .5,
          `restored ${round(probe.state().cameraDistance)} m; largest outward step ${round(largestOut)} m`)
        useGameStore.getState().recordRecovery(); await steps(2)
        record('Recovery pose', avatar.userData.readMotion().name === 'Idle', avatar.userData.readMotion().name)
      } else if (kind === 'controls') {
        await place([0, 2, 4])
        key('KeyW', true); await steps(60)
        const walking = speed(), stopZ = pos().z
        key('KeyW', false); await steps(30)
        record('Walk and stop', Math.abs(walking - MOVEMENT.maxWalkVel) < .15 && speed() < 0.1 && Math.abs(pos().z - stopZ) < 0.35,
          `${round(walking)} m/s; stopping distance ${round(Math.abs(pos().z - stopZ))} m`)
        await place([0, 2, 4])
        key('KeyW', true); key('ShiftLeft', true); await steps(50)
        const running = speed()
        key('ShiftLeft', false); await steps(30)
        record('Hold Shift to run', Math.abs(running - MOVEMENT.maxRunVel) < .2 && Math.abs(speed() - MOVEMENT.maxWalkVel) < .15,
          `held ${round(running)} m/s; released ${round(speed())} m/s`)
        key('KeyW', false); key('KeyS', true); await steps(30)
        record('Reverse direction', probe.body().linvel().z > MOVEMENT.maxWalkVel * .9,
          `reverse velocity ${round(probe.body().linvel().z)} m/s`)
        await place([0, 2, 4])
        const floorY = pos().y
        key('Space', true); await steps(1); key('Space', false)
        let peak = floorY, airborne = false
        for (let i = 0; i < 12; i++) {
          await steps(10); peak = Math.max(peak, pos().y)
          airborne ||= !probe.controller().isOnGround
        }
        record('Jump and land', airborne && peak - floorY > 0.45 && probe.controller().isOnGround,
          `rise ${round(peak - floorY)} m; grounded ${probe.controller().isOnGround}`)
        key('KeyW', true); await steps(20)
        useGameStore.getState().setSettingsOpen(true); await yieldUI()
        const paused = pos(); await steps(45)
        const drift = Math.hypot(pos().x - paused.x, pos().y - paused.y, pos().z - paused.z)
        useGameStore.getState().setSettingsOpen(false); await yieldUI(); await steps(30)
        record('Pause and resume', drift < 0.01 && speed() < 0.1,
          `paused drift ${round(drift)} m; resumed speed ${round(speed())} m/s`)
        await place([5, 2, 12])
        key('KeyS', true); await steps(90); release()
        record('Wall blocks capsule', pos().z < 13.4 && pos().z > 12.5, `wall position z=${round(pos().z)}`)
      } else if (kind === 'terrain') {
        for (const [name, at, target, climb] of [
          ['Noisy road', [0, 2, -6.5], 28.5, 0],
          ['8% ramp', [8, 2, 9.5], 11, 0.7],
          ['25% ramp', [14, 2, 9.5], 6.8, 1.3],
          ['18 cm stairs', [-8, 2, 10.6], 2.5, 1.1],
        ]) {
          await place(at)
          const start = pos()
          let maxY = start.y, grounded = 0, samples = 0
          key('KeyW', true)
          while (Math.abs(pos().z - start.z) < target && samples < 140) {
            await steps(10); maxY = Math.max(maxY, pos().y)
            if (probe.controller().isOnGround) grounded++
            samples++
          }
          release()
          const distance = Math.abs(pos().z - start.z)
          record(name, distance >= target && maxY - start.y >= climb && grounded / samples > 0.85,
            `${round(distance)} m; rise ${round(maxY - start.y)} m; grounded ${Math.round(grounded / samples * 100)}%`)
        }
      } else {
        await place(['return', 'shore', 'home'].includes(kind) ? [-12, -5.5, -174] : kind === 'archive' ? [-12, 3, -98] : kind === 'forest' ? [-12, 3, -43] : kind === 'patch' ? [-12, 2, -20] : [0, 2, 6])
        // Connected authored route plus side trips to all four reserved locations.
        const route = kind === 'shore' ? Array.from({ length: 17 }, (_, i) => {
          const angle = Math.PI / 2 + i * Math.PI / 8
          return ['Shore sector ' + i, -12 + 21 * Math.cos(angle), -195 + 21 * Math.sin(angle)]
        }) : kind === 'home' ? [
          ['Cavern ascent', -12, -159], ['Hall entrance', -12, -138], ['Hall return', -12, -123],
          ['Archive door', -12, -114], ['Courtyard', -12, -98], ['Deep forest', -15, -82],
          ['Canopy', -12, -68], ['Forest bend', -10, -56], ['Forest', -12, -43],
          ['Connector', -12, -20], ['Hub', 0, -5], ['Arrival', 0, 6],
        ] : kind === 'archive' ? [
          ['Root-side apron', -20, -104], ['Courtyard threshold', -12, -109],
          ['Archive doorway', -12, -115],
          ['Hall aisle', -12, -123], ['Hall reserved location', -23, -123],
          ['Hall aisle return', -12, -123], ['Rear arch', -12, -135],
          ['Descent threshold', -12, -143], ['Hall return', -12, -123],
          ['Courtyard return', -12, -98],
        ] : kind === 'forest' ? [
          ['Forest bend', -10, -56], ['Canopy entry', -12, -68],
          ['Reserved clearing', -23, -68], ['Clearing return', -12, -68],
          ['Deep forest', -15, -82], ['Archive approach', -12, -98],
          ['Canopy return', -12, -68], ['Forest return', -12, -43],
        ] : kind === 'hub' ? [
          ['Hub centre', 0, -5], ['Hub forest exit', -12, -20],
          ['Hub return', 0, -5], ['Arrival return', 0, 6],
        ] : kind === 'boundary' ? [
          ['Arrival approach', 0, 24], ['Arrival return', 0, 6],
          ['East path mouth', 8, -5], ['Overlook approach', 19, -17],
          ['Overlook return', 8, -5], ['Plaza return', 0, 6],
        ] : kind === 'patch' ? [
          ['Connector middle', -12, -30], ['Connector far end', -12, -39],
          ['Connector return', -12, -20],
        ] : kind === 'return' ? [
          ['Cavern ascent', -12, -159], ['Archive return', -12, -138],
          ['Jump on ascent', -12, -149],
        ] : [
          ['Hub game location', 5, 5], ['Hub path', 0, -5], ['Hub exit', -12, -20],
          ['Forest REF5', -12, -43], ['Forest bend', -10, -56],
          ['Canopy REF6', -12, -68], ['Forest game location', -23, -68],
          ['Canopy return', -12, -68], ['Deep forest', -15, -82],
          ['Archive REF7', -12, -98], ['Archive door', -12, -114],
          ['Hall REF8', -12, -123], ['Hall game location', -23, -123],
          ['Hall return', -12, -123], ['Descent', -12, -141],
          ['Cavern REF10', -12, -174], ['North bank', -22, -176],
          ['West bank', -30, -181], ['Cavern game location', -33, -195],
        ]
        const initialRecoveries = useGameStore.getState().recoveryCount
        for (const [name, x, z] of route) {
          let samples = 0
          while (Math.hypot(pos().x - x, pos().z - z) > 0.7 && samples++ < 220) {
            const p = pos()
            probe.turnTo(Math.atan2(p.x - x, p.z - z) * 180 / Math.PI)
            key('KeyW', true); await steps(10)
          }
          release(); await steps(20)
          const distance = Math.hypot(pos().x - x, pos().z - z)
          const pass = distance < 1 && useGameStore.getState().recoveryCount === initialRecoveries
          record(name, pass, `${round(distance)} m from destination; y=${round(pos().y)}`)
          if (!pass) break
        }
        if (kind === 'return' && rows.every(row => row.pass)) {
          probe.turnTo(180)
          key('KeyW', true); await steps(20)
          const floorY = pos().y
          key('Space', true); await steps(1); key('Space', false)
          await steps(15)
          record('Uphill jump', !probe.controller().isOnGround && pos().y - floorY > 0.4,
            `rise ${round(pos().y - floorY)} m; airborne ${!probe.controller().isOnGround}`)
        } else if (kind === 'world' && rows.every(row => row.pass)) {
          const count = useGameStore.getState().recoveryCount
          probe.body().setTranslation({ x: -12, y: -15, z: -195 }, true)
          await steps(90)
          const p = pos()
          record('Cavern recovery', useGameStore.getState().recoveryCount === count + 1 &&
            Math.abs(p.z + 174) < 1 && p.y > -8, `respawn ${round(p.x)}, ${round(p.y)}, ${round(p.z)}`)
        }
      }
    } catch (error) {
      record('Review error', false, error.message)
    } finally {
      release()
      useGameStore.getState().setSettingsOpen(false)
      probe.manual(false)
      setBusy(false)
    }
  }

  return <aside style={{ position: 'fixed', right: 12, top: 12, maxHeight: '85vh', overflow: 'auto',
    zIndex: 40, padding: 12, background: '#17231fed', color: '#f5f2df', font: '13px monospace', maxWidth: 440 }}>
    <strong>Movement / presentation review</strong>
    <div>{greyroom ? <>
      <button disabled={busy} onClick={() => run('presentation')}>Check PD10 camera and animation</button>
      <button disabled={busy} onClick={() => run('dynamics')}>Check PD10 feet and clothing</button>
      <button disabled={busy} onClick={() => run('controls')}>Check controls</button>
      <button disabled={busy} onClick={() => run('terrain')}>Check slopes and steps</button>
    </> : <>
      <button disabled={busy} onClick={() => run('hub')}>Check hub connection</button>
      <button disabled={busy} onClick={() => run('boundary')}>Check arrival and overlook</button>
      <button disabled={busy} onClick={() => run('patch')}>Check forest connector</button>
      <button disabled={busy} onClick={() => run('forest')}>Check forest and canopy</button>
      <button disabled={busy} onClick={() => run('archive')}>Check archive and hall</button>
      <button disabled={busy} onClick={() => run('world')}>Walk connected world</button>
      <button disabled={busy} onClick={() => run('return')}>Check cavern return</button>
      <button disabled={busy} onClick={() => run('shore')}>Walk complete shoreline</button>
      <button disabled={busy} onClick={() => run('home')}>Walk back to hub</button>
      <button disabled={busy} onClick={() => run('contact')}>Check world contact shading</button>
      <button disabled={busy} onClick={() => run('performance-quick')}>Run 60-second rendering check</button>
      <button disabled={busy} onClick={() => run('performance')}>Run weekly 3-minute traversal</button>
    </>}</div>
    <p>{busy ? 'Walking the actual physics scene…' : 'Ready — choose a check'}</p>
    {results.map(row => <p key={row.name}>{row.pass ? 'PASS' : 'FAIL'} {row.name}: {row.detail}</p>)}
    {performanceReport && <details><summary>Performance samples</summary><pre>{JSON.stringify(performanceReport, null, 2)}</pre></details>}
  </aside>
}
