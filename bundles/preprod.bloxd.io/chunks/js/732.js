export const id = 732;
export const ids = [732];
export const modules = {
  68241: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      passPixelShader: () => Sb
    });
    var Yb = Qb(44028);
    const Vb = "passPixelShader",
      Hb = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
    const Sb = {
      name: Vb,
      shader: Hb
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);