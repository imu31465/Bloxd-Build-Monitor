export const id = 412;
export const ids = [412];
export const modules = {
  67255: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      lod3DPixelShader: () => pU
    });
    var nU = eU(43404);
    const FU = "lod3DPixelShader",
      OU = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    nU.e.ShadersStore[FU] || (nU.e.ShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);