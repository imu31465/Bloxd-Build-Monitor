export const id = 724;
export const ids = [724];
export const modules = {
  67478: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      passPixelShader: () => bs
    });
    var Ps = qs(43379);
    const as = "passPixelShader",
      Ys = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    Ps.e.ShadersStore[as] || (Ps.e.ShadersStore[as] = Ys);
    const bs = {
      name: as,
      shader: Ys
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);