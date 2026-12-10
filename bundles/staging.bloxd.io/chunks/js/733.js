export const id = 733;
export const ids = [733];
export const modules = {
  68398: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      lodPixelShader: () => Es
    });
    var us = Gs(44377);
    const ns = "lodPixelShader",
      cs = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    us.e.ShadersStore[ns] || (us.e.ShadersStore[ns] = cs);
    const Es = {
      name: ns,
      shader: cs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);