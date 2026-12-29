export const id = 402;
export const ids = [402];
export const modules = {
  67209: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      lodPixelShader: () => wk
    });
    var Xk = Ck(44045);
    const Sk = "lodPixelShader",
      Tk = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    Xk.b.ShadersStore[Sk] || (Xk.b.ShadersStore[Sk] = Tk);
    const wk = {
      name: Sk,
      shader: Tk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);