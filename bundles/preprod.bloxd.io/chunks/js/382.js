export const id = 382;
export const ids = [382];
export const modules = {
  64914: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      lod3DPixelShader: () => xT
    });
    var dT = NT(41167);
    const yT = "lod3DPixelShader",
      rT = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    dT.e.ShadersStore[yT] || (dT.e.ShadersStore[yT] = rT);
    const xT = {
      name: yT,
      shader: rT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);