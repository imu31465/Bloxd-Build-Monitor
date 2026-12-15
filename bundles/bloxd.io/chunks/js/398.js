export const id = 398;
export const ids = [398];
export const modules = {
  65954: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      lodPixelShader: () => nO
    });
    var kO = EO(42085);
    const LO = "lodPixelShader",
      zO = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    kO.e.ShadersStore[LO] || (kO.e.ShadersStore[LO] = zO);
    const nO = {
      name: LO,
      shader: zO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);