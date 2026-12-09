export const id = 738;
export const ids = [738];
export const modules = {
  68629: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      passPixelShader: () => bt
    });
    var Lt = ht(44701);
    const Rt = "passPixelShader",
      At = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Lt.d.ShadersStore[Rt] || (Lt.d.ShadersStore[Rt] = At);
    const bt = {
      name: Rt,
      shader: At
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);