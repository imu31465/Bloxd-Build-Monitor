export const id = 724;
export const ids = [724];
export const modules = {
  67353: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      passPixelShader: () => Ps
    });
    var ks = ts(43442);
    const os = "passPixelShader",
      Es = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
    ks.e.ShadersStore[os] || (ks.e.ShadersStore[os] = Es);
    const Ps = {
      name: os,
      shader: Es
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);