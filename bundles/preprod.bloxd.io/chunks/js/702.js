export const id = 702;
export const ids = [702];
export const modules = {
  66034: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      lodPixelShader: () => IV
    });
    var tV = PV(43189);
    const pV = "lodPixelShader",
      fV = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
    const IV = {
      name: pV,
      shader: fV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);