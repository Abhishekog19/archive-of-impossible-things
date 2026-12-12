// Continuous world-space grading over the authored diffuse bake. Shared by
// plants, masonry and the character so streaming boundaries cannot change it.
export function addOutdoorLighting(material, courtLight) {
  const previous = material.onBeforeCompile
  const previousKey = material.customProgramCacheKey()
  material.onBeforeCompile = shader => {
    previous.call(material, shader)
    if (courtLight) shader.uniforms.courtLight = { value: courtLight }
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `
      #include <common>
      varying vec3 lightWorldPoint;
    `).replace('#include <project_vertex>', `
      vec4 lightPoint = vec4(transformed, 1.0);
      #ifdef USE_BATCHING
        lightPoint = batchingMatrix * lightPoint;
      #endif
      #ifdef USE_INSTANCING
        lightPoint = instanceMatrix * lightPoint;
      #endif
      lightWorldPoint = (modelMatrix * lightPoint).xyz;
      #include <project_vertex>
    `)
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `
      #include <common>
      ${courtLight ? 'uniform sampler2D courtLight;' : ''}
      varying vec3 lightWorldPoint;
      float lightOpening(vec2 p, vec2 centre, vec2 radius) {
        vec2 d = (p - centre) / radius;
        return 1.0 - smoothstep(.12, 1.0, dot(d, d));
      }
    `).replace('#include <color_fragment>', `
      #include <color_fragment>
      vec3 p = lightWorldPoint;
      float court = smoothstep(-33., -14., p.z);
      diffuseColor.rgb *= mix(vec3(1.), vec3(1.26, 1.03, .76), court);
      ${courtLight ? `
        float sun = texture2D(courtLight, vec2(p.x, -p.z) / 48.0 + .5).r;
        diffuseColor.rgb *= mix(vec3(.22,.29,.41), vec3(1.12,1.05,.98), smoothstep(.12, .95, sun));
      ` : ''}
      float woodland = smoothstep(-99.0, -89.0, p.z) * (1.0 - smoothstep(-26.0, -16.0, p.z));
      // This projection follows the baked sun's direction, including tree faces.
      vec2 groundLight = p.xz - p.y * vec2(.5, .667);
      float opening = max(lightOpening(groundLight, vec2(-10.0, -45.0), vec2(5.0, 6.0)),
        max(lightOpening(groundLight, vec2(-12.0, -70.0), vec2(4.0, 5.0)),
          lightOpening(groundLight, vec2(-10.0, -84.0), vec2(4.5, 5.0))));
      vec3 woodlandLight = mix(vec3(.72, .83, .79), vec3(1.16, 1.10, .94), opening);
      diffuseColor.rgb *= mix(vec3(1.0), woodlandLight, woodland);
      // Retain the bright courtyard; cool and deepen the sheltered hall sides.
      float hall = smoothstep(-146.0, -137.0, p.z) * (1.0 - smoothstep(-117.0, -108.0, p.z));
      float nave = 1.0 - smoothstep(1.5, 7.0, abs(p.x + 12.0));
      diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(.78, .84, .87), vec3(1.05, 1.03, .97), nave), hall);
    `)
  }
  material.customProgramCacheKey = () => previousKey + (courtLight ? '-court' : '-outdoor-light-v2')
}
