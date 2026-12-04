export const id = 725;
export const ids = [725];
export const modules = {
  67366: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      passPixelShader: () => Ys
    });
    var fs = xs(43583);
    const Bs = "passPixelShader",
      Gs = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
    const Ys = {
      name: Bs,
      shader: Gs
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);