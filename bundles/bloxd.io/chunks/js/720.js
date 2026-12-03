export const id = 720;
export const ids = [720];
export const modules = {
  67495: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      lodPixelShader: () => pU
    });
    var tU = FU(43635);
    const aU = "lodPixelShader",
      gU = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    tU.b.ShadersStore[aU] || (tU.b.ShadersStore[aU] = gU);
    const pU = {
      name: aU,
      shader: gU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);