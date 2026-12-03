export const id = 718;
export const ids = [718];
export const modules = {
  67254: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      lod3DPixelShader: () => eI
    });
    var WI = sI(43483);
    const QI = "lod3DPixelShader",
      TI = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    WI.d.ShadersStore[QI] || (WI.d.ShadersStore[QI] = TI);
    const eI = {
      name: QI,
      shader: TI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);