export const id = 417;
export const ids = [417];
export const modules = {
  67586: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      lodPixelShader: () => EI
    });
    var pI = iI(43466);
    const rI = "lodPixelShader",
      mI = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    pI.b.ShadersStore[rI] || (pI.b.ShadersStore[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);