export const id = 411;
export const ids = [411];
export const modules = {
  67097: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      lodPixelShader: () => xD
    });
    var kD = FD(43135);
    const sD = "lodPixelShader",
      UD = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    kD.b.ShadersStore[sD] || (kD.b.ShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);