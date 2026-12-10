export const id = 733;
export const ids = [733];
export const modules = {
  68712: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      lodPixelShader: () => uN
    });
    var tN = eN(44633);
    const ON = "lodPixelShader",
      VN = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    tN.d.ShadersStore[ON] || (tN.d.ShadersStore[ON] = VN);
    const uN = {
      name: ON,
      shader: VN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);