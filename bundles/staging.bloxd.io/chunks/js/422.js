export const id = 422;
export const ids = [422];
export const modules = {
  66999: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      passPixelShader: () => wk
    });
    var rk = jk(43187);
    const Yk = "passPixelShader",
      Qk = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    rk.e.ShadersStore[Yk] || (rk.e.ShadersStore[Yk] = Qk);
    const wk = {
      name: Yk,
      shader: Qk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);