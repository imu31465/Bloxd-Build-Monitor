export const id = 417;
export const ids = [417];
export const modules = {
  66972: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      lodPixelShader: () => wk
    });
    var rk = jk(43187);
    const Yk = "lodPixelShader",
      Qk = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch(textureSampler,ivec2(vUV*vec2(textureDimensions)),int(lod));if (gamma==0) {gl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(GammaEncodePowerApprox));}}\n";
    rk.e.ShadersStore[Yk] || (rk.e.ShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);