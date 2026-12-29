export const id = 407;
export const ids = [407];
export const modules = {
  67226: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      passPixelShader: () => wk
    });
    var Xk = Ck(44045);
    const Sk = "passPixelShader",
      Tk = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Xk.b.ShadersStore[Sk] || (Xk.b.ShadersStore[Sk] = Tk);
    const wk = {
      name: Sk,
      shader: Tk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);