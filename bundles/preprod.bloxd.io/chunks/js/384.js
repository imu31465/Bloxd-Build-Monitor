export const id = 384;
export const ids = [384];
export const modules = {
  64919: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      lodPixelShader: () => xT
    });
    var dT = NT(41167);
    const yT = "lodPixelShader",
      rT = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    dT.e.ShadersStore[yT] || (dT.e.ShadersStore[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);