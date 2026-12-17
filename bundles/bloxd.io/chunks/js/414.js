export const id = 414;
export const ids = [414];
export const modules = {
  67268: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      lodPixelShader: () => pU
    });
    var nU = eU(43404);
    const FU = "lodPixelShader",
      OU = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    nU.e.ShadersStore[FU] || (nU.e.ShadersStore[FU] = OU);
    const pU = {
      name: FU,
      shader: OU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);