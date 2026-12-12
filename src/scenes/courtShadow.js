import { Vector2, Vector3 } from 'three'

// Project the articulated silhouette onto the flat court in the direction
// of the baked shadows. No shadow map or second skinned draw is needed.
const joints = ['Hips', 'Neck', 'Head', 'Hand_L', 'Hand_R', 'Shin_L', 'Shin_R', 'Foot_L', 'Foot_R']

export function createCourtShadow() {
  const pose = joints.map(() => new Vector2(1000, 1000))
  const point = new Vector3()
  let actor, bones

  return {
    update(scene) {
      if (!actor?.parent) {
        actor = scene.getObjectByName('PlayerPresentation')
        if (!actor) {
          pose[0].set(1000, 1000)
          return
        }
        bones = joints.map(name => actor.getObjectByName(name))
      }
      for (let i = 0; i < bones.length; i++) {
        point.setFromMatrixPosition(bones[i].matrixWorld)
        const height = point.y - .08 + (i === 2 ? .14 : i >= 7 ? -.15 : 0)
        pose[i].set(point.x - .5 * height, point.z - .667 * height)
      }
    },
    install(material) {
      const previous = material.onBeforeCompile
      const key = material.customProgramCacheKey()
      material.customProgramCacheKey = () => key + '-runner-shadow'
      material.onBeforeCompile = shader => {
        previous(shader)
        shader.uniforms.pose = { value: pose }
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `
          #include <common>
          uniform vec2 pose[9];
          float limb(vec2 p, vec2 a, vec2 b, float width) {
            vec2 axis = b - a;
            float t = clamp(dot(p-a, axis) / max(.00001, dot(axis, axis)), 0., 1.);
            return length(p - a - t * axis) - width;
          }
        `).replace('#include <opaque_fragment>', `
          vec2 ground = lightWorldPoint.xz;
          if (distance(ground, pose[0]) < 1.65) {
            float d = min(limb(ground,pose[0],pose[1],.19), length(ground-pose[2])-.146);
            for (int i = 0; i < 2; i++) {
              d = min(d, limb(ground,pose[1],pose[3+i],.06));
              d = min(d, limb(ground,pose[0],pose[5+i],.091));
              d = min(d, limb(ground,pose[5+i],pose[7+i],.068));
            }
            outgoingLight *= mix(vec3(.38,.46,.57), vec3(1.), smoothstep(-.045,.08,d));
          }
          #include <opaque_fragment>
        `)
      }
    },
  }
}
