export const id = 396;
export const ids = [396];
export const modules = {
  66095: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      lod3DPixelShader: () => Op
    });
    var Zp = gp(42170);
    const Tp = "lod3DPixelShader",
      zp = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Zp.d.ShadersStore[Tp] || (Zp.d.ShadersStore[Tp] = zp);
    const Op = {
      name: Tp,
      shader: zp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);