export const id = 415;
export const ids = [415];
export const modules = {
  67574: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      lod3DPixelShader: () => EI
    });
    var pI = iI(43466);
    const rI = "lod3DPixelShader",
      mI = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    pI.b.ShadersStore[rI] || (pI.b.ShadersStore[rI] = mI);
    const EI = {
      name: rI,
      shader: mI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);