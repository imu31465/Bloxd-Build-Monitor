export const id = 733;
export const ids = [733];
export const modules = {
  68597: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      lodPixelShader: () => bt
    });
    var Lt = ht(44701);
    const Rt = "lodPixelShader",
      At = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);