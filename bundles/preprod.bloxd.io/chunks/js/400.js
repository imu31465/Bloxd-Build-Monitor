export const id = 400;
export const ids = [400];
export const modules = {
  67196: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      lod3DPixelShader: () => wk
    });
    var Xk = Ck(44045);
    const Sk = "lod3DPixelShader",
      Tk = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(textureSampler,0).xy),int(slice));gl_FragColor=texelFetch(textureSampler,textureCoordinates,int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Xk.b.ShadersStore[Sk] || (Xk.b.ShadersStore[Sk] = Tk);
    const wk = {
      name: Sk,
      shader: Tk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);