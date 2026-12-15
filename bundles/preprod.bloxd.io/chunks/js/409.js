export const id = 409;
export const ids = [409];
export const modules = {
  67086: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      lod3DPixelShader: () => xD
    });
    var kD = FD(43135);
    const sD = "lod3DPixelShader",
      UD = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    kD.b.ShadersStore[sD] || (kD.b.ShadersStore[sD] = UD);
    const xD = {
      name: sD,
      shader: UD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);